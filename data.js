/* ==========================================================
   RuangTutor — Rich Production Dummy Dataset
   100% Client-Side • Zero External Broken Image Links
   ========================================================== */

window.RT_DATA = {
  cities: ["Semua Lokasi", "Banjarmasin", "Banjarbaru", "Martapura", "Online (Zoom/Meet)"],

  categories: [
    { id: "web", label: "Web Dev", subject: "Pemrograman Web", bg: "#E0F7FA", fg: "#00838F", ico: "💻" },
    { id: "algo", label: "Algoritma", subject: "Algoritma & Struktur Data", bg: "#EDE9FE", fg: "#6D28D9", ico: "🧩" },
    { id: "sql", label: "Basis Data", subject: "Basis Data SQL", bg: "#DCFCE7", fg: "#15803D", ico: "🗄️" },
    { id: "math", label: "Kalkulus", subject: "Kalkulus & Statistika", bg: "#FEF3C7", fg: "#B45309", ico: "📐" },
    { id: "uiux", label: "UI/UX", subject: "UI/UX & Figma", bg: "#FFE4E6", fg: "#BE123C", ico: "🎨" },
    { id: "eng", label: "Inggris", subject: "Bahasa Inggris Akademik", bg: "#DBEAFE", fg: "#1D4ED8", ico: "📘" },
    { id: "online", label: "Kelas Online", mode: "Online", bg: "#E0F2FE", fg: "#0369A1", ico: "🎥" },
    { id: "promo", label: "Voucher", route: "promos", bg: "#FFF2EC", fg: "#EA580C", ico: "🏷️" }
  ],

  subjects: [
    "Pemrograman Web",
    "Algoritma & Struktur Data",
    "Basis Data SQL",
    "Kalkulus & Statistika",
    "UI/UX & Figma",
    "Bahasa Inggris Akademik"
  ],

  packages: [
    { id: 1, label: "1 Sesi", sub: "Fleksibel", mult: 1, discountPct: 0 },
    { id: 4, label: "4 Sesi", sub: "Hemat 10%", mult: 4, discountPct: 10 },
    { id: 8, label: "8 Sesi", sub: "Hemat 15%", mult: 8, discountPct: 15 }
  ],

  timeSlots: ["08.00", "09.00", "10.00", "11.00", "13.00", "14.00", "15.00", "16.00", "18.00", "19.00", "20.00", "21.00"],

  promos: [
    {
      code: "BELAJAR25",
      badge: "PENGGUNA BARU",
      title: "Diskon 25% Sesi Pertama",
      desc: "Potongan hingga Rp 35.000 untuk semua mentor tanpa minimum sesi.",
      validUntil: "31 Des 2026",
      discountPercent: 25,
      maxDiscount: 35000,
      minHours: 1,
      modeOnly: null,
      gradient: "linear-gradient(135deg, #FF6B2C 0%, #F59E0B 100%)"
    },
    {
      code: "UTSREADY",
      badge: "PAKET UJIAN",
      title: "Hemat 20% Persiapan UTS/UAS",
      desc: "Potongan hingga Rp 50.000 khusus pemesanan minimal 2 jam atau paket.",
      validUntil: "15 Jan 2027",
      discountPercent: 20,
      maxDiscount: 50000,
      minHours: 2,
      modeOnly: null,
      gradient: "linear-gradient(135deg, #0B7A8A 0%, #0EA5B7 100%)"
    },
    {
      code: "ONLINE15",
      badge: "KELAS DARING",
      title: "Diskon 15% Kelas Online",
      desc: "Belajar fleksibel dari rumah lewat Zoom/Meet, maks. potongan Rp 25.000.",
      validUntil: "20 Jan 2027",
      discountPercent: 15,
      maxDiscount: 25000,
      minHours: 1,
      modeOnly: "Online",
      gradient: "linear-gradient(135deg, #1D4ED8 0%, #0EA5E9 100%)"
    },
    {
      code: "MEMBER10",
      badge: "MEMBER AKTIF",
      title: "Diskon Member 10% Tiap Sesi",
      desc: "Aktif otomatis untuk pengguna terdaftar saat tidak memakai kode lain.",
      validUntil: "Berlaku Terus",
      discountPercent: 10,
      maxDiscount: 20000,
      minHours: 1,
      modeOnly: null,
      gradient: "linear-gradient(135deg, #065F46 0%, #10B981 100%)"
    },
    {
      code: "GRUPHEMAT",
      badge: "BELAJAR BARENG",
      title: "Hemat 30% Sesi Kelompok",
      desc: "Potongan hingga Rp 60.000 untuk booking minimal 3 jam bersama teman.",
      validUntil: "31 Jan 2027",
      discountPercent: 30,
      maxDiscount: 60000,
      minHours: 3,
      modeOnly: null,
      gradient: "linear-gradient(135deg, #6D28D9 0%, #8B5CF6 100%)"
    },
    {
      code: "KAMPUSKU",
      badge: "PROMO KAMPUS",
      title: "Cashback & Potongan Rp 15.000",
      desc: "Berlaku untuk seluruh mahasiswa dengan transaksi minimal Rp 50.000.",
      validUntil: "28 Feb 2027",
      discountPercent: 18,
      maxDiscount: 15000,
      minHours: 1,
      modeOnly: null,
      gradient: "linear-gradient(135deg, #BE123C 0%, #F43F5E 100%)"
    }
  ],

  mentors: [
    {
      id: "m1", name: "Kak Rafi Pratama", initials: "RP", color: "#0B7A8A", bg: "#E0F7FA",
      role: "Full-Stack Developer • S1 TI", university: "Universitas Lambung Mangkurat",
      city: "Banjarmasin", distanceKm: 1.4, rating: 4.9, reviewsCount: 84, sessionsDone: 312,
      pricePerHour: 65000, subjects: ["Pemrograman Web", "Basis Data SQL"], modes: ["Online", "Offline"],
      availableToday: true, verified: true, experience: "4 tahun mengajar praktikum Web & Laravel",
      locationDetail: "Coworking Kayutangi, Banjarmasin Utara", mapX: 28, mapY: 36,
      facilities: ["Live Coding", "Modul PDF", "Review Tugas", "Rekaman Sesi"],
      bio: "Membantu mahasiswa memahami HTML, CSS, JavaScript, PHP/Laravel, dan desain relasi MySQL secara terstruktur hingga proyek tugas besar tuntas.",
      bookedSlots: ["09.00", "13.00", "19.00"],
      reviews: [
        { author: "Fadli M.", campus: "TI Sem. 5", rating: 5, date: "12 Des 2026", comment: "Penjelasan relasi database & JavaScript DOM mudah sekali dipahami." },
        { author: "Sari N.", campus: "SI Sem. 3", rating: 5, date: "28 Nov 2026", comment: "Dibimbing sampai aplikasi web tugas UTS jalan tanpa error!" }
      ]
    },
    {
      id: "m2", name: "Kak Nadia Aulia", initials: "NA", color: "#C2410C", bg: "#FFEDD5",
      role: "Product Designer • Mentor UI/UX", university: "Politeknik Negeri Banjarmasin",
      city: "Banjarbaru", distanceKm: 2.6, rating: 4.9, reviewsCount: 67, sessionsDone: 248,
      pricePerHour: 60000, subjects: ["UI/UX & Figma", "Pemrograman Web"], modes: ["Online", "Offline"],
      availableToday: true, verified: true, experience: "3+ tahun praktisi UI/UX & Design Thinking",
      locationDetail: "Kopi Literasi, Loktabat Selatan, Banjarbaru", mapX: 66, mapY: 28,
      facilities: ["Template Figma", "Review Portofolio", "Feedback UX", "Tips Presentasi"],
      bio: "Spesialis membimbing riset pengguna, wireframe Lo-Fi/Hi-Fi, Design System Figma, hingga penyusunan kajian hukum UX untuk UAS IMK.",
      bookedSlots: ["10.00", "15.00", "20.00"],
      reviews: [
        { author: "Rina P.", campus: "TI Sem. 5", rating: 5, date: "19 Des 2026", comment: "Slide UAS IMK saya jadi jauh lebih rapi dan terstruktur." }
      ]
    },
    {
      id: "m3", name: "Kak Dimas Saputra", initials: "DS", color: "#047857", bg: "#D1FAE5",
      role: "Data Analyst • Asisten Lab", university: "UNISKA MAB",
      city: "Banjarmasin", distanceKm: 2.1, rating: 4.8, reviewsCount: 53, sessionsDone: 190,
      pricePerHour: 55000, subjects: ["Basis Data SQL", "Kalkulus & Statistika"], modes: ["Online", "Offline"],
      availableToday: true, verified: true, experience: "3 tahun asisten lab SQL & Statistika",
      locationDetail: "Ruang Diskusi Adhyaksa, Banjarmasin", mapX: 46, mapY: 62,
      facilities: ["Latihan Soal", "Dataset Nyata", "Cheat Sheet SQL", "Q&A WA"],
      bio: "Pendekatan sabar dan step-by-step untuk query JOIN, normalisasi tabel, probabilitas, regresi linear, dan kalkulus dasar.",
      bookedSlots: ["08.00", "14.00", "18.00"],
      reviews: [
        { author: "Bima R.", campus: "TI Sem. 3", rating: 5, date: "05 Des 2026", comment: "Akhirnya paham normalisasi 1NF–3NF dan subquery SQL!" }
      ]
    },
    {
      id: "m4", name: "Kak Alya Rahmawati", initials: "AR", color: "#6D28D9", bg: "#EDE9FE",
      role: "Software Engineer • C++ & Python", university: "Universitas Lambung Mangkurat",
      city: "Banjarbaru", distanceKm: 3.4, rating: 4.9, reviewsCount: 71, sessionsDone: 265,
      pricePerHour: 70000, subjects: ["Algoritma & Struktur Data", "Pemrograman Web"], modes: ["Online", "Offline"],
      availableToday: false, verified: true, experience: "Finalis Gemastik • Mentor Kompetisi Coding",
      locationDetail: "Study Space Q-Mall, Banjarbaru", mapX: 80, mapY: 58,
      facilities: ["Tracing Kode", "Bank Soal", "Rekaman Sesi", "Roadmap Belajar"],
      bio: "Mengurai konsep array, linked list, stack/queue, tree, graph, dan rekursi dengan ilustrasi sederhana agar cepat dikuasai.",
      bookedSlots: ["09.00", "10.00", "13.00", "14.00", "16.00", "19.00", "20.00"],
      reviews: [
        { author: "Hendra W.", campus: "Ilkom Sem. 3", rating: 5, date: "14 Des 2026", comment: "Tracing rekursi & BFS/DFS langsung kebayang!" }
      ]
    },
    {
      id: "m5", name: "Kak Fajar Hidayat", initials: "FH", color: "#BE123C", bg: "#FFE4E6",
      role: "Academic English Tutor", university: "UIN Antasari Banjarmasin",
      city: "Martapura", distanceKm: 4.5, rating: 4.8, reviewsCount: 41, sessionsDone: 158,
      pricePerHour: 50000, subjects: ["Bahasa Inggris Akademik"], modes: ["Online", "Offline"],
      availableToday: true, verified: true, experience: "TOEFL ITP 593 • Tutor Jurnal & Speaking",
      locationDetail: "Cafe Taman Cahaya Bumi, Martapura", mapX: 20, mapY: 70,
      facilities: ["Proofread Paper", "Simulasi Speaking", "Modul Grammar", "Audio Latihan"],
      bio: "Membantu mahasiswa memahami jurnal internasional, menyusun abstrak akademik, serta meningkatkan percaya diri saat presentasi bahasa Inggris.",
      bookedSlots: ["10.00", "15.00"],
      reviews: [
        { author: "Lia K.", campus: "Manajemen Sem. 7", rating: 5, date: "02 Des 2026", comment: "Sangat membantu revisi abstrak skripsi dan latihan sidang!" }
      ]
    },
    {
      id: "m6", name: "Kak Sinta Maharani", initials: "SM", color: "#0369A1", bg: "#E0F2FE",
      role: "Math & Algorithm Specialist", university: "Alumni ITB • Kelas Online",
      city: "Online (Zoom/Meet)", distanceKm: 0, rating: 5.0, reviewsCount: 109, sessionsDone: 420,
      pricePerHour: 75000, subjects: ["Kalkulus & Statistika", "Algoritma & Struktur Data"], modes: ["Online"],
      availableToday: true, verified: true, experience: "5 tahun tutor online mahasiswa se-Indonesia",
      locationDetail: "Google Meet / Zoom HD + Papan Digital", mapX: 52, mapY: 18,
      facilities: ["Papan Digital HD", "Rekaman Video", "Modul Latihan", "Konsultasi PR"],
      bio: "Menyederhanakan materi kalkulus lanjut, aljabar linear, dan analisis kompleksitas algoritma untuk persiapan UTS/UAS.",
      bookedSlots: ["08.00", "13.00", "20.00"],
      reviews: [
        { author: "Taufik A.", campus: "TI Sem. 1", rating: 5, date: "20 Des 2026", comment: "Kalkulus terasa gampang! Papan tulis digitalnya jelas banget." }
      ]
    },
    {
      id: "m7", name: "Kak Bagas Nugroho", initials: "BN", color: "#1D4ED8", bg: "#DBEAFE",
      role: "Backend Engineer • Node & MySQL", university: "Universitas Lambung Mangkurat",
      city: "Banjarmasin", distanceKm: 1.9, rating: 4.7, reviewsCount: 38, sessionsDone: 142,
      pricePerHour: 60000, subjects: ["Pemrograman Web", "Basis Data SQL"], modes: ["Online", "Offline"],
      availableToday: true, verified: true, experience: "3 tahun membangun REST API & deploy cloud",
      locationDetail: "Perpustakaan Daerah, Banjarmasin", mapX: 38, mapY: 48,
      facilities: ["Debug Live", "Struktur API", "Git & Deploy", "Ringkasan PDF"],
      bio: "Cocok untuk mahasiswa yang sedang mengerjakan proyek backend, autentikasi, query optimization, maupun deploy ke GitHub/hosting.",
      bookedSlots: ["11.00", "16.00", "21.00"],
      reviews: [
        { author: "Yoga S.", campus: "TI Sem. 6", rating: 5, date: "10 Des 2026", comment: "Deploy & struktur folder project langsung rapi." }
      ]
    },
    {
      id: "m8", name: "Kak Putri Ramadhani", initials: "PR", color: "#0F766E", bg: "#CCFBF1",
      role: "UX Researcher & Design Tutor", university: "Online (Zoom/Meet)",
      city: "Online (Zoom/Meet)", distanceKm: 0, rating: 4.9, reviewsCount: 44, sessionsDone: 175,
      pricePerHour: 58000, subjects: ["UI/UX & Figma", "Bahasa Inggris Akademik"], modes: ["Online"],
      availableToday: true, verified: true, experience: "3 tahun UX Research di startup edukasi",
      locationDetail: "Zoom Meeting HD", mapX: 60, mapY: 44,
      facilities: ["Panduan Riset", "Review Persona", "Usability Test", "Slide Feedback"],
      bio: "Membantu menyusun Empathy Map, User Persona, POV, HMW, dan pengujian usability yang tajam untuk laporan tugas maupun lomba.",
      bookedSlots: ["09.00", "14.00"],
      reviews: [
        { author: "Dewi A.", campus: "SI Sem. 5", rating: 5, date: "17 Des 2026", comment: "Review usability testing-nya detail & langsung bisa dipakai!" }
      ]
    },
    {
      id: "m9", name: "Kak Reza Mahendra", initials: "RM", color: "#B45309", bg: "#FEF3C7",
      role: "Statistika & Python Data Mentor", university: "Politeknik Negeri Banjarmasin",
      city: "Banjarbaru", distanceKm: 3.1, rating: 4.8, reviewsCount: 49, sessionsDone: 188,
      pricePerHour: 62000, subjects: ["Kalkulus & Statistika", "Algoritma & Struktur Data"], modes: ["Online", "Offline"],
      availableToday: true, verified: true, experience: "Asisten dosen Statistika & Data Mining",
      locationDetail: "Ruang Belajar Simpang Empat, Banjarbaru", mapX: 74, mapY: 40,
      facilities: ["Notebook Python", "Latihan Ujian", "Interpretasi Data", "Q&A Tugas"],
      bio: "Belajar statistika inferensial, uji hipotesis, regresi, dan pengolahan data Python dari nol secara aplikatif.",
      bookedSlots: ["10.00", "18.00"],
      reviews: [
        { author: "Nisa F.", campus: "Statistika Sem. 4", rating: 5, date: "08 Des 2026", comment: "Uji-t & ANOVA jadi masuk akal banget." }
      ]
    }
  ],

  testimonials: [
    { name: "Rina Pratiwi", role: "TI Semester 5 • ULM", text: "Cari mentor untuk review proyek web & slide IMK jadi super cepat. Jadwal langsung kelihatan tanpa harus chat satu-satu." },
    { name: "Fadli Maulana", role: "SI Semester 3 • Poliban", text: "Fitur slot jam & pembayaran QRIS-nya enak banget, beres kurang dari 1 menit dan langsung dapat E-Tiket QR." },
    { name: "Nisa Febrianti", role: "Ilkom Semester 4 • UNISKA", text: "Harganya ramah mahasiswa, apalagi kalau ambil paket 4 sesi + kode promo. Sangat membantu menjelang UAS!" }
  ],

  defaultUser: {
    name: "Dhea Arimbi",
    email: "dhea@mahasiswa.ac.id",
    phone: "081234567890",
    campus: "Semester 5 • Teknik Informatika",
    balance: 250000
  }
};
