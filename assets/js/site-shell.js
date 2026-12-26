(function () {
  "use strict";

  var WA_CONSULT_URL = "https://wa.me/6285162992597";

  function normalizeBase(attrBase) {
    if (attrBase === null || attrBase === undefined) return ".";
    var trimmed = attrBase.trim();
    if (!trimmed) return ".";
    if (trimmed === "/") return "";
    return trimmed.replace(/\/+$/, "");
  }

  function handleRegisterCta() {
    if (typeof window.openRegisterModal === "function") {
      window.openRegisterModal("Konsultasi Program Dialogika");
      return;
    }
    var win = window.open(WA_CONSULT_URL, "_blank", "noopener,noreferrer");
    if (!win) {
      window.location.href = WA_CONSULT_URL;
    }
  }

  function toggleMobileDrawer(forceOpen) {
    var drawer = document.getElementById("mobileDrawer");
    if (!drawer) return;

    var shouldOpen =
      typeof forceOpen === "boolean"
        ? forceOpen
        : drawer.classList.contains("hidden");

    drawer.classList.toggle("hidden", !shouldOpen);
    document.body.style.overflow = shouldOpen ? "hidden" : "";

    var openButtons = document.querySelectorAll("[data-dialogika-drawer-open]");
    openButtons.forEach(function (btn) {
      btn.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
    });
  }

  var globalKeydownBound = false;
  function bindDrawerEscapeKey() {
    if (globalKeydownBound) return;
    globalKeydownBound = true;
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var drawer = document.getElementById("mobileDrawer");
        if (drawer && !drawer.classList.contains("hidden")) {
          toggleMobileDrawer(false);
        }
      }
    });
  }

  class DialogikaHeader extends HTMLElement {
    connectedCallback() {
      var base = normalizeBase(this.getAttribute("base"));
      var isRoot = base === ".";
      var homeHref = base + "/index.html";
      var logoSrc = base + "/assets/img/logo.webp";
      var aboutHref = isRoot ? "#about" : homeHref + "#about";
      var whyUsHref = isRoot ? "#why-us-pillars" : homeHref + "#why-us-pillars";

      this.innerHTML = `
    <!-- [G1-topbar | Biru: Global] TOP BAR -->
    <div data-cms-id="G1-topbar" data-cms-type="global" class="bg-primary text-on-primary border-b border-on-primary/10">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-1.5 lg:py-2 flex items-center justify-between gap-2 lg:gap-4 font-body text-label-sm lg:text-body-sm">
        <div class="flex items-center justify-between lg:justify-start w-full lg:w-auto gap-2 lg:gap-6">
          <a href="mailto:admin@dialogika.co"
            class="inline-flex items-center gap-1 lg:gap-1.5 text-primary-container hover:text-accent transition-colors">
            <span class="material-symbols-outlined text-body-sm lg:text-body-md">mail</span>
            <span>admin@dialogika.co</span>
          </a>
          <a href="https://wa.me/6285162992597" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1 lg:gap-1.5 text-primary-container hover:text-accent transition-colors">
            <span class="material-symbols-outlined text-body-sm lg:text-body-md">call</span>
            <span>+62 851-6299-2597</span>
          </a>
        </div>
        <div class="hidden lg:flex items-center gap-4 font-label text-label-sm text-primary-container">
          <a href="https://instagram.com/dialogika.co" target="_blank" rel="noopener noreferrer"
            class="hover:text-accent transition-colors">Instagram</a>
          <a href="https://wa.me/6285162992597" target="_blank" rel="noopener noreferrer"
            class="hover:text-accent transition-colors">WhatsApp</a>
          <a href="https://linkedin.com/company/dialogika" target="_blank" rel="noopener noreferrer"
            class="hover:text-accent transition-colors">LinkedIn</a>
        </div>
      </div>
    </div>

    <!-- [S1-navbar | Abu-abu: Static] HEADER / NAVBAR -->
    <header data-cms-id="S1-navbar" data-cms-type="static" class="sticky top-0 z-40 bg-surface border-b border-outline-variant shadow-sm">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 lg:py-3.5 flex items-center justify-between gap-3 lg:gap-6">
        <a href="${homeHref}" class="inline-flex items-center shrink-0" aria-label="Dialogika Home">
          <img src="${logoSrc}" alt="Dialogika" class="h-6 lg:h-7 w-auto object-contain">
        </a>

        <nav class="hidden lg:flex items-center gap-7 font-label text-label-lg text-on-surface"
          aria-label="Navigasi Utama">
          <a href="${homeHref}" class="text-primary font-semibold hover:text-secondary transition-colors">Home</a>
          <div class="relative group">
            <button type="button"
              class="inline-flex items-center gap-1 hover:text-secondary transition-colors cursor-pointer">
              <span>Program</span>
              <span class="material-symbols-outlined text-body-md">expand_more</span>
            </button>
            <div
              class="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity duration-150 absolute left-0 top-full pt-3 w-72 z-50">
              <div
                class="bg-surface text-on-surface rounded-md shadow-xl border border-outline-variant p-3 flex flex-col gap-1">
                <span
                  class="px-3 pt-1 pb-1 font-label text-label-sm uppercase tracking-wider text-secondary">Online</span>
                <a href="${base}/program/basic-play.html"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">Basic
                  Play</a>
                <a href="${base}/program/basic-class.html"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface flex items-center justify-between">
                  <span>Basic Class</span>
                  <span class="px-2 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">Best
                    Buy</span>
                </a>
                <a href="${base}/program/kids-play.html"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">Kids
                  Play</a>
                <a href="${base}/program/kids-class.html"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface flex items-center justify-between">
                  <span>Kids Class</span>
                  <span class="px-2 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">Best
                    Buy</span>
                </a>
                <span
                  class="px-3 pt-2 pb-1 font-label text-label-sm uppercase tracking-wider text-secondary border-t border-outline-variant mt-1">Offline</span>
                <a href="${base}/program/first-class.html"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface flex items-center justify-between">
                  <span>First Class</span>
                  <span
                    class="px-2 py-0.5 rounded-full bg-primary-container text-primary font-label text-label-sm">Best
                    Buy</span>
                </a>
                <a href="${base}/program/first-lite.html"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">First
                  Lite</a>
                <a href="${base}/program/first-kids.html"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">First
                  Kids</a>
                <a href="${base}/program/first-private.html"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">First
                  Private</a>
                <div class="px-3 pt-2 pb-1 border-t border-outline-variant mt-1 flex flex-col gap-1">
                  <span class="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Area</span>
                  <div class="flex flex-wrap gap-1 font-body text-label-sm">
                    <a href="${base}/program/index-jogja.html"
                      class="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-secondary">Yogyakarta</a>
                    <a href="${base}/program/index-tangsel.html"
                      class="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-secondary">Bintaro</a>
                    <a href="${base}/program/index-solo.html"
                      class="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-secondary">Solo</a>
                    <!-- TODO: verifikasi label Pontianak vs index-banjarbaru.html ke Kak Ron -->
                    <a href="${base}/program/index-banjarbaru.html"
                      class="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-secondary">Pontianak</a>
                    <a href="${base}/program/index-surabaya.html"
                      class="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-secondary">Surabaya</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <a href="https://www.dialogika.co/sertifikasi/" class="hover:text-secondary transition-colors">Sertifikasi</a>
          <a href="https://www.dialogika.co/corporate/"
            class="hover:text-secondary transition-colors">Corporate</a>
          <div class="relative group">
            <button type="button"
              class="inline-flex items-center gap-1 hover:text-secondary transition-colors cursor-pointer">
              <span>More</span>
              <span class="material-symbols-outlined text-body-md">expand_more</span>
            </button>
            <div
              class="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity duration-150 absolute left-0 top-full pt-3 w-48 z-50">
              <div
                class="bg-surface text-on-surface rounded-md shadow-xl border border-outline-variant p-2 flex flex-col gap-1">
                <a href="${aboutHref}"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">About
                  Us</a>
                <a href="#mentors"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">Mentor</a>
                <a href="#faq"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">F.A.Q</a>
                <a href="https://www.dialogika.co/blog/index.html" target="_blank" rel="noopener noreferrer"
                  class="px-3 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">Event
                  &amp; Blog</a>
              </div>
            </div>
          </div>
        </nav>

        <div class="flex items-center gap-2 lg:gap-3 shrink-0">
          <button type="button" data-dialogika-cta data-component-id="btn-primary-pill"
            data-component-type="button" data-component-variant="primary"
            class="px-4 lg:px-5 py-2 lg:py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md lg:text-label-lg shadow-sm hover:bg-secondary transition-colors cursor-pointer">
            <span class="lg:hidden" data-design-text-token="label-md">Daftar</span>
            <span class="hidden lg:inline" data-design-text-token="label-lg">Daftar Sekarang</span>
          </button>
          <button type="button" data-dialogika-drawer-open aria-label="Buka menu navigasi"
            aria-controls="mobileDrawer" aria-expanded="false"
            class="lg:hidden w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant text-primary inline-flex items-center justify-center hover:bg-surface-container-high transition-colors cursor-pointer">
            <span class="material-symbols-outlined text-body-lg">menu</span>
          </button>
        </div>
      </div>
    </header>

    <!-- [S1-mobile-drawer | Abu-abu: Static] MOBILE NAVIGATION DRAWER -->
    <div id="mobileDrawer" data-cms-id="S1-mobile-drawer" data-cms-type="static" class="hidden fixed inset-0 z-50 bg-surface-dark/70 flex justify-end" role="dialog"
      aria-modal="true" aria-label="Menu Navigasi">
      <div class="bg-surface text-on-surface w-72 h-full p-5 shadow-2xl flex flex-col justify-between gap-4 overflow-y-auto">
        <div class="flex flex-col gap-3">
          <div class="flex items-center justify-between pb-3 border-b border-outline-variant">
            <img src="${logoSrc}" alt="Dialogika" class="h-5 w-auto object-contain">
            <button type="button" data-dialogika-drawer-close aria-label="Tutup menu navigasi"
              class="w-8 h-8 rounded-full bg-surface-container-low text-primary inline-flex items-center justify-center cursor-pointer">
              <span class="material-symbols-outlined text-body-lg">close</span>
            </button>
          </div>

          <nav class="flex flex-col gap-1 font-label text-label-lg text-primary" aria-label="Navigasi Mobile">
            <a href="${homeHref}" data-dialogika-drawer-link
              class="px-3 py-2 rounded-sm hover:bg-surface-container-low font-semibold">Home</a>

            <!-- Program Accordion -->
            <details class="group rounded-sm">
              <summary
                class="px-3 py-2 rounded-sm hover:bg-surface-container-low flex items-center justify-between cursor-pointer list-none">
                <span>Program</span>
                <span
                  class="material-symbols-outlined text-body-md text-secondary transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div class="pl-3 pr-1 py-1.5 flex flex-col gap-1 border-l-2 border-outline-variant ml-3 mt-1">
                <span class="px-2 py-0.5 font-label text-label-sm uppercase tracking-wider text-secondary">Online</span>
                <a href="${base}/program/basic-play.html" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">Basic
                  Play</a>
                <a href="${base}/program/basic-class.html" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface flex items-center justify-between gap-2">
                  <span>Basic Class</span>
                  <span class="px-2 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">Best Buy</span>
                </a>
                <a href="${base}/program/kids-play.html" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">Kids
                  Play</a>
                <a href="${base}/program/kids-class.html" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface flex items-center justify-between gap-2">
                  <span>Kids Class</span>
                  <span class="px-2 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">Best Buy</span>
                </a>

                <span
                  class="px-2 pt-2 pb-0.5 font-label text-label-sm uppercase tracking-wider text-secondary border-t border-outline-variant mt-1">Offline</span>
                <a href="${base}/program/first-class.html" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface flex items-center justify-between gap-2">
                  <span>First Class</span>
                  <span
                    class="px-2 py-0.5 rounded-full bg-primary-container text-primary font-label text-label-sm">Best
                    Buy</span>
                </a>
                <a href="${base}/program/first-lite.html" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">First
                  Lite</a>
                <a href="${base}/program/first-kids.html" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">First
                  Kids</a>
                <a href="${base}/program/first-private.html" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low font-body text-body-sm text-on-surface">First
                  Private</a>
                <div class="px-2 pt-1.5 border-t border-outline-variant mt-1 flex flex-col gap-1">
                  <span class="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Area</span>
                  <div class="flex flex-wrap gap-1 font-body text-label-sm">
                    <a href="${base}/program/index-jogja.html" data-dialogika-drawer-link
                      class="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-secondary">Yogyakarta</a>
                    <a href="${base}/program/index-tangsel.html" data-dialogika-drawer-link
                      class="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-secondary">Bintaro</a>
                    <a href="${base}/program/index-solo.html" data-dialogika-drawer-link
                      class="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-secondary">Solo</a>
                    <!-- TODO: verifikasi label Pontianak vs index-banjarbaru.html ke Kak Ron -->
                    <a href="${base}/program/index-banjarbaru.html" data-dialogika-drawer-link
                      class="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-secondary">Pontianak</a>
                    <a href="${base}/program/index-surabaya.html" data-dialogika-drawer-link
                      class="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-secondary">Surabaya</a>
                  </div>
                </div>
              </div>
            </details>

            <a href="https://www.dialogika.co/sertifikasi/" data-dialogika-drawer-link
              class="px-3 py-2 rounded-sm hover:bg-surface-container-low">Sertifikasi</a>
            <a href="https://www.dialogika.co/corporate/" data-dialogika-drawer-link
              class="px-3 py-2 rounded-sm hover:bg-surface-container-low">Corporate</a>

            <!-- More Accordion -->
            <details class="group rounded-sm">
              <summary
                class="px-3 py-2 rounded-sm hover:bg-surface-container-low flex items-center justify-between cursor-pointer list-none">
                <span>More</span>
                <span
                  class="material-symbols-outlined text-body-md text-secondary transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div
                class="pl-3 pr-1 py-1 flex flex-col gap-1 border-l-2 border-outline-variant ml-3 mt-1 font-body text-body-sm text-on-surface">
                <a href="${aboutHref}" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low">About Us</a>
                <a href="${whyUsHref}" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low">Why Us</a>
                <a href="#mentors" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low">Mentor</a>
                <a href="#faq" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low">F.A.Q</a>
                <a href="#lokasi-kantor" data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low">Lokasi Sleman</a>
                <a href="https://www.dialogika.co/blog/index.html" target="_blank" rel="noopener noreferrer"
                  data-dialogika-drawer-link
                  class="px-2 py-1.5 rounded-sm hover:bg-surface-container-low">Event &amp; Blog</a>
              </div>
            </details>
          </nav>
        </div>
        <button type="button" data-dialogika-cta data-dialogika-drawer-cta
          class="w-full py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shrink-0 cursor-pointer">
          Daftar Sekarang
        </button>
      </div>
    </div>
      `;

      var openBtn = this.querySelector("[data-dialogika-drawer-open]");
      if (openBtn) {
        openBtn.addEventListener("click", function () {
          toggleMobileDrawer(true);
        });
      }

      var closeBtn = this.querySelector("[data-dialogika-drawer-close]");
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          toggleMobileDrawer(false);
        });
      }

      var drawer = this.querySelector("#mobileDrawer");
      if (drawer) {
        drawer.addEventListener("click", function (e) {
          if (e.target === drawer) {
            toggleMobileDrawer(false);
          }
        });
      }

      var drawerLinks = this.querySelectorAll("[data-dialogika-drawer-link]");
      drawerLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          toggleMobileDrawer(false);
        });
      });

      var ctaButtons = this.querySelectorAll("[data-dialogika-cta]");
      ctaButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (btn.hasAttribute("data-dialogika-drawer-cta")) {
            toggleMobileDrawer(false);
          }
          handleRegisterCta();
        });
      });

      bindDrawerEscapeKey();
    }
  }

  function initLegacyFooter() {
    var footer = document.getElementById("footer");
    if (!footer || footer.dataset.collapseBound === "1") return;
    footer.dataset.collapseBound = "1";

    footer.querySelectorAll('[data-bs-toggle="collapse"]').forEach(function (toggle) {
      var selector =
        toggle.getAttribute("data-bs-target") || toggle.getAttribute("href");
      var target = selector && selector.charAt(0) === "#" ? footer.querySelector(selector) : null;
      if (target) {
        toggle.setAttribute(
          "aria-expanded",
          target.classList.contains("show") ? "true" : "false"
        );
      }

      toggle.addEventListener("click", function (e) {
        e.preventDefault();
        var sel =
          toggle.getAttribute("data-bs-target") || toggle.getAttribute("href");
        var el = sel && sel.charAt(0) === "#" ? footer.querySelector(sel) : null;
        if (el) {
          var isShown = el.classList.toggle("show");
          toggle.setAttribute("aria-expanded", isShown ? "true" : "false");
        }
      });
    });
  }

  if (!customElements.get("dialogika-header")) {
    customElements.define("dialogika-header", DialogikaHeader);
  }

  window.toggleMobileDrawer = toggleMobileDrawer;
  window.initLegacyFooter = initLegacyFooter;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLegacyFooter);
  } else {
    initLegacyFooter();
  }
  window.addEventListener("load", initLegacyFooter);
})();
