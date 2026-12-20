export const personalInfo = {
  name: "SARIFAH ELIZABETH SIMAMORA",
  nickname: "Sarifah",
  npm: "24781116",
  titles: [
    "Mahasiswa Manajemen Informatika",
    "Web & Mobile Developer",
    "Full-Stack Enthusiast",
    "Junior Developer"
  ],
  bio: "Mahasiswa Manajemen Informatika Politeknik Negeri Lampung yang aktif membangun aplikasi web dan mobile. Sudah mengerjakan beberapa proyek full-stack dengan PHP, Node.js, React, dan Flutter, dari perancangan hingga deployment. Ingin mendapatkan pengalaman kerja nyata sebagai magang di bidang teknologi informasi.",
  tagline: "Membangun aplikasi web dan mobile modern dari perancangan hingga deployment dengan PHP, Node.js, React, dan Flutter.",
  institution: "Politeknik Negeri Lampung",
  studyProgram: "D3 Manajemen Informatika",
  location: "Bandar Lampung, Indonesia",
  phone: "0812-6970-9864",
  whatsappUrl: "https://wa.me/6281269709864",
  email: "sarifahelizabethsimamora@gmail.com",
  githubUsername: "sarifahsimamora-afk",
  githubUrl: "https://github.com/sarifahsimamora-afk",
  status: "Terbuka untuk Kesempatan Magang IT",
  profileImage: "/profile.jpg",
  cvFile: "/cv_sarifah_elizabeth.jpg",
  cvPdf: "/cv_sarifah_elizabeth.pdf",
  stats: [
    { label: "Proyek Riil Selesai", value: "4+", icon: "Rocket", subtext: "Full-Stack Web & Mobile" },
    { label: "Sertifikasi Resmi", value: "7+", icon: "Award", subtext: "Dicoding, AWS, Google, IBM" },
    { label: "Bahasa & Framework", value: "10+", icon: "Code", subtext: "PHP, JS, React, Flutter, Node" },
    { label: "Dedikasi Magang", value: "100%", icon: "Sparkles", subtext: "Siap berkontribusi nyata" }
  ]
};

export const educationHistory = [
  {
    institution: "Politeknik Negeri Lampung (POLINELA)",
    degree: "D3 Manajemen Informatika",
    period: "2024 - Sekarang",
    gpa: "NPM: 24781116",
    description: "Mempelajari pemrograman basis data, pemrograman berbasis mobile, keamanan sistem informasi, e-bisnis, serta etika dan hukum teknologi informasi, dengan proyek mandiri sebagai penerapan.",
    badge: "Pendidikan Utama"
  },
  {
    institution: "Dicoding Indonesia & AWS Partner",
    degree: "Program Sertifikasi Back-End & Cloud",
    period: "2025",
    gpa: "Kelulusan Terverifikasi",
    description: "Pelatihan intensif Back-End JavaScript dengan Node.js, RESTful API Hapi framework, pengujian Postman, serta arsitektur AWS Cloud dan Gen AI.",
    badge: "Sertifikasi Kompetensi"
  },
  {
    institution: "IBM SkillsBuild",
    degree: "Data Science & Tableau Credential",
    period: "2026",
    gpa: "Verified Completion",
    description: "Memahami data analytics landscape, visualisasi data interaktif menggunakan Tableau Desktop, dan literasi data modern.",
    badge: "Kredensial Global"
  }
];

export const experienceHistory = [
  {
    role: "Full-Stack Web & Mobile Developer (Proyek Studi & Magang Ready)",
    company: "Politeknik Negeri Lampung",
    period: "2024 - Sekarang",
    type: "Akademik & Proyek Mandiri",
    description: "Merancang dan membangun aplikasi full-stack web dan mobile, mulai dari analisis kebutuhan, desain database ERD, implementasi frontend & backend, hingga proses deployment.",
    highlights: [
      "Membangun aplikasi full-stack CariMakan dengan React, Vite, Tailwind CSS, Node.js, Express, dan JWT authentication",
      "Berkolaborasi dalam tim mengembangkan aplikasi Monitoring Kendaraan Operasional dengan multi-role access control (admin & user)"
    ],
    tech: ["PHP", "JavaScript", "React", "Node.js", "Express", "Flutter", "MySQL"]
  },
  {
    role: "Penerima Sertifikasi & Peserta Pelatihan Kompetensi",
    company: "Dicoding Academy & IBM SkillsBuild",
    period: "2025 - 2026",
    type: "Pengembangan Keahlian",
    description: "Menyelesaikan kurikulum industri berstandar internasional yang divalidasi oleh AWS, Google Developers, dan IBM.",
    highlights: [
      "Menyelesaikan kelas Back-End Pemula dengan Node.js (45 Jam Belajar)",
      "Menyelesaikan kelas Dasar Cloud dan Gen AI di AWS (13 Jam Belajar)",
      "Menguasai dasar pemrograman Python (60 Jam) dan Dasar JavaScript (46 Jam)",
      "Mempelajari analitik data & Tableau Desktop di IBM SkillsBuild"
    ],
    tech: ["Node.js", "AWS Cloud", "Python", "Tableau", "REST API", "Postman"]
  }
];

