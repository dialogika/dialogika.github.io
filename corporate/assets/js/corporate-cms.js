/**
 * Dialogika Corporate Website CMS Hydrator
 * - Hydrates corporate/index.html & corporate/high-impact-presentation.html from assets/data/corporate-cms.json
 * - Syncs partner logo marquee from shared ../assets/data/homepage-cms.json (single source of truth)
 */
(function () {
  "use strict";

  function esc(val) {
    return String(val == null ? "" : val).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c] || c;
    });
  }

  function resolveAsset(raw) {
    var val = String(raw || "").trim();
    if (!val) return "";
    if (/^(https?:\/\/|\/|data:|\.\.\/)/i.test(val)) return val;
    return "../" + val.replace(/^\/+/, "");
  }

  function buildWaUrl(waNumber, text) {
    var digits = String(waNumber || "6285780007799").replace(/\D/g, "") || "6285780007799";
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(text || "Halo Admin Dialogika, saya ingin konsultasi Corporate Training.");
  }

  function hydrateSharedPartners(partners) {
    var track = document.getElementById("corp-partner-track");
    if (!track || !Array.isArray(partners) || !partners.length) return;
    var active = partners.filter(function (p) {
      return p && p.is_active !== false && p.logo_url;
    });
    if (!active.length) return;

    function buildSet(isDuplicate) {
      return (
        '<div class="flex items-center gap-4 lg:gap-5 shrink-0 pr-4 lg:pr-5"' +
        (isDuplicate ? ' aria-hidden="true"' : "") +
        ">" +
        active
          .map(function (p) {
            return (
              '<span class="inline-flex items-center px-4 lg:px-5 py-2 lg:py-2.5 rounded-full bg-white border border-outline-variant shadow-sm shrink-0">' +
              '<img src="' +
              esc(resolveAsset(p.logo_url)) +
              '" alt="' +
              (isDuplicate ? "" : esc(p.name || "")) +
              '" class="h-6 lg:h-7 w-auto object-contain" loading="lazy" decoding="async">' +
              "</span>"
            );
          })
          .join("") +
        "</div>"
      );
    }

    track.innerHTML = buildSet(false) + buildSet(true);
  }

  function bindCategoryTabs() {
    var tabs = document.querySelectorAll(".corp-tab");
    var cards = document.querySelectorAll(".corp-card");
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.onclick = function () {
        var filter = tab.getAttribute("data-filter") || "all";
        tabs.forEach(function (t) {
          t.classList.remove("bg-primary", "text-on-primary");
          t.classList.add("bg-surface", "text-on-surface-variant", "border", "border-outline-variant");
        });
        tab.classList.remove("bg-surface", "text-on-surface-variant", "border", "border-outline-variant");
        tab.classList.add("bg-primary", "text-on-primary");

        document.querySelectorAll(".corp-card").forEach(function (card) {
          if (filter === "all" || card.getAttribute("data-category") === filter) {
            card.removeAttribute("hidden");
          } else {
            card.setAttribute("hidden", "");
          }
        });
      };
    });
  }

  function hydrateCorporateIndex(cms) {
    if (!cms || typeof cms !== "object") return;

    if (cms.hero) {
      var h = cms.hero;
      var badgeEl = document.getElementById("corp-hero-badge");
      if (badgeEl && h.badge) badgeEl.textContent = h.badge;
      var titleEl = document.getElementById("corp-hero-title");
      if (titleEl && h.title_prefix) {
        titleEl.innerHTML =
          esc(h.title_prefix) + ' <span class="text-accent italic">' + esc(h.title_accent || "") + "</span>";
      }
      var subEl = document.getElementById("corp-hero-subtitle");
      if (subEl && h.subtitle) subEl.textContent = h.subtitle;
      var imgEl = document.getElementById("corp-hero-img");
      if (imgEl && h.hero_image) imgEl.setAttribute("src", resolveAsset(h.hero_image));
    }

    if (cms.about) {
      var aTitle = document.getElementById("corp-about-title");
      if (aTitle && cms.about.title) aTitle.textContent = cms.about.title;
      var aDesc = document.getElementById("corp-about-desc");
      if (aDesc && cms.about.description) aDesc.textContent = cms.about.description;
    }

    var grid = document.getElementById("corp-modules-grid");
    if (grid && Array.isArray(cms.programs) && cms.programs.length) {
      var activePrograms = cms.programs.filter(function (p) {
        return p && p.is_active !== false;
      });
      grid.innerHTML = activePrograms
        .map(function (prog) {
          var detailHref = prog.detail_url || "high-impact-presentation.html?slug=" + encodeURIComponent(prog.slug || prog.id);
          return (
            '<article data-category="' +
            esc(prog.category || "leadership") +
            '" class="corp-card bg-surface rounded-md border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm hover:shadow-md transition-shadow duration-surface-enter">' +
            '<div class="flex flex-col gap-gutter-sm">' +
            '<div class="flex items-center justify-between gap-gutter-sm">' +
            '<span class="font-label text-label-sm text-secondary">' +
            esc(prog.category_label || "Corporate Training") +
            "</span>" +
            (prog.badge
              ? '<span class="px-3 py-1 rounded-full bg-accent text-on-accent font-label text-label-sm">' +
                esc(prog.badge) +
                "</span>"
              : "") +
            "</div>" +
            '<h3 class="font-headline text-title-lg text-on-surface">' +
            esc(prog.title) +
            "</h3>" +
            '<p class="font-body text-body-md text-on-surface-variant">' +
            esc(prog.short_desc) +
            "</p>" +
            "</div>" +
            '<div class="flex items-center gap-2 pt-1">' +
            '<a href="' +
            esc(detailHref) +
            '" class="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-b from-royal-blue to-primary text-on-primary font-headline text-label-lg shadow-sm hover:from-primary hover:to-royal-blue transition-transform duration-state-change hover:-translate-y-0.5">' +
            "<span>Lihat Detail</span>" +
            '<span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>' +
            "</a>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
      bindCategoryTabs();
    }

    var trainersGrid = document.getElementById("corp-trainers-grid");
    if (trainersGrid && Array.isArray(cms.trainers) && cms.trainers.length) {
      trainersGrid.innerHTML = cms.trainers
        .map(function (t) {
          return (
            '<article class="bg-surface rounded-md border border-outline-variant overflow-hidden shadow-sm flex flex-col">' +
            '<img src="' +
            esc(resolveAsset(t.photo_url)) +
            '" alt="' +
            esc(t.name) +
            '" class="w-full h-64 object-cover object-top" loading="lazy">' +
            '<div class="p-gutter-lg flex flex-col gap-gutter-xs">' +
            '<span class="font-label text-label-sm text-secondary">' +
            esc(t.role) +
            "</span>" +
            '<h3 class="font-headline text-title-lg text-on-surface">' +
            esc(t.name) +
            "</h3>" +
            '<p class="font-body text-body-md text-on-surface-variant">' +
            esc(t.bio) +
            "</p>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    var testiGrid = document.getElementById("corp-testimonials-grid");
    if (testiGrid && Array.isArray(cms.testimonials) && cms.testimonials.length) {
      testiGrid.innerHTML = cms.testimonials
        .map(function (t) {
          return (
            '<article class="bg-surface rounded-md border border-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">' +
            '<p class="font-body text-body-md text-on-surface-variant text-pretty">“' +
            esc(t.quote) +
            '”</p>' +
            '<div class="flex items-center gap-gutter-md pt-gutter-xs border-t border-outline-variant">' +
            '<div class="w-10 h-10 rounded-full bg-primary-container text-primary font-headline text-label-lg flex items-center justify-center shrink-0">' +
            esc(t.initials || "DL") +
            "</div>" +
            "<div>" +
            '<p class="font-headline text-title-md text-on-surface">' +
            esc(t.name) +
            "</p>" +
            '<p class="font-label text-label-sm text-on-surface-variant">' +
            esc(t.role) +
            "</p>" +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    if (cms.cta) {
      var ctaTitle = document.getElementById("corp-cta-title");
      if (ctaTitle && cms.cta.title) ctaTitle.textContent = cms.cta.title;
      var ctaDesc = document.getElementById("corp-cta-desc");
      if (ctaDesc && cms.cta.description) ctaDesc.textContent = cms.cta.description;
      var ctaBtn = document.getElementById("corp-cta-btn");
      if (ctaBtn) {
        ctaBtn.setAttribute("href", buildWaUrl(cms.cta.wa_number, cms.cta.wa_text));
        var label = ctaBtn.querySelector("span:last-child");
        if (label && cms.cta.button_label) label.textContent = cms.cta.button_label;
      }
    }

    var faqList = document.getElementById("corp-faq-list");
    if (faqList && Array.isArray(cms.faqs) && cms.faqs.length) {
      faqList.innerHTML = cms.faqs
        .map(function (f, idx) {
          return (
            '<details name="corp-faq" class="group bg-surface rounded-md border border-outline-variant p-gutter-md shadow-sm"' +
            (idx === 0 ? " open" : "") +
            ">" +
            '<summary class="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-headline text-title-md text-on-surface">' +
            "<span>" +
            esc(f.question) +
            "</span>" +
            '<span class="material-symbols-outlined text-primary transition-transform duration-state-change group-open:rotate-180" aria-hidden="true">expand_more</span>' +
            "</summary>" +
            '<div class="pt-gutter-md mt-gutter-md border-t border-outline-variant">' +
            '<p class="font-body text-body-md text-on-surface-variant">' +
            esc(f.answer) +
            "</p>" +
            "</div>" +
            "</details>"
          );
        })
        .join("");
    }
  }

  function hydrateCorporateDetail(cms) {
    var detailRoot = document.getElementById("corp-detail-page");
    if (!detailRoot || !cms || !Array.isArray(cms.programs)) return;

    var params = new URLSearchParams(window.location.search);
    var slug = params.get("slug") || "high-impact-presentation";
    var prog =
      cms.programs.find(function (p) {
        return p.slug === slug || p.id === slug;
      }) || cms.programs[cms.programs.length - 1];
    if (!prog) return;

    document.title = prog.title + " | Corporate Training Dialogika";
    var crumb = document.getElementById("detail-breadcrumb-title");
    if (crumb) crumb.textContent = prog.title;
    var titleEl = document.getElementById("detail-hero-title");
    if (titleEl) {
      var words = String(prog.title || "").split(" ");
      if (words.length > 1) {
        var last = words.pop();
        titleEl.innerHTML = esc(words.join(" ")) + ' <span class="text-accent italic">' + esc(last) + "</span>";
      } else {
        titleEl.textContent = prog.title;
      }
    }
    var descEl = document.getElementById("detail-hero-desc");
    if (descEl && prog.short_desc) descEl.textContent = prog.short_desc;
    var heroImg = document.getElementById("detail-hero-img");
    if (heroImg && prog.hero_image) heroImg.setAttribute("src", resolveAsset(prog.hero_image));

    var ihPrice = document.getElementById("detail-inhouse-price");
    if (ihPrice && prog.inhouse_price) ihPrice.textContent = prog.inhouse_price;
    var ihOrig = document.getElementById("detail-inhouse-original");
    if (ihOrig && prog.inhouse_original) ihOrig.textContent = prog.inhouse_original;
    var ihPax = document.getElementById("detail-inhouse-pax");
    if (ihPax && prog.inhouse_pax) ihPax.textContent = prog.inhouse_pax;
    var ihDur = document.getElementById("detail-inhouse-duration");
    if (ihDur && prog.inhouse_duration) ihDur.textContent = prog.inhouse_duration;

    var semPrice = document.getElementById("detail-seminar-price");
    if (semPrice && prog.seminar_price) semPrice.textContent = prog.seminar_price;
    var semOrig = document.getElementById("detail-seminar-original");
    if (semOrig && prog.seminar_original) semOrig.textContent = prog.seminar_original;
    var semPax = document.getElementById("detail-seminar-pax");
    if (semPax && prog.seminar_pax) semPax.textContent = prog.seminar_pax;
    var semDur = document.getElementById("detail-seminar-duration");
    if (semDur && prog.seminar_duration) semDur.textContent = prog.seminar_duration;

    var waNum = (cms.cta && cms.cta.wa_number) || "6285780007799";
    var inhouseWa = buildWaUrl(waNum, "Halo Admin Dialogika, saya tertarik paket In-House Training: " + prog.title);
    var seminarWa = buildWaUrl(waNum, "Halo Admin Dialogika, saya tertarik paket Seminar: " + prog.title);
    document.querySelectorAll("[data-wa-inhouse]").forEach(function (el) {
      el.setAttribute("href", inhouseWa);
    });
    document.querySelectorAll("[data-wa-seminar]").forEach(function (el) {
      el.setAttribute("href", seminarWa);
    });
  }

  bindCategoryTabs();

  // Sync shared partners from homepage-cms.json
  fetch("../assets/data/homepage-cms.json", { cache: "no-store" })
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .then(function (homeData) {
      if (homeData && Array.isArray(homeData.partners)) {
        hydrateSharedPartners(homeData.partners);
      }
    })
    .catch(function () {});

  window.__dialogikaCmsPreviewApply = function (corpData) {
    if (!corpData || typeof corpData !== "object") return;
    hydrateCorporateIndex(corpData);
    hydrateCorporateDetail(corpData);
  };

  // Hydrate corporate CMS data
  fetch("assets/data/corporate-cms.json", { cache: "no-store" })
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .then(function (corpData) {
      if (!corpData) return;
      hydrateCorporateIndex(corpData);
      hydrateCorporateDetail(corpData);
      if (typeof window.__dialogikaCmsPreviewRefresh === "function") {
        window.__dialogikaCmsPreviewRefresh();
      }
    })
    .catch(function () {});
})();
