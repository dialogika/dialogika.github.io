// Data-data mentor aktif yang ditampilkan di /mentor/index.html
const mentorData = [
  {
    "name": "Ahmad Habibie Salam",
    "image": "assets/img/mentor/ahmad-habibie-salam.jpg",
    "alt": "Gambar Kak Ahmad Habibie Salam",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Jakarta",
    "cityFilter": "jakarta",
    "skill": "Public Speaking, Psikologi Terbalik (Motivasi), Broadcast Communication",
    "experience": "Presenter, Floor Director, Show Director, Voice Over, Announcer & Producer",
    "summary": "Multi Broadcast Person & Active Creative Person",
    "url": "ahmad-habibie-salam.html",
    "statusAktif": true
  },
  {
    "name": "Anak Agung Ari Cahya Wibawa",
    "image": "assets/img/mentor/Anak-Agung-Ari-Cahya-Wibawa.webp",
    "alt": "Gambar kak Anak Agung Ari Cahya Wibawa",
    "role": "Offline Mentor",
    "badge": "Offline Mentor",
    "mode": "offline",
    "city": "Yogyakarta",
    "cityFilter": "yogyakarta",
    "skill": "Learning & Development",
    "experience": "15 Tahun",
    "summary": "Seorang Digital Learning Specialist dengan 5 tahun pengalaman dan lebih dari 10 tahun menjadi MC",
    "url": "anak-agung.html",
    "statusAktif": true
  },
  {
    "name": "Andre Sinaga",
    "image": "assets/img/mentor/andresinaga.jpeg",
    "alt": "Gambar mentor Andre Sinaga",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Presenter TV, Host, MC & Moderator, Journalist",
    "experience": "15 Tahun",
    "summary": "Mentor Presenter TV, Host, MC & Moderator, dan Journalist dengan pengalaman 15 tahun, menyediakan mentoring online dan offline...",
    "url": "andre-sinaga.html",
    "statusAktif": true
  },
  {
    "name": "Arga Dumadi",
    "image": "assets/img/mentor/arga-dumadi.jpg",
    "alt": "Gambar mentor Arga Dumadi",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Public Speaking and Journalism",
    "experience": "10 Tahun",
    "summary": "Mentor public speaking dan jurnalisme dengan pengalaman 10+ tahun, menyediakan mentoring online dan offline untuk remaja dan dewasa.",
    "url": "arga-dumadi.html",
    "statusAktif": true
  },
  {
    "name": "Ariani Suryaningsih",
    "image": "assets/img/mentor/ariani-suryaningsih.webp",
    "alt": "Gambar kak Ariani Suryaningsih",
    "role": "Online Mentor",
    "badge": "Online Mentor",
    "mode": "online",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Mentoring",
    "experience": "9 Tahun",
    "summary": "Konsisten menghasilkan metode pembelajaran yang inovatif dan interaktif",
    "url": "ariani-suryaningsih.html",
    "statusAktif": true
  },
  {
    "name": "Bagus Gede Karma Amandangi",
    "image": "assets/img/mentor/bagus-gede.jpg",
    "alt": "Gambar mentor Bagus Gede Karma Amandangi",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Jakarta",
    "cityFilter": "jakarta",
    "skill": "Learning & Development, Early Career Development, Public Speaking",
    "experience": "10 Tahun",
    "summary": "Human Capital professional dengan pengalaman 10 tahun di industri keuangan, berfokus pada learning & development, employee...",
    "url": "bagus-gede.html",
    "statusAktif": true
  },
  {
    "name": "Bani Firdaus",
    "image": "assets/img/mentor/bani-firdaus.webp",
    "alt": "Gambar Kak Bani Firdaus",
    "role": "Online Mentor",
    "badge": "Online Mentor",
    "mode": "online",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Personal Development",
    "experience": "13 Tahun",
    "summary": "Sejak tahun 2011 saya berkecimpung di dunia teaching dan training.",
    "url": "bani-firdaus.html",
    "statusAktif": true
  },
  {
    "name": "Daniel Ari Setiawan",
    "image": "assets/img/mentor/daniel-ari.jpg",
    "alt": "Gambar kak Daniel Ari Setiawan",
    "role": "Online",
    "badge": "Online Mentor",
    "mode": "online",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Pengajar",
    "experience": "8+ Tahun",
    "summary": "Halo semuanya, perkenalkan nama saya Daniel Ari Setiawan, saya tinggal di Surakarta, Jawa Tengah. Saya saat ini bekerja sebagai...",
    "url": "daniel-ari-setiawan.html",
    "statusAktif": true
  },
  {
    "name": "Diah Nadiatul Jannah",
    "image": "assets/img/mentor/diah.jpg",
    "alt": "Gambar kak Diah Nadiatul Jannah",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Moderator",
    "experience": "5+ Tahun",
    "summary": "Berpengalaman di dunia Host/Moderator/Presenter dan aktif mengajar",
    "url": "diah.html",
    "statusAktif": true
  },
  {
    "name": "Dr. Lukmanul Hafiz",
    "image": "assets/img/mentor/lukmanul-hafiz.jpeg",
    "alt": "Gambar mentor Dr. Lukmanul Hafiz",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Jakarta",
    "cityFilter": "jakarta",
    "skill": "Public Speaking",
    "experience": "10+ Tahun",
    "summary": "A public speaking specialist with more than a decade of cross-sector experience in health, social impact programs, corporate roles,...",
    "url": "lukmanul-hafiz.html",
    "statusAktif": true
  },
  {
    "name": "Fanny Carolina",
    "image": "assets/img/mentor/fanny.jpg",
    "alt": "Gambar Kak Fanny Carolina",
    "role": "Offline Mentor",
    "badge": "Offline Mentor",
    "mode": "offline",
    "city": "Yogyakarta",
    "cityFilter": "yogyakarta",
    "skill": "Master of Ceremony",
    "experience": "17 Tahun",
    "summary": "17 tahun berkecimpung di MC Professional dalam skala nasional.",
    "url": "fanny.html",
    "statusAktif": true
  },
  {
    "name": "Ghassani Salsabila",
    "image": "assets/img/mentor/ghassani.webp",
    "alt": "Gambar Kak Ghassani Salsabila",
    "role": "Offline Mentor",
    "badge": "Offline Mentor",
    "mode": "offline",
    "city": "Tangsel",
    "cityFilter": "jakarta",
    "skill": "Mentoring dan Coaching",
    "experience": "2 Tahun",
    "summary": "Sejak tahun 2021, saya sudah menjalani ratusan sesi mentoring dan coaching di bidang kesehatan mental",
    "url": "ghassani-salsabila.html",
    "statusAktif": true
  },
  {
    "name": "Giomelando Eurichi Elaman",
    "image": "assets/img/mentor/giomelando.webp",
    "alt": "Gambar Kak Giomelando Eurichi Elaman",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Tangsel",
    "cityFilter": "jakarta",
    "skill": "Counselor",
    "experience": "6 Tahun",
    "summary": "Dosen Konseling Terapan, Wellbeing Counselor dan aktif sebagai Speaker dalam Seminar Orang Tua, Anak dan Remaja.",
    "url": "giomelando-eurichi-elaman.html",
    "statusAktif": true
  },
  {
    "name": "Haryanto Saputra",
    "image": "assets/img/mentor/Haryanto.jpeg",
    "alt": "Gambar Kak Haryanto Saputra",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Teach And Reach",
    "experience": "20 Tahun",
    "summary": "Communication Strategist || Mentor Public Speaking || Executive Presence Coach",
    "url": "Haryanto-Saputra.html",
    "statusAktif": true
  },
  {
    "name": "Holmes Heriyanto Silalahi",
    "image": "assets/img/mentor/holmes-silalahi.png",
    "alt": "Gambar mentor Holmes Heriyanto Silalahi",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Jakarta",
    "cityFilter": "jakarta",
    "skill": "Personal Development, Mentoring, & MC",
    "experience": "14 Tahun",
    "summary": "Praktisi event dan komunikasi dengan pengalaman 14 tahun dalam personal development, mentoring, dan MC. Membantu Anda berbicara...",
    "url": "holmes-silalahi.html",
    "statusAktif": true
  },
  {
    "name": "Husnul Fatiya",
    "image": "assets/img/mentor/tiya.jpg",
    "alt": "Gambar Kak Husnul Fatiya",
    "role": "Online Mentor",
    "badge": "Online Mentor",
    "mode": "online",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Teaching",
    "experience": "5+ Tahun",
    "summary": "Professional Mentor dan Dosen Bahasa Inggris Lebih dari 2 Tahun Pengalaman Mengajar.",
    "url": "tiya.html",
    "statusAktif": true
  },
  {
    "name": "Ibnu Fanhar Wibowo",
    "image": "assets/img/mentor/Ibnu-Fanhar-Wibowo.webp",
    "alt": "Gambar kak Ibnu Fanhar Wibowo",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Communication",
    "experience": "5+ Tahun",
    "summary": "Kak Ibnu Fanhar Wibowo adalah seorang branding expert yang telah berkecimpung didunia komunikasi dan public speaking selama lebih...",
    "url": "ibnu-fanhar-wibowo.html",
    "statusAktif": true
  },
  {
    "name": "Isnina Julianti",
    "image": "assets/img/mentor/isnina-julianti.jpg",
    "alt": "Gambar Kak Isnina Julianti",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Tangsel",
    "cityFilter": "jakarta",
    "skill": "Customer Service dan Agent Properti",
    "experience": "9 Tahun",
    "summary": "Miss Nina — Trainer berpengalaman di bidang Customer Service & Properti",
    "url": "isnina-julianti.html",
    "statusAktif": true
  },
  {
    "name": "Ivan Kurnia",
    "image": "assets/img/mentor/ivankur.webp",
    "alt": "Gambar Kak Ivan Kurnia",
    "role": "Offline Mentor",
    "badge": "Offline Mentor",
    "mode": "offline",
    "city": "Tangsel",
    "cityFilter": "jakarta",
    "skill": "TV Journalist",
    "experience": "8 Tahun",
    "summary": "Saya pernah menjadi Tv Journalist selama hampir 8 tahun di Trans Tv Jakarta.",
    "url": "ivan-kurnia.html",
    "statusAktif": true
  },
  {
    "name": "Kusuma Sukma",
    "image": "assets/img/mentor/nyoman-indra-kusuma.webp",
    "alt": "Gambar kak Kusuma Sukma",
    "role": "Online Mentor",
    "badge": "Online Mentor",
    "mode": "online",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Mentoring and Coaching",
    "experience": "10+ Tahun",
    "summary": "Deskripsi singkat tentang pencapaian mentor",
    "url": "nyoman-indra-kusuma.html",
    "statusAktif": true
  },
  {
    "name": "Leila Karina",
    "image": "assets/img/mentor/leila-karina.webp",
    "alt": "Gambar Kak Leila Karina",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Radio Announcing & Voice Over",
    "experience": "25 Tahun",
    "summary": "Communication Strategist || Mentor Public Speaking || Executive Presence Coach",
    "url": "leila-karina.html",
    "statusAktif": true
  },
  {
    "name": "Lucia Darujati",
    "image": "assets/img/mentor/lucia-darujati.webp",
    "alt": "Gambar Kak Lucia Darujati",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "⁠English Public Speaking",
    "experience": "⁠8 years",
    "summary": "⁠English Public Speaking, Speech, Story Telling, Public Speaking for Specific Purposes",
    "url": "lucia-darujati.html",
    "statusAktif": true
  },
  {
    "name": "Maria Saraswati Kinasih Hapsari",
    "image": "assets/img/mentor/maria-saraswati.webp",
    "alt": "Gambar Kak Maria Saraswati",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Mentoring & Presentation",
    "experience": "5 Tahun",
    "summary": "Communication Strategist || Mentor Public Speaking || Executive Presence Coach",
    "url": "maria-saraswati.html",
    "statusAktif": true
  },
  {
    "name": "Muhammad Naufal Dzaky",
    "image": "assets/img/mentor/muhammad-naufal-dzaky.webp",
    "alt": "Gambar kak Muhammad Naufal Dzaky",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Voice Over & Presentation",
    "experience": "4+ Tahun",
    "summary": "Public speaker dan gemar berbagi pengalaman lewat mengajar.",
    "url": "Muhammad-naufal-dzaky.html",
    "statusAktif": true
  },
  {
    "name": "Nabila Putri Manda",
    "image": "assets/img/mentor/nabila.jpg",
    "alt": "Gambar kak Nabila Putri Manda",
    "role": "Online Mentor",
    "badge": "Online Mentor",
    "mode": "online",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Master of Ceremony",
    "experience": "5+ Tahun",
    "summary": "Aktif di Dunia MC, Debat, Moderator dan Passion didalam mengajar",
    "url": "nabila.html",
    "statusAktif": true
  },
  {
    "name": "Nur Lailatul Izzah",
    "image": "assets/img/mentor/nur-lailatul.webp",
    "alt": "Gambar Kak Nur Lailatul Izzah",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "General Public Speaking and Speech",
    "experience": "3 Tahun",
    "summary": "General Public Speaking & Speech Mentor",
    "url": "nur-lailatul.html",
    "statusAktif": true
  },
  {
    "name": "Puspita Wijayati, M.Pd.",
    "image": "assets/img/mentor/puspita-wijayati.webp",
    "alt": "Gambar Kak Puspita Wijayati",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "English & Bahasa Indonesia Master of Ceremony (MC)",
    "experience": "Over 10 years",
    "summary": "English & Bahasa Indonesia Master of Ceremony (MC), Professional Interpreter, Public Speaking, Educational Leadership & School...",
    "url": "puspita-wijayati.html",
    "statusAktif": true
  },
  {
    "name": "Rafellino Ovaldo",
    "image": "assets/img/mentor/rafellino-ovaldo.webp",
    "alt": "Gambar kak Rafellino Ovaldo",
    "role": "Online",
    "badge": "Online Mentor",
    "mode": "online",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Master of Ceremony",
    "experience": "7+ Tahun",
    "summary": "Profesional MC, Moderator dan Fasilitator",
    "url": "rafellino-ovaldo.html",
    "statusAktif": true
  },
  {
    "name": "Regina Nashya",
    "image": "assets/img/mentor/regina-nashya.webp",
    "alt": "Gambar mentor Regina Nashya",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Surabaya",
    "cityFilter": "surabaya",
    "skill": "Public speaking & media host",
    "experience": "1 - 2 Tahun",
    "summary": "Mentor Public Speaking. Profesional Kreatif & Komunikasi || Key Opinion Leader (KOL) || Brand Strategist || Project Manager ||...",
    "url": "regina-nashya.html",
    "statusAktif": true
  },
  {
    "name": "Rhinto Setiawan",
    "image": "assets/img/mentor/Rhinto-setyawan.webp",
    "alt": "Gambar mentor Rhinto Setiawan",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Jakarta",
    "cityFilter": "jakarta",
    "skill": "Public Speaking, NLP, Train the Trainer, Presentation Skill, Communication Skill, & Risk Management",
    "experience": "Tahun",
    "summary": "Rhinto Setyawan adalah mentor dan trainer yang berfokus pada Public Speaking, NLP, Train the Trainer, serta keterampilan komunikasi...",
    "url": "rhinto-setiawan.html",
    "statusAktif": true
  },
  {
    "name": "Rini Yunita Khusuharyanti",
    "image": "assets/img/mentor/rini-yunita-khusuharyanti.webp",
    "alt": "Gambar kak Rini Yunita Khusuharyanti",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Jakarta",
    "cityFilter": "jakarta",
    "skill": "MC & Moderator",
    "experience": "20+ Tahun",
    "summary": "Miss Riri adalah mentor dan trainer profesional di bidang public speaking dan pengembangan diri",
    "url": "rini-yunita-khusuharyanti.html",
    "statusAktif": true
  },
  {
    "name": "Salsabilla Astari Putri",
    "image": "assets/img/mentor/SalsabilaAstariaNew2.webp",
    "alt": "Gambar kak Salsabilla Astari Putri",
    "role": "Online Mentor",
    "badge": "Online Mentor",
    "mode": "online",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Public Speaker",
    "experience": "9+ Tahun",
    "summary": "Saya adalah seorang Public Speaker yang telah berpengalaman selama 9 tahun dalam menjadi MC, Moderator, Trainer, Radio Announcer,...",
    "url": "salsabilla.html",
    "statusAktif": true
  },
  {
    "name": "Sandra Nova Raharjo",
    "image": "assets/img/mentor/sandra-nova.webp",
    "alt": "Gambar Kak Sandra Nova",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Jakarta",
    "cityFilter": "jakarta",
    "skill": "Master of Ceremony",
    "experience": "4 Tahun",
    "summary": "Saya sudah memiliki pengalaman dengan public speaking selama lebih dari 4 tahun",
    "url": "sandra-nova-raharjo.html",
    "statusAktif": true
  },
  {
    "name": "Sasmitaningtyas",
    "image": "assets/img/mentor/Sasmitaningtiyas.webp",
    "alt": "Gambar kak Sasmitaningtyas",
    "role": "Online Mentor",
    "badge": "Online Mentor",
    "mode": "online",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Public Speaking",
    "experience": "2+ Tahun",
    "summary": "Fasilitator, Mentor, Konselor. Dan Aktif Di Dunia Public Speaking Sebagai Pengajar",
    "url": "Sasmitaningtyas.html",
    "statusAktif": true
  },
  {
    "name": "Selvi Susanti",
    "image": "assets/img/mentor/selvi-susanti.jpeg",
    "alt": "Gambar Kak Selvi Susanti",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Facilitation & Training",
    "experience": "5+ Tahun",
    "summary": "Facilitation & Training, Public Speaking For Kids & MC, Content Creation, Voice Over & Dubbing",
    "url": "selvi-susanti.html",
    "statusAktif": true
  },
  {
    "name": "Septyani Dwi Hastati",
    "image": "assets/img/mentor/septyani.webp",
    "alt": "Gambar kak Septyani Dwi Hastati",
    "role": "Online Mentor",
    "badge": "Online Mentor",
    "mode": "online",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Teaching",
    "experience": "5+ Tahun",
    "summary": "Saya mengawali karier profesional pekerjaan di bidang Public Relation di sebuah rumah sakit swasta, kemudian saya mendapatkan...",
    "url": "septyani.html",
    "statusAktif": true
  },
  {
    "name": "Syifa Nabilah",
    "image": "assets/img/mentor/SyifaNabilah.jpg",
    "alt": "Gambar kak Syifa Nabilah",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Teaching",
    "experience": "4+ Tahun",
    "summary": "Professional Mentor dan Public Speaker.",
    "url": "syifa-nabilah.html",
    "statusAktif": true
  },
  {
    "name": "Vebri Aldiansyah",
    "image": "assets/img/mentor/Vebri-aldiansyah.jpeg",
    "alt": "Gambar mentor Vebri Aldiansyah",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Yogyakarta",
    "cityFilter": "yogyakarta",
    "skill": "Personal Development",
    "experience": "5+ Tahun",
    "summary": "Seorang Public Speaking & Personal Development Specialist dengan pengalaman lebih dari 5 tahun, serta rekam jejak sebagai...",
    "url": "vebri-aldiansyah.html",
    "statusAktif": true
  },
  {
    "name": "Vika Safitri",
    "image": "assets/img/mentor/VikaSafitriNew2.webp",
    "alt": "Gambar kak Vika Safitri",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Yogyakarta",
    "cityFilter": "yogyakarta",
    "skill": "Master of Ceremony",
    "experience": "2+ Tahun",
    "summary": "Salah satu mentor dengan latar belakang pendidikan sebagai Hubungan International membuat Kak Vika terlatih dan terbiasa untuk...",
    "url": "vika-safitri.html",
    "statusAktif": true
  },
  {
    "name": "Wening Soca",
    "image": "assets/img/mentor/wening-soca.jpg",
    "alt": "Gambar mentor Wening Soca",
    "role": "Online & Offline Mentor",
    "badge": "Online & Offline",
    "mode": "online-offline",
    "city": "Online",
    "cityFilter": "online",
    "skill": "Teaching, Speech, and Presentation",
    "experience": "1 Tahun",
    "summary": "International Relations Student || Cross-Cultural Communicator || English Public Speaking Mentor || Volunteer Teacher || Youth...",
    "url": "wening-soca.html",
    "statusAktif": true
  }
];