export const projects = [
  {
    id: 1,
    title: "CariMakan: Aplikasi Pemesanan Makanan",
    category: "Fullstack",
    year: "2026",
    description: "Aplikasi pemesanan makanan full-stack, tempat pengguna dapat memilih menu, memesan makanan secara online, dengan autentikasi JWT dan role-based access.",
    fullDescription: "Aplikasi pemesanan makanan modern yang dibangun secara full-stack. Frontend dirancang menggunakan React, Vite, dan Tailwind CSS untuk tampilan yang responsif dan elegan. Backend ditenagai oleh Node.js dan Express dengan sistem autentikasi aman berbasis JWT (JSON Web Token) serta pembatasan akses berbasis peran (role-based access control).",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "JWT Auth"],
    demoUrl: "",
    githubUrl: "https://github.com/sarifahsimamora-afk",
    featured: true
  },
  {
    id: 3,
    title: "Monitoring Kendaraan Operasional",
    category: "Web App",
    year: "2026",
    description: "Aplikasi kelompok untuk memantau armada kendaraan operasional, membagi akses menjadi role admin dan user, manajemen akun pengguna, penugasan armada, dan jejak audit aktivitas.",
    fullDescription: "Proyek kolaboratif berskala institusi untuk manajemen dan pengawasan kendaraan dinas operasional. Sistem memisahkan hak akses secara ketat: admin memiliki kendali penuh pada modul Kelola Pengguna, pembuatan akun user, penugasan kendaraan dinas, serta inspeksi jejak audit aktivitas harian (log activities), sementara user dapat mengajukan dan melihat status kendaraan.",
    image: "/projects/fleetcare.webp",
    tags: ["PHP/JS", "MySQL", "Role-Based Access", "Audit Logs", "Fleet Monitoring"],
    demoUrl: "",
    githubUrl: "https://github.com/sarifahsimamora-afk",
    featured: true
  },
  {
    id: 4,
    title: "KataNusa: Kamus Digital Bahasa Daerah",
    category: "Fullstack",
    year: "2026",
    description: "Kamus digital bahasa daerah Indonesia, dimulai dari Bahasa Lampung, dengan arti, pelafalan audio, kategori budaya, kuis interaktif, dan panel admin untuk verifikasi kosakata.",
    fullDescription: "Platform pembelajaran dan pelestarian bahasa daerah Indonesia. Pengunjung dapat mencari kosakata berdasarkan dialek dan kategori, mendengarkan pelafalan, membaca konten budaya dan aksara, serta menguji pengetahuannya lewat lima mode kuis. Frontend dibangun dengan React, Vite, dan Tailwind CSS, sedangkan backend memakai Node.js dan Express dengan database SQLite, autentikasi JWT, dan panel admin untuk mengelola serta memverifikasi data kosakata.",
    image: "/projects/katanusa.png",
    tags: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "SQLite", "JWT Auth"],
    demoUrl: "https://katanusa-pafndno6o-sarifah-portfolio.vercel.app",
    githubUrl: "https://github.com/sarifahsimamora-afk/katanusa",
    featured: true
  },
  {
    id: 5,
    title: "Dapur Sarifah Food: Aplikasi Food Ordering",
    category: "Web App",
    year: "2026",
    description: "Aplikasi pemesanan makanan dengan menu bergambar, keranjang, checkout, voucher, dan chat. Dibangun dengan Flutter dan bisa dicoba langsung di browser.",
    fullDescription: "Prototipe aplikasi food ordering yang dibangun dengan Flutter dan dapat dijalankan di web, Android, dan Windows. Fitur mencakup onboarding, daftar restoran dan menu bergambar, detail makanan, keranjang belanja, pemilihan alamat, checkout, pembayaran, voucher, notifikasi, serta chat. State dikelola dengan Provider. Data pesanan disimpan sementara di memori sebagai prototipe.",
    image: "/projects/food-ordering.png",
    tags: ["Flutter", "Dart", "Provider", "Web", "Prototype"],
    demoUrl: "https://food-ordering-sarifah-web-w2pt.vercel.app",
    githubUrl: "https://github.com/sarifahsimamora-afk/food-ordering-sarifah",
    featured: true
  },
  {
    id: 6,
    title: "Memory Card: Dunia Hewan Lucu",
    category: "Web Game",
    year: "2026",
    description: "Game mencocokkan kartu hewan dengan 100 level, 6 mode permainan, power-up, achievement, dan musik latar. Berjalan di browser HP dan laptop.",
    fullDescription: "Game memory card bertema hewan lucu yang dibangun dengan HTML, CSS, dan JavaScript murni tanpa backend. Terdapat 100 level bertingkat dari Pemula sampai Master, dengan nyawa, timer, dan batas salah. Ada boss di setiap kelipatan 10, tantangan khusus, dan power-up dengan batas pemakaian. Mode yang tersedia: Kampanye, Time Attack, Limited Moves, Challenge, Boss, Endless, dan Main Cepat. Progres, koin, bintang, dan achievement disimpan di LocalStorage. Musik dan efek suara dibuat langsung dengan Web Audio API.",
    image: "/projects/memory-card.png",
    tags: ["HTML5", "CSS3", "JavaScript", "Web Audio API", "LocalStorage", "Game"],
    demoUrl: "https://memory-card-game-xi-beryl.vercel.app",
    githubUrl: "https://github.com/sarifahsimamora-afk/memory-card-game",
    featured: true
  }
];

