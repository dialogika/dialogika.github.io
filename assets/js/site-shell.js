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
    <div data-cms-id="G1-topbar" data-cms-type="global" class="bg-surface text-on-surface border-b border-outline-variant">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2 flex items-center justify-between gap-2 lg:gap-4 font-body text-label-sm lg:text-body-sm">
        <div data-cms-topbar-contacts class="flex items-center justify-between lg:justify-start w-full lg:w-auto gap-3 lg:gap-6">
          <a href="mailto:admin@dialogika.co"
            class="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors">
            <span class="material-symbols-outlined text-primary text-body-md">mail</span>
            <span>admin@dialogika.co</span>
          </a>
          <a href="https://wa.me/6285162992597" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors">
            <span class="material-symbols-outlined text-primary text-body-md">smartphone</span>
            <span>+62 851 6299 2597</span>
          </a>
        </div>
        <div data-cms-topbar-socials class="hidden lg:flex items-center gap-4 text-primary">
          <a href="https://x.com/dialogika_co" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X"
            class="inline-flex items-center justify-center hover:text-secondary transition-colors">
            <svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.15 4.9a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.58 8.58 0 0 1 2 19.54a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6z"/></svg>
          </a>
          <a href="https://facebook.com/dialogika.co" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
            class="inline-flex items-center justify-center hover:text-secondary transition-colors">
            <svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>
          </a>
          <a href="https://instagram.com/dialogika.co" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
            class="inline-flex items-center justify-center hover:text-secondary transition-colors">
            <svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zm8.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>
          </a>
          <a href="https://linkedin.com/company/dialogika" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
            class="inline-flex items-center justify-center hover:text-secondary transition-colors">
            <svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
          </a>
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

  var motionInitialized = false;

  function parseCountText(raw) {
    var text = (raw || "").trim();
    var match = text.match(/^([^\d]*?)(\d[\d.,]*)(.*)$/);
    if (!match) return null;

    var prefix = match[1];
    var numStr = match[2];
    var suffix = match[3];
    var decimals = 0;
    var thousandsSep = "";
    var decimalSep = ".";
    var normalized = numStr;

    var hasComma = numStr.indexOf(",") !== -1;
    var hasDot = numStr.indexOf(".") !== -1;

    if (hasComma && hasDot) {
      if (numStr.lastIndexOf(",") > numStr.lastIndexOf(".")) {
        thousandsSep = ".";
        decimalSep = ",";
        normalized = numStr.replace(/\./g, "").replace(",", ".");
      } else {
        thousandsSep = ",";
        decimalSep = ".";
        normalized = numStr.replace(/,/g, "");
      }
      var decPartBoth = normalized.split(".")[1];
      decimals = decPartBoth ? decPartBoth.length : 0;
    } else if (hasComma) {
      var partsC = numStr.split(",");
      if (partsC.length > 2 || partsC[1].length === 3) {
        thousandsSep = ",";
        normalized = numStr.replace(/,/g, "");
      } else {
        decimalSep = ",";
        decimals = partsC[1].length;
        normalized = numStr.replace(",", ".");
      }
    } else if (hasDot) {
      var partsD = numStr.split(".");
      if (partsD.length > 2 || partsD[1].length === 3) {
        thousandsSep = ".";
        normalized = numStr.replace(/\./g, "");
      } else {
        decimalSep = ".";
        decimals = partsD[1].length;
      }
    }

    var target = parseFloat(normalized);
    if (isNaN(target)) return null;

    return {
      raw: text,
      prefix: prefix,
      target: target,
      decimals: decimals,
      thousandsSep: thousandsSep,
      decimalSep: decimalSep,
      suffix: suffix
    };
  }

  function formatCountValue(val, spec) {
    var fixed = spec.decimals > 0 ? val.toFixed(spec.decimals) : String(Math.round(val));
    var parts = fixed.split(".");
    var intPart = parts[0];
    if (spec.thousandsSep) {
      intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, spec.thousandsSep);
    }
    var out = spec.decimals > 0 ? intPart + spec.decimalSep + parts[1] : intPart;
    return spec.prefix + out + spec.suffix;
  }

  function initScrollReveal() {
    var groups = document.querySelectorAll("[data-reveal-group], [data-reveal-stagger]");
    groups.forEach(function (group) {
      var children = group.querySelectorAll("[data-reveal]");
      children.forEach(function (child, idx) {
        child.style.setProperty("--stagger-i", String(idx));
      });
    });

    var nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach(function (el) {
        el.classList.add("is-revealed", "is-reveal-done");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          el.classList.add("is-revealed");
          observer.unobserve(el);

          var staggerIdx = parseInt(el.style.getPropertyValue("--stagger-i") || "0", 10) || 0;
          var delay = Math.min(staggerIdx * 70, 280);
          window.setTimeout(function () {
            el.classList.add("is-reveal-done");
          }, 640 + delay);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    nodes.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initCountUp() {
    var counters = document.querySelectorAll("[data-count-up]");
    if (!counters.length || typeof IntersectionObserver === "undefined") return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          observer.unobserve(el);
          if (el.dataset.counted === "1") return;
          el.dataset.counted = "1";

          var spec = parseCountText(el.textContent);
          if (!spec) return;

          var duration = 950;
          var startTime = performance.now();

          function tick(now) {
            var t = Math.min(1, (now - startTime) / duration);
            var eased = t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
            var current = spec.target * eased;
            if (t < 1) {
              el.textContent = formatCountValue(current, spec);
              requestAnimationFrame(tick);
            } else {
              el.textContent = spec.raw;
              el.classList.add("is-counted");
              var pill = el.closest(".stat-pill");
              if (pill) pill.classList.add("is-counted");
            }
          }

          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initCursorSpotlight() {
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    var activeCard = null;
    var rafId = 0;
    var lastX = 0;
    var lastY = 0;

    document.addEventListener("pointermove", function (e) {
      var target = e.target && e.target.closest ? e.target.closest("[data-spotlight]") : null;
      if (!target) return;
      var rect = target.getBoundingClientRect();
      activeCard = target;
      lastX = e.clientX - rect.left;
      lastY = e.clientY - rect.top;
      if (rafId) return;
      rafId = requestAnimationFrame(function () {
        rafId = 0;
        if (!activeCard) return;
        activeCard.style.setProperty("--spot-x", lastX.toFixed(1) + "px");
        activeCard.style.setProperty("--spot-y", lastY.toFixed(1) + "px");
      });
    }, { passive: true });
  }

  function initSpotlightSliders() {
    var sliders = document.querySelectorAll("[data-spotlight-slider]");
    if (!sliders.length) return;

    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function computeSlot(idx, active, total) {
      var diff = idx - active;
      var half = total / 2;
      if (diff > half) diff -= total;
      if (diff < -half) diff += total;
      if (diff === 0) return "active";
      if (diff === 1) return "next";
      if (diff === -1) return "prev";
      return diff > 1 ? "far-next" : "far-prev";
    }

    sliders.forEach(function (slider) {
      if (slider.dataset.sliderInit === "1") return;
      slider.dataset.sliderInit = "1";

      var slides = Array.prototype.slice.call(
        slider.querySelectorAll("[data-spotlight-slide]")
      );
      var total = slides.length;
      if (!total) return;

      var prevBtns = slider.querySelectorAll("[data-spotlight-prev]");
      var nextBtns = slider.querySelectorAll("[data-spotlight-next]");
      var dotsWrap = slider.querySelector("[data-spotlight-dots]");
      var activeIdx = 0;
      var autoTimer = null;
      var isPaused = false;
      var dots = [];

      if (dotsWrap) {
        dotsWrap.innerHTML = "";
        slides.forEach(function (slide, idx) {
          var dot = document.createElement("button");
          dot.type = "button";
          dot.className = "spotlight-dot";
          var nameEl = slide.querySelector(".spotlight-name");
          var labelText = nameEl ? nameEl.textContent.trim() : "Slide " + (idx + 1);
          dot.setAttribute("aria-label", "Tampilkan " + labelText);
          dot.addEventListener("click", function () {
            goTo(idx, true);
          });
          dotsWrap.appendChild(dot);
          dots.push(dot);
        });
      }

      if (total <= 1) {
        prevBtns.forEach(function (btn) { btn.classList.add("hidden"); });
        nextBtns.forEach(function (btn) { btn.classList.add("hidden"); });
        if (dotsWrap) dotsWrap.classList.add("hidden");
      }

      function render(instant) {
        var nextSlots = slides.map(function (_, idx) {
          return computeSlot(idx, activeIdx, total);
        });

        if (instant || reduceMotion) {
          slides.forEach(function (slide) {
            slide.classList.add("is-teleporting");
          });
          slides.forEach(function (slide, idx) {
            var slot = nextSlots[idx];
            var isCur = slot === "active";
            slide.setAttribute("data-slot", slot);
            slide.setAttribute("aria-hidden", isCur ? "false" : "true");
            if (isCur) {
              slide.removeAttribute("tabindex");
            } else {
              slide.setAttribute("tabindex", "-1");
            }
          });
          void slider.offsetWidth;
          slides.forEach(function (slide) {
            slide.classList.remove("is-teleporting");
          });
        } else {
          // Anti-Flyback Teleport Guard: cegah slide terbang balik melintasi kartu putih saat wrap
          var teleported = [];
          slides.forEach(function (slide, idx) {
            var oldSlot = slide.getAttribute("data-slot") || "";
            var newSlot = nextSlots[idx];
            var isOldLeft = oldSlot === "prev" || oldSlot === "far-prev";
            var isOldRight = oldSlot === "next" || oldSlot === "far-next";
            var isNewLeft = newSlot === "prev" || newSlot === "far-prev";
            var isNewRight = newSlot === "next" || newSlot === "far-next";

            if (isOldLeft && isNewRight) {
              slide.classList.add("is-teleporting");
              slide.setAttribute("data-slot", "far-next");
              teleported.push(slide);
            } else if (isOldRight && isNewLeft) {
              slide.classList.add("is-teleporting");
              slide.setAttribute("data-slot", "far-prev");
              teleported.push(slide);
            }
          });

          if (teleported.length) {
            void slider.offsetWidth;
            teleported.forEach(function (slide) {
              slide.classList.remove("is-teleporting");
            });
          }

          slides.forEach(function (slide, idx) {
            var slot = nextSlots[idx];
            var isCur = slot === "active";
            slide.setAttribute("data-slot", slot);
            slide.setAttribute("aria-hidden", isCur ? "false" : "true");
            if (isCur) {
              slide.removeAttribute("tabindex");
            } else {
              slide.setAttribute("tabindex", "-1");
            }
          });
        }

        dots.forEach(function (dot, idx) {
          var isCur = idx === activeIdx;
          dot.classList.toggle("is-active", isCur);
          dot.setAttribute("aria-current", isCur ? "true" : "false");
        });
      }

      function stopAuto() {
        if (autoTimer) {
          window.clearInterval(autoTimer);
          autoTimer = null;
        }
      }

      function startAuto() {
        stopAuto();
        if (reduceMotion || total <= 1 || isPaused || document.hidden) return;
        autoTimer = window.setInterval(function () {
          activeIdx = (activeIdx + 1) % total;
          render(false);
        }, 4500);
      }

      function goTo(targetIdx, resetTimer) {
        var next = ((targetIdx % total) + total) % total;
        if (next === activeIdx) return;
        activeIdx = next;
        render(false);
        if (resetTimer) startAuto();
      }

      prevBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          goTo(activeIdx - 1, true);
        });
      });
      nextBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          goTo(activeIdx + 1, true);
        });
      });

      // Klik langsung kotak kaca buram kiri (prev) atau kanan (next)
      function bindSlideClicks() {
        slides.forEach(function (slide) {
          var frame = slide.querySelector(".spotlight-media-frame");
          if (!frame || frame.dataset.clickBound === "1") return;
          frame.dataset.clickBound = "1";
          frame.addEventListener("click", function (e) {
            var slot = slide.getAttribute("data-slot");
            if (slot === "prev") {
              e.preventDefault();
              goTo(activeIdx - 1, true);
            } else if (slot === "next") {
              e.preventDefault();
              goTo(activeIdx + 1, true);
            }
          });
        });
      }
      bindSlideClicks();

      slider.__spotlightRefresh = function () {
        slides = Array.prototype.slice.call(
          slider.querySelectorAll("[data-spotlight-slide]")
        );
        total = slides.length;
        activeIdx = 0;
        if (!total) return;
        dots = [];
        if (dotsWrap) {
          dotsWrap.innerHTML = "";
          slides.forEach(function (slide, idx) {
            var dot = document.createElement("button");
            dot.type = "button";
            dot.className = "spotlight-dot";
            var nameEl = slide.querySelector(".spotlight-name");
            var labelText = nameEl ? nameEl.textContent.trim() : "Slide " + (idx + 1);
            dot.setAttribute("aria-label", "Tampilkan " + labelText);
            dot.addEventListener("click", function () {
              goTo(idx, true);
            });
            dotsWrap.appendChild(dot);
            dots.push(dot);
          });
          dotsWrap.classList.toggle("hidden", total <= 1);
        }
        prevBtns.forEach(function (btn) { btn.classList.toggle("hidden", total <= 1); });
        nextBtns.forEach(function (btn) { btn.classList.toggle("hidden", total <= 1); });
        bindSlideClicks();
        render(true);
      };

      slider.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goTo(activeIdx - 1, true);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goTo(activeIdx + 1, true);
        }
      });

      var touchStartX = 0;
      var touchStartY = 0;
      slider.addEventListener(
        "touchstart",
        function (e) {
          if (!e.touches || !e.touches.length) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        },
        { passive: true }
      );
      slider.addEventListener(
        "touchend",
        function (e) {
          if (!e.changedTouches || !e.changedTouches.length) return;
          var dx = e.changedTouches[0].clientX - touchStartX;
          var dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
            goTo(dx < 0 ? activeIdx + 1 : activeIdx - 1, true);
          }
        },
        { passive: true }
      );

      slider.addEventListener("mouseenter", function () {
        isPaused = true;
        stopAuto();
      });
      slider.addEventListener("mouseleave", function () {
        isPaused = false;
        startAuto();
      });
      slider.addEventListener("focusin", function () {
        isPaused = true;
        stopAuto();
      });
      slider.addEventListener("focusout", function (e) {
        if (!slider.contains(e.relatedTarget)) {
          isPaused = false;
          startAuto();
        }
      });
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
          stopAuto();
        } else {
          startAuto();
        }
      });

      render(true);
      startAuto();
    });
  }

  function initMotionEngine() {
    if (motionInitialized) return;
    motionInitialized = true;

    initSpotlightSliders();

    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      document.querySelectorAll("[data-reveal]").forEach(function (el) {
        el.classList.add("is-revealed", "is-reveal-done");
      });
      return;
    }

    document.documentElement.classList.add("motion-ready");
    initScrollReveal();
    initCountUp();
    initCursorSpotlight();
  }

  if (!customElements.get("dialogika-header")) {
    customElements.define("dialogika-header", DialogikaHeader);
  }

  window.toggleMobileDrawer = toggleMobileDrawer;
  window.initLegacyFooter = initLegacyFooter;
  window.initMotionEngine = initMotionEngine;
  window.initSpotlightSliders = initSpotlightSliders;

  function bootShell() {
    initLegacyFooter();
    initMotionEngine();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootShell);
  } else {
    bootShell();
  }
  window.addEventListener("load", initLegacyFooter);
})();
