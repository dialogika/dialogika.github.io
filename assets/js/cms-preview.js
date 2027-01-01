/**
 * Shared Dialogika CMS Isolated Section Preview Helper
 * Activated only when `?cmsPreview=<cmsId-or-elementId>` is present in the URL.
 * Isolates a single container on the page for compact iframe preview inside
 * Dialogika OS (`tim.dialogika.co/modules/*-website`) and supports live draft
 * updates via `postMessage` + auto-height reporting.
 */
(function () {
  "use strict";

  var ALLOWED_ORIGINS = {
    "https://tim.dialogika.co": true,
    "https://www.dialogika.co": true,
    "https://dialogika.co": true,
    "http://localhost:3000": true,
    "http://127.0.0.1:3000": true,
  };

  function getPreviewTargetId() {
    try {
      var params = new URLSearchParams(window.location.search);
      var raw = (params.get("cmsPreview") || "").trim();
      if (!raw || !/^[A-Za-z0-9_-]{2,64}$/.test(raw)) return "";
      return raw;
    } catch (_) {
      return "";
    }
  }

  var targetId = getPreviewTargetId();
  if (!targetId) return;

  var styleId = "dialogika-cms-preview-style";
  if (!document.getElementById(styleId)) {
    var style = document.createElement("style");
    style.id = styleId;
    style.textContent = [
      "html, body { background: #ffffff !important; margin: 0 !important; padding: 0 !important; min-height: 0 !important; overflow-x: hidden !important; }",
      "body > :not([data-cms-preview-target]):not([data-cms-preview-ancestor]) { display: none !important; }",
      "[data-cms-preview-ancestor] > :not([data-cms-preview-target]):not([data-cms-preview-ancestor]) { display: none !important; }",
      "[data-cms-preview-ancestor] { min-height: 0 !important; padding-top: 0 !important; padding-bottom: 0 !important; margin-top: 0 !important; margin-bottom: 0 !important; }",
      "[data-cms-preview-target] [data-reveal], [data-cms-preview-target][data-reveal] { opacity: 1 !important; transform: none !important; transition: none !important; }",
    ].join("\n");
    document.head.appendChild(style);
  }

  var targetEl = null;
  var resizeObserver = null;

  function postToParent(payload) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(payload, "*");
      }
    } catch (_) {
      // ignore cross-origin restrictions
    }
  }

  function measureAndNotify() {
    if (!targetEl) return;
    var rect = targetEl.getBoundingClientRect();
    var height = Math.ceil(Math.max(rect.height, targetEl.scrollHeight || 0));
    if (height > 0) {
      postToParent({
        type: "dialogika-cms-preview:height",
        sectionId: targetId,
        height: height,
      });
    }
  }

  function revealInside(el) {
    if (!el) return;
    if (el.hasAttribute && el.hasAttribute("data-reveal")) {
      el.classList.add("is-revealed", "is-reveal-done");
    }
    el.querySelectorAll("[data-reveal]").forEach(function (node) {
      node.classList.add("is-revealed", "is-reveal-done");
    });
    el.querySelectorAll("a[href]").forEach(function (a) {
      if (!a.getAttribute("target")) a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
  }

  function findTarget() {
    return document.querySelector('[data-cms-id="' + targetId + '"]') || document.getElementById(targetId);
  }

  function mountTarget() {
    var found = findTarget();
    if (!found) return false;
    targetEl = found;
    targetEl.setAttribute("data-cms-preview-target", "1");

    var cur = targetEl.parentElement;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      cur.setAttribute("data-cms-preview-ancestor", "1");
      cur = cur.parentElement;
    }

    revealInside(targetEl);
    window.scrollTo(0, 0);

    if (typeof ResizeObserver !== "undefined" && !resizeObserver) {
      resizeObserver = new ResizeObserver(function () {
        measureAndNotify();
      });
      resizeObserver.observe(targetEl);
    }

    measureAndNotify();
    setTimeout(measureAndNotify, 250);
    setTimeout(measureAndNotify, 900);
    postToParent({ type: "dialogika-cms-preview:ready", sectionId: targetId });
    return true;
  }

  function start() {
    if (!mountTarget()) {
      var attempts = 0;
      var retry = setInterval(function () {
        attempts += 1;
        if (mountTarget() || attempts >= 25) {
          clearInterval(retry);
        }
      }, 120);
    }
  }

  window.addEventListener("message", function (event) {
    if (!event || !event.data || event.data.type !== "dialogika-cms-preview:update") return;
    if (event.origin && !ALLOWED_ORIGINS[event.origin]) return;
    if (typeof window.__dialogikaCmsPreviewApply === "function" && event.data.cms) {
      try {
        window.__dialogikaCmsPreviewApply(event.data.cms);
      } catch (_) {
        // ignore hydration errors
      }
      if (targetEl) {
        revealInside(targetEl);
        setTimeout(measureAndNotify, 80);
      }
    }
  });

  window.__dialogikaCmsPreviewRefresh = function () {
    if (!targetEl) mountTarget();
    if (targetEl) {
      revealInside(targetEl);
      setTimeout(measureAndNotify, 80);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