// 7 Sertifikat Resmi Milik Sarifah Elizabeth Simamora (Tanpa Duplikasi)
export const certificates = [
  {
    id: 1,
    title: "Belajar Back-End Pemula dengan JavaScript",
    issuer: "Dicoding Indonesia & AWS",
    issueDate: "03 Desember 2025",
    expiryDate: "03 Desember 2028",
    credentialId: "6RPNG0LD9Z2M",
    verifyUrl: "https://www.dicoding.com/certificates/6RPNG0LD9Z2M",
    learningHours: "45 Jam Belajar",
    skills: ["Node.js", "RESTful API", "Hapi Framework", "AWS EC2", "Postman", "Bookshelf API"],
    category: "Back-End",
    image: "/certificates/cert_4.png",
    featured: true
  },
  {
    id: 2,
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding Indonesia & AWS",
    issueDate: "04 November 2025",
    expiryDate: "04 November 2028",
    credentialId: "1OP8JROKVPQK",
    verifyUrl: "https://www.dicoding.com/certificates/1OP8JROKVPQK",
    learningHours: "13 Jam Belajar",
    skills: ["AWS Cloud", "Amazon EC2 & S3", "IAM", "CloudFront", "Generative AI"],
    category: "Cloud & AI",
    image: "/certificates/cert_6.png",
    featured: true
  },
  {
    id: 3,
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Indonesia & AWS",
    issueDate: "24 November 2025",
    expiryDate: "24 November 2028",
    credentialId: "0LZ05MOYNX65",
    verifyUrl: "https://www.dicoding.com/certificates/0LZ05MOYNX65",
    learningHours: "46 Jam Belajar",
    skills: ["JavaScript ES6+", "Asynchronous (Promise, async/await)", "OOP", "Functional Programming"],
    category: "Programming",
    image: "/certificates/cert_7.png",
    featured: true
  },
  {
    id: 4,
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia & Google Developers",
    issueDate: "01 Oktober 2025",
    expiryDate: "01 Oktober 2028",
    credentialId: "72ZDKY55VPYW",
    verifyUrl: "https://www.dicoding.com/certificates/72ZDKY55VPYW",
    learningHours: "60 Jam Belajar",
    skills: ["Python", "OOP", "Unit Testing", "Matriks & Array", "Data Processing"],
    category: "Programming",
    image: "/certificates/cert_5.png",
    featured: true
  },
  {
    id: 5,
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia & Google Cloud Partner",
    issueDate: "31 Oktober 2025",
    expiryDate: "31 Oktober 2028",
    credentialId: "07Z6J7G6JXQR",
    verifyUrl: "https://www.dicoding.com/certificates/07Z6J7G6JXQR",
    learningHours: "10 Jam Belajar",
    skills: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Data for AI"],
    category: "AI",
    image: "/certificates/cert_9.png",
    featured: false
  },
  {
    id: 6,
    title: "Introduction to Tableau Desktop",
    issuer: "IBM SkillsBuild",
    issueDate: "28 September 2026",
    expiryDate: "Seumur Hidup",
    credentialId: "ALM-COURSE_4058857",
    verifyUrl: "https://skillsbuild.org",
    learningHours: "1 Jam Belajar",
    skills: ["Tableau Desktop", "Data Visualization", "BI Dashboard", "Visual Analytics"],
    category: "Data",
    image: "/certificates/cert_1.png",
    featured: false
  },
  {
    id: 7,
    title: "Data Science Landscape",
    issuer: "IBM SkillsBuild",
    issueDate: "28 September 2026",
    expiryDate: "Seumur Hidup",
    credentialId: "ALM-COURSE_4058878",
    verifyUrl: "https://skillsbuild.org",
    learningHours: "1 Jam Belajar",
    skills: ["Data Science Landscape", "Big Data", "Data Lifecycle", "Predictive Analytics"],
    category: "Data",
    image: "/certificates/cert_2.png",
    featured: false
  }
];

