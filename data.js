/* ==========================================================
   RuangTutor — Data Statis & Konfigurasi Studi Kasus IMK/HCI
   ========================================================== */

window.RT_DATA = {
  cities: ["Semua Lokasi", "Banjarmasin", "Banjarbaru", "Martapura", "Online (Zoom/Meet)"],

  subjects: [
    "Pemrograman Web",
    "Algoritma & Struktur Data",
    "Basis Data SQL",
    "Kalkulus & Statistika",
    "UI/UX & Figma",
    "Bahasa Inggris Akademik"
  ],

  modes: ["Semua", "Online", "Offline"],

  promos: [
    {
      id: "p1",
      code: "BELAJAR25",
      badge: "PROMO TERBATAS",
      title: "Diskon 25% Sesi Pertama!",
      subtitle: "Gunakan kode BELAJAR25 untuk semua mentor",
      discountPercent: 25,
      maxDiscount: 30000,
      gradient: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #0EA5E9 100%)"
    },
    {
      id: "p2",
      code: "UTSREADY",
      badge: "PAKET UTS",
      title: "Hemat 20% Persiapan Ujian",
      subtitle: "Berlaku untuk booking minimal 2 jam",
      discountPercent: 20,
      maxDiscount: 40000,
      gradient: "linear-gradient(135deg, #7C2D12 0%, #EA580C 60%, #F59E0B 100%)"
    },
    {
      id: "p3",
      code: "ONLINE15",
      badge: "KELAS DARING",
      title: "Potongan 15% Sesi Online",
      subtitle: "Belajar fleksibel dari kos tanpa macet",
      discountPercent: 15,
      maxDiscount: 20000,
      gradient: "linear-gradient(135deg, #064E3B 0%, #059669 60%, #10B981 100%)"
    },
    {
      id: "p4",
      code: "GRUPHEMAT",
      badge: "BUNDLE TEMAN",
      title: "Ajak Teman Lebih Murah 30%",
      subtitle: "Maksimal 3 mahasiswa dalam 1 sesi privat",
      discountPercent: 30,
      maxDiscount: 45000,
      gradient: "linear-gradient(135deg, #312E81 0%, #6366F1 60%, #8B5CF6 100%)"
    },
    {
      id: "p5",
      code: "MEMBER10",
      badge: "MEMBER SETIA",
      title: "Cashback & Diskon Member 10%",
      subtitle: "Otomatis aktif saat login akun Member",
      discountPercent: 10,
      maxDiscount: 15000,
      gradient: "linear-gradient(135deg, #1F2937 0%, #374151 60%, #F59E0B 140%)"
    }
  ],

  mentors: [
    {
      id: "m1",
      name: "Kak Rafi Pratama",
      role: "Full-Stack Developer • S1 TI",
      university: "Universitas Lambung Mangkurat",
      city: "Banjarmasin",
      distanceKm: 1.4,
      rating: 4.9,
      reviews: 84,
      pricePerHour: 65000,
      subjects: ["Pemrograman Web", "Basis Data SQL"],
      modes: ["Online", "Offline"],
      availableToday: true,
      featured: true,
      verified: true,
      color: "#2563EB",
      accent: "#DBEAFE",
      initials: "RP",
      mapX: 34,
      mapY: 38,
      experience: "4 tahun mengajar praktikum & proyek Laravel/JS",
      locationDetail: "Coworking Kayutangi, Banjarmasin Utara",
      facilities: ["Modul PDF", "Live Coding", "Rekaman Sesi", "Review Tugas"],
      bio: "Membantu mahasiswa memahami HTML, CSS, JavaScript, PHP/Laravel, dan desain relasi MySQL secara praktis sampai proyek selesai.",
      bookedSlots: ["09.00", "13.00", "14.00", "19.00"],
      gallery: [
        { label: "Sesi Live Coding Web", bg: "linear-gradient(135deg, #1E3A8A, #3B82F6)" },
        { label: "Review Skema Database", bg: "linear-gradient(135deg, #0F172A, #1D4ED8)" },
        { label: "Ruang Diskusi Kayutangi", bg: "linear-gradient(135deg, #1E40AF, #0EA5E9)" }
      ]
    },
    {
      id: "m2",
      name: "Kak Nadia Aulia",
      role: "UI/UX Designer • Mentor Figma",
      university: "Politeknik Negeri Banjarmasin",
      city: "Banjarbaru",
      distanceKm: 2.8,
      rating: 4.8,
      reviews: 62,
      pricePerHour: 60000,
      subjects: ["UI/UX & Figma", "Pemrograman Web"],
      modes: ["Online", "Offline"],
      availableToday: true,
      featured: true,
      verified: true,
      color: "#D97706",
      accent: "#FEF3C7",
      initials: "NA",
      mapX: 68,
      mapY: 30,
      experience: "3+ tahun di produk digital & Design Thinking",
      locationDetail: "Kopi Literasi, Loktabat Selatan, Banjarbaru",
      facilities: ["Template Figma", "Review Portofolio", "Feedback UX", "Sertifikat Mini"],
      bio: "Spesialis membimbing riset pengguna, wireframe Lo-Fi/Hi-Fi, auto-layout Figma, hingga persiapan presentasi tugas IMK/HCI.",
      bookedSlots: ["10.00", "11.00", "16.00", "20.00"],
      gallery: [
        { label: "Workshop Design Thinking", bg: "linear-gradient(135deg, #92400E, #F59E0B)" },
        { label: "Prototyping Figma Interaktif", bg: "linear-gradient(135deg, #78350F, #EA580C)" },
        { label: "Critique & Usability Test", bg: "linear-gradient(135deg, #B45309, #FBBF24)" }
      ]
    },
    {
      id: "m3",
      name: "Kak Dimas Saputra",
      role: "Data Analyst • Asisten Lab",
      university: "UNISKA MAB",
      city: "Banjarmasin",
      distanceKm: 2.1,
      rating: 4.7,
      reviews: 51,
      pricePerHour: 55000,
      subjects: ["Basis Data SQL", "Kalkulus & Statistika"],
      modes: ["Online", "Offline"],
      availableToday: true,
      featured: false,
      verified: true,
      color: "#059669",
      accent: "#D1FAE5",
      initials: "DS",
      mapX: 52,
      mapY: 64,
      experience: "3 tahun asisten lab Basis Data & Statistika",
      locationDetail: "Perpustakaan Kampus Adhyaksa, Banjarmasin",
      facilities: ["Latihan Soal", "Dataset Nyata", "Cheat Sheet SQL", "Q&A WA"],
      bio: "Pendekatan sabar dan terstruktur untuk query SQL kompleks, normalisasi tabel, probabilitas, regresi, dan kalkulus dasar.",
      bookedSlots: ["08.00", "12.00", "15.00", "18.00"],
      gallery: [
        { label: "Bedah Query & Normalisasi", bg: "linear-gradient(135deg, #065F46, #10B981)" },
        { label: "Latihan Statistika UTS", bg: "linear-gradient(135deg, #064E3B, #059669)" }
      ]
    },
    {
      id: "m4",
      name: "Kak Alya Rahmawati",
      role: "Competitive Programmer",
      university: "Universitas Lambung Mangkurat",
      city: "Banjarbaru",
      distanceKm: 3.6,
      rating: 4.9,
      reviews: 47,
      pricePerHour: 70000,
      subjects: ["Algoritma & Struktur Data", "Pemrograman Web"],
      modes: ["Online", "Offline"],
      availableToday: false,
      featured: true,
      verified: true,
      color: "#7C3AED",
      accent: "#EDE9FE",
      initials: "AR",
      mapX: 78,
      mapY: 62,
      experience: "Finalis Gemastik & mentor C++/Python",
      locationDetail: "Study Space Q-Mall, Banjarbaru",
      facilities: ["Tracing Kode", "Bank Soal", "Rekaman Sesi", "Roadmap Belajar"],
      bio: "Menjelaskan logika array, linked list, tree, graph, dan rekursi dengan visualisasi sederhana agar mudah dipahami pemula.",
      bookedSlots: ["09.00", "10.00", "11.00", "13.00", "14.00", "17.00", "19.00", "20.00"],
      gallery: [
        { label: "Visualisasi Struktur Data", bg: "linear-gradient(135deg, #4C1D95, #8B5CF6)" },
        { label: "Debugging C++ & Python", bg: "linear-gradient(135deg, #312E81, #6366F1)" }
      ]
    },
    {
      id: "m5",
      name: "Kak Fajar Hidayat",
      role: "English Academic Tutor",
      university: "UIN Antasari Banjarmasin",
      city: "Martapura",
      distanceKm: 4.5,
      rating: 4.8,
      reviews: 39,
      pricePerHour: 50000,
      subjects: ["Bahasa Inggris Akademik"],
      modes: ["Online", "Offline"],
      availableToday: true,
      featured: false,
      verified: false,
      color: "#DC2626",
      accent: "#FEE2E2",
      initials: "FH",
      mapX: 22,
      mapY: 72,
      experience: "TOEFL 590 • Tutor presentasi & jurnal",
      locationDetail: "Cafe Taman Cahaya Bumi, Martapura",
      facilities: ["Proofread Paper", "Simulasi Speaking", "Modul Grammar", "Audio Latihan"],
      bio: "Bantu mahasiswa membaca jurnal internasional, menyusun abstrak bahasa Inggris, dan latihan presentasi kelas tanpa gugup.",
      bookedSlots: ["10.00", "14.00", "17.00"],
      gallery: [
        { label: "Latihan Academic Writing", bg: "linear-gradient(135deg, #7F1D1D, #EF4444)" },
        { label: "Simulasi Presentasi Kelas", bg: "linear-gradient(135deg, #991B1B, #F97316)" }
      ]
    },
    {
      id: "m6",
      name: "Kak Sinta Maharani",
      role: "Math & Algorithm Mentor",
      university: "ITB (Alumni) • Online",
      city: "Online (Zoom/Meet)",
      distanceKm: 0.0,
      rating: 5.0,
      reviews: 109,
      pricePerHour: 75000,
      subjects: ["Kalkulus & Statistika", "Algoritma & Struktur Data"],
      modes: ["Online"],
      availableToday: true,
      featured: true,
      verified: true,
      color: "#0284C7",
      accent: "#E0F2FE",
      initials: "SM",
      mapX: 50,
      mapY: 18,
      experience: "5 tahun tutor online mahasiswa seluruh Indonesia",
      locationDetail: "Google Meet / Zoom HD (Interactive Board)",
      facilities: ["Papan Tulis Digital", "Rekaman HD", "Latihan PDF", "Konsultasi PR"],
      bio: "Menyederhanakan materi kalkulus, aljabar linear, dan analisis kompleksitas algoritma agar siap menghadapi UTS & UAS.",
      bookedSlots: ["08.00", "13.00", "16.00", "20.00"],
      gallery: [
        { label: "Interactive Whiteboard Class", bg: "linear-gradient(135deg, #0C4A6E, #0EA5E9)" },
        { label: "Pembahasan Soal UAS", bg: "linear-gradient(135deg, #075985, #38BDF8)" }
      ]
    }
  ],

  timeSlots: [
    "08.00", "09.00", "10.00", "11.00", "12.00", "13.00", "14.00",
    "15.00", "16.00", "17.00", "18.00", "19.00", "20.00", "21.00"
  ],

  defaultMember: {
    name: "Aulia Rahman",
    phone: "081234567890",
    email: "aulia.rahman@mhs.ac.id",
    campus: "Semester 5 — Teknik Informatika",
    balance: 250000
  },

  initialNotifications: [
    {
      id: "n1",
      title: "Diskon 25% Sesi Pertama!",
      body: "Pakai kode BELAJAR25 sebelum akhir minggu ini.",
      time: "10 mnt lalu",
      unread: true
    },
    {
      id: "n2",
      title: "Slot Malam Kak Rafi Tersedia",
      body: "Tersisa jadwal pukul 20.00 & 21.00 hari ini.",
      time: "1 jam lalu",
      unread: true
    },
    {
      id: "n3",
      title: "Tips Persiapan UAS IMK",
      body: "Cek mentor UI/UX & Figma untuk review slide presentasi.",
      time: "Kemarin",
      unread: false
    }
  ],

  userFlowSteps: [
    { no: 1, title: "Buka Aplikasi", desc: "User membuka RuangTutor dan melihat promo serta rekomendasi mentor." },
    { no: 2, title: "Cari & Filter Mentor", desc: "User memfilter berdasarkan lokasi, mata kuliah, mode belajar, dan harga." },
    { no: 3, title: "Pilih Mentor", desc: "User menekan kartu mentor yang sesuai dari tampilan List atau Peta." },
    { no: 4, title: "Lihat Detail & Jadwal", desc: "User memeriksa profil, ulasan, tarif, tanggal, dan slot jam kosong." },
    { no: 5, title: "Klik Booking Sesi", desc: "User menekan tombol sticky Booking Sesi untuk memulai pemesanan." },
    { no: 6, title: "Verifikasi Login / Tamu", desc: "Jika belum login, user mengisi data tamu atau masuk sebagai Member." },
    { no: 7, title: "Rincian & Kode Promo", desc: "Sistem menampilkan ringkasan biaya, diskon promo, dan metode bayar." },
    { no: 8, title: "Pembayaran Non-Tunai", desc: "User membayar lewat QRIS, GoPay, OVO, atau Transfer Bank." },
    { no: 9, title: "Notifikasi & E-Tiket QR", desc: "Konfirmasi berhasil, suara chime, toast, dan E-Tiket QR terbit otomatis." }
  ],

  uxLaws: [
    { name: "Fitts's Law", usage: "Tombol sticky lebar di bawah layar, bottom nav, dan kontrol pin peta.", benefit: "Mempercepat jangkauan jempol di thumb zone dan menekan risiko salah ketuk." },
    { name: "Hick's Law", usage: "Filter dipecah ke bottom sheet/drawer terpisah & checkout bertahap.", benefit: "Mengurangi beban kognitif saat memilih mentor dan jadwal." },
    { name: "Jakob's Law", usage: "Bottom nav 3 tab, ikon standar, kartu mentor & E-Tiket QR yang familier.", benefit: "Pengguna langsung paham alur aplikasi tanpa kurva belajar panjang." },
    { name: "Postel's Law", usage: "Fallback localStorage dengan try/catch, fallback clipboard & validasi ramah.", benefit: "Aplikasi tetap stabil terhadap variasi input dan lingkungan browser." },
    { name: "Tesler's Law", usage: "Hitung jarak/ETA otomatis, kunci slot terpesan, hitung diskon & autofill member.", benefit: "Kompleksitas logika ditangani sistem, pengguna fokus pada keputusan inti." },
    { name: "Von Restorff Effect", usage: "Titik merah notifikasi, badge jarak, dan CTA oranye-emas menonjol.", benefit: "Elemen aksi & informasi kritis cepat dipindai mata." },
    { name: "Peak–End Rule", usage: "Layar sukses dengan centang besar, status lunas, E-Tiket QR & suara chime.", benefit: "Memberi kesan akhir yang jelas, aman, dan memuaskan setelah transaksi." },
    { name: "Aesthetic–Usability Effect", usage: "Header navy kontras tinggi, aksen amber, tipografi Inter & kartu rapi.", benefit: "Membangun kepercayaan dan toleransi lebih tinggi terhadap interaksi." },
    { name: "Miller's Law", usage: "Chunking informasi di kartu mentor, kalender 7 kolom & grid slot jam.", benefit: "Informasi mudah dipindai dan diingat dalam kapasitas kerja memori." },
    { name: "Gestalt Principles", usage: "Kartu putih di atas kanvas #F4F6FB, spasi rapat label-input, backdrop modal.", benefit: "Memperjelas hubungan antar elemen tanpa teks instruksi berlebihan." }
  ],

  uiCategoriesSummary: [
    { category: "1. Fondasi, Wadah & Struktur Konten", count: 4, pct: "17,4%" },
    { category: "2. Tombol & Pemicu Aksi", count: 3, pct: "13,0%" },
    { category: "3. Kontrol Input & Pemilihan Data", count: 5, pct: "21,7%" },
    { category: "4. Navigasi & Sistem Menu", count: 4, pct: "17,4%" },
    { category: "5. Overlay & Tampilan Sekunder", count: 3, pct: "13,0%" },
    { category: "6. Umpan Balik, Status & Bantuan", count: 4, pct: "17,4%" }
  ],

  persona: {
    name: "Nadia Putri (20 th)",
    role: "Mahasiswa Semester 5 — Teknik Informatika",
    location: "Banjarmasin",
    bio: "Aktif kuliah dan organisasi, sering kesulitan memahami materi praktikum & kalkulus menjelang UTS/UAS. Butuh mentor privat terpercaya dengan jadwal jelas dan pembayaran non-tunai.",
    goals: [
      "Menemukan mentor sesuai mata kuliah & budget mahasiswa.",
      "Melihat jadwal kosong real-time tanpa chat satu per satu.",
      "Membayar secara non-tunai dan mendapat bukti jadwal jelas."
    ],
    pains: [
      "Informasi tarif & ketersediaan mentor tidak transparan.",
      "Sering bentrok jadwal atau mentor tidak membalas chat.",
      "Khawatir salah memilih mentor yang tidak cocok gaya mengajarnya."
    ]
  }
};
