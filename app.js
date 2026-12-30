/* ==========================================================
   RuangTutor — Interactive Mobile Web SPA Logic
   Menerapkan 23+ Elemen UI (NN/G) & 10 Hukum UX
   ========================================================== */

(function () {
  const D = window.RT_DATA;
  const STORAGE_KEY = "ruangtutor_state_v1";

  // SVG Icons inline (zero external dependency)
  const ICONS = {
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',
    calendar: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    bell: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m15 18-6-6 6-6"/></svg>',
    star: '<svg width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" stroke-width="1.5"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    filter: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
    sort: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/></svg>',
    chat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    qr: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3"/></svg>',
    copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
  };

  function getTodayISO() {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  }

  function formatRupiah(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function formatDateID(iso) {
    if (!iso) return "-";
    const d = new Date(iso + "T00:00:00");
    const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  }

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function savePersisted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        isMember: state.isMember,
        member: state.member,
        bookings: state.bookings,
        savedMentorIds: state.savedMentorIds,
        notifications: state.notifications
      }));
    } catch (e) {
      // Postel's Law: fallback silent jika storage dibatasi
    }
  }

  const persisted = loadPersisted();

  const state = {
    screen: "home", // home | search | detail | checkout | success | bookings | profile
    isMember: persisted ? !!persisted.isMember : false,
    member: persisted?.member || { ...D.defaultMember },
    searchQuery: "",
    selectedCity: "Semua Lokasi",
    selectedMode: "Semua", // Semua | Online | Offline
    selectedSubjects: [],
    availableTodayOnly: false,
    sortBy: "distance", // distance | price | rating
    viewMode: "list", // list | map
    travelMode: "motor", // motor | mobil | jalan
    selectedMapMentorId: "m1",
    carouselIndex: 0,
    galleryIndex: 0,
    activeMentorId: "m1",
    selectedDate: getTodayISO(),
    calendarMonthOffset: 0,
    selectedSlots: ["19.00", "20.00"],
    bookingMode: "Online",
    recurringWeekly: false,
    promoCode: "",
    paymentMethod: "QRIS",
    checkoutForm: {
      name: "",
      phone: "",
      notes: ""
    },
    checkoutError: "",
    bookingFilterTab: "aktif", // aktif | selesai | dibatalkan
    lastCreatedBooking: null,
    savedMentorIds: persisted?.savedMentorIds || ["m1", "m2"],
    notifications: persisted?.notifications || D.initialNotifications.map((n) => ({ ...n })),
    bookings: persisted?.bookings || [
      {
        id: "RT-2026-0142",
        mentorId: "m1",
        mentorName: "Kak Rafi Pratama",
        subject: "Pemrograman Web",
        mode: "Online",
        date: getTodayISO(),
        slots: ["20.00", "21.00"],
        total: 100000,
        paymentMethod: "QRIS",
        status: "aktif",
        customerName: "Aulia Rahman"
      },
      {
        id: "RT-2026-0098",
        mentorId: "m2",
        mentorName: "Kak Nadia Aulia",
        subject: "UI/UX & Figma",
        mode: "Offline",
        date: "2026-12-18",
        slots: ["15.00"],
        total: 60000,
        paymentMethod: "GoPay",
        status: "selesai",
        customerName: "Aulia Rahman"
      }
    ],
    chatMessages: {
      m1: [{ from: "mentor", text: "Halo! Ada materi Web atau SQL yang sedang disiapkan untuk UTS/UAS?" }],
      m2: [{ from: "mentor", text: "Hai! Boleh kirim link Figma atau brief tugas yang mau direview ya." }]
    }
  };

  // DOM References
  const screenEl = document.getElementById("screen-content");
  const bottomNavEl = document.getElementById("bottom-nav");
  const backdropEl = document.getElementById("overlay-backdrop");
  const sheetEl = document.getElementById("bottom-sheet");
  const modalEl = document.getElementById("modal-dialog");
  const drawerEl = document.getElementById("drawer-panel");
  const toastContainer = document.getElementById("toast-container");

  // Init bottom nav icons
  document.getElementById("nav-icon-home").innerHTML = ICONS.home;
  document.getElementById("nav-icon-bookings").innerHTML = ICONS.calendar;
  document.getElementById("nav-icon-profile").innerHTML = ICONS.user;

  // Audio Chime (Peak-End Rule feedback)
  function playChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.11 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.11);
        osc.stop(ctx.currentTime + i * 0.11 + 0.36);
      });
    } catch (e) {
      // Ignore if audio blocked
    }
  }

  function showToast(message, type = "info") {
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.innerHTML = `<div>${message}</div>`;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(-8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  // Clipboard with fallback (Postel's Law)
  function copyText(text, label = "Kode") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`${label} <b>${text}</b> berhasil disalin.`, "success");
      }).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`${label} <b>${text}</b> berhasil disalin.`, "success");
    } catch (e) {
      showToast(`Salin manual: <b>${text}</b>`, "info");
    }
  }

  function getMentor(id) {
    return D.mentors.find((m) => m.id === id) || D.mentors[0];
  }

  function getFilteredMentors() {
    let list = D.mentors.slice();
    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((m) =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.city.toLowerCase().includes(q) ||
        m.subjects.some((s) => s.toLowerCase().includes(q))
      );
    }
    if (state.selectedCity !== "Semua Lokasi") {
      list = list.filter((m) => m.city === state.selectedCity);
    }
    if (state.selectedMode !== "Semua") {
      list = list.filter((m) => m.modes.includes(state.selectedMode));
    }
    if (state.selectedSubjects.length > 0) {
      list = list.filter((m) => m.subjects.some((s) => state.selectedSubjects.includes(s)));
    }
    if (state.availableTodayOnly) {
      list = list.filter((m) => m.availableToday);
    }

    if (state.sortBy === "price") list.sort((a, b) => a.pricePerHour - b.pricePerHour);
    else if (state.sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
    else list.sort((a, b) => a.distanceKm - b.distanceKm);

    return list;
  }

  function calcPricing(mentor) {
    const hours = Math.max(1, state.selectedSlots.length);
    const subtotal = mentor.pricePerHour * hours;
    let discount = 0;
    let appliedCode = "";

    const code = state.promoCode.trim().toUpperCase();
    const promo = D.promos.find((p) => p.code === code);
    if (promo) {
      if (promo.code === "UTSREADY" && hours < 2) {
        // butuh minimal 2 jam
      } else if (promo.code === "ONLINE15" && state.bookingMode !== "Online") {
        // khusus online
      } else {
        discount = Math.min(Math.round((subtotal * promo.discountPercent) / 100), promo.maxDiscount);
        appliedCode = promo.code;
      }
    } else if (state.isMember && !code) {
      discount = Math.min(Math.round(subtotal * 0.1), 15000);
      appliedCode = "MEMBER10 (Otomatis)";
    }

    const platformFee = 3000;
    const total = Math.max(0, subtotal - discount + platformFee);
    return { hours, subtotal, discount, appliedCode, platformFee, total };
  }

  // ---------------- Overlay Management ----------------
  function closeOverlays() {
    backdropEl.classList.add("hidden");
    sheetEl.classList.add("hidden");
    modalEl.classList.add("hidden");
    drawerEl.classList.add("hidden");
  }

  function openSheet(html) {
    closeOverlays();
    backdropEl.classList.remove("hidden");
    sheetEl.innerHTML = `<div class="sheet-handle"></div>${html}`;
    sheetEl.classList.remove("hidden");
  }

  function openModal(html) {
    closeOverlays();
    backdropEl.classList.remove("hidden");
    modalEl.innerHTML = html;
    modalEl.classList.remove("hidden");
  }

  function openDrawer(html) {
    closeOverlays();
    backdropEl.classList.remove("hidden");
    drawerEl.innerHTML = html;
    drawerEl.classList.remove("hidden");
  }

  backdropEl.addEventListener("click", closeOverlays);

  // ---------------- Navigation ----------------
  function go(screen, opts = {}) {
    closeOverlays();
    state.screen = screen;
    if (opts.mentorId) {
      state.activeMentorId = opts.mentorId;
      state.galleryIndex = 0;
    }
    screenEl.scrollTop = 0;
    render();
  }

  function updateChrome() {
    // Bottom nav visibility & active tab
    const hideNav = state.screen === "checkout" || state.screen === "success";
    bottomNavEl.classList.toggle("hidden", hideNav);

    const activeTab =
      state.screen === "bookings" ? "bookings" :
      state.screen === "profile" ? "profile" : "home";

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === activeTab);
    });

    // Active bookings badge
    const activeCount = state.bookings.filter((b) => b.status === "aktif").length;
    const badgeEl = document.getElementById("nav-booking-badge");
    badgeEl.textContent = activeCount;
    badgeEl.classList.toggle("hidden", activeCount === 0);

    // Proto bar status
    const dot = document.getElementById("proto-status-dot");
    dot.classList.toggle("guest", !state.isMember);
    const toggleBtn = document.getElementById("proto-mode-toggle");
    toggleBtn.textContent = state.isMember ? "Mode: Member" : "Mode: Guest";

    document.querySelectorAll(".proto-pill[data-action='jump']").forEach((p) => {
      p.classList.toggle("active", p.dataset.screen === state.screen);
    });

    // Remove stale sticky CTA
    const oldCta = document.getElementById("sticky-cta-bar");
    if (oldCta) oldCta.remove();
    screenEl.classList.toggle("with-sticky-cta", state.screen === "detail" || state.screen === "checkout");
  }

  function attachStickyCta(html, noNav = false) {
    const existing = document.getElementById("sticky-cta-bar");
    if (existing) existing.remove();
    const div = document.createElement("div");
    div.id = "sticky-cta-bar";
    div.className = `sticky-cta${noNav ? " no-nav" : ""}`;
    div.innerHTML = html;
    document.getElementById("app-root").appendChild(div);
  }

  // ---------------- Reusable Mentor Card ----------------
  function renderMentorCard(m) {
    const distBadge = m.city.startsWith("Online")
      ? `<span class="badge-online">Online HD</span>`
      : `<span class="badge-dist">${m.distanceKm.toFixed(1)} km</span>`;
    return `
      <article class="mentor-card" data-open-mentor="${m.id}">
        <div class="avatar" style="background:${m.accent};color:${m.color};">
          ${m.initials}
          ${m.verified ? `<span class="verified-pip" title="Mentor Terverifikasi">✓</span>` : ""}
        </div>
        <div class="mentor-info">
          <div class="mentor-name-row">
            <h4 class="mentor-name">${m.name}</h4>
            ${distBadge}
          </div>
          <p class="mentor-role">${m.role}</p>
          <div class="mentor-tags">
            ${m.subjects.slice(0, 2).map((s) => `<span class="tag">${s}</span>`).join("")}
            ${m.availableToday
              ? `<span class="badge-green">Tersedia Hari Ini</span>`
              : `<span class="badge-muted">Penuh Hari Ini</span>`}
          </div>
          <div class="mentor-footer">
            <div>
              <span class="price">${formatRupiah(m.pricePerHour)}<small>/jam</small></span>
              <span class="rating" style="margin-left:6px;">${ICONS.star} ${m.rating.toFixed(1)}</span>
            </div>
            <button type="button" class="card-cta-mini" data-open-mentor="${m.id}">Pesan</button>
          </div>
        </div>
      </article>
    `;
  }

  // ---------------- Screen: HOME ----------------
  function renderHome() {
    const unreadCount = state.notifications.filter((n) => n.unread).length;
    const promo = D.promos[state.carouselIndex % D.promos.length];
    const quickMentors = D.mentors
      .filter((m) => state.selectedMode === "Semua" || m.modes.includes(state.selectedMode));

    const rgMenus = [
      { label: "Web Dev", sub: "Pemrograman Web", bg: "#E0F7FA", fg: "#00838F", ico: "💻" },
      { label: "Algoritma", sub: "Algoritma & Struktur Data", bg: "#EDE9FE", fg: "#6D28D9", ico: "🧩" },
      { label: "SQL", sub: "Basis Data SQL", bg: "#DCFCE7", fg: "#15803D", ico: "🗄️" },
      { label: "Kalkulus", sub: "Kalkulus & Statistika", bg: "#FEF3C7", fg: "#B45309", ico: "📐" },
      { label: "UI/UX", sub: "UI/UX & Figma", bg: "#FFE4E6", fg: "#BE123C", ico: "🎨" },
      { label: "Inggris", sub: "Bahasa Inggris Akademik", bg: "#DBEAFE", fg: "#1D4ED8", ico: "📘" },
      { label: "Online", mode: "Online", bg: "#E0F2FE", fg: "#0369A1", ico: "🎥" },
      { label: "Promo", promo: true, bg: "#FFF2EC", fg: "#EA580C", ico: "🏷️" }
    ];

    screenEl.innerHTML = `
      <header class="app-header">
        <div class="header-top">
          <div class="brand-mark">
            <div class="brand-logo">R</div>
            <div>
              <span class="brand-name">RuangTutor</span>
              <span class="brand-sub">Belajar Privat Lebih Mudah</span>
            </div>
          </div>
          <div class="header-actions">
            <button class="icon-btn" id="btn-open-notif" title="Notifikasi">
              ${ICONS.bell}
              ${unreadCount > 0 ? `<span class="notif-dot"></span>` : ""}
            </button>
          </div>
        </div>

        <div class="search-bar-wrap">
          <div class="search-input-box" id="home-search-box">
            ${ICONS.search}
            <input type="text" id="home-search-input" placeholder="Mau belajar materi apa hari ini?" value="${state.searchQuery}" />
          </div>
          <button class="btn btn-primary btn-sm" id="btn-home-search">Cari</button>
        </div>

        <div class="location-chip-row">
          <button class="location-trigger" id="btn-home-city">
            ${ICONS.pin} <span>${state.selectedCity}</span> ▾
          </button>
          <span style="font-size:11px;color:rgba(255,255,255,0.92);">
            ${state.isMember ? `Hai, <b>${state.member.name.split(" ")[0]}</b>` : "Mode Tamu"}
          </span>
        </div>

        <div class="rg-stats-strip">
          <span>👨‍🏫 <b>${D.mentors.length}</b> Mentor Aktif</span>
          <span>⭐ <b>4.9</b> Rating</span>
          <span>🔥 Diskon <b>25%</b></span>
        </div>
      </header>

      <section class="section">
        <div class="rg-menu-card">
          <div class="rg-icon-grid">
            ${rgMenus.map((item, i) => `
              <button class="rg-menu-item" data-rg-idx="${i}">
                <span class="rg-menu-icon" style="background:${item.bg};color:${item.fg};">${item.ico}</span>
                <span class="rg-menu-label">${item.label}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="carousel-card" style="background:${promo.gradient};">
          <span class="carousel-badge">${promo.badge}</span>
          <h3 class="carousel-title">${promo.title}</h3>
          <p class="carousel-sub">${promo.subtitle}</p>
          <button class="carousel-action" data-copy-promo="${promo.code}">
            ${ICONS.copy} Salin: ${promo.code}
          </button>
        </div>
        <div class="carousel-dots">
          ${D.promos.map((_, idx) => `
            <button class="carousel-dot ${idx === state.carouselIndex ? "active" : ""}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>
          `).join("")}
        </div>
      </section>

      <section class="section">
        <div class="segmented">
          ${D.modes.map((m) => `
            <button class="seg-btn ${state.selectedMode === m ? "active" : ""}" data-mode="${m}">${m}</button>
          `).join("")}
        </div>
      </section>

      <section class="section" style="padding-bottom:14px;">
        <div class="section-head">
          <h2 class="section-title">Mentor Populer (${quickMentors.length})</h2>
          <button class="text-link" id="link-open-search">Lihat Semua →</button>
        </div>
        ${quickMentors.map(renderMentorCard).join("")}
      </section>
    `;

    // Bind events
    document.getElementById("btn-open-notif").onclick = openNotifDrawer;
    document.getElementById("btn-home-city").onclick = openCityDrawer;
    document.getElementById("btn-home-search").onclick = () => {
      state.searchQuery = document.getElementById("home-search-input").value;
      go("search");
    };
    document.getElementById("home-search-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        state.searchQuery = e.target.value;
        go("search");
      }
    });
    document.getElementById("link-open-search").onclick = () => { state.selectedSubjects = []; go("search"); };

    screenEl.querySelectorAll("[data-rg-idx]").forEach((btn) => {
      btn.onclick = () => {
        const item = rgMenus[Number(btn.dataset.rgIdx)];
        if (item.sub) {
          state.selectedSubjects = [item.sub];
          go("search");
        } else if (item.mode) {
          state.selectedMode = item.mode;
          go("search");
        } else if (item.promo) {
          state.promoCode = promo.code;
          copyText(promo.code, "Kode promo");
        }
      };
    });

    screenEl.querySelectorAll("[data-slide]").forEach((dot) => {
      dot.onclick = () => { state.carouselIndex = Number(dot.dataset.slide); renderHome(); };
    });
    screenEl.querySelectorAll("[data-copy-promo]").forEach((btn) => {
      btn.onclick = () => {
        const code = btn.dataset.copyPromo;
        state.promoCode = code;
        copyText(code, "Kode promo");
      };
    });
    screenEl.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.onclick = () => { state.selectedMode = btn.dataset.mode; renderHome(); };
    });
    bindMentorCardClicks();
  }

  // ---------------- Screen: SEARCH & MAP ----------------
  function renderSearch() {
    const results = getFilteredMentors();
    const activeFilterCount =
      state.selectedSubjects.length + (state.availableTodayOnly ? 1 : 0);

    screenEl.innerHTML = `
      <header class="app-header compact">
        <div class="breadcrumbs">
          <button id="bc-home">Home</button> <span>/</span> <span class="current">Cari Mentor</span>
        </div>
        <h1 class="page-title">Cari Mentor Privat</h1>
        <div class="search-bar-wrap">
          <div class="search-input-box">
            ${ICONS.search}
            <input type="text" id="search-input" placeholder="Ketik nama mentor atau matkul..." value="${state.searchQuery}" />
          </div>
          <button class="btn btn-primary btn-sm" id="btn-city-search">${ICONS.pin}</button>
        </div>
      </header>

      <section class="section">
        <div class="segmented" style="margin-bottom:10px;">
          <button class="seg-btn ${state.viewMode === "list" ? "active" : ""}" data-view="list">Daftar (${results.length})</button>
          <button class="seg-btn ${state.viewMode === "map" ? "active" : ""}" data-view="map">Peta Interaktif</button>
        </div>

        <div class="filter-bar">
          <button class="btn btn-outline btn-sm" id="btn-open-filter">
            ${ICONS.filter} Filter ${activeFilterCount ? `(${activeFilterCount})` : ""}
          </button>
          <button class="btn btn-outline btn-sm" id="btn-open-sort">
            ${ICONS.sort} Urutkan
          </button>
          <button class="chip ${state.selectedCity !== "Semua Lokasi" ? "active" : ""}" id="btn-chip-city" style="margin-left:auto;">
            ${state.selectedCity.replace(" (Zoom/Meet)", "")}
          </button>
        </div>

        ${state.viewMode === "list" ? `
          ${results.length === 0 ? `
            <div class="empty-state">
              <div style="font-size:34px;">🔍</div>
              <p>Tidak ada mentor yang cocok dengan filter saat ini.</p>
              <button class="btn btn-navy btn-sm" id="btn-reset-filter">Reset Filter</button>
            </div>
          ` : results.map(renderMentorCard).join("")}
        ` : renderInteractiveMap(results)}
      </section>
    `;

    document.getElementById("bc-home").onclick = () => go("home");
    document.getElementById("btn-city-search").onclick = openCityDrawer;
    document.getElementById("btn-chip-city").onclick = openCityDrawer;
    document.getElementById("btn-open-filter").onclick = openFilterSheet;
    document.getElementById("btn-open-sort").onclick = openSortSheet;

    const searchInput = document.getElementById("search-input");
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderSearchResultsOnly();
    });

    screenEl.querySelectorAll("[data-view]").forEach((btn) => {
      btn.onclick = () => { state.viewMode = btn.dataset.view; renderSearch(); };
    });

    const resetBtn = document.getElementById("btn-reset-filter");
    if (resetBtn) {
      resetBtn.onclick = () => {
        state.searchQuery = "";
        state.selectedCity = "Semua Lokasi";
        state.selectedMode = "Semua";
        state.selectedSubjects = [];
        state.availableTodayOnly = false;
        renderSearch();
      };
    }

    if (state.viewMode === "map") bindMapEvents();
    bindMentorCardClicks();
  }

  function renderSearchResultsOnly() {
    renderSearch();
    const inp = document.getElementById("search-input");
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  }

  function renderInteractiveMap(results) {
    const selected = results.find((m) => m.id === state.selectedMapMentorId) || results[0] || D.mentors[0];
    const userX = 18;
    const userY = 50;
    const speedMap = { motor: 28, mobil: 22, jalan: 5 };
    const etaMin = selected.city.startsWith("Online")
      ? 0
      : Math.max(3, Math.round((selected.distanceKm / speedMap[state.travelMode]) * 60));

    return `
      <div class="map-box">
        <svg viewBox="0 0 100 72" width="100%" height="220" style="display:block;background:#e8f0fe;">
          <!-- Roads grid -->
          <path d="M0 24 L100 20 M0 52 L100 46 M26 0 L32 72 M62 0 L56 72 M84 0 L80 72" stroke="#ffffff" stroke-width="3" fill="none"/>
          <path d="M12 72 Q42 36 96 14" stroke="#dbeafe" stroke-width="6" fill="none"/>
          <!-- Active Route Line -->
          <line x1="${userX}" y1="${userY}" x2="${selected.mapX}" y2="${selected.mapY}" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="2.5 2"/>
          <!-- User Location Pulse Pin -->
          <circle cx="${userX}" cy="${userY}" r="5.5" fill="rgba(37,99,235,0.2)">
            <animate attributeName="r" values="3.5;8;3.5" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="${userX}" cy="${userY}" r="2.6" fill="#2563eb" stroke="#fff" stroke-width="1"/>
          <text x="${userX}" y="${userY + 8.5}" font-size="3.4" text-anchor="middle" fill="#1e3a8a" font-weight="700">Anda</text>

          <!-- Mentor Pins -->
          ${results.map((m) => `
            <g data-map-pin="${m.id}" style="cursor:pointer;">
              <circle cx="${m.mapX}" cy="${m.mapY}" r="${m.id === selected.id ? 5.2 : 3.8}" fill="${m.id === selected.id ? "#ea580c" : "#141a2e"}" stroke="#ffffff" stroke-width="1.2"/>
              <text x="${m.mapX}" y="${m.mapY + 1.4}" font-size="3" text-anchor="middle" fill="#fff" font-weight="800">${m.initials}</text>
            </g>
          `).join("")}
        </svg>
      </div>

      <div class="map-eta-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
          <div>
            <strong style="font-size:14px;">${selected.name}</strong>
            <div style="font-size:11.5px;color:#6b7280;">${selected.locationDetail}</div>
          </div>
          <span class="badge-dist">${selected.city.startsWith("Online") ? "Online" : selected.distanceKm.toFixed(1) + " km"}</span>
        </div>

        <div class="segmented" style="margin-bottom:9px;">
          <button class="seg-btn ${state.travelMode === "motor" ? "active" : ""}" data-travel="motor">Motor</button>
          <button class="seg-btn ${state.travelMode === "mobil" ? "active" : ""}" data-travel="mobil">Mobil</button>
          <button class="seg-btn ${state.travelMode === "jalan" ? "active" : ""}" data-travel="jalan">Jalan Kaki</button>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span style="font-size:12.5px;color:#374151;">
            Estimasi: <b>${etaMin === 0 ? "Langsung via Link Meeting" : etaMin + " menit"}</b>
          </span>
          <button class="btn btn-primary btn-sm" data-open-mentor="${selected.id}">Lihat Detail</button>
        </div>
      </div>
    `;
  }

  function bindMapEvents() {
    screenEl.querySelectorAll("[data-map-pin]").forEach((pin) => {
      pin.onclick = () => {
        state.selectedMapMentorId = pin.dataset.mapPin;
        renderSearch();
      };
    });
    screenEl.querySelectorAll("[data-travel]").forEach((btn) => {
      btn.onclick = () => {
        state.travelMode = btn.dataset.travel;
        renderSearch();
      };
    });
  }

  // ---------------- Screen: MENTOR DETAIL ----------------
  function renderDetail() {
    const m = getMentor(state.activeMentorId);
    const slide = m.gallery[state.galleryIndex % m.gallery.length];
    const isSaved = state.savedMentorIds.includes(m.id);
    const pricing = calcPricing(m);

    screenEl.innerHTML = `
      <div class="hero-gallery" style="background:${slide.bg};">
        <button class="icon-btn" id="btn-detail-back" style="position:absolute;top:12px;left:12px;">${ICONS.back}</button>
        <button class="icon-btn" id="btn-detail-save" style="position:absolute;top:12px;right:12px;" title="Simpan Mentor">
          ${isSaved ? "♥" : "♡"}
        </button>
        <button class="hero-gallery-nav prev" id="btn-gal-prev">‹</button>
        <button class="hero-gallery-nav next" id="btn-gal-next">›</button>
        <div>
          <span class="carousel-badge">GALERI ${state.galleryIndex + 1}/${m.gallery.length}</span>
          <div style="font-size:15px;font-weight:800;">${slide.label}</div>
        </div>
      </div>

      <section class="section">
        <div class="card">
          <div style="display:flex;gap:12px;align-items:center;">
            <div class="avatar lg" style="background:${m.accent};color:${m.color};">
              ${m.initials}
              ${m.verified ? `<span class="verified-pip">✓</span>` : ""}
            </div>
            <div style="flex:1;">
              <h2 style="margin:0;font-size:17px;">${m.name}</h2>
              <div style="font-size:12px;color:#6b7280;margin:2px 0;">${m.role}</div>
              <div style="font-size:11.5px;color:#2563eb;font-weight:600;">${m.university}</div>
            </div>
          </div>

          <div class="info-grid" style="margin-top:12px;">
            <div class="stat-tile"><strong>${m.rating.toFixed(1)} ★</strong><span>${m.reviews} ulasan</span></div>
            <div class="stat-tile"><strong>${m.city.startsWith("Online") ? "Online" : m.distanceKm + " km"}</strong><span>Jarak</span></div>
            <div class="stat-tile"><strong>${formatRupiah(m.pricePerHour).replace("Rp ", "")}</strong><span>Per jam</span></div>
          </div>
        </div>

        <div class="card" style="margin-top:10px;">
          <h3 class="section-title" style="margin-bottom:6px;">Tentang Mentor</h3>
          <p style="margin:0 0 8px;font-size:12.5px;color:#4b5563;line-height:1.5;">${m.bio}</p>
          <div class="mentor-tags" style="margin-bottom:8px;">
            ${m.facilities.map((f) => `<span class="tag">✓ ${f}</span>`).join("")}
          </div>
          <button class="btn btn-outline btn-sm btn-full" id="btn-chat-mentor">${ICONS.chat} Tanya Mentor Dulu</button>
        </div>

        <div class="card" style="margin-top:10px;">
          <h3 class="section-title" style="margin-bottom:8px;">Atur Jadwal Sesi</h3>

          <label style="font-size:11.5px;font-weight:600;color:#6b7280;display:block;margin-bottom:5px;">Mode Belajar</label>
          <div class="segmented" style="margin-bottom:10px;">
            ${m.modes.map((md) => `
              <button class="seg-btn ${state.bookingMode === md ? "active" : ""}" data-bmode="${md}">${md}</button>
            `).join("")}
          </div>

          <div style="display:flex;gap:8px;">
            <button class="btn btn-outline btn-sm" style="flex:1;" id="btn-pick-date">
              📅 ${formatDateID(state.selectedDate)}
            </button>
            <button class="btn btn-outline btn-sm" style="flex:1;" id="btn-pick-slot">
              ⏰ ${state.selectedSlots.length ? state.selectedSlots.join(", ") : "Pilih Jam"}
            </button>
          </div>
        </div>
      </section>
    `;

    attachStickyCta(`
      <div>
        <div style="font-size:11px;color:#6b7280;">Total (${pricing.hours} jam)</div>
        <div style="font-size:16px;font-weight:800;color:#141a2e;">${formatRupiah(m.pricePerHour * pricing.hours)}</div>
      </div>
      <button class="btn btn-primary" id="btn-go-checkout" style="min-width:168px;">Booking Sesi</button>
    `);

    document.getElementById("btn-detail-back").onclick = () => go("search");
    document.getElementById("btn-gal-prev").onclick = () => {
      state.galleryIndex = (state.galleryIndex - 1 + m.gallery.length) % m.gallery.length;
      renderDetail();
    };
    document.getElementById("btn-gal-next").onclick = () => {
      state.galleryIndex = (state.galleryIndex + 1) % m.gallery.length;
      renderDetail();
    };
    document.getElementById("btn-detail-save").onclick = () => {
      if (state.savedMentorIds.includes(m.id)) {
        state.savedMentorIds = state.savedMentorIds.filter((id) => id !== m.id);
        showToast("Dihapus dari daftar simpan.", "info");
      } else {
        state.savedMentorIds.push(m.id);
        showToast(`${m.name} ditambahkan ke favorit.`, "success");
      }
      savePersisted();
      renderDetail();
    };
    document.getElementById("btn-chat-mentor").onclick = () => openChatModal(m);
    document.getElementById("btn-pick-date").onclick = openCalendarSheet;
    document.getElementById("btn-pick-slot").onclick = () => openSlotModal(m);
    screenEl.querySelectorAll("[data-bmode]").forEach((btn) => {
      btn.onclick = () => { state.bookingMode = btn.dataset.bmode; renderDetail(); };
    });
    document.getElementById("btn-go-checkout").onclick = () => {
      if (state.selectedSlots.length === 0) {
        showToast("Pilih minimal 1 slot jam terlebih dahulu.", "error");
        openSlotModal(m);
        return;
      }
      if (state.isMember && !state.checkoutForm.name) {
        state.checkoutForm.name = state.member.name;
        state.checkoutForm.phone = state.member.phone;
      }
      state.checkoutError = "";
      go("checkout");
    };
  }

  // ---------------- Screen: CHECKOUT ----------------
  function renderCheckout() {
    const m = getMentor(state.activeMentorId);
    const pricing = calcPricing(m);
    const payMethods = ["QRIS", "GoPay", "OVO", "Transfer Bank"];

    screenEl.innerHTML = `
      <header class="app-header compact">
        <div class="breadcrumbs">
          <button id="ck-back">← Kembali</button> <span>/</span> <span class="current">Checkout</span>
        </div>
        <h1 class="page-title">Konfirmasi & Pembayaran</h1>
      </header>

      <section class="section" style="padding-bottom:18px;">
        <div class="card">
          <strong style="font-size:14px;">${m.name}</strong>
          <div style="font-size:12px;color:#6b7280;margin:3px 0 6px;">${m.subjects[0]} • Mode ${state.bookingMode}</div>
          <div style="font-size:12.5px;color:#111827;">
            📅 <b>${formatDateID(state.selectedDate)}</b> &nbsp;•&nbsp; ⏰ <b>${state.selectedSlots.join(", ")}</b>
          </div>
        </div>

        <div class="card" style="margin-top:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <h3 class="section-title">Data Pemesan</h3>
            ${state.isMember
              ? `<span class="badge-green">Autofill Member</span>`
              : `<button class="text-link" id="btn-quick-login">Login Member</button>`}
          </div>
          ${state.checkoutError ? `<div class="alert-error">${state.checkoutError}</div>` : ""}
          <div class="field">
            <label for="ck-name">Nama Lengkap</label>
            <input class="input" id="ck-name" placeholder="Contoh: Nadia Putri" value="${state.checkoutForm.name}" />
          </div>
          <div class="field">
            <label for="ck-phone">Nomor WhatsApp / HP</label>
            <input class="input" id="ck-phone" placeholder="Contoh: 081234567890" value="${state.checkoutForm.phone}" />
          </div>
          <div class="field" style="margin-bottom:4px;">
            <label for="ck-notes">Catatan Materi (Opsional)</label>
            <input class="input" id="ck-notes" placeholder="Misal: Bahas ERD & Normalisasi SQL" value="${state.checkoutForm.notes}" />
          </div>
          <label class="checkbox-row">
            <input type="checkbox" id="ck-recurring" ${state.recurringWeekly ? "checked" : ""} />
            <span>Jadikan jadwal rutin mingguan</span>
          </label>
        </div>

        <div class="card" style="margin-top:10px;">
          <h3 class="section-title" style="margin-bottom:8px;">Kode Promo</h3>
          <div style="display:flex;gap:8px;">
            <input class="input" id="ck-promo" placeholder="BELAJAR25 / UTSREADY" value="${state.promoCode}" />
            <button class="btn btn-navy btn-sm" id="btn-apply-promo">Pakai</button>
          </div>
          ${pricing.appliedCode ? `<div style="font-size:11.5px;color:#059669;margin-top:6px;font-weight:600;">✓ Promo ${pricing.appliedCode} aktif!</div>` : ""}
        </div>

        <div class="card" style="margin-top:10px;">
          <h3 class="section-title" style="margin-bottom:8px;">Metode Pembayaran Non-Tunai</h3>
          <div class="payment-grid">
            ${payMethods.map((pm) => `
              <button class="pay-option ${state.paymentMethod === pm ? "active" : ""}" data-pay="${pm}">
                <span>${pm === "QRIS" ? "▦" : pm === "Transfer Bank" ? "🏦" : "💳"}</span>
                <span>${pm}</span>
              </button>
            `).join("")}
          </div>
        </div>

        <div class="card" style="margin-top:10px;">
          <h3 class="section-title" style="margin-bottom:8px;">Rincian Biaya</h3>
          <div class="summary-row"><span>Tarif (${pricing.hours} jam × ${formatRupiah(m.pricePerHour)})</span><span>${formatRupiah(pricing.subtotal)}</span></div>
          ${pricing.discount > 0 ? `<div class="summary-row" style="color:#059669;"><span>Diskon Promo</span><span>- ${formatRupiah(pricing.discount)}</span></div>` : ""}
          <div class="summary-row"><span>Biaya Layanan</span><span>${formatRupiah(pricing.platformFee)}</span></div>
          <div class="summary-row total"><span>Total Bayar</span><span>${formatRupiah(pricing.total)}</span></div>
        </div>
      </section>
    `;

    attachStickyCta(`
      <div>
        <div style="font-size:11px;color:#6b7280;">Total Pembayaran</div>
        <div style="font-size:16px;font-weight:800;color:#141a2e;">${formatRupiah(pricing.total)}</div>
      </div>
      <button class="btn btn-primary" id="btn-confirm-pay" style="min-width:168px;">Bayar Sekarang</button>
    `, true);

    document.getElementById("ck-back").onclick = () => go("detail");
    const ql = document.getElementById("btn-quick-login");
    if (ql) {
      ql.onclick = () => {
        state.isMember = true;
        state.checkoutForm.name = state.member.name;
        state.checkoutForm.phone = state.member.phone;
        savePersisted();
        showToast("Berhasil masuk sebagai Member! Diskon & autofill aktif.", "success");
        renderCheckout();
      };
    }

    document.getElementById("ck-name").addEventListener("input", (e) => state.checkoutForm.name = e.target.value);
    document.getElementById("ck-phone").addEventListener("input", (e) => state.checkoutForm.phone = e.target.value);
    document.getElementById("ck-notes").addEventListener("input", (e) => state.checkoutForm.notes = e.target.value);
    document.getElementById("ck-recurring").addEventListener("change", (e) => state.recurringWeekly = e.target.checked);

    document.getElementById("btn-apply-promo").onclick = () => {
      state.promoCode = document.getElementById("ck-promo").value.trim().toUpperCase();
      renderCheckout();
    };

    screenEl.querySelectorAll("[data-pay]").forEach((btn) => {
      btn.onclick = () => { state.paymentMethod = btn.dataset.pay; renderCheckout(); };
    });

    document.getElementById("btn-confirm-pay").onclick = () => {
      const name = state.checkoutForm.name.trim();
      const phone = state.checkoutForm.phone.trim();
      if (name.length < 3) {
        state.checkoutError = "Nama lengkap minimal 3 karakter.";
        renderCheckout();
        return;
      }
      if (!/^[0-9+\-\s]{8,15}$/.test(phone)) {
        state.checkoutError = "Nomor HP/WhatsApp tidak valid (8–15 digit).";
        renderCheckout();
        return;
      }

      const newBooking = {
        id: "RT-2026-" + String(Math.floor(1000 + Math.random() * 9000)),
        mentorId: m.id,
        mentorName: m.name,
        subject: m.subjects[0],
        mode: state.bookingMode,
        date: state.selectedDate,
        slots: state.selectedSlots.slice(),
        total: pricing.total,
        paymentMethod: state.paymentMethod,
        status: "aktif",
        customerName: name
      };

      state.bookings.unshift(newBooking);
      state.lastCreatedBooking = newBooking;
      state.notifications.unshift({
        id: "n-" + Date.now(),
        title: "Booking Berhasil Dikonfirmasi!",
        body: `${m.name} • ${formatDateID(newBooking.date)} (${newBooking.slots.join(", ")})`,
        time: "Baru saja",
        unread: true
      });
      state.checkoutError = "";
      savePersisted();
      playChime();
      showToast(`Booking <b>${newBooking.id}</b> berhasil dibayar via ${newBooking.paymentMethod}!`, "success");
      go("success");
    };
  }

  // ---------------- Screen: SUCCESS (Peak-End) ----------------
  function renderSuccess() {
    const b = state.lastCreatedBooking || state.bookings[0];
    screenEl.innerHTML = `
      <div class="success-hero">
        <div class="success-check">✓</div>
        <h1 style="margin:0 0 6px;font-size:21px;">Booking Berhasil!</h1>
        <p style="margin:0;font-size:13px;color:#d1fae5;">Pembayaran via ${b.paymentMethod} telah terkonfirmasi lunas.</p>
      </div>

      <section class="section" style="padding-bottom:24px;">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge-green">LUNAS</span>
            <button class="text-link" id="btn-copy-code">${ICONS.copy} ${b.id}</button>
          </div>
          <div class="summary-row"><span>Mentor</span><b>${b.mentorName}</b></div>
          <div class="summary-row"><span>Topik</span><b>${b.subject}</b></div>
          <div class="summary-row"><span>Jadwal</span><b>${formatDateID(b.date)}</b></div>
          <div class="summary-row"><span>Jam</span><b>${b.slots.join(", ")}</b></div>
          <div class="summary-row"><span>Mode</span><b>${b.mode}</b></div>
          <div class="summary-row total"><span>Total Dibayar</span><span>${formatRupiah(b.total)}</span></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:9px;margin-top:14px;">
          <button class="btn btn-primary btn-full" id="btn-open-eticket">${ICONS.qr} Lihat E-Tiket QR</button>
          <button class="btn btn-navy btn-full" id="btn-to-bookings">Lihat Booking Saya</button>
          <button class="btn btn-outline btn-full" id="btn-back-home">Kembali ke Beranda</button>
        </div>
      </section>
    `;

    document.getElementById("btn-copy-code").onclick = () => copyText(b.id, "Kode booking");
    document.getElementById("btn-open-eticket").onclick = () => openTicketModal(b);
    document.getElementById("btn-to-bookings").onclick = () => go("bookings");
    document.getElementById("btn-back-home").onclick = () => go("home");
  }

  // ---------------- Screen: BOOKINGS ----------------
  function renderBookings() {
    const filtered = state.bookings.filter((b) => b.status === state.bookingFilterTab);
    screenEl.innerHTML = `
      <header class="app-header compact">
        <h1 class="page-title">Jadwal & Riwayat Booking</h1>
      </header>

      <section class="section">
        <div class="segmented" style="margin-bottom:12px;">
          <button class="seg-btn ${state.bookingFilterTab === "aktif" ? "active" : ""}" data-btab="aktif">Aktif</button>
          <button class="seg-btn ${state.bookingFilterTab === "selesai" ? "active" : ""}" data-btab="selesai">Selesai</button>
          <button class="seg-btn ${state.bookingFilterTab === "dibatalkan" ? "active" : ""}" data-btab="dibatalkan">Dibatalkan</button>
        </div>

        ${filtered.length === 0 ? `
          <div class="empty-state">
            <div style="font-size:32px;">📅</div>
            <p>Belum ada jadwal di tab ini.</p>
            <button class="btn btn-primary btn-sm" id="btn-find-mentor">Cari Mentor</button>
          </div>
        ` : filtered.map((b) => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="font-size:13.5px;">${b.mentorName}</strong>
              <span class="${b.status === "aktif" ? "badge-green" : "badge-muted"}">${b.status.toUpperCase()}</span>
            </div>
            <div style="font-size:12px;color:#6b7280;margin-bottom:6px;">${b.subject} • ${b.mode} • ${b.id}</div>
            <div style="font-size:12.5px;margin-bottom:10px;">📅 ${formatDateID(b.date)} &nbsp;•&nbsp; ⏰ ${b.slots.join(", ")}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <strong style="color:#141a2e;font-size:13.5px;">${formatRupiah(b.total)}</strong>
              <div style="display:flex;gap:6px;">
                ${b.status === "aktif" ? `
                  <button class="btn btn-secondary btn-sm" data-ticket="${b.id}">${ICONS.qr} Tiket</button>
                  <button class="btn btn-danger btn-sm" data-cancel="${b.id}">Batal</button>
                ` : `
                  <button class="btn btn-outline btn-sm" data-rebook="${b.mentorId}">Pesan Lagi</button>
                `}
              </div>
            </div>
          </div>
        `).join("")}
      </section>
    `;

    screenEl.querySelectorAll("[data-btab]").forEach((btn) => {
      btn.onclick = () => { state.bookingFilterTab = btn.dataset.btab; renderBookings(); };
    });
    const fm = document.getElementById("btn-find-mentor");
    if (fm) fm.onclick = () => go("search");

    screenEl.querySelectorAll("[data-ticket]").forEach((btn) => {
      btn.onclick = () => {
        const bk = state.bookings.find((x) => x.id === btn.dataset.ticket);
        if (bk) openTicketModal(bk);
      };
    });
    screenEl.querySelectorAll("[data-cancel]").forEach((btn) => {
      btn.onclick = () => {
        const bk = state.bookings.find((x) => x.id === btn.dataset.cancel);
        if (bk) {
          bk.status = "dibatalkan";
          savePersisted();
          showToast(`Booking ${bk.id} dibatalkan.`, "info");
          renderBookings();
        }
      };
    });
    screenEl.querySelectorAll("[data-rebook]").forEach((btn) => {
      btn.onclick = () => go("detail", { mentorId: btn.dataset.rebook });
    });
  }

  // ---------------- Screen: PROFILE ----------------
  function renderProfile() {
    screenEl.innerHTML = `
      <header class="app-header">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="avatar lg" style="background:#fef3c7;color:#b45309;">${state.isMember ? "AR" : "GT"}</div>
          <div>
            <h2 style="margin:0;font-size:18px;">${state.isMember ? state.member.name : "Pengguna Tamu"}</h2>
            <div style="font-size:12px;color:#cbd5e1;">${state.isMember ? state.member.campus : "Masuk untuk diskon & riwayat tersimpan"}</div>
          </div>
        </div>
      </header>

      <section class="section" style="padding-bottom:20px;">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:11.5px;color:#6b7280;">Saldo Dompet Belajar</div>
              <div style="font-size:19px;font-weight:800;color:#141a2e;">${formatRupiah(state.member.balance)}</div>
            </div>
            <button class="btn btn-primary btn-sm" id="btn-topup">+ Top Up</button>
          </div>
        </div>

        <div class="card" style="margin-top:10px;">
          <h3 class="section-title" style="margin-bottom:8px;">Status Akun</h3>
          <button class="btn ${state.isMember ? "btn-outline" : "btn-navy"} btn-full" id="btn-toggle-member">
            ${state.isMember ? "Keluar ke Mode Guest" : "Aktifkan Mode Member (Autofill + Diskon)"}
          </button>
        </div>

        <div class="card" style="margin-top:10px;">
          <h3 class="section-title" style="margin-bottom:8px;">Kajian UI/UX & Design Thinking</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn btn-secondary btn-full" id="btn-prof-flow">Lihat Diagram User Flow 1–9</button>
            <button class="btn btn-secondary btn-full" id="btn-prof-ux">Lihat UX Case Study & Persona</button>
          </div>
        </div>

        <div class="card" style="margin-top:10px;">
          <h3 class="section-title" style="margin-bottom:8px;">Mentor Tersimpan (${state.savedMentorIds.length})</h3>
          ${state.savedMentorIds.map((id) => {
            const m = getMentor(id);
            return `<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid #f1f5f9;">
              <div>
                <div style="font-size:13px;font-weight:700;">${m.name}</div>
                <div style="font-size:11px;color:#6b7280;">${m.subjects[0]}</div>
              </div>
              <button class="text-link" data-open-mentor="${m.id}">Buka</button>
            </div>`;
          }).join("") || `<p style="font-size:12px;color:#6b7280;margin:0;">Belum ada mentor favorit.</p>`}
        </div>
      </section>
    `;

    document.getElementById("btn-topup").onclick = () => {
      state.member.balance += 50000;
      savePersisted();
      showToast("Top up <b>Rp 50.000</b> berhasil!", "success");
      renderProfile();
    };
    document.getElementById("btn-toggle-member").onclick = toggleAuth;
    document.getElementById("btn-prof-flow").onclick = openUserFlowModal;
    document.getElementById("btn-prof-ux").onclick = openUxCaseStudyModal;
    bindMentorCardClicks();
  }

  // ---------------- Overlays: Sheets, Drawers & Modals ----------------
  function openCityDrawer() {
    openDrawer(`
      <div class="overlay-head">
        <h3>Pilih Lokasi Belajar</h3>
        <button class="close-btn" data-close="1">×</button>
      </div>
      ${D.cities.map((c) => `
        <button class="btn ${state.selectedCity === c ? "btn-navy" : "btn-outline"} btn-full" style="justify-content:flex-start;margin-bottom:8px;" data-pick-city="${c}">
          ${ICONS.pin} ${c}
        </button>
      `).join("")}
    `);
    drawerEl.querySelector("[data-close]").onclick = closeOverlays;
    drawerEl.querySelectorAll("[data-pick-city]").forEach((btn) => {
      btn.onclick = () => {
        state.selectedCity = btn.dataset.pickCity;
        closeOverlays();
        render();
      };
    });
  }

  function openNotifDrawer() {
    state.notifications.forEach((n) => (n.unread = false));
    savePersisted();
    openDrawer(`
      <div class="overlay-head">
        <h3>Notifikasi Sistem</h3>
        <button class="close-btn" data-close="1">×</button>
      </div>
      ${state.notifications.map((n) => `
        <div class="ux-table-card">
          <strong>${n.title}</strong>
          <p>${n.body}</p>
          <p style="font-size:10.5px;color:#9ca3af;margin-top:4px;">${n.time}</p>
        </div>
      `).join("")}
    `);
    drawerEl.querySelector("[data-close]").onclick = () => { closeOverlays(); render(); };
  }

  function openFilterSheet() {
    openSheet(`
      <div class="overlay-head">
        <h3>Filter Pencarian</h3>
        <button class="close-btn" data-close="1">×</button>
      </div>
      <div style="font-size:12px;font-weight:700;color:#6b7280;margin-bottom:4px;">Mata Kuliah / Topik</div>
      ${D.subjects.map((sub) => `
        <label class="checkbox-row">
          <input type="checkbox" value="${sub}" ${state.selectedSubjects.includes(sub) ? "checked" : ""} />
          <span>${sub}</span>
        </label>
      `).join("")}
      <label class="checkbox-row" style="border-top:1px solid #f1f5f9;margin-top:6px;padding-top:10px;">
        <input type="checkbox" id="flt-today" ${state.availableTodayOnly ? "checked" : ""} />
        <span><b>Hanya yang tersedia hari ini</b></span>
      </label>
      <div style="display:flex;gap:8px;margin-top:12px;">
        <button class="btn btn-outline" style="flex:1;" id="flt-reset">Reset</button>
        <button class="btn btn-primary" style="flex:1;" id="flt-apply">Terapkan</button>
      </div>
    `);
    sheetEl.querySelector("[data-close]").onclick = closeOverlays;
    sheetEl.querySelector("#flt-reset").onclick = () => {
      state.selectedSubjects = [];
      state.availableTodayOnly = false;
      closeOverlays();
      renderSearch();
    };
    sheetEl.querySelector("#flt-apply").onclick = () => {
      state.selectedSubjects = Array.from(sheetEl.querySelectorAll("input[value]:checked")).map((i) => i.value);
      state.availableTodayOnly = sheetEl.querySelector("#flt-today").checked;
      closeOverlays();
      renderSearch();
    };
  }

  function openSortSheet() {
    const opts = [
      { id: "distance", label: "Jarak Terdekat" },
      { id: "price", label: "Tarif Termurah" },
      { id: "rating", label: "Rating Tertinggi" }
    ];
    openSheet(`
      <div class="overlay-head">
        <h3>Urutkan Hasil</h3>
        <button class="close-btn" data-close="1">×</button>
      </div>
      ${opts.map((o) => `
        <button class="btn ${state.sortBy === o.id ? "btn-navy" : "btn-outline"} btn-full" style="justify-content:flex-start;margin-bottom:8px;" data-sort="${o.id}">
          ${o.label}
        </button>
      `).join("")}
    `);
    sheetEl.querySelector("[data-close]").onclick = closeOverlays;
    sheetEl.querySelectorAll("[data-sort]").forEach((btn) => {
      btn.onclick = () => {
        state.sortBy = btn.dataset.sort;
        closeOverlays();
        renderSearch();
      };
    });
  }

  function openCalendarSheet() {
    const now = new Date();
    const viewDate = new Date(now.getFullYear(), now.getMonth() + state.calendarMonthOffset, 1);
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const firstDay = (viewDate.getDay() + 6) % 7; // Senin = 0
    const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
    const todayISO = getTodayISO();

    let cells = "";
    for (let i = 0; i < firstDay; i++) cells += `<div class="cal-day empty"></div>`;
    for (let day = 1; day <= daysInMonth; day++) {
      const mm = String(viewDate.getMonth() + 1).padStart(2, "0");
      const dd = String(day).padStart(2, "0");
      const iso = `${viewDate.getFullYear()}-${mm}-${dd}`;
      const isPast = iso < todayISO;
      const isSel = iso === state.selectedDate;
      cells += `<button class="cal-day ${isPast ? "past" : ""} ${isSel ? "selected" : ""}" ${isPast ? "disabled" : ""} data-date="${iso}">${day}</button>`;
    }

    openSheet(`
      <div class="overlay-head">
        <h3>Pilih Tanggal Sesi</h3>
        <button class="close-btn" data-close="1">×</button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <button class="btn btn-outline btn-sm" id="cal-prev">‹</button>
        <strong>${months[viewDate.getMonth()]} ${viewDate.getFullYear()}</strong>
        <button class="btn btn-outline btn-sm" id="cal-next">›</button>
      </div>
      <div class="calendar-grid">
        ${["Se", "Se", "Ra", "Ka", "Ju", "Sa", "Mi"].map((d) => `<div class="cal-head">${d}</div>`).join("")}
        ${cells}
      </div>
    `);
    sheetEl.querySelector("[data-close]").onclick = closeOverlays;
    sheetEl.querySelector("#cal-prev").onclick = () => {
      state.calendarMonthOffset = Math.max(0, state.calendarMonthOffset - 1);
      openCalendarSheet();
    };
    sheetEl.querySelector("#cal-next").onclick = () => {
      state.calendarMonthOffset += 1;
      openCalendarSheet();
    };
    sheetEl.querySelectorAll("[data-date]").forEach((btn) => {
      btn.onclick = () => {
        state.selectedDate = btn.dataset.date;
        closeOverlays();
        renderDetail();
      };
    });
  }

  function openSlotModal(mentor) {
    openModal(`
      <div class="overlay-head">
        <h3>Pilih Jam Booking</h3>
        <button class="close-btn" data-close="1">×</button>
      </div>
      <div style="font-size:12px;color:#6b7280;margin-bottom:8px;">
        ${formatDateID(state.selectedDate)} • Maksimal 3 jam per sesi
      </div>
      <div class="legend-row">
        <span><i class="legend-dot" style="background:#fff;"></i>Kosong</span>
        <span><i class="legend-dot" style="background:#f59e0b;border-color:#d97706;"></i>Dipilih</span>
        <span><i class="legend-dot" style="background:#ffe4e6;border-color:#fecdd3;"></i>Penuh</span>
      </div>
      <div class="slot-grid">
        ${D.timeSlots.map((slot) => {
          const isBooked = mentor.bookedSlots.includes(slot);
          const isSel = state.selectedSlots.includes(slot);
          return `<button class="slot-btn ${isBooked ? "booked" : ""} ${isSel ? "selected" : ""}" ${isBooked ? "disabled" : ""} data-slot="${slot}">${slot}</button>`;
        }).join("")}
      </div>
      <button class="btn btn-primary btn-full" style="margin-top:14px;" id="btn-save-slots">Simpan Jam (${state.selectedSlots.length})</button>
    `);
    modalEl.querySelector("[data-close]").onclick = closeOverlays;
    modalEl.querySelectorAll("[data-slot]").forEach((btn) => {
      btn.onclick = () => {
        const s = btn.dataset.slot;
        if (state.selectedSlots.includes(s)) {
          state.selectedSlots = state.selectedSlots.filter((x) => x !== s);
        } else if (state.selectedSlots.length < 3) {
          state.selectedSlots.push(s);
          state.selectedSlots.sort();
        } else {
          showToast("Maksimal 3 slot jam per transaksi.", "info");
        }
        openSlotModal(mentor);
      };
    });
    modalEl.querySelector("#btn-save-slots").onclick = () => {
      closeOverlays();
      renderDetail();
    };
  }

  function openTicketModal(b) {
    openModal(`
      <div class="overlay-head">
        <h3>E-Tiket QR Sesi</h3>
        <button class="close-btn" data-close="1">×</button>
      </div>
      <div style="text-align:center;">
        <svg viewBox="0 0 120 120" width="146" height="146" style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:8px;">
          <rect x="6" y="6" width="32" height="32" fill="#141a2e"/><rect x="12" y="12" width="20" height="20" fill="#fff"/><rect x="16" y="16" width="12" height="12" fill="#141a2e"/>
          <rect x="82" y="6" width="32" height="32" fill="#141a2e"/><rect x="88" y="12" width="20" height="20" fill="#fff"/><rect x="92" y="16" width="12" height="12" fill="#141a2e"/>
          <rect x="6" y="82" width="32" height="32" fill="#141a2e"/><rect x="12" y="88" width="20" height="20" fill="#fff"/><rect x="16" y="92" width="12" height="12" fill="#141a2e"/>
          <rect x="46" y="10" width="8" height="8" fill="#141a2e"/><rect x="62" y="10" width="8" height="16" fill="#141a2e"/>
          <rect x="46" y="30" width="16" height="8" fill="#141a2e"/><rect x="46" y="46" width="28" height="8" fill="#ea580c"/>
          <rect x="10" y="50" width="16" height="8" fill="#141a2e"/><rect x="30" y="60" width="14" height="14" fill="#141a2e"/>
          <rect x="54" y="62" width="12" height="12" fill="#141a2e"/><rect x="82" y="50" width="12" height="20" fill="#141a2e"/>
          <rect x="98" y="62" width="14" height="14" fill="#141a2e"/><rect x="50" y="84" width="14" height="26" fill="#141a2e"/>
          <rect x="70" y="84" width="20" height="10" fill="#141a2e"/><rect x="94" y="94" width="18" height="18" fill="#141a2e"/>
        </svg>
        <div style="font-size:15px;font-weight:800;margin-top:8px;">${b.id}</div>
        <div style="font-size:12.5px;color:#4b5563;margin:3px 0;">${b.mentorName} • ${b.mode}</div>
        <div style="font-size:12px;color:#6b7280;margin-bottom:12px;">${formatDateID(b.date)} (${b.slots.join(", ")})</div>
        <button class="btn btn-outline btn-full" id="btn-tk-copy">${ICONS.copy} Salin Kode Tiket</button>
      </div>
    `);
    modalEl.querySelector("[data-close]").onclick = closeOverlays;
    modalEl.querySelector("#btn-tk-copy").onclick = () => copyText(b.id, "Kode tiket");
  }

  function openChatModal(mentor) {
    if (!state.chatMessages[mentor.id]) {
      state.chatMessages[mentor.id] = [{ from: "mentor", text: `Halo! Saya ${mentor.name}, silakan tanya seputar jadwal atau materi ya.` }];
    }
    const msgs = state.chatMessages[mentor.id];
    openModal(`
      <div class="overlay-head">
        <h3>Chat ${mentor.name}</h3>
        <button class="close-btn" data-close="1">×</button>
      </div>
      <div class="chat-thread" id="chat-thread">
        ${msgs.map((msg) => `<div class="chat-bubble ${msg.from}">${msg.text}</div>`).join("")}
      </div>
      <div style="display:flex;gap:8px;">
        <input class="input" id="chat-input" placeholder="Tulis pesan..." />
        <button class="btn btn-primary btn-sm" id="chat-send">Kirim</button>
      </div>
    `);
    modalEl.querySelector("[data-close]").onclick = closeOverlays;
    const send = () => {
      const inp = modalEl.querySelector("#chat-input");
      const val = inp.value.trim();
      if (!val) return;
      msgs.push({ from: "user", text: val });
      setTimeout(() => {
        msgs.push({ from: "mentor", text: "Siap! Materi tersebut bisa kita bahas tuntas di sesi nanti. Silakan pilih slot jam yang kosong ya." });
        if (!modalEl.classList.contains("hidden")) openChatModal(mentor);
      }, 450);
      openChatModal(mentor);
    };
    modalEl.querySelector("#chat-send").onclick = send;
    modalEl.querySelector("#chat-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") send();
    });
  }

  function openUserFlowModal() {
    openModal(`
      <div class="overlay-head">
        <h3>User Flow RuangTutor (9 Langkah)</h3>
        <button class="close-btn" data-close="1">×</button>
      </div>
      ${D.userFlowSteps.map((st) => `
        <div class="flow-step">
          <div class="flow-num">${st.no}</div>
          <div>
            <strong style="font-size:13px;">${st.title}</strong>
            <div style="font-size:11.5px;color:#4b5563;">${st.desc}</div>
          </div>
        </div>
      `).join("")}
    `);
    modalEl.querySelector("[data-close]").onclick = closeOverlays;
  }

  function openUxCaseStudyModal() {
    openModal(`
      <div class="overlay-head">
        <h3>UX Case Study & Design Thinking</h3>
        <button class="close-btn" data-close="1">×</button>
      </div>
      <div class="ux-table-card" style="background:#eff6ff;border-color:#bfdbfe;">
        <strong>User Persona: ${D.persona.name}</strong>
        <p>${D.persona.bio}</p>
      </div>
      <h4 style="margin:12px 0 6px;font-size:13px;">10 Hukum UX yang Diterapkan</h4>
      ${D.uxLaws.map((law, i) => `
        <div class="ux-table-card">
          <strong>${i + 1}. ${law.name}</strong>
          <p><b>Penerapan:</b> ${law.usage}</p>
          <p><b>Manfaat:</b> ${law.benefit}</p>
        </div>
      `).join("")}
    `);
    modalEl.querySelector("[data-close]").onclick = closeOverlays;
  }

  function bindMentorCardClicks() {
    screenEl.querySelectorAll("[data-open-mentor]").forEach((el) => {
      el.onclick = () => go("detail", { mentorId: el.dataset.openMentor });
    });
  }

  function toggleAuth() {
    state.isMember = !state.isMember;
    savePersisted();
    showToast(
      state.isMember ? "Beralih ke <b>Mode Member</b> (diskon 10% & autofill aktif)." : "Beralih ke <b>Mode Guest</b>.",
      "info"
    );
    render();
  }

  // ---------------- Global Listeners ----------------
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.onclick = () => go(btn.dataset.nav);
  });

  document.getElementById("proto-pills").addEventListener("click", (e) => {
    const btn = e.target.closest(".proto-pill");
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === "jump") go(btn.dataset.screen, btn.dataset.id ? { mentorId: btn.dataset.id } : {});
    else if (action === "open-flow") openUserFlowModal();
    else if (action === "open-ux") openUxCaseStudyModal();
    else if (action === "toggle-auth") toggleAuth();
  });

  // ---------------- Master Render ----------------
  function render() {
    updateChrome();
    if (state.screen === "home") renderHome();
    else if (state.screen === "search") renderSearch();
    else if (state.screen === "detail") renderDetail();
    else if (state.screen === "checkout") renderCheckout();
    else if (state.screen === "success") renderSuccess();
    else if (state.screen === "bookings") renderBookings();
    else if (state.screen === "profile") renderProfile();
    else renderHome();
  }

  render();
})();