export const techStack = [
  {
    category: "Bahasa Pemrograman",
    icon: "Layout",
    skills: [
      { name: "PHP", level: "Mahir", percent: 88, desc: "OOP, MySQL integration, Session", highlight: true },
      { name: "JavaScript (ES6+)", level: "Mahir", percent: 88, desc: "Async/Await, Promise, DOM, Modular, REST API", highlight: true },
      { name: "Dart (Flutter)", level: "Menengah", percent: 80, desc: "Mobile UI, State Management, Cross-Platform", highlight: true },
      { name: "Python", level: "Menengah", percent: 82, desc: "OOP, Unit Testing, Data Structures, Automation", highlight: false },
      { name: "Kotlin", level: "Dasar / Menengah", percent: 72, desc: "Android Native development, Activities, Views", highlight: false },
      { name: "Swift", level: "Dasar", percent: 68, desc: "iOS fundamentals, Swift syntax, UI views", highlight: false }
    ]
  },
  {
    category: "Framework & Tools",
    icon: "Cpu",
    skills: [
      { name: "React.js & Vite", level: "Mahir", percent: 85, desc: "Hooks, SPA, Component Architecture, Fast Refresh", highlight: true },
      { name: "Tailwind CSS", level: "Mahir", percent: 90, desc: "Utility-first, Custom Theme, Responsive UI, Glassmorphism", highlight: true },
      { name: "Node.js & Express", level: "Mahir", percent: 85, desc: "RESTful API, Middleware, JWT Authentication, Routing", highlight: true },
      { name: "Flutter", level: "Menengah", percent: 78, desc: "Cross-platform mobile apps for Android & iOS", highlight: true },
      { name: "Android Studio", level: "Menengah", percent: 75, desc: "Emulators, SDK tools, Gradle build, Debugging", highlight: false },
      { name: "Postman", level: "Mahir", percent: 86, desc: "Automated API testing, Environment variables, Runner", highlight: false }
    ]
  },
  {
    category: "Database & Cloud",
    icon: "Server",
    skills: [
      { name: "MySQL", level: "Mahir", percent: 88, desc: "Database Trigger, Stored Procedure, Relational Schema", highlight: true },
      { name: "Git & GitHub", level: "Mahir", percent: 84, desc: "Version Control, Branching, Repository Management", highlight: true }
    ]
  }
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/sarifahsimamora-afk",
    handle: "@sarifahsimamora-afk",
    color: "#e2e8f0",
    bgHover: "hover:border-[#2c67ed] hover:shadow-[0_0_20px_rgba(44,103,237,0.5)]",
    icon: "Github"
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/6281269709864",
    handle: "0812-6970-9864",
    color: "#25d366",
    bgHover: "hover:border-[#25d366] hover:shadow-[0_0_20px_rgba(37,211,102,0.5)]",
    icon: "Phone"
  },
  {
    name: "Email",
    url: "mailto:sarifahelizabethsimamora@gmail.com",
    handle: "sarifahelizabethsimamora@gmail.com",
    color: "#2c67ed",
    bgHover: "hover:border-[#2c67ed] hover:shadow-[0_0_20px_rgba(44,103,237,0.6)]",
    icon: "Mail"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/sarifah-elizabeth-simamora-20b810369",
    handle: "Sarifah Elizabeth Simamora",
    color: "#0a66c2",
    bgHover: "hover:border-[#0a66c2] hover:shadow-[0_0_20px_rgba(10,102,194,0.5)]",
    icon: "Linkedin"
  },
  {
    name: "Instagram",
    url: "https://instagram.com/zvrifah",
    handle: "@zvrifah",
    color: "#e1306c",
    bgHover: "hover:border-[#e1306c] hover:shadow-[0_0_20px_rgba(225,48,108,0.5)]",
    icon: "Instagram"
  }
];
