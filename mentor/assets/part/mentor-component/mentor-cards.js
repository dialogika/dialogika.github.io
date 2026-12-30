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
  let activeMentors = Array.isArray(mentorData) ? mentorData.slice() : [];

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

  function formatExperienceShort(raw) {
    const text = String(raw || "").trim();
    const match = text.match(/(\d+(?:\s*-\s*\d+)?\+?)/);
    if (match) {
      const val = match[1].replace(/\s+/g, "");
      const hasPlus = /\+|over|lebih/i.test(text) && !val.endsWith("+") && !val.includes("-");
      return val + (hasPlus ? "+" : "") + " Thn";
    }
    return "5+ Thn";
  }

  function formatCityShort(city) {
    const c = String(city || "Online").trim();
    if (/yogyakarta/i.test(c)) return "Jogja";
    if (/tangerang\s*selatan/i.test(c)) return "Tangsel";
    return c;
  }

  function buildWaConsultUrl(name) {
    const msg = "Halo Admin Dialogika, saya tertarik belajar bersama Mentor " + String(name || "Dialogika") + ".";
    return "https://wa.me/6285162992597?text=" + encodeURIComponent(msg);
  }

  const VERIFIED_BADGE_SVG =
    '<svg class="mr-card-verified" viewBox="0 0 24 24" aria-label="Mentor Terverifikasi" role="img">' +
    '<path fill="#3B82F6" d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34z"/>' +
    '<path fill="#FFFFFF" d="M10.54 15.66a.9.9 0 0 1-.64-.26l-2.68-2.68a.9.9 0 1 1 1.27-1.27l2.05 2.05 4.96-4.96a.9.9 0 1 1 1.27 1.27l-5.6 5.6a.9.9 0 0 1-.63.25z"/>' +
    "</svg>";

  const STAR_ICON_SVG =
    '<svg class="mr-card-stat-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<path d="M12 2.5l2.92 5.92 6.53.95-4.73 4.61 1.12 6.5L12 17.4l-5.84 3.08 1.12-6.5-4.73-4.61 6.53-.95L12 2.5z"/>' +
    "</svg>";

  function render() {
    const query = (searchInput ? searchInput.value : "").toLowerCase().trim();
    const filtered = activeMentors.filter((m) => {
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
        const imgSrc = escapeHtml(m.image || "assets/img/mentor/placeholder.webp");
        const profileHref = escapeHtml(m.url || "#contact");
        const waHref = escapeHtml(buildWaConsultUrl(m.name));
        const expShort = escapeHtml(formatExperienceShort(m.experience));
        const cityShort = escapeHtml(formatCityShort(m.city));
        const ratingText = escapeHtml(m.rating || "4.9");
        return `
          <article class="mr-mentor-card">
            <div class="mr-card-media">
              <img src="${imgSrc}" alt="${escapeHtml(m.alt || m.name)}" loading="lazy" onerror="this.onerror=null;this.src='assets/img/mentor/placeholder.webp';" />
            </div>
            <div class="mr-card-blur" aria-hidden="true"></div>
            <div class="mr-card-scrim" aria-hidden="true"></div>
            <span class="mr-card-badge ${badgeClass(m.mode)}">${escapeHtml(m.badge)}</span>
            <div class="mr-card-body">
              <div class="mr-card-head">
                <div class="mr-card-name-row">
                  <h3 class="mr-card-name" title="${escapeHtml(m.name)}">${escapeHtml(m.name)}</h3>
                  ${VERIFIED_BADGE_SVG}
                </div>
                <p class="mr-card-bio">${escapeHtml(m.summary)}</p>
              </div>
              <div class="mr-card-stats">
                <div class="mr-card-stat">
                  <span class="mr-card-stat-val">${STAR_ICON_SVG}<span>${ratingText}</span></span>
                  <span class="mr-card-stat-lbl">Rating</span>
                </div>
                <div class="mr-card-stat">
                  <span class="mr-card-stat-val">${expShort}</span>
                  <span class="mr-card-stat-lbl">Pengalaman</span>
                </div>
                <div class="mr-card-stat">
                  <span class="mr-card-stat-val">${cityShort}</span>
                  <span class="mr-card-stat-lbl">Lokasi</span>
                </div>
              </div>
              <div class="mr-card-footer">
                <a href="${profileHref}" class="mr-card-cta-primary">
                  <span class="material-symbols-outlined" aria-hidden="true">person</span>
                  <span>Lihat Profil</span>
                </a>
                <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="mr-card-cta-icon" aria-label="Konsultasi kelas bersama ${escapeHtml(m.name)}" title="Konsultasi via WhatsApp">
                  <span class="material-symbols-outlined" aria-hidden="true">chat_bubble_outline</span>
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

  function applyCmsPayload(payload) {
    if (!payload || typeof payload !== "object") return;

    if (Array.isArray(payload.mentors) && payload.mentors.length > 0) {
      activeMentors = payload.mentors;
      render();
    }

    if (payload.hero && typeof payload.hero === "object") {
      const h = payload.hero;
      const titleEl = document.querySelector(".mr-hero-title");
      if (titleEl && h.title_prefix) {
        titleEl.innerHTML =
          escapeHtml(h.title_prefix) +
          ' <span class="mr-accent-italic">' +
          escapeHtml(h.title_accent || "") +
          "</span>";
      }
      const subEl = document.querySelector(".mr-hero-subtitle");
      if (subEl && h.subtitle) subEl.textContent = h.subtitle;

      const spotLink = document.querySelector(".mr-spotlight-head");
      if (spotLink && h.spotlight_url) spotLink.setAttribute("href", h.spotlight_url);
      const spotImg = document.querySelector(".mr-spotlight-avatar");
      if (spotImg && h.spotlight_photo) spotImg.setAttribute("src", h.spotlight_photo);
      const spotName = document.querySelector(".mr-spotlight-info h2");
      if (spotName && h.spotlight_name) spotName.textContent = h.spotlight_name;
      const spotRole = document.querySelector(".mr-spotlight-info p");
      if (spotRole && h.spotlight_role) spotRole.textContent = h.spotlight_role;

      const metricVals = document.querySelectorAll(".mr-spotlight-metrics .mr-metric-value");
      if (metricVals[0] && h.metric_mentors) metricVals[0].textContent = h.metric_mentors;
      if (metricVals[1] && h.metric_alumni) metricVals[1].textContent = h.metric_alumni;
      const guaranteeSpan = document.querySelector(".mr-guarantee-bar span:last-child");
      if (guaranteeSpan && h.guarantee_text) guaranteeSpan.textContent = h.guarantee_text;
    }

    // Partner strip is unified with homepage-cms.json (S3-partners) — no separate text list override.

    if (payload.achievements && typeof payload.achievements === "object") {
      const a = payload.achievements;
      const statNums = document.querySelectorAll(".mr-stats-grid .mr-stat-num");
      if (statNums[0] && a.total_classes) statNums[0].textContent = a.total_classes;
      if (statNums[1] && a.satisfaction_rate) statNums[1].textContent = a.satisfaction_rate;
      if (statNums[2] && a.total_alumni) statNums[2].textContent = a.total_alumni;
      if (statNums[3] && a.active_mentors) statNums[3].textContent = a.active_mentors;
    }

    if (Array.isArray(payload.faqs) && payload.faqs.length > 0) {
      const faqList = document.querySelector(".mr-faq-list");
      if (faqList) {
        faqList.innerHTML = payload.faqs
          .map(
            (faq, idx) => `
            <details ${idx === 0 ? "open" : ""} class="mr-faq-item">
              <summary>
                <span class="mr-faq-q">
                  <span class="material-symbols-outlined" aria-hidden="true">help</span>
                  <span>${escapeHtml(faq.question)}</span>
                </span>
                <span class="material-symbols-outlined mr-faq-chevron" aria-hidden="true">expand_more</span>
              </summary>
              <div class="mr-faq-a">${escapeHtml(faq.answer)}</div>
            </details>
          `,
          )
          .join("");
      }
    }

    if (payload.cta_banner && typeof payload.cta_banner === "object") {
      const c = payload.cta_banner;
      const ctaTitle = document.querySelector(".mr-cta-copy h2");
      if (ctaTitle && c.title) ctaTitle.textContent = c.title;
      const ctaDesc = document.querySelector(".mr-cta-copy p");
      if (ctaDesc && c.description) ctaDesc.textContent = c.description;
      const waBtn = document.querySelector(".mr-cta-actions a.mr-btn-accent");
      if (waBtn && c.wa_url) waBtn.setAttribute("href", c.wa_url);
    }
  }

  function fetchWithTimeout(url, ms) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), ms) : null;
    return fetch(url, { cache: "no-store", signal: controller ? controller.signal : undefined })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .finally(() => {
        if (timer) clearTimeout(timer);
      });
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

  function hydrateSharedPartners(partners) {
    if (!Array.isArray(partners) || !partners.length) return;
    const track = document.getElementById("mentor-partner-track");
    if (!track) return;
    const active = partners.filter((p) => p && p.is_active !== false && p.logo_url);
    if (!active.length) return;

    function resolveLogo(raw) {
      const val = String(raw || "").trim();
      if (/^(https?:\/\/|\/|data:|\.\.\/)/i.test(val)) return val;
      return "../" + val.replace(/^\/+/, "");
    }

    function buildSet(isDuplicate) {
      return (
        '<div class="mr-partner-set"' +
        (isDuplicate ? ' aria-hidden="true"' : "") +
        ">" +
        active
          .map(
            (p) =>
              '<span class="mr-partner-logo-pill"><img src="' +
              escapeHtml(resolveLogo(p.logo_url)) +
              '" alt="' +
              (isDuplicate ? "" : escapeHtml(p.name || "")) +
              '" loading="lazy" decoding="async"></span>',
          )
          .join("") +
        "</div>"
      );
    }

    track.innerHTML = buildSet(false) + buildSet(true);
  }

  // 1. Instant render from embedded fallback
  render();

  // 2. Sync Partner Logo Marquee directly from shared homepage-cms.json (single source of truth)
  fetchWithTimeout("../assets/data/homepage-cms.json", 3500).then((homeData) => {
    if (homeData && Array.isArray(homeData.partners)) {
      hydrateSharedPartners(homeData.partners);
    }
  });

  // 3. Hydrate from static mentor-cms.json (published via Mentor Website studio)
  //    then overlay live Mentor Management OS data from tim.dialogika.co/api/public/mentors
  fetchWithTimeout("assets/data/mentor-cms.json", 3500).then((staticData) => {
    if (staticData) applyCmsPayload(staticData);
    return fetchWithTimeout("https://tim.dialogika.co/api/public/mentors", 5000);
  }).then((liveData) => {
    if (liveData) applyCmsPayload(liveData);
  });
})();
