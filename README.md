# 🌌 Space Explorer - Personal Portfolio Website

Website portofolio personal bertema luar angkasa (*Cosmic Dark Mode*) dengan dominasi warna hitam pekat (*space void*) dan warna aksen utama **Biru `#2c67ed`**. Dibangun menggunakan **React**, **Tailwind CSS**, dan **Framer Motion**.

---

## ✨ Fitur Utama

1. **🌌 Dynamic Space & Starfield Canvas Background**
   - Efek latar belakang bintang berkedip (*twinkling stars*), meteor/komet jatuh (*shooting stars*), debu kosmik (*cosmic dust*), dan efek *parallax* interaktif mengikuti pergerakan kursor mouse.
2. **🛸 Floating Glow Navbar**
   - Navbar melayang di tengah atas dengan efek *blue glow* `#2c67ed`, *frosted glassmorphism*, indikator tab aktif yang meluncur mulus, serta menu *responsive mobile drawer*.
3. **👨‍🚀 Hero Section Interaktif**
   - Tampilan nama besar dengan tipografi futuristik.
   - Efek teks mengetik sendiri (*Typewriter Effect*) yang bergantian secara dinamis:
     - *"Junior Developer"*
     - *"Tech Enthusiast"*
     - *"Frontend Crafter"*
     - *"Space & Code Explorer"*
   - Visualisasi planet kosmik 3D interaktif dengan cincin orbit (*orbital rings*) dan lencana teknologi melayang (*floating badges*).
4. **🧑‍🚀 Section About Me**
   - Foto profil berbingkai kosmik dengan efek aura siber dan status ketersediaan.
   - **Statistik Project**: Kartu metrik pencapaian (Proyek Selesai, Tahun Eksplorasi, Sertifikasi, dll.).
   - **Riwayat Pendidikan**: *Timeline* pendidikan interaktif dengan informasi institusi, IPK, dan deskripsi.
   - **Pengalaman Kerja & Organisasi**: Kartu rekam jejak peran profesional, pencapaian kunci, serta tag teknologi.
5. **🪐 Section Portfolio Interaktif**
   - **Tab Projects**: Kartu proyek unggulan dengan filter kategori (*Web App, Fullstack, Frontend, UI/UX*), tombol Live Demo, GitHub, dan modal detail proyek.
   - **Tab Certificates**: Sertifikat kompetensi resmi (*Dicoding, Google Cloud, freeCodeCamp, HackerRank*) lengkap dengan ID kredensial dan modal verifikasi.
   - **Tab Tech Stack**: Pengelompokan keahlian (*Frontend, Backend & DB, Tools & Cloud*) dengan indikator *proficiency bar* bercahaya neon.
6. **📡 Section Kontak & Media Sosial**
   - Informasi surel langsung dengan tombol salin cepat (*one-click copy*).
   - Tautan sosial media berdesain kartu glow (*GitHub, LinkedIn, Instagram, Discord, Email*).
   - Form kontak kosmik interaktif dengan validasi input, status pengiriman, serta selebrasi animasi konfeti kosmik (*confetti celebration*).
7. **🚀 Footer Kosmik**
   - Kutipan inspiratif, hak cipta, dan tombol kembali ke atas (*back to top*).

---

## 🛠️ Teknologi yang Digunakan

- **React 18** - Framework UI berbasis komponen
- **Tailwind CSS** - Styling utilitas modern dengan palet warna kosmik & bayangan glow
- **Framer Motion** - Library animasi antarmuka deklaratif
- **Lucide React** - Set ikon modern dan bersih
- **Canvas Confetti** - Efek selebrasi partikel saat pengiriman form
- **Vite** - Bundler dan toolchain berkecepatan tinggi

---

## 🚀 Cara Menjalankan Proyek

### 1. Menjalankan di Mode Development
```bash
npm run dev
```
Buka browser pada alamat: `http://localhost:3000` (atau port yang tertera di terminal).

### 2. Membangun untuk Produksi (Production Build)
```bash
npm run build
```

### 3. Menjalankan Preview Hasil Build
```bash
npm run preview
```

---

## 📁 Struktur Folder

```
Fortofolio/
├── public/              # Aset statis & favicon
├── src/
│   ├── components/      # Komponen Modular
│   │   ├── SpaceBackground.jsx   # Animasi canvas luar angkasa & meteor
│   │   ├── FloatingNavbar.jsx    # Navbar melayang dengan efek glow
│   │   ├── HeroSection.jsx       # Hero dengan nama besar & typewriter
│   │   ├── AboutMeSection.jsx    # Profil, statistik, pendidikan & pengalaman
│   │   ├── PortfolioSection.jsx  # Tab Projects, Certificates, Tech Stack
│   │   ├── ProjectModal.jsx      # Modal popup preview detail proyek
│   │   ├── CertificateModal.jsx  # Modal popup preview kredensial sertifikat
│   │   ├── ContactSection.jsx    # Form kontak & tautan sosial media
│   │   └── Footer.jsx            # Footer & tombol scroll ke atas
│   ├── data/
│   │   └── portfolioData.js      # Data informasi pribadi, proyek, certs & skill
│   ├── App.jsx          # Komponen utama
│   ├── index.css        # Konfigurasi Tailwind & utilitas glassmorphism
│   └── main.jsx         # Entry point React
├── index.html           # File HTML utama dengan Google Fonts
├── tailwind.config.js   # Konfigurasi tema gelap & warna aksen #2c67ed
├── vite.config.js       # Konfigurasi Vite
└── package.json         # Dependensi proyek
```

---

*Dibuat khusus sesuai permintaan dengan tema kosmik modern berdaya tarik visual tinggi.*