(function () {
  const PAGE_SIZE = 8;
  let activeFilter = "all";
  let showAll = false;

  const gridEl = document.getElementById("mentor-grid");
  const countEl = document.getElementById("mentor-count-label");
  const emptyEl = document.getElementById("mentor-empty-state");
  const loadMoreWrap = document.getElementById("mentor-load-more-wrap");
  const loadMoreBtn = document.getElementById("mentor-load-more-btn");
  const loadMoreText = document.getElementById("mentor-load-more-text");
  const searchInput = document.getElementById("mentor-search-input");
  const searchForm = document.getElementById("mentor-search-form");

  if (!gridEl) return;

  function badgeClass(mode) {
    if (mode === "offline") return "is-offline";
    if (mode === "online") return "is-online";
    return "is-hybrid";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    const query = (searchInput ? searchInput.value : "").toLowerCase().trim();
    const filtered = mentorData.filter((m) => {
      if (!m.statusAktif) return false;
      const hay = (m.name + " " + m.city + " " + m.skill + " " + m.role + " " + m.summary).toLowerCase();
      const matchQuery = !query || hay.includes(query);
      const matchFilter =
        activeFilter === "all" ||
        m.mode === activeFilter ||
        m.cityFilter === activeFilter;
      return matchQuery && matchFilter;
    });

    const isFiltered = Boolean(query) || activeFilter !== "all";
    const visibleList = showAll || isFiltered ? filtered : filtered.slice(0, PAGE_SIZE);

    if (countEl) {
      countEl.textContent = "Menampilkan " + visibleList.length + " dari " + filtered.length + " mentor aktif";
    }

    if (emptyEl) {
      emptyEl.hidden = filtered.length > 0;
    }

    gridEl.innerHTML = visibleList
      .map((m) => {
        const meta = escapeHtml(m.skill) + " &bull; " + escapeHtml(m.city);
        return `
          <article class="mr-mentor-card">
            <div class="mr-card-media">
              <img src="${escapeHtml(m.image)}" alt="${escapeHtml(m.alt)}" loading="lazy" />
              <span class="mr-card-badge ${badgeClass(m.mode)}">${escapeHtml(m.badge)}</span>
            </div>
            <div class="mr-card-body">
              <span class="mr-card-meta">${meta}</span>
              <h3 class="mr-card-name">${escapeHtml(m.name)}</h3>
              <p class="mr-card-bio">${escapeHtml(m.summary)}</p>
              <div class="mr-card-footer">
                <a href="${escapeHtml(m.url)}" class="mr-btn mr-btn-royal mr-btn-full">
                  Lihat Profil
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    if (loadMoreWrap && loadMoreText) {
      const remaining = filtered.length - visibleList.length;
      if (!isFiltered && remaining > 0) {
        loadMoreWrap.hidden = false;
        loadMoreText.textContent = "Lihat " + remaining + " Mentor Lainnya";
      } else if (!isFiltered && showAll && filtered.length > PAGE_SIZE) {
        loadMoreWrap.hidden = false;
        loadMoreText.textContent = "Tampilkan Lebih Sedikit";
      } else {
        loadMoreWrap.hidden = true;
      }
    }
  }

  document.querySelectorAll(".mr-chip[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      document.querySelectorAll(".mr-chip[data-filter]").forEach((c) => {
        const active = c === btn;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", active ? "true" : "false");
      });
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", render);
  }
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      render();
    });
  }
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      showAll = !showAll;
      render();
    });
  }

  window.resetMentorFilter = function () {
    if (searchInput) searchInput.value = "";
    activeFilter = "all";
    showAll = false;
    document.querySelectorAll(".mr-chip[data-filter]").forEach((c) => {
      const active = c.dataset.filter === "all";
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-pressed", active ? "true" : "false");
    });
    render();
  };

  render();
})();
