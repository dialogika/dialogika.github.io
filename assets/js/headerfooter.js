// Header
class Header extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <style>
        main-header { display:block; --dlg-primary:#0B2B6A; --dlg-secondary:#0F61A8; --dlg-accent:#F9C62E; --dlg-text:#151E2F; }
        .dlg-header-root { position:relative; z-index:1000; font-family:'Poppins','Open Sans',sans-serif; }
        .dlg-topbar { height:40px; background:var(--dlg-primary); color:#fff; border-bottom:1px solid rgba(255,255,255,.10); }
        .dlg-topbar-inner { max-width:1280px; height:40px; margin:auto; padding:0 24px; display:flex; align-items:center; justify-content:space-between; font-size:13px; }
        .dlg-topbar a { color:#DAE2FF; text-decoration:none; }
        .dlg-topbar a:hover { color:var(--dlg-accent); }
        .dlg-topbar-contact,.dlg-topbar-social { display:flex; align-items:center; gap:24px; }
        .dlg-topbar-social { gap:16px; font-size:12px; }
        .dlg-nav { position:sticky; top:0; z-index:999; background:#fff; border-bottom:1px solid #DAE2FA; box-shadow:0 2px 15px rgba(25,119,204,.10); }
        .dlg-nav-inner { max-width:1280px; min-height:76px; margin:auto; padding:10px 24px; display:flex; align-items:center; justify-content:space-between; gap:24px; }
        .dlg-logo { display:inline-flex; align-items:center; flex-shrink:0; }
        .dlg-logo img { width:158px; max-height:56px; object-fit:contain; }
        .dlg-desktop { display:flex; align-items:center; gap:5px; }
        .dlg-desktop > a,.dlg-drop-trigger { color:var(--dlg-text); text-decoration:none; font-size:14px; font-weight:600; padding:10px 12px; border-radius:8px; }
        .dlg-desktop > a:hover,.dlg-drop-trigger:hover { color:var(--dlg-secondary); background:#EFF5FF; }
        .dlg-drop { position:relative; }
        .dlg-drop-menu { visibility:hidden; opacity:0; transform:translateY(6px); transition:.15s; position:absolute; top:100%; left:0; min-width:220px; padding:8px; background:#fff; border:1px solid #DAE2FA; border-radius:12px; box-shadow:0 12px 32px rgba(11,43,106,.14); }
        .dlg-drop:hover .dlg-drop-menu { visibility:visible; opacity:1; transform:translateY(0); }
        .dlg-drop-menu a { display:flex; align-items:center; justify-content:space-between; gap:12px; color:var(--dlg-text); text-decoration:none; font-size:13px; padding:9px 10px; border-radius:7px; }
        .dlg-drop-menu a:hover { color:var(--dlg-primary); background:#F1F7FD; }
        .dlg-sub-label { display:block; padding:7px 10px 4px; color:var(--dlg-secondary); font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; }
        .dlg-badge { padding:3px 8px; border-radius:999px; background:#F9C62E; color:#151E2F; font-size:11px; font-weight:700; white-space:nowrap; }
        .dlg-actions { display:flex; align-items:center; gap:10px; flex-shrink:0; }
        .dlg-register { padding:10px 18px; border-radius:999px; background:var(--dlg-primary); color:#fff; text-decoration:none; font-size:14px; font-weight:700; white-space:nowrap; }
        .dlg-register:hover { background:var(--dlg-secondary); color:#fff; }
        .dlg-menu-button { display:none; width:40px; height:40px; border:1px solid #DAE2FA; border-radius:999px; background:#F1F7FD; color:var(--dlg-primary); align-items:center; justify-content:center; font-size:22px; cursor:pointer; }
        #dlgMobileDrawer { position:fixed; inset:0; z-index:1100; background:rgba(21,30,47,.70); display:flex; justify-content:flex-end; }
        #dlgMobileDrawer.dlg-hidden { display:none; }
        .dlg-drawer-panel { width:min(320px,88vw); height:100%; background:#fff; color:var(--dlg-text); padding:20px; box-shadow:-12px 0 32px rgba(11,43,106,.18); overflow-y:auto; }
        .dlg-drawer-head { display:flex; align-items:center; justify-content:space-between; padding-bottom:14px; border-bottom:1px solid #DAE2FA; }
        .dlg-drawer-head img { width:140px; }
        .dlg-drawer-close { width:36px; height:36px; border:0; border-radius:999px; background:#F1F7FD; color:var(--dlg-primary); cursor:pointer; font-size:18px; }
        .dlg-drawer-links { display:flex; flex-direction:column; gap:4px; padding-top:12px; }
        .dlg-drawer-links a,.dlg-drawer-links summary { display:flex; align-items:center; justify-content:space-between; color:var(--dlg-text); text-decoration:none; padding:10px 12px; border-radius:8px; font-size:14px; cursor:pointer; }
        .dlg-drawer-links a:hover,.dlg-drawer-links summary:hover { background:#F1F7FD; }
        .dlg-drawer-details > div { margin:4px 0 4px 12px; padding:6px 0 6px 12px; border-left:2px solid #DAE2FA; display:flex; flex-direction:column; gap:2px; }
        .dlg-drawer-details a { font-size:13px; }
        @media (max-width:991px) { .dlg-desktop { display:none; } .dlg-menu-button { display:inline-flex; } }
        @media (max-width:640px) { .dlg-topbar-inner { padding:0 16px; } .dlg-topbar-social { display:none; } .dlg-topbar-contact { width:100%; justify-content:space-between; } .dlg-nav-inner { padding:8px 16px; min-height:64px; } .dlg-logo img { width:126px; } .dlg-register { padding:8px 12px; font-size:13px; } }
      </style>
      <div class="dlg-header-root">
        <div class="dlg-topbar"><div class="dlg-topbar-inner">
          <div class="dlg-topbar-contact">
            <a href="mailto:admin@dialogika.co">✉ admin@dialogika.co</a>
            <a href="https://wa.me/6285162992597" target="_blank" rel="noopener noreferrer">☎ +62 851-6299-2597</a>
          </div>
          <div class="dlg-topbar-social">
            <a href="https://instagram.com/dialogika.co" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://wa.me/6285162992597" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href="https://linkedin.com/company/dialogika" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div></div>
        <header class="dlg-nav"><div class="dlg-nav-inner">
          <a href="/index.html" class="dlg-logo" aria-label="Dialogika Home"><img src="/assets/img/logo.webp" alt="Dialogika"></a>
          <nav class="dlg-desktop" aria-label="Navigasi Utama">
            <a href="/index.html">Home</a>
            <div class="dlg-drop">
              <a href="/program/" class="dlg-drop-trigger">Program ⌄</a>
              <div class="dlg-drop-menu">
                <span class="dlg-sub-label">Online</span>
                <a href="/program/basic-play.html">Basic Play</a>
                <a href="/program/basic-class.html"><span>Basic Class</span><span class="dlg-badge">Best Buy</span></a>
                <a href="/program/kids-play.html">Kids Play</a>
                <a href="/program/kids-class.html"><span>Kids Class</span><span class="dlg-badge">Best Buy</span></a>
                <span class="dlg-sub-label">Offline</span>
                <a href="/program/first-class.html"><span>First Class</span><span class="dlg-badge">Best Buy</span></a>
                <a href="/program/first-lite.html">First Lite</a>
                <a href="/program/first-kids.html">First Kids</a>
                <a href="/program/first-private.html">First Private</a>
                <span class="dlg-sub-label">Area</span>
                <a href="/program/index-jogja.html">Yogyakarta</a>
                <a href="/program/index-tangsel.html">Bintaro</a>
                <a href="/program/index-solo.html">Solo</a>
                <a href="/program/index-banjarbaru.html">Pontianak</a>
                <a href="/program/index-surabaya.html">Surabaya</a>
              </div>
            </div>
            <a href="https://www.dialogika.co/sertifikasi/">Sertifikasi</a>
            <a href="/corporate/">Corporate</a>
            <div class="dlg-drop">
              <a href="javascript:void(0)" class="dlg-drop-trigger">More ⌄</a>
              <div class="dlg-drop-menu">
                <a href="/about/">About Us</a><a href="/event/">Event</a><a href="/intern/">Internship</a><a href="/blog/">Blog</a><a href="javascript:void(0)">Shop</a><a href="javascript:void(0)">Service</a>
              </div>
            </div>
          </nav>
          <div class="dlg-actions">
            <a href="/index.html#program" class="dlg-register">Daftar Sekarang</a>
            <button type="button" class="dlg-menu-button" aria-label="Buka menu navigasi" onclick="toggleMobileDrawer(true)">☰</button>
          </div>
        </div></header>
        <div id="dlgMobileDrawer" class="dlg-hidden" role="dialog" aria-modal="true" aria-label="Menu Navigasi">
          <div class="dlg-drawer-panel">
            <div class="dlg-drawer-head"><a href="/index.html"><img src="/assets/img/logo.webp" alt="Dialogika"></a><button type="button" class="dlg-drawer-close" aria-label="Tutup menu" onclick="toggleMobileDrawer(false)">×</button></div>
            <div class="dlg-drawer-links">
              <a href="/index.html">Home</a>
              <details class="dlg-drawer-details"><summary>Program <span>⌄</span></summary><div>
                <span class="dlg-sub-label">Online</span>
                <a href="/program/basic-play.html">Basic Play</a><a href="/program/basic-class.html"><span>Basic Class</span><span class="dlg-badge">Best Buy</span></a><a href="/program/kids-play.html">Kids Play</a><a href="/program/kids-class.html"><span>Kids Class</span><span class="dlg-badge">Best Buy</span></a>
                <span class="dlg-sub-label">Offline</span>
                <a href="/program/first-class.html"><span>First Class</span><span class="dlg-badge">Best Buy</span></a><a href="/program/first-lite.html">First Lite</a><a href="/program/first-kids.html">First Kids</a><a href="/program/first-private.html">First Private</a>
                <span class="dlg-sub-label">Area</span><a href="/program/index-jogja.html">Yogyakarta</a><a href="/program/index-tangsel.html">Bintaro</a><a href="/program/index-solo.html">Solo</a><a href="/program/index-banjarbaru.html">Pontianak</a><a href="/program/index-surabaya.html">Surabaya</a>
              </div></details>
              <a href="https://www.dialogika.co/sertifikasi/">Sertifikasi</a><a href="/corporate/">Corporate</a>
              <details class="dlg-drawer-details"><summary>More <span>⌄</span></summary><div><a href="/about/">About Us</a><a href="/event/">Event</a><a href="/intern/">Internship</a><a href="/blog/">Blog</a><a href="javascript:void(0)">Shop</a><a href="javascript:void(0)">Service</a></div></details>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

//Footer
class Footer extends HTMLElement {
  constructor() {
    super();
  }
  connectedCallback() {
    let footerElement = document.querySelector("footer");
    if (!footerElement) {
      footerElement = document.createElement("footer");
      footerElement.id = "footer";
      this.appendChild(footerElement);
    }
    footerElement.innerHTML = `
  
  <!-- ======= Footer ======= -->
  <div class="footer-top">
    <div class="container">
      <div class="row justify-content-between">

        <div class="col-lg-3 col-md-6 footer-contact">
          <h3><img src="https://www.dialogika.co/assets/img/white-logo.webp" class="footer-logo" alt="Kelas Public Speaking Jogja" /></h3>
          <p>
            Wadah pengembangan diri membangun aura positif sekaligus meningkatkan kualitas skill, karir hingga level
            kehidupan Anda.
          </p><br>
          <p>Kami memberikan pelatihan Kelas Public Speaking karena dengan menguasai Public Speaking, mental,
            perilaku, penampilan hingga sikap Anda terbentuk.</p><br>
          <h4 class="d-flex justify-content-between">Contact Us<i class='bx bx-chevron-down d-md-none'></i></h4>
          <div class="social-link d-flex mt-3">
            <a href="https://wa.me/6285162992597"
              class="text-light d-flex align-items-center justify-content-center"><i class="bx bxl-whatsapp"></i></a>
            <a href="mailto:hello@dialogika.co" class="d-flex align-items-center justify-content-center"><i
                class="bi bi-envelope-at-fill"></i></a>
          </div>
          <hr />
          <p>Punya pertanyaan mengenai Dialogika?</p>
          <br>
          <p>
            <strong>Phone:</strong> +62 851-6299-2597<br>
            <strong>Whatsapp: </strong> +62 857-8000-7799<br>
            <strong>Email:</strong> hello@dialogika.co<br>
          </p>
          <br><br>
          <h4 class="d-flex justify-content-between">Follow Us<i class='bx bx-chevron-down d-md-none'></i></h4>
          <div class="social-link d-flex mt-3">
            <a href="https://x.com/dialogika_co" class="d-flex align-items-center justify-content-center"><i
                class="bi bi-twitter"></i></a>
            <a href="https://www.facebook.com/dialogika.co" class="d-flex align-items-center justify-content-center"><i
                class="bi bi-facebook"></i></a>
            <a href="https://instagram.com/dialogika.co" class="d-flex align-items-center justify-content-center"><i
                class="bi bi-instagram"></i></a>
            <a href="https://www.linkedin.com/company/dialogika" class="d-flex align-items-center justify-content-center"><i
                class="bi bi-linkedin"></i></a>
          </div>
        </div>

        <div class="col-lg-2 col-md-6 footer-links accordion">

          <div>
            <a href="#footer-online-program" class="d-flex justify-content-between" data-bs-toggle="collapse" id="footer-accordion-online">
              <h4>Online Program</h4><i class='bx bx-chevron-down d-md-none'></i>
            </a>
            <ul class="accordion-collapse collapse show" id="footer-online-program" data-bs-parent=".footer-links">
              <li><i class="bx bx-chevron-right"></i>
                <a href="../program/basic-class.html">Basic Class
                  <span class="badge rounded-pill text-bg-info">Best Selling</span>
                </a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="../program/kids-class.html">Kids Class</a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="../program/kids-private.html">Kids Private</a>
              </li>
            </ul>
          </div><br>

          <div>
            <a href="#footer-offline-program" class="d-flex justify-content-between" data-bs-toggle="collapse" id="footer-accordion-offline">
              <h4>Offline Program</h4><i class='bx bx-chevron-down d-md-none'></i>
            </a>
            <ul class="accordion-collapse collapse show" id="footer-offline-program">
              <li><i class="bx bx-chevron-right"></i>
                <a href="../program/index-jogja.html">Yogyakarta
                  <span class="badge rounded-pill text-bg-info">Best Selling</span>
                </a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="../program/index.html">Jakarta</a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="../program/index-tangsel.html">Bintaro</a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="https://www.dialogika.co/page/kelas-public-speaking-surabaya-new">Surabaya</a>
              </li>
            </ul>
          </div><br>

          <div>
            <a href="#footer-about" class="d-flex justify-content-between" data-bs-toggle="collapse"
              id="footer-accordion-about">
              <h4>About</h4><i class='bx bx-chevron-down d-md-none'></i>
            </a>
            <ul class="accordion-collapse collapse show" id="footer-about" data-bs-parent=".footer-links">
              <li><i class="bx bx-chevron-right"></i>
                <a href="https://www.dialogika.co/about">About</a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="https://www.dialogika.co/help/payment">FAQ</a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="https://www.dialogika.co/help/">Help Center</a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="../about/terms.html">Terms & Agreement</a>
              </li>
            </ul><br/>
          </div>

          <div>
            <a href="#footer-useful-link" class="d-flex justify-content-between" data-bs-toggle="collapse" id="footer-accordion-useful">
              <h4>Useful Links</h4><i class='bx bx-chevron-down d-md-none'></i>
            </a>
            <ul class="accordion-collapse collapse show" id="footer-useful-link" data-bs-parent=".footer-links">
              <li><i class="bx bx-chevron-right"></i>
                <a href="../blog/index.html">Blog</a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="../mentor/index.html">Mentor</a>
              </li>
            </ul>
          </div>
        </div>

        <div class="col-lg-3 col-md-6 footer-links">
          <div>
            <a href="#footer-corporate-program" class="d-flex justify-content-between" data-bs-toggle="collapse" id="footer-accordion-corporate">
              <h4>Corporate Program</h4><i class='bx bx-chevron-down d-md-none'></i>
            </a>
            <ul class="accordion-collapse collapse show" id="footer-corporate-program" data-bs-parent=".footer-links">
              <li><i class="bx bx-chevron-right"></i>
                <a href="../corporate/">Effective Communication</a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="../corporate/">Service Excellence</a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="../corporate/">Sales Training</a>
              </li>
              <li><i class="bx bx-chevron-right"></i>
                <a href="../corporate/">Tour Guide Training</a>
              </li>
            </ul>
          </div><br>
          <div>
            <div class="footer-recent-post align-items-center">
              <h4>Instagram Post <i class='bx bx-chevron-down d-md-none'></i></h4>
              <ul>
                <li class="clearfix">
                  <img loading="lazy" src="https://www.dialogika.co/assets/img/ig/1.jpg" alt="" class="rounded ig-post float-left" style="margin-right: 10px;width: 70px;height: 70px; border-radius: 10px;">
                  <div class="post float-left">
                    <a target="__blank" href="https://www.instagram.com/p/Claa6CPISTB/">Gambaran kelas praktek public speaking secara offline</a>
                    <div class="date"><i class="bx bx-calendar" aria-hidden="true"></i> Nov 26, 2022</div>
                  </div>
                </li>
                <hr/>
                <li class="clearfix">
                  <img loading="lazy" src="https://www.dialogika.co/assets/img/ig/2.jpg" alt="" class="rounded ig-post float-left" style="margin-right: 10px;width: 70px;height: 70px; border-radius: 10px;">
                  <div class="post float-left">
                    <a target="__blank" href="https://www.instagram.com/p/CyXfjtkrJe7/">Tips-tips agar di notice dosen didalam kelas dan latihan membangun persona.</a>
                    <div class="date"><i class="bx bx-calendar" aria-hidden="true"></i> Oct 14, 2023</div>
                  </div>
                </li>
                <hr/>
                <li class="clearfix">
                  <img loading="lazy" src="https://www.dialogika.co/assets/img/ig/3.jpg" alt="" class="rounded ig-post float-left" style="margin-right: 10px;width: 70px;height: 70px; border-radius: 10px;">
                  <div class="post float-left">
                    <a target="__blank" href="https://www.instagram.com/p/CzAf73qr2mj/">5 tips jitu atasi otak yang ngeblank saat berbicara di depan umum</a>
                    <div class="date"><i class="bx bx-calendar" aria-hidden="true"></i> Oct 30, 2023</div>
                  </div>
                </li>
                <hr/>
                <li class="clearfix">
                  <img loading="lazy" src="https://i.pinimg.com/736x/c6/f9/78/c6f978feb7a8f99fb4df7753983d7e63.jpg" alt="3 Kemampuan Komunikasi Dalam Dunia Kerja" class="rounded ig-post float-left" style="margin-right: 10px;width: 70px;height: 70px; object-fit: cover; border-radius: 10px;">
                  <div class="post float-left">
                    <a target="__blank" href="https://www.dialogika.co/blog/3-kemampuan-komunikasi-dalam-dunia-kerja-yang-paling-diperlukan-rugi-kalau-gak-tahu-teori-komunikasi-organisasi">3 Kemampuan Komunikasi Dalam Dunia Kerja yang Paling Diperlukan, Rugi Kalau Gak Tahu!</a>
                    <div class="date"><i class="bx bx-calendar" aria-hidden="true"></i> Oct 25, 2026</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="col-lg-4 col-md-6 footer-newsletter">
          <h4 class="d-flex justify-content-between">Subscribe<i
              class='bx bx-chevron-down d-md-none'></i></h4>
          <p>Dapatkan update program, tips public speaking, dan info promo terbaru dari Dialogika melalui email.</p>
          <form action="javascript:void(0)" role="form" id="subscriptionForm" method="post">
            <input
              type="email"
              id="footerEmail"
              name="email"
              class="custom-input-footer"
              placeholder="Masukkan email kamu"
            >
            <button
              type="button"
              class="blue-dialogika-btn"
              id="footerSubscribeButton"
            >
              Subscribe
            </button>
          </form>
          <div id="footerSubscribeMessage" class="mt-2 small"></div>
          <br><br>
          <h4 class="d-flex justify-content-between">Payment Method<i class='bx bx-chevron-down d-md-none'></i></h4>
          <p><i class="bx bx-chevron-down"></i> Bank Transfer</p>
          <img loading="lazy" src="https://www.dialogika.co/assets/img/bank.webp" style="width:100%;"/>
          <br><br>
          <p><i class="bx bx-chevron-down"></i> E-Wallet</p>
          <img loading="lazy" src="https://www.dialogika.co/assets/img/wallet.webp" style="width:100%;"/>

          <ul class="list-group border-warning" style="background: transparent;">
            <li class="list-group-item">
              <b>Telah Terdaftar Oleh</b><br>
              <img loading="lazy" src="https://www.dialogika.co/assets/img/ham.webp" class="" /><br>
              <strong>Nomor:</strong> AHU-0118640.AH.01.11.TAHUN 2022<br>
              <strong>Registrasi: </strong>4022062334106037<br />
            </li>
          </ul>
        </div>

      </div>
    </div>
  </div>

  <div class="container d-md-flex py-4">

    <div class="me-md-auto text-center text-md-start">
      <div class="copyright">
        &copy; Copyright <strong><span>Dialogika</span></strong> | PT. Dialogika Persona Indonesia
      </div>

    </div>
    <div class="social-links text-center text-md-right pt-3 pt-md-0">
      <a href="https://x.com/dialogika_co" class="twitter" target="_blank" rel="noopener noreferrer"><i class="bi bi-twitter"></i></a>
      <a href="https://www.facebook.com/dialogika.co" class="facebook" target="_blank" rel="noopener noreferrer"><i class="bi bi-facebook"></i></a>
      <a href="https://instagram.com/dialogika.co" class="instagram" target="_blank" rel="noopener noreferrer"><i class="bi bi-instagram"></i></a>
      <a href="https://wa.me/6285162992597" class="google-plus" target="_blank" rel="noopener noreferrer"><i class="bx bxl-whatsapp"></i></a>
      <a href="https://linkedin.com/company/dialogika" class="linkedin" target="_blank" rel="noopener noreferrer"><i class="bx bxl-linkedin"></i></i></a>
    </div>
  </div>
  <!-- End Footer -->

    `;

    const subscribeButton = document.getElementById("footerSubscribeButton");
    if (subscribeButton) {
      subscribeButton.addEventListener("click", function () {
        const emailInput = document.getElementById("footerEmail");
        const messageElement = document.getElementById("footerSubscribeMessage");
        const email = emailInput ? emailInput.value.trim() : "";

        if (!validateEmail(email)) {
          if (messageElement) {
            messageElement.textContent = "Email tidak valid";
            messageElement.classList.remove("text-success");
            messageElement.classList.add("text-danger");
          }
        } else {
          if (messageElement) {
            messageElement.textContent = "Menyimpan email...";
            messageElement.classList.remove("text-danger");
            messageElement.classList.remove("text-success");
          }
          saveSubscriptionEmail(email)
            .then(function () {
              if (messageElement) {
                messageElement.textContent = "Berhasil subscribe";
                messageElement.classList.remove("text-danger");
                messageElement.classList.add("text-success");
              }
              if (emailInput) {
                emailInput.value = "";
              }
            })
            .catch(function (error) {
              if (messageElement) {
                if (error && error.code === "email-exists") {
                  messageElement.textContent = "Email sudah terdaftar";
                  messageElement.classList.remove("text-success");
                  messageElement.classList.add("text-danger");
                  return;
                }
                messageElement.textContent = "Terjadi kesalahan saat menyimpan email";
                messageElement.classList.remove("text-success");
                messageElement.classList.add("text-danger");
              }
            });
        }
      });
    }
  }
}

function validateEmail(email) {
  return email.includes("@") && email.includes(".");
}

function loadFirebaseScripts() {
  if (window.firebase) {
    return Promise.resolve();
  }
  if (window.dialogikaFirebaseLoading) {
    return window.dialogikaFirebaseLoading;
  }
  var appScript = document.createElement("script");
  appScript.src = "https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js";
  var firestoreScript = document.createElement("script");
  firestoreScript.src = "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore-compat.js";
  var promise = new Promise(function (resolve, reject) {
    appScript.onload = function () {
      firestoreScript.onload = function () {
        resolve();
      };
      firestoreScript.onerror = reject;
      document.head.appendChild(firestoreScript);
    };
    appScript.onerror = reject;
    document.head.appendChild(appScript);
  });
  window.dialogikaFirebaseLoading = promise;
  return promise;
}

function getFirestoreInstance() {
  if (window.dialogikaFirestore) {
    return Promise.resolve(window.dialogikaFirestore);
  }
  return loadFirebaseScripts().then(function () {
    if (!window.dialogikaFirebaseApp) {
      var firebaseConfig = {
        apiKey: "AIzaSyDYrzxyQ1oGaVRIdnFfYvjydWZz3xdxpTs",
        authDomain: "dialogika-co.firebaseapp.com",
        projectId: "dialogika-co",
        storageBucket: "dialogika-co.firebasestorage.app",
        messagingSenderId: "664395741941",
        appId: "1:664395741941:web:f20ff01c166e4423d823bc",
        measurementId: "G-W3KCHB3VQC"
      };
      window.dialogikaFirebaseApp = firebase.initializeApp(firebaseConfig);
    }
    var db = firebase.firestore();
    window.dialogikaFirestore = db;
    return db;
  });
}

function saveSubscriptionEmail(email) {
  var normalizedEmail = email.toLowerCase();
  return getFirestoreInstance().then(function (db) {
    return db
      .collection("subscription_email")
      .where("email", "==", normalizedEmail)
      .limit(1)
      .get()
      .then(function (snapshot) {
        if (!snapshot.empty) {
          return Promise.reject({ code: "email-exists" });
        }
        return db.collection("subscription_email").add({
          email: normalizedEmail,
          createdAt: formatTimestampGMT7(new Date()),
          // source: "footer"
        });
      });
  });
}

function formatTimestampGMT7(date) {
  var offsetMs = 7 * 60 * 60 * 1000;
  var gmt7Date = new Date(date.getTime() + offsetMs);
  var year = gmt7Date.getUTCFullYear();
  var month = String(gmt7Date.getUTCMonth() + 1).padStart(2, "0");
  var day = String(gmt7Date.getUTCDate()).padStart(2, "0");
  var hours = String(gmt7Date.getUTCHours()).padStart(2, "0");
  var minutes = String(gmt7Date.getUTCMinutes()).padStart(2, "0");
  var seconds = String(gmt7Date.getUTCSeconds()).padStart(2, "0");
  return year + "-" + month + "-" + day + " " + hours + ":" + minutes + ":" + seconds + " GMT+7";
}

function toggleMobileDrawer(open) {
  const drawer = document.getElementById("dlgMobileDrawer");
  if (drawer) {
    drawer.classList.toggle("dlg-hidden", !open);
  }

  if (typeof open === "boolean") {
    document.body.style.overflow = open ? "hidden" : "";
  }
}

function ensureUnifiedHeader() {
  document.querySelectorAll("#topbar, #header, .navbar-canvas").forEach((element) => {
    element.style.display = "none";
  });

  if (!document.querySelector("main-header")) {
    const header = document.createElement("main-header");
    const body = document.body;
    if (body) {
      body.insertBefore(header, body.firstChild);
    }
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", ensureUnifiedHeader);
} else {
  ensureUnifiedHeader();
}

customElements.define("main-header", Header);
customElements.define("main-footer", Footer);

