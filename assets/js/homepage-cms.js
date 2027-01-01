/**
 * Dialogika Homepage CMS Hydrator + Lead Form Integration
 * Reads static `assets/data/homepage-cms.json` published by Dialogika OS
 * (`tim.dialogika.co/modules/website-editor`) and hydrates `data-cms-id`
 * sections non-destructively. If the JSON fails to load, static HTML stays intact.
 */
(function () {
  "use strict";

  var CMS_JSON_URL = "assets/data/homepage-cms.json";
  var OS_LEADS_ENDPOINT = "https://tim.dialogika.co/api/public/leads";
  var activeSiteSettings = {
    wa_number: "6285162992597",
    wa_url: "https://wa.me/6285162992597",
  };
  var selectedRegisterProgram = "";

  function escHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c] || c;
    });
  }

  function safeUrl(raw, fallback) {
    var val = String(raw || "").trim();
    if (!val) return fallback || "#";
    if (/^(https?:\/\/|mailto:|tel:|\/|#|[a-z0-9._/-]+$)/i.test(val)) return val;
    return fallback || "#";
  }

  function normalizeWaDigits(raw) {
    var digits = String(raw || "").replace(/\D/g, "");
    if (!digits) return "6285162992597";
    if (digits.indexOf("0") === 0) return "62" + digits.slice(1);
    if (digits.indexOf("8") === 0) return "62" + digits;
    return digits;
  }

  function computeInitials(name) {
    var parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "DL";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function hydrateGlobalSettings(settings) {
    if (!settings) return;
    var waDigits = normalizeWaDigits(settings.wa_number);
    var waUrl = settings.wa_url || "https://wa.me/" + waDigits;
    activeSiteSettings = Object.assign({}, settings, { wa_number: waDigits, wa_url: waUrl });

    // 1. G1-topbar (rendered inside <dialogika-header>)
    var topbar = document.querySelector('[data-cms-id="G1-topbar"]');
    if (topbar) {
      var mailLink = topbar.querySelector('a[href^="mailto:"]');
      if (mailLink && settings.email) {
        mailLink.setAttribute("href", "mailto:" + settings.email);
        var mailSpan = mailLink.querySelector("span:last-child");
        if (mailSpan) mailSpan.textContent = settings.email;
      }
      var waLink = topbar.querySelector('a[href*="wa.me"]');
      if (waLink && settings.wa_display) {
        waLink.setAttribute("href", waUrl);
        var waSpan = waLink.querySelector("span:last-child");
        if (waSpan) waSpan.textContent = settings.wa_display.replace(/-/g, " ");
      }
      var socialWrap = topbar.querySelector("[data-cms-topbar-socials]");
      if (socialWrap && Array.isArray(settings.socials)) {
        var urlByPlatform = {};
        settings.socials.forEach(function (s) {
          if (s && s.platform && s.url) urlByPlatform[s.platform] = safeUrl(s.url, "#");
        });
        var xLink = socialWrap.querySelector('a[aria-label*="Twitter"]');
        if (xLink && urlByPlatform.x) xLink.setAttribute("href", urlByPlatform.x);
        var igLink = socialWrap.querySelector('a[aria-label="Instagram"]');
        if (igLink && urlByPlatform.instagram) igLink.setAttribute("href", urlByPlatform.instagram);
        var liLink = socialWrap.querySelector('a[aria-label="LinkedIn"]');
        if (liLink && urlByPlatform.linkedin) liLink.setAttribute("href", urlByPlatform.linkedin);
      }
    }

    // 2. S2-hero floating card alumni_count
    var hero = document.querySelector('[data-cms-id="S2-hero"]');
    if (hero && settings.alumni_count) {
      var alumniFloat = hero.querySelector('[data-float="2"] .tabular-nums');
      if (alumniFloat) alumniFloat.textContent = settings.alumni_count;
    }

    // 3. S5-about 3 metric boxes (city_count badge, alumni_count, rating_score)
    var about = document.querySelector('[data-cms-id="S5-about"]');
    if (about) {
      var cityBadge = about.querySelector(".tabular-nums.leading-none");
      if (cityBadge && settings.city_count) cityBadge.textContent = settings.city_count;
      var aboutBoxes = about.querySelectorAll("[data-reveal-group] .tabular-nums");
      if (aboutBoxes[1] && settings.alumni_count) aboutBoxes[1].textContent = settings.alumni_count;
      if (aboutBoxes[2] && settings.rating_score) aboutBoxes[2].textContent = settings.rating_score;
    }

    // 4. S7-stats global metrics
    var stats = document.querySelector('[data-cms-id="S7-stats"]');
    if (stats) {
      var counters = stats.querySelectorAll("[data-count-up]");
      if (counters[0] && settings.alumni_count) counters[0].textContent = settings.alumni_count;
      if (counters[1] && settings.city_count) counters[1].textContent = settings.city_count;
      if (counters[2] && settings.rating_score) counters[2].textContent = settings.rating_score;
    }

    // 5. S9-testimonials Google Review link & rating
    var testiSec = document.querySelector('[data-cms-id="S9-testimonials"]');
    if (testiSec) {
      var reviewLink = testiSec.querySelector('a[href*="google.com/maps"]');
      if (reviewLink) {
        if (settings.google_review_url) reviewLink.setAttribute("href", safeUrl(settings.google_review_url, "#"));
        if (settings.rating_score) {
          var mobileRating = reviewLink.querySelector("span.lg\\:hidden");
          var desktopRating = reviewLink.querySelector("span.hidden.lg\\:inline");
          if (mobileRating) mobileRating.textContent = settings.rating_score;
          if (desktopRating) desktopRating.textContent = "Cek Google Review (" + settings.rating_score + ")";
        }
      }
    }

    // 6. G1-office
    var office = document.querySelector('[data-cms-id="G1-office"]');
    if (office) {
      var officeDesktopTitle = office.querySelector("h2 span.hidden.lg\\:inline");
      if (officeDesktopTitle && settings.office_title) {
        officeDesktopTitle.textContent = settings.office_title;
      }
      var iframe = office.querySelector("iframe");
      if (iframe && settings.maps_embed_url) {
        iframe.setAttribute("src", safeUrl(settings.maps_embed_url, iframe.getAttribute("src")));
      }
      var addressP = office.querySelector("p.font-body.text-body-sm.text-on-surface.lg\\:mt-0\\.5");
      if (addressP && settings.office_address) {
        addressP.textContent = settings.office_address;
      }
      var hoursP = office.querySelector("p.text-balance");
      if (hoursP && settings.open_hours) {
        hoursP.textContent = settings.open_hours;
      }
      var phoneEl = office.querySelector("p.font-body.text-body-sm.text-on-surface.mt-0\\.5");
      if (phoneEl && settings.wa_display) {
        phoneEl.textContent = settings.wa_display;
      }
      var mapsBtn = office.querySelector('a[href*="google.com/maps"]');
      if (mapsBtn && settings.maps_place_url) {
        mapsBtn.setAttribute("href", safeUrl(settings.maps_place_url, "#"));
      }
      var officeWaBtn = office.querySelector('a[href*="wa.me"]');
      if (officeWaBtn) {
        officeWaBtn.setAttribute("href", waUrl);
      }
    }

    // 7. G1-floating-social
    var floating = document.querySelector('[data-cms-id="G1-floating-social"]');
    if (floating && Array.isArray(settings.socials)) {
      var map = {};
      settings.socials.forEach(function (s) {
        if (s && s.platform) map[s.platform] = s;
      });
      var btnMap = {
        whatsapp: ".btn-wa",
        linkedin: ".btn-linkedin",
        x: ".btn-x",
        instagram: ".btn-ig",
        tiktok: ".btn-tiktok",
      };
      Object.keys(btnMap).forEach(function (key) {
        var btn = floating.querySelector(btnMap[key]);
        var entry = map[key];
        if (!btn || !entry) return;
        btn.style.display = entry.show_in_floating === false ? "none" : "";
        btn.onclick = function () {
          window.open(safeUrl(entry.url, "#"), "_blank", "noopener,noreferrer");
        };
      });
    }

    // 8. S12-footer sync email & WA
    var footer = document.querySelector('[data-cms-id="S12-footer"]');
    if (footer) {
      var footerWa = footer.querySelectorAll('a[href*="wa.me"], a[href*="6285162992597"]');
      footerWa.forEach(function (a) {
        a.setAttribute("href", waUrl);
      });
      var footerMail = footer.querySelectorAll('a[href^="mailto:"]');
      footerMail.forEach(function (a) {
        if (settings.email) a.setAttribute("href", "mailto:" + settings.email);
      });
    }
  }

  function hydratePartners(partners) {
    if (!Array.isArray(partners) || !partners.length) return;
    var section = document.querySelector('[data-cms-id="S3-partners"]');
    if (!section) return;
    var track = section.querySelector(".partner-marquee-track");
    if (!track) return;

    function buildSet(isDuplicate) {
      return (
        '<div class="flex items-center gap-3 lg:gap-5 shrink-0 pr-3 lg:pr-5"' +
        (isDuplicate ? ' aria-hidden="true"' : "") +
        ">" +
        partners
          .map(function (p) {
            return (
              '<span class="partner-logo-pill inline-flex items-center px-4 lg:px-5 py-2 lg:py-2.5 rounded-full bg-white border border-outline-variant shadow-sm hover:border-primary/40 hover:scale-105 transition-transform duration-150 shrink-0">' +
              '<img src="' +
              escHtml(safeUrl(p.logo_url, "")) +
              '" alt="' +
              (isDuplicate ? "" : escHtml(p.name)) +
              '" class="h-6 lg:h-7 w-auto object-contain opacity-100" loading="lazy" decoding="async">' +
              "</span>"
            );
          })
          .join("") +
        "</div>"
      );
    }

    // Admin only enters 1 set in OS; Set 2 is duplicated automatically for seamless marquee
    track.innerHTML = buildSet(false) + buildSet(true);
  }

  function hydratePrograms(programs) {
    if (!Array.isArray(programs) || !programs.length) return;
    var grid = document.getElementById("programGrid");
    if (!grid) return;

    grid.innerHTML = programs
      .map(function (prog) {
        var cats = Array.isArray(prog.categories) && prog.categories.length ? prog.categories : ["offline"];
        var primaryCat = cats[0];
        var featured = prog.is_featured_home ? "true" : "false";
        var hiddenCls = prog.is_featured_home ? "" : " hidden";
        var targetUrl = safeUrl(prog.target_url, "program/index.html");
        var isExternal = /^https?:\/\//i.test(targetUrl);
        return (
          '<article data-category="' +
          escHtml(primaryCat) +
          '" data-categories="' +
          escHtml(cats.join(",")) +
          '" data-featured="' +
          featured +
          '" data-reveal data-spotlight class="program-card is-revealed is-reveal-done snap-center shrink-0 w-full lg:w-auto group h-full rounded-md bg-surface border border-outline-variant overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 hover:border-secondary hover:shadow-xl active:scale-[0.99] lg:active:scale-100' +
          hiddenCls +
          '">' +
          "<div>" +
          '<div class="relative h-28 lg:h-44 overflow-hidden bg-surface-container shrink-0">' +
          '<img src="' +
          escHtml(safeUrl(prog.thumbnail_url, "assets/img/homepage/program-first-class.webp")) +
          '" alt="' +
          escHtml(prog.title) +
          '" class="w-full h-full object-cover lg:group-hover:scale-110 transition-transform duration-500" loading="lazy" decoding="async">' +
          '<div class="absolute inset-0 bg-gradient-to-t from-surface-dark/90 via-surface-dark/45 to-transparent lg:from-primary/90 lg:via-primary/40 lg:to-transparent lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300"></div>' +
          (prog.badge_text
            ? '<span class="absolute top-2 right-2 lg:top-3 lg:right-3 px-2 lg:px-3 py-0.5 lg:py-1 rounded-full bg-accent text-on-accent font-label text-label-sm shadow-sm">' +
              escHtml(prog.badge_text) +
              "</span>"
            : "") +
          '<div class="absolute bottom-2 left-2.5 right-2.5 lg:bottom-3 lg:left-3 lg:right-3 flex items-center justify-between text-on-primary lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 transition-[transform,opacity] duration-300">' +
          '<span class="inline-flex items-center gap-1 font-label text-label-sm"><span class="material-symbols-outlined text-accent text-body-sm lg:text-body-md">schedule</span><span>' +
          escHtml(prog.hover_left || "100% Praktek") +
          "</span></span>" +
          '<span class="inline-flex items-center gap-1 font-label text-label-sm"><span class="material-symbols-outlined text-accent text-body-sm lg:text-body-md">verified</span><span>' +
          escHtml(prog.hover_right || "Garansi Gratis") +
          "</span></span>" +
          "</div>" +
          "</div>" +
          '<div class="p-3.5 lg:px-6 lg:pt-6 lg:pb-4 flex flex-col gap-1 lg:gap-2">' +
          '<div class="flex items-center gap-2 text-secondary font-label text-label-sm">' +
          '<span class="material-symbols-outlined text-body-md hidden lg:inline-block">groups</span>' +
          "<span>" +
          escHtml(prog.meta_line || "Online & Offline") +
          "</span>" +
          "</div>" +
          '<h3 class="font-headline text-label-lg lg:text-headline-sm text-primary lg:group-hover:text-secondary transition-colors duration-200">' +
          escHtml(prog.title) +
          "</h3>" +
          '<p class="font-body text-label-sm lg:text-body-sm text-on-surface-variant text-pretty">' +
          escHtml(prog.short_desc) +
          "</p>" +
          "</div>" +
          "</div>" +
          '<div class="px-3.5 pb-3.5 lg:px-6 lg:pb-6 lg:pt-0">' +
          '<a href="' +
          escHtml(targetUrl) +
          '"' +
          (isExternal ? ' target="_blank" rel="noopener noreferrer"' : "") +
          ' class="w-full lg:w-auto inline-flex items-center justify-center lg:justify-start gap-1.5 lg:gap-2 px-3.5 lg:px-4 py-2 rounded-full bg-primary text-on-primary lg:bg-surface-container-low lg:text-primary lg:group-hover:bg-primary lg:group-hover:text-on-primary font-label text-label-sm lg:text-label-md transition-colors duration-200 lg:self-start cursor-pointer">' +
          "<span>" +
          escHtml(prog.cta_label || "Daftar Program") +
          "</span>" +
          '<span class="material-symbols-outlined text-body-sm lg:text-body-md lg:group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span>' +
          "</a>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    var toggleLabel = document.getElementById("toggleAllProgramsLabel");
    if (toggleLabel) {
      toggleLabel.textContent = "Tampilkan Seluruh Program (" + programs.length + ")";
    }

    if (typeof window.filterPrograms === "function") {
      window.filterPrograms("all", document.getElementById("tab-all"));
    }
  }

  function hydrateTestimonials(testimonials) {
    if (!Array.isArray(testimonials) || !testimonials.length) return;
    var grid = document.getElementById("testimonialGrid");
    if (!grid) return;

    var avatarStyles = [
      "bg-primary-container text-primary",
      "bg-secondary-container text-secondary",
      "bg-accent text-on-accent",
    ];

    grid.innerHTML = testimonials
      .slice(0, 3)
      .map(function (t, idx) {
        var initials = t.initials || computeInitials(t.alumni_name);
        var style = avatarStyles[idx % avatarStyles.length];
        return (
          '<article data-reveal data-spotlight class="motion-card-lift is-revealed is-reveal-done snap-center shrink-0 w-full lg:w-auto h-full rounded-md bg-surface border border-outline-variant p-4 lg:p-6 flex flex-col justify-between gap-4 lg:gap-5">' +
          '<p class="font-body text-body-sm lg:text-body-md text-on-surface text-pretty">“' +
          escHtml(t.quote) +
          "”</p>" +
          '<div class="flex items-center gap-2.5 lg:gap-3 pt-2.5 lg:pt-3 border-t border-outline-variant">' +
          '<div class="w-9 h-9 lg:w-10 lg:h-10 rounded-full ' +
          style +
          ' font-headline text-label-md lg:text-label-lg inline-flex items-center justify-center shrink-0">' +
          escHtml(initials) +
          "</div>" +
          "<div>" +
          '<p class="font-headline text-label-md lg:text-label-lg text-primary">' +
          escHtml(t.alumni_name) +
          "</p>" +
          '<p class="font-body text-label-sm lg:text-body-sm text-on-surface-variant">' +
          escHtml(t.program_label) +
          "</p>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function hydrateMentors(mentors) {
    if (!Array.isArray(mentors) || !mentors.length) return;
    var section = document.querySelector('[data-cms-id="S10-mentors"]');
    if (!section) return;
    var track = section.querySelector(".spotlight-track");
    if (!track) return;

    track.innerHTML = mentors
      .map(function (m, idx) {
        var slot =
          idx === 0
            ? "active"
            : idx === 1
              ? "next"
              : idx === mentors.length - 1
                ? "prev"
                : "far-next";
        var photoSrc = safeUrl(m.photo_url, "assets/img/mentor/fanny.jpg");
        var roleLabel = m.role_label || "Mentor Dialogika";
        var name = m.name || "Mentor Dialogika";
        var bio = m.short_bio || "Mentor praktisi Public Speaking & Komunikasi Dialogika.";
        var ctaLabel = m.cta_label || "Konsultasi Kelas";
        var ctaHtml = m.cta_url
          ? '<a href="' +
            escHtml(safeUrl(m.cta_url, "#")) +
            '" class="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md shadow-sm hover:bg-secondary transition-colors"><span>' +
            escHtml(ctaLabel) +
            '</span><span class="material-symbols-outlined text-body-md group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span></a>'
          : '<button type="button" onclick="openRegisterModal(\'Konsultasi Bersama ' +
            escHtml(name) +
            '\')" class="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md shadow-sm hover:bg-secondary transition-colors cursor-pointer"><span>' +
            escHtml(ctaLabel) +
            '</span><span class="material-symbols-outlined text-body-md group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span></button>';
        var locBadge = m.location_badge || "Dialogika";

        return (
          '<article data-spotlight-slide data-slot="' +
          slot +
          '" class="spotlight-slide">' +
          '<div class="spotlight-media-frame">' +
          '<img src="' +
          escHtml(photoSrc) +
          '" alt="' +
          escHtml(name + " — " + roleLabel) +
          '" class="w-full h-full object-cover object-top" loading="lazy">' +
          "</div>" +
          '<div class="spotlight-content">' +
          '<span class="spotlight-role inline-flex self-start px-3.5 py-1 rounded-full bg-primary-container/90 text-primary font-label text-label-sm uppercase tracking-wider">' +
          escHtml(roleLabel) +
          "</span>" +
          '<h3 class="spotlight-name font-headline text-headline-md lg:text-headline-lg text-primary">' +
          escHtml(name) +
          "</h3>" +
          '<p class="spotlight-bio font-body text-body-md lg:text-body-lg text-on-surface-variant leading-relaxed">' +
          escHtml(bio) +
          "</p>" +
          '<div class="spotlight-action pt-2 flex flex-wrap items-center gap-3">' +
          ctaHtml +
          '<span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant font-label text-label-sm text-secondary">' +
          '<span class="material-symbols-outlined text-body-sm">location_on</span>' +
          "<span>" +
          escHtml(locBadge) +
          "</span>" +
          "</span>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    var slider = section.querySelector("[data-spotlight-slider]");
    if (slider && typeof slider.__spotlightRefresh === "function") {
      slider.__spotlightRefresh();
    }
  }

  function wireRegisterModalIntegration() {
    var origOpen = window.openRegisterModal;
    if (typeof origOpen === "function") {
      window.openRegisterModal = function (program) {
        selectedRegisterProgram = String(program || "").trim();
        return origOpen(program);
      };
    }

    window.submitRegister = function (e) {
      e.preventDefault();
      var form = document.getElementById("registerForm");
      var success = document.getElementById("modalSuccess");
      var nameInput = document.getElementById("regName");
      var waInput = document.getElementById("regWa");
      var cityInput = document.getElementById("regCity");
      var submitBtn = form ? form.querySelector('button[type="submit"]') : null;

      var payload = {
        name: nameInput ? nameInput.value.trim() : "",
        whatsapp: waInput ? waInput.value.trim() : "",
        city: cityInput ? cityInput.value.trim() : "",
        program: selectedRegisterProgram || "Public Speaking",
        source: "Website Homepage",
        page_url: window.location.href,
      };

      var fallbackWaUrl =
        "https://wa.me/" +
        normalizeWaDigits(activeSiteSettings.wa_number) +
        "?text=" +
        encodeURIComponent(
          "Halo Admin Dialogika! Saya " +
            payload.name +
            " dari " +
            payload.city +
            ". Saya ingin mendaftar / konsultasi program " +
            payload.program +
            ".",
        );

      var originalBtnText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Mengirim...";
      }

      fetch(OS_LEADS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then(function (res) {
          return res.ok ? res.json() : Promise.reject(new Error("OS unavailable"));
        })
        .then(function (data) {
          if (form) form.classList.add("hidden");
          if (success) success.classList.remove("hidden");
          var targetWa = data && data.waUrl ? data.waUrl : fallbackWaUrl;
          window.open(targetWa, "_blank", "noopener,noreferrer");
        })
        .catch(function () {
          // Graceful fallback: even if OS is in maintenance, never lose the lead
          if (form) form.classList.add("hidden");
          if (success) success.classList.remove("hidden");
          window.open(fallbackWaUrl, "_blank", "noopener,noreferrer");
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText || "Kirim & Gabung Grup";
          }
        });
    };
  }

  function applyCmsPayload(cms) {
    if (!cms || typeof cms !== "object") return;
    hydrateGlobalSettings(cms.site_settings);
    hydratePartners(cms.partners);
    hydratePrograms(cms.programs);
    hydrateTestimonials(cms.testimonials);
    hydrateMentors(cms.mentors);
  }

  var ALLOWED_PREVIEW_ORIGINS = {
    "https://tim.dialogika.co": true,
    "https://www.dialogika.co": true,
    "https://dialogika.co": true,
    "http://localhost:3000": true,
    "http://127.0.0.1:3000": true,
  };

  function getPreviewSectionId() {
    try {
      var params = new URLSearchParams(window.location.search);
      var raw = (params.get("cmsPreview") || "").trim();
      if (!raw || !/^[A-Za-z0-9_-]{2,40}$/.test(raw)) return "";
      return raw;
    } catch (_) {
      return "";
    }
  }

  function initIsolatedSectionPreview(sectionId) {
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

    function postPreviewMessage(payload) {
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
        postPreviewMessage({
          type: "dialogika-cms-preview:height",
          sectionId: sectionId,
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

    function mountTarget() {
      var found = document.querySelector('[data-cms-id="' + sectionId + '"]');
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
      postPreviewMessage({ type: "dialogika-cms-preview:ready", sectionId: sectionId });
      return true;
    }

    if (!mountTarget()) {
      var attempts = 0;
      var retry = setInterval(function () {
        attempts += 1;
        if (mountTarget() || attempts >= 25) {
          clearInterval(retry);
        }
      }, 120);
    }

    window.addEventListener("message", function (event) {
      if (!event || !event.data || event.data.type !== "dialogika-cms-preview:update") return;
      if (event.origin && !ALLOWED_PREVIEW_ORIGINS[event.origin]) return;
      if (event.data.cms && typeof event.data.cms === "object") {
        applyCmsPayload(event.data.cms);
        if (targetEl) {
          revealInside(targetEl);
          setTimeout(measureAndNotify, 80);
        }
      }
    });

    return {
      afterHydrate: function () {
        if (!targetEl) mountTarget();
        if (targetEl) {
          revealInside(targetEl);
          setTimeout(measureAndNotify, 80);
        }
      },
    };
  }

  function bootstrap() {
    wireRegisterModalIntegration();

    var previewSectionId = getPreviewSectionId();
    var previewController = previewSectionId ? initIsolatedSectionPreview(previewSectionId) : null;

    fetch(CMS_JSON_URL, { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("CMS JSON not found");
        return res.json();
      })
      .then(function (cms) {
        applyCmsPayload(cms);
        if (previewController) previewController.afterHydrate();
      })
      .catch(function () {
        // Silent fallback: keep static HTML untouched
        if (previewController) previewController.afterHydrate();
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
