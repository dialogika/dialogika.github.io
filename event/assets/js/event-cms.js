/**
 * Dialogika Event Website CMS Hydrator & Registration Handler
 * - Hydrates event/index.html & event/daftar.html from assets/data/event-cms.json
 * - Optionally live-syncs active webinar from tim.dialogika.co/api/public/webinars
 * - Submits registrations directly to Dialogika OS Webinar Management API
 */
(function () {
  "use strict";

  var PUBLIC_WEBINARS_API = "https://tim.dialogika.co/api/public/webinars";
  var state = {
    cms: null,
    activeScheduleId: "webinar",
    activeRegId: "webinar",
    osWebinarId: "",
    osWebinarName: "",
  };

  function esc(val) {
    return String(val == null ? "" : val).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c] || c;
    });
  }

  function renderRichDescription(raw) {
    var str = String(raw == null ? "" : raw).trim();
    if (!str) return "";
    // If Quill/rich-text HTML is present, sanitize & render clean readable paragraphs
    if (/<[a-z][\s\S]*>/i.test(str) && typeof DOMParser !== "undefined") {
      try {
        var doc = new DOMParser().parseFromString(str, "text/html");
        var blocks = [];
        var allowedInline = { STRONG: "strong", B: "strong", EM: "em", I: "em", BR: "br", A: "a" };

        function serializeInline(node) {
          if (node.nodeType === 3) return esc(node.nodeValue || "");
          if (node.nodeType !== 1) return "";
          var tag = node.tagName.toUpperCase();
          if (tag === "BR") return "<br>";
          var inner = "";
          for (var c = 0; c < node.childNodes.length; c++) {
            inner += serializeInline(node.childNodes[c]);
          }
          if (tag === "A") {
            var href = String(node.getAttribute("href") || "").trim();
            if (/^https?:\/\//i.test(href)) {
              return '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer" class="text-primary underline hover:text-secondary">' + inner + "</a>";
            }
            return inner;
          }
          if (allowedInline[tag]) {
            var outTag = allowedInline[tag];
            return "<" + outTag + ">" + inner + "</" + outTag + ">";
          }
          return inner;
        }

        function walk(parent) {
          for (var i = 0; i < parent.childNodes.length; i++) {
            var child = parent.childNodes[i];
            if (child.nodeType === 3) {
              var txt = (child.nodeValue || "").trim();
              if (txt) blocks.push("<p>" + esc(txt) + "</p>");
            } else if (child.nodeType === 1) {
              var t = child.tagName.toUpperCase();
              if (t === "SCRIPT" || t === "STYLE") continue;
              if (t === "UL" || t === "OL") {
                var items = [];
                var lis = child.querySelectorAll("li");
                for (var j = 0; j < lis.length; j++) {
                  var liHtml = serializeInline(lis[j]).trim();
                  if (liHtml) items.push("<li>" + liHtml + "</li>");
                }
                if (items.length) {
                  var listTag = t === "OL" ? "ol" : "ul";
                  var listCls = t === "OL" ? "list-decimal pl-5 space-y-1" : "list-disc pl-5 space-y-1";
                  blocks.push('<' + listTag + ' class="' + listCls + '">' + items.join("") + "</" + listTag + ">");
                }
              } else if (t === "P" || t === "DIV" || /^H[1-6]$/.test(t)) {
                var html = serializeInline(child).replace(/^(?:<br\s*\/?>|\s)+|(?:<br\s*\/?>|\s)+$/gi, "");
                if (html) blocks.push("<p>" + html + "</p>");
              } else {
                var inlineHtml = serializeInline(child).trim();
                if (inlineHtml) blocks.push("<p>" + inlineHtml + "</p>");
              }
            }
          }
        }

        walk(doc.body);
        if (blocks.length) return blocks.join("");
      } catch {
        // fallback below
      }
    }
    return str
      .split(/\n{2,}/)
      .map(function (para) {
        return "<p>" + esc(para.trim()).replace(/\n/g, "<br>") + "</p>";
      })
      .filter(Boolean)
      .join("");
  }

  function resolveAsset(raw) {
    var val = String(raw || "").trim();
    if (!val) return "";
    if (/^(https?:\/\/|\/|data:|\.\.\/)/i.test(val)) return val;
    return val.replace(/^\/+/, "");
  }

  function extractYoutubeId(url) {
    var str = String(url || "").trim();
    var m = str.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{6,})/);
    return m ? m[1] : "MLd8EniprNI";
  }

  function formatIdDate(isoDate) {
    if (!isoDate) return "";
    var d = new Date(isoDate + "T00:00:00");
    if (isNaN(d.getTime())) return isoDate;
    try {
      return new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(d);
    } catch {
      return isoDate;
    }
  }

  function getActiveEvents() {
    if (!state.cms || !Array.isArray(state.cms.events)) return [];
    return state.cms.events.filter(function (ev) {
      return ev && ev.is_active !== false;
    });
  }

  function findEvent(id) {
    var list = getActiveEvents();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0] || null;
  }

  function hydrateHero(cms) {
    if (!cms || !cms.hero) return;
    var h = cms.hero;
    var badge = document.getElementById("event-hero-badge");
    if (badge && h.badge) badge.textContent = h.badge;
    var title = document.getElementById("event-hero-title");
    if (title && h.title) title.textContent = h.title;
    var sub = document.getElementById("event-hero-subtitle");
    if (sub && h.subtitle) sub.textContent = h.subtitle;
    var img = document.getElementById("event-hero-img");
    if (img && h.hero_image) img.setAttribute("src", resolveAsset(h.hero_image));
    var pCta = document.getElementById("event-hero-primary-cta");
    if (pCta && h.primary_cta_label) pCta.textContent = h.primary_cta_label;
    var sCta = document.getElementById("event-hero-secondary-cta");
    if (sCta && h.secondary_cta_label) sCta.textContent = h.secondary_cta_label;

    var trustWrap = document.getElementById("event-hero-trust");
    if (trustWrap && Array.isArray(h.trust_items) && h.trust_items.length) {
      trustWrap.innerHTML = h.trust_items
        .slice(0, 3)
        .map(function (item) {
          return (
            '<div class="bg-light-surface-container-low rounded-lg p-gutter-md">' +
            '<p class="font-headline text-title-lg text-light-primary tabular-nums">' +
            esc(item.value) +
            "</p>" +
            '<p class="font-body text-body-sm text-light-on-surface-variant">' +
            esc(item.label) +
            "</p>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  function renderScheduleTabs() {
    var events = getActiveEvents();
    var tablist = document.getElementById("event-schedule-tablist");
    var panelsWrap = document.getElementById("event-schedule-panels");
    if (!tablist || !panelsWrap || !events.length) return;

    if (!findEvent(state.activeScheduleId)) {
      state.activeScheduleId = events[0].id;
    }

    tablist.innerHTML = events
      .map(function (ev) {
        var active = ev.id === state.activeScheduleId;
        return (
          '<button type="button" role="tab" id="tab-' +
          esc(ev.id) +
          '" aria-selected="' +
          (active ? "true" : "false") +
          '" aria-controls="panel-' +
          esc(ev.id) +
          '" tabindex="' +
          (active ? "0" : "-1") +
          '" onclick="window.switchEventTab(\'' +
          esc(ev.id) +
          '\')" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-2.5 rounded-full font-label transition-colors cursor-pointer ' +
          (active
            ? "bg-primary text-on-primary shadow-sm"
            : "text-on-surface-variant hover:text-primary") +
          '">' +
          '<span class="material-symbols-outlined text-title-md" aria-hidden="true">' +
          esc(ev.icon || "event") +
          "</span>" +
          '<span class="text-label-md sm:text-label-lg">' +
          esc(ev.tab_label || ev.title) +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    panelsWrap.innerHTML = events
      .map(function (ev) {
        var active = ev.id === state.activeScheduleId;
        var galleryHtml =
          Array.isArray(ev.gallery) && ev.gallery.length
            ? '<div class="grid grid-cols-2 gap-gutter-md">' +
              ev.gallery
                .slice(0, 2)
                .map(function (gUrl, idx) {
                  return (
                    '<div class="bg-light-surface-container-lowest rounded-lg p-2 shadow-sm">' +
                    '<img src="' +
                    esc(resolveAsset(gUrl)) +
                    '" alt="' +
                    esc(ev.tab_label + " dokumentasi " + (idx + 1)) +
                    '" class="w-full h-36 sm:h-40 object-cover rounded-md" loading="lazy">' +
                    "</div>"
                  );
                })
                .join("") +
              "</div>"
            : "";

        var takeawaysHtml =
          Array.isArray(ev.takeaways) && ev.takeaways.length
            ? '<div class="flex flex-col gap-gutter-md">' +
              '<h4 class="font-headline text-title-lg text-light-primary">' +
              esc(ev.takeaways_title || "Poin-poin Pembahasan") +
              "</h4>" +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">' +
              ev.takeaways
                .map(function (t) {
                  return (
                    '<div class="bg-light-surface-container-low rounded-lg p-gutter-md flex flex-col gap-gutter-xs">' +
                    '<span class="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">' +
                    esc(t.icon || "check_circle") +
                    "</span>" +
                    '<p class="font-body text-title-md text-light-primary">' +
                    esc(t.title) +
                    "</p>" +
                    '<p class="font-body text-body-sm text-light-on-surface-variant">' +
                    esc(t.description) +
                    "</p>" +
                    "</div>"
                  );
                })
                .join("") +
              "</div></div>"
            : "";

        return (
          '<div role="tabpanel" id="panel-' +
          esc(ev.id) +
          '" aria-labelledby="tab-' +
          esc(ev.id) +
          '" tabindex="0"' +
          (active ? "" : " hidden") +
          ' class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">' +
          '<div class="lg:col-span-5 flex flex-col gap-gutter-md">' +
          '<div class="bg-light-surface-container-lowest rounded-xl p-gutter-md shadow-sm">' +
          '<img src="' +
          esc(resolveAsset(ev.poster_url)) +
          '" alt="' +
          esc("Poster " + ev.tab_label) +
          '" class="w-full h-auto rounded-lg object-cover">' +
          "</div>" +
          galleryHtml +
          "</div>" +
          '<div class="lg:col-span-7">' +
          '<article class="bg-light-surface-container-lowest rounded-xl p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">' +
          '<div class="flex flex-col gap-gutter-sm">' +
          '<div class="flex flex-wrap items-center gap-gutter-sm">' +
          '<span class="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm">' +
          esc(ev.badge_entry || "FREE ENTRY") +
          "</span>" +
          '<span class="font-mono text-label-sm text-light-on-surface-variant">' +
          esc(ev.badge_code || ev.tab_label) +
          "</span>" +
          "</div>" +
          '<h3 class="font-headline text-headline-md text-light-primary text-balance">' +
          esc(ev.title) +
          "</h3>" +
          '<div class="font-body text-body-md text-light-on-surface-variant text-pretty space-y-2.5 leading-relaxed">' +
          renderRichDescription(ev.description) +
          "</div>" +
          "</div>" +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md bg-light-surface-container-low rounded-lg p-gutter-md">' +
          '<div class="flex items-start gap-gutter-sm">' +
          '<span class="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">calendar_today</span>' +
          '<div><p class="font-body text-label-md text-light-on-surface">Tanggal &amp; Waktu</p>' +
          '<p class="font-mono text-mono-md text-light-on-surface-variant tabular-nums">' +
          esc(ev.date_time) +
          "</p></div></div>" +
          '<div class="flex items-start gap-gutter-sm">' +
          '<span class="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">' +
          esc(ev.icon || "location_on") +
          "</span>" +
          '<div><p class="font-body text-label-md text-light-on-surface">' +
          esc(ev.location_label || "Platform") +
          "</p>" +
          '<p class="font-body text-body-sm text-light-on-surface-variant">' +
          esc(ev.location_value) +
          "</p></div></div>" +
          '<div class="flex items-start gap-gutter-sm">' +
          '<span class="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">mic</span>' +
          '<div><p class="font-body text-label-md text-light-on-surface">' +
          esc(ev.speaker_label || "Narasumber") +
          "</p>" +
          '<p class="font-body text-body-sm text-light-on-surface-variant">' +
          esc(ev.speaker_value) +
          "</p></div></div>" +
          '<div class="flex items-start gap-gutter-sm">' +
          '<span class="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">person</span>' +
          '<div><p class="font-body text-label-md text-light-on-surface">' +
          esc(ev.extra_label || "Info") +
          "</p>" +
          '<p class="font-body text-body-sm text-light-on-surface-variant">' +
          esc(ev.extra_value) +
          "</p></div></div>" +
          "</div>" +
          takeawaysHtml +
          '<div class="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/40">' +
          '<p class="font-body text-body-sm text-light-on-surface-variant">' +
          esc(ev.audience || "") +
          "</p>" +
          '<div class="flex flex-wrap items-center gap-gutter-sm">' +
          '<a href="daftar.html?event=' +
          encodeURIComponent(ev.id) +
          '" class="inline-flex items-center justify-center gap-gutter-xs px-5 py-2.5 rounded-full bg-surface border border-outline-variant text-primary font-label text-label-md shadow-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer">' +
          "<span>Alur Cepat</span>" +
          "</a>" +
          '<button type="button" onclick="window.selectEventAndScroll(\'' +
          esc(ev.id) +
          '\')" class="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md lg:text-label-lg shadow-sm hover:bg-secondary active:scale-[0.98] transition-all cursor-pointer">' +
          "<span>" +
          esc(ev.cta_label || "Daftar Sekarang") +
          "</span>" +
          '<span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>' +
          "</button>" +
          "</div></div>" +
          "</article></div></div>"
        );
      })
      .join("");
  }

  function hydrateVideoTour(cms) {
    if (!cms || !cms.video_tour) return;
    var vt = cms.video_tour;
    var tEl = document.getElementById("video-tour-title");
    if (tEl && vt.title) tEl.textContent = vt.title;
    var sEl = document.getElementById("video-tour-subtitle");
    if (sEl && vt.subtitle) sEl.textContent = vt.subtitle;
    var thumb = document.getElementById("video-tour-thumb");
    if (thumb && vt.thumbnail_url) thumb.setAttribute("src", resolveAsset(vt.thumbnail_url));
    var cap = document.getElementById("video-tour-caption");
    if (cap && vt.video_caption) cap.textContent = vt.video_caption;

    var cardsWrap = document.getElementById("video-tour-cards");
    if (cardsWrap && Array.isArray(vt.cards) && vt.cards.length) {
      cardsWrap.innerHTML = vt.cards
        .slice(0, 2)
        .map(function (c) {
          return (
            '<article class="bg-light-surface-container-low rounded-xl p-gutter-md flex items-center gap-gutter-md">' +
            '<img src="' +
            esc(resolveAsset(c.image_url)) +
            '" alt="' +
            esc(c.title) +
            '" class="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-lg shrink-0" loading="lazy">' +
            '<div class="flex flex-col gap-gutter-xs">' +
            '<h3 class="font-headline text-title-md text-light-primary">' +
            esc(c.title) +
            "</h3>" +
            '<p class="font-body text-body-sm text-light-on-surface-variant">' +
            esc(c.description) +
            "</p>" +
            "</div></article>"
          );
        })
        .join("");
    }
  }

  function renderRegistrationTabs() {
    var events = getActiveEvents();
    var wrap = document.getElementById("reg-event-tabs");
    var modalSel = document.getElementById("modal-event-select");
    if (modalSel && events.length) {
      modalSel.innerHTML = events
        .map(function (ev) {
          return '<option value="' + esc(ev.id) + '">' + esc(ev.tab_label + " — " + ev.title) + "</option>";
        })
        .join("");
    }
    if (!wrap || !events.length) return;
    if (!findEvent(state.activeRegId)) state.activeRegId = events[0].id;

    wrap.innerHTML = events
      .map(function (ev) {
        var active = ev.id === state.activeRegId;
        return (
          '<button type="button" id="reg-tab-' +
          esc(ev.id) +
          '" onclick="window.switchRegEvent(\'' +
          esc(ev.id) +
          '\')" class="px-gutter-md py-1.5 rounded-full font-body text-label-md transition-colors duration-state-change ' +
          (active
            ? "bg-brand-amber text-on-brand-amber"
            : "text-light-on-primary-container hover:text-light-on-primary") +
          '">' +
          esc(ev.short_label || ev.tab_label) +
          "</button>"
        );
      })
      .join("");

    applyActiveRegEvent();
  }

  function applyActiveRegEvent() {
    var ev = findEvent(state.activeRegId);
    if (!ev) return;
    var title = document.getElementById("reg-title");
    if (title) title.textContent = ev.form_title || "Register for " + ev.tab_label + " Now";
    var desc = document.getElementById("reg-desc");
    if (desc) desc.textContent = ev.form_desc || "";
    var img = document.getElementById("reg-banner-img");
    if (img && ev.banner_url) img.setAttribute("src", resolveAsset(ev.banner_url));
    var oncam = document.getElementById("oncam-field");
    if (oncam) oncam.hidden = !ev.require_oncam;
    var waLink = document.getElementById("inline-reg-wa-link");
    if (waLink && ev.whatsapp_group_url) waLink.setAttribute("href", ev.whatsapp_group_url);
  }

  function hydrateFlowPage() {
    var cardsWrap = document.getElementById("flow-event-cards");
    if (!cardsWrap) return;
    var events = getActiveEvents();
    if (!events.length) return;

    var params = new URLSearchParams(window.location.search);
    var requested = params.get("event");
    if (requested && findEvent(requested)) {
      state.activeRegId = requested;
    } else if (!findEvent(state.activeRegId)) {
      state.activeRegId = events[0].id;
    }

    cardsWrap.innerHTML = events
      .map(function (ev) {
        var active = ev.id === state.activeRegId;
        return (
          '<button type="button" id="card-pick-' +
          esc(ev.id) +
          '" onclick="window.pickFlowEvent(\'' +
          esc(ev.id) +
          '\')" class="p-gutter-md rounded-lg text-left flex flex-col gap-1 transition-colors duration-state-change ' +
          (active
            ? "bg-light-primary-container text-light-on-primary-container"
            : "bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high") +
          '">' +
          '<span class="font-headline text-label-lg">' +
          esc(ev.short_label || ev.tab_label) +
          "</span>" +
          '<span class="font-mono text-label-sm opacity-85">' +
          esc(ev.short_meta || ev.date_time) +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    var activeEv = findEvent(state.activeRegId);
    if (activeEv) {
      var banner = document.getElementById("flow-banner-img");
      if (banner && activeEv.banner_url) banner.setAttribute("src", resolveAsset(activeEv.banner_url));
      var waLink = document.getElementById("flow-wa-link");
      if (waLink && activeEv.whatsapp_group_url) waLink.setAttribute("href", activeEv.whatsapp_group_url);
    }
  }

  function hydrateContact(cms) {
    if (!cms || !cms.contact) return;
    var p = document.getElementById("reg-contact-phone");
    if (p && cms.contact.phone_display) p.textContent = cms.contact.phone_display;
    var e = document.getElementById("reg-contact-email");
    if (e && cms.contact.email) e.textContent = cms.contact.email;
  }

  function renderAll() {
    if (!state.cms) return;
    hydrateHero(state.cms);
    if (state.cms.schedule_header) {
      var st = document.getElementById("event-schedule-title");
      if (st) st.textContent = state.cms.schedule_header.title || "Event Schedule";
      var ss = document.getElementById("event-schedule-subtitle");
      if (ss) ss.textContent = state.cms.schedule_header.subtitle || "";
    }
    renderScheduleTabs();
    hydrateVideoTour(state.cms);
    renderRegistrationTabs();
    hydrateContact(state.cms);
    hydrateFlowPage();
  }

  async function submitRegistrationToOs(payload) {
    try {
      var res = await fetch(PUBLIC_WEBINARS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "register",
          namaLengkap: payload.name,
          nomorWhatsapp: payload.whatsapp,
          domisili: payload.domisili || "",
          profesi: payload.profesi || "",
          sumberTahu: payload.sumber ? [payload.sumber] : [],
          pernahIkutWebinar: payload.pernah || "Belum pernah",
          webinarId: payload.webinarId || "",
          webinarName: payload.webinarName || "",
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  // Global handlers exposed for inline attributes
  window.switchEventTab = function (id) {
    state.activeScheduleId = id;
    renderScheduleTabs();
  };

  window.switchRegEvent = function (id) {
    state.activeRegId = id;
    renderRegistrationTabs();
  };

  window.selectEventAndScroll = function (id) {
    state.activeRegId = id;
    renderRegistrationTabs();
    var target = document.getElementById("daftar-event");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  window.openQuickModal = function (id) {
    var sel = document.getElementById("modal-event-select");
    if (sel && id) sel.value = id;
    var dlg = document.getElementById("quick-register-modal");
    if (dlg && typeof dlg.showModal === "function") dlg.showModal();
  };

  window.handleQuickModalSubmit = function (e) {
    e.preventDefault();
    var sel = document.getElementById("modal-event-select");
    var mName = document.getElementById("modal-reg-name");
    var mWa = document.getElementById("modal-reg-wa");
    if (sel && sel.value) {
      state.activeRegId = sel.value;
      renderRegistrationTabs();
    }
    var iName = document.getElementById("reg-input-name");
    var iWa = document.getElementById("reg-input-wa");
    if (iName && mName && mName.value) iName.value = mName.value;
    if (iWa && mWa && mWa.value) iWa.value = mWa.value.replace(/^\+?62/, "").trim();
    var dlg = document.getElementById("quick-register-modal");
    if (dlg) dlg.close();
    var target = document.getElementById("daftar-event");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  window.openVideoTourModal = function () {
    var dlg = document.getElementById("video-tour-modal");
    var iframe = document.getElementById("video-tour-iframe");
    var url = state.cms && state.cms.video_tour ? state.cms.video_tour.youtube_url : "https://www.youtube.com/watch?v=MLd8EniprNI";
    var vid = extractYoutubeId(url);
    if (iframe) iframe.setAttribute("src", "https://www.youtube.com/embed/" + encodeURIComponent(vid) + "?autoplay=1");
    if (dlg && typeof dlg.showModal === "function") dlg.showModal();
  };

  window.closeVideoTourModal = function () {
    var dlg = document.getElementById("video-tour-modal");
    var iframe = document.getElementById("video-tour-iframe");
    if (iframe) iframe.setAttribute("src", "");
    if (dlg) dlg.close();
  };

  window.handleFormSubmit = async function (e) {
    e.preventDefault();
    var btn = document.getElementById("inline-reg-submit");
    if (btn) btn.disabled = true;

    var ev = findEvent(state.activeRegId);
    var name = (document.getElementById("reg-input-name") || {}).value || "";
    var waRaw = (document.getElementById("reg-input-wa") || {}).value || "";
    var wa = waRaw.startsWith("+") || waRaw.startsWith("62") || waRaw.startsWith("0") ? waRaw : "+62" + waRaw.trim();
    var domisili = (document.getElementById("reg-input-domisili") || {}).value || "";
    var profesi = (document.getElementById("reg-input-profesi") || {}).value || "";
    var pernah = (document.getElementById("reg-input-pernah") || {}).value || "";
    var sumber = (document.getElementById("reg-input-sumber") || {}).value || "";

    await submitRegistrationToOs({
      name: name,
      whatsapp: wa,
      domisili: domisili,
      profesi: profesi,
      pernah: pernah,
      sumber: sumber,
      webinarId: ev && ev.is_webinar_os ? state.osWebinarId : "",
      webinarName: ev && ev.is_webinar_os ? state.osWebinarName || ev.tab_label : ev ? ev.tab_label : "Event Dialogika",
    });

    if (btn) btn.disabled = false;
    var form = document.getElementById("inline-reg-form");
    var success = document.getElementById("inline-reg-success");
    var waLink = document.getElementById("inline-reg-wa-link");
    if (waLink && ev && ev.whatsapp_group_url) {
      waLink.setAttribute("href", ev.whatsapp_group_url);
    }
    if (form) form.hidden = true;
    if (success) success.hidden = false;
  };

  window.resetInlineForm = function () {
    var form = document.getElementById("inline-reg-form");
    var success = document.getElementById("inline-reg-success");
    if (form) {
      form.reset();
      form.hidden = false;
    }
    if (success) success.hidden = true;
  };

  window.pickFlowEvent = function (id) {
    state.activeRegId = id;
    hydrateFlowPage();
  };

  window.handleFlowSubmit = async function (e) {
    e.preventDefault();
    var btn = document.getElementById("flow-submit-btn");
    if (btn) btn.disabled = true;

    var ev = findEvent(state.activeRegId);
    var name = (document.getElementById("flow-input-name") || {}).value || "";
    var wa = (document.getElementById("flow-input-wa") || {}).value || "";
    var domisili = (document.getElementById("flow-input-domisili") || {}).value || "";
    var profesi = (document.getElementById("flow-input-profesi") || {}).value || "";

    await submitRegistrationToOs({
      name: name,
      whatsapp: wa,
      domisili: domisili,
      profesi: profesi,
      webinarId: ev && ev.is_webinar_os ? state.osWebinarId : "",
      webinarName: ev && ev.is_webinar_os ? state.osWebinarName || ev.tab_label : ev ? ev.tab_label : "Event Dialogika",
    });

    if (btn) btn.disabled = false;
    var step1 = document.getElementById("flow-step-1");
    var step2 = document.getElementById("flow-step-2");
    var dot1 = document.getElementById("step-dot-1");
    var dot2 = document.getElementById("step-dot-2");
    var waLink = document.getElementById("flow-wa-link");
    if (waLink && ev && ev.whatsapp_group_url) waLink.setAttribute("href", ev.whatsapp_group_url);
    if (step1) step1.hidden = true;
    if (step2) step2.hidden = false;
    if (dot1) dot1.className = "w-7 h-7 rounded-full bg-success text-on-success font-mono text-label-sm flex items-center justify-center font-bold";
    if (dot2) dot2.className = "w-7 h-7 rounded-full bg-brand-amber text-on-brand-amber font-mono text-label-sm flex items-center justify-center font-bold";
  };

  window.goToStep1 = function () {
    var step1 = document.getElementById("flow-step-1");
    var step2 = document.getElementById("flow-step-2");
    var dot1 = document.getElementById("step-dot-1");
    var dot2 = document.getElementById("step-dot-2");
    if (step2) step2.hidden = true;
    if (step1) step1.hidden = false;
    if (dot1) dot1.className = "w-7 h-7 rounded-full bg-brand-amber text-on-brand-amber font-mono text-label-sm flex items-center justify-center font-bold";
    if (dot2) dot2.className = "w-7 h-7 rounded-full bg-light-primary/60 text-light-on-primary-container font-mono text-label-sm flex items-center justify-center";
  };

  window.__dialogikaCmsPreviewApply = function (cmsData) {
    if (!cmsData || typeof cmsData !== "object") return;
    state.cms = cmsData;
    renderAll();
  };

  async function init() {
    try {
      var res = await fetch("assets/data/event-cms.json", { cache: "no-store" });
      if (res.ok) {
        state.cms = await res.json();
        renderAll();
        if (typeof window.__dialogikaCmsPreviewRefresh === "function") {
          window.__dialogikaCmsPreviewRefresh();
        }
      }
    } catch {
      // keep static fallback markup
    }

    // Live sync active webinar from Dialogika OS if enabled
    if (state.cms && state.cms.auto_sync_os !== false) {
      try {
        var osRes = await fetch(PUBLIC_WEBINARS_API, { cache: "no-store" });
        if (osRes.ok) {
          var osJson = await osRes.json();
          if (osJson && osJson.active && osJson.webinar) {
            var w = osJson.webinar;
            state.osWebinarId = w.id || "";
            state.osWebinarName = w.name || "";
            var targetEv =
              (state.cms.events || []).find(function (item) {
                return item && item.is_webinar_os;
              }) || (state.cms.events || [])[0];
            if (targetEv) {
              if (w.name) {
                targetEv.tab_label = w.name;
                targetEv.short_label = w.name;
                targetEv.badge_code = String(w.name).toUpperCase();
                targetEv.cta_label = "Daftar " + w.name;
                targetEv.form_title = "Register for " + w.name + " Now";
              }
              if (w.meta_title) targetEv.title = w.meta_title;
              if (w.meta_description) targetEv.description = w.meta_description;
              if (w.poster_url) targetEv.poster_url = w.poster_url;
              if (w.whatsapp_link) targetEv.whatsapp_group_url = w.whatsapp_link;
              if (w.event_date) {
                var dateText = formatIdDate(w.event_date);
                var timeText = [w.start_time, w.end_time].filter(Boolean).join(" - ");
                targetEv.date_time = timeText ? dateText + " • " + timeText : dateText;
                if (state.cms.hero) {
                  state.cms.hero.badge = "Event Terdekat: " + (w.name || "Webinar") + " • " + dateText;
                }
              }
              if (w.platform) targetEv.location_value = w.platform;
              if (w.speaker) targetEv.speaker_value = w.speaker;
              if (w.host) targetEv.extra_value = w.host;
              renderAll();
            }
          }
        }
      } catch {
        // silent fallback to event-cms.json
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
