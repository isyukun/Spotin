const SPOTS = [
  {
    id: "cafe",
    name: "Ruang Senja Cafe",
    category: "Cafe",
    tags: ["Semua", "Budget hemat", "Golden hour", "≤ Rp25 ribu"],
    emoji: "☕",
    subtitle: "Estetik · Golden hour",
    priceLabel: "Mulai Rp20.000",
    price: 20000,
    rating: "4.8",
    hours: "10.00–21.00",
    facilities: "Wi-Fi, tempat duduk, area foto",
    goldenHour: "16.30–17.45 · Cahaya sore terbaik"
  },
  {
    id: "game",
    name: "Boardgame Corner",
    category: "Aktivitas",
    tags: ["Semua", "Budget hemat", "Board game", "≤ Rp25 ribu"],
    emoji: "🎲",
    subtitle: "Games · Grup teman",
    priceLabel: "Rp15.000 / orang",
    price: 15000,
    rating: "4.8",
    hours: "11.00–22.00",
    facilities: "Board game set, AC, meja grup",
    goldenHour: "Aktivitas indoor, cocok saat hujan"
  }
];

const EVENTS = [
  {
    id: "photo-walk",
    title: "Golden Hour Photo Walk",
    category: "Photo walk",
    emoji: "📸",
    schedule: "Sabtu · 16.30–18.00",
    venue: "Ruang Senja",
    price: 20000,
    slotsLeft: 4,
    slotsTotal: 8,
    host: "Host Mahasiswa · Terverifikasi",
    desc: "Event kecil untuk berburu spot foto sore, sharing tips, dan kenalan dengan komunitas."
  },
  {
    id: "boardgame-chill",
    title: "Board Game & Chill",
    category: "Board game",
    emoji: "🎲",
    schedule: "Minggu · 14.00–16.30",
    venue: "Boardgame Corner",
    price: 15000,
    slotsLeft: 3,
    slotsTotal: 6,
    host: "Komunitas Kampus · Terverifikasi",
    desc: "Sesi casual board game ramah pemula dengan kuota kecil dan biaya transparan."
  }
];

const QUESTS = [
  { id: "q-golden-hour", title: "Golden Hour Check-In", desc: "Kunjungi spot Golden Hour 16.30–17.45.", reward: 30, tag: "Lokasi" },
  { id: "q-micro-event", title: "First Micro-Event", desc: "Amankan minimal 1 slot micro-event (simulasi).", reward: 50, tag: "Komunitas" },
  { id: "q-split-plan", title: "Squad Planner", desc: "Simpan minimal 1 spot atau event ke Itinerary.", reward: 25, tag: "Itinerary" }
];

const SPOT_FILTERS = ["Semua", "≤ Rp25 ribu", "Cafe", "Aktivitas"];
const EVENT_FILTERS = ["Semua", "Sabtu", "Minggu", "Photo walk", "Board game"];

const state = {
  page: "home",
  activeFilter: "Semua",
  searchQuery: "",
  offlineMode: false,
  studentName: "Raisya Putri Khana",
  nim: "DEMO-2026-014",
  points: 120,
  savedIds: ["cafe"],
  bookedEvents: [],
  completedQuests: [],
  itinerary: [
    { time: "16.00", title: "Berkumpul di Ruang Senja", cost: 0 },
    { time: "16.30", title: "Golden Hour Photo Walk", cost: 20000 },
    { time: "18.00", title: "Ngopi & sharing foto", cost: 15000 }
  ]
};

const screen = document.getElementById("screen");
const toastEl = document.getElementById("toast");
let currentView = { name: "home", param: null };
let toastTimer = null;

const formatIDR = (n) => "Rp" + Number(n || 0).toLocaleString("id-ID");

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.style.display = "none"; }, 2400);
}

function syncNav(page) {
  document.querySelectorAll(".nav button").forEach((b) => b.classList.toggle("on", b.dataset.page === page));
}

function chips(items, active) {
  return `<div class="filters">${items.map((i) => `<button type="button" class="filter ${i === active ? "active" : ""}" data-filter="${i}">${i}</button>`).join("")}</div>`;
}

function spotGrid(list) {
  if (!list.length) return `<div class="box">Tidak ada spot yang cocok.</div>`;
  return `<div class="cards">${list.map((s) => `<div class="spot" data-spot="${s.id}"><div class="pic">${s.emoji}</div><b>${s.name}</b><br><small>${s.subtitle}</small><br><b>${s.priceLabel}</b></div>`).join("")}</div>`;
}

function views() {
  const q = state.searchQuery.trim().toLowerCase();
  const homeSpots = SPOTS.filter((s) => !q || `${s.name} ${s.subtitle} ${s.category}`.toLowerCase().includes(q));
  const ev0 = EVENTS[0];

  return {
    home: () => `
      <div class="greet">Halo, ${state.studentName.split(" ")[0]}</div>
      <h2>Mau kabur sebentar?</h2>
      <label class="search"><span>⌕</span><input id="searchInput" type="search" value="${state.searchQuery}" placeholder="Cari tempat, event, atau aktivitas"></label>
      <div class="sectionrow"><strong>Featured spot</strong><span class="tag">Enjoy the Local</span></div>
      <div class="featured-spot" data-spot="cafe"><b>Enjoy the Local.</b><p style="margin:6px 0 0;font-size:13px">Ruang Senja &amp; micro-event kecil bareng teman kampus.</p></div>
      <div class="sectionrow"><strong>Spot pilihan</strong><a data-nav="spots">Lihat semua →</a></div>
      ${spotGrid(homeSpots)}
      <div class="sectionrow"><strong>Micro-event terdekat</strong><a data-nav="events">Jelajahi →</a></div>
      <div class="event" data-event="${ev0.id}"><div style="font-size:26px">${ev0.emoji}</div><div class="event-body"><div class="event-head"><b>${ev0.title}</b><span class="slot-pill">${ev0.slotsLeft}/${ev0.slotsTotal} slot</span></div><small>${ev0.schedule} · ${ev0.venue}</small></div></div>
    `,
    spots: () => {
      const list = SPOTS.filter((s) => state.activeFilter === "Semua" || s.tags.includes(state.activeFilter) || s.category === state.activeFilter);
      return `<div class="back" data-nav="home">← Kembali</div><h2>Spot ramah mahasiswa</h2>${chips(SPOT_FILTERS, state.activeFilter)}${spotGrid(list)}`;
    },
    events: () => {
      const f = state.activeFilter;
      const list = EVENTS.filter((e) => f === "Semua" || e.schedule.toLowerCase().includes(f.toLowerCase()) || e.category === f);
      return `<div class="greet">Temukan teman baru</div><h2>Micro-event</h2>${chips(EVENT_FILTERS, f)}${list.map((ev) => {
        const booked = state.bookedEvents.find((b) => b.id === ev.id);
        const left = booked ? Math.max(0, ev.slotsLeft - booked.qty) : ev.slotsLeft;
        return `<div class="event" data-event="${ev.id}"><div style="font-size:26px">${ev.emoji}</div><div class="event-body"><div class="event-head"><b>${ev.title}</b><span class="slot-pill">${left}/${ev.slotsTotal} slot</span></div><small>${ev.schedule} · ${formatIDR(ev.price)}</small></div></div>`;
      }).join("") || `<div class="box">Belum ada event untuk filter ini.</div>`}`;
    },
    plan: () => {
      const perPerson = state.itinerary.reduce((sum, i) => sum + i.cost, 0);
      return `
        <div class="greet">Rencana hangout</div><h2>Itinerary bersama</h2>
        <div class="box">${state.itinerary.map((i) => `${i.time} — ${i.title}`).join("<br>")}<br><br><span class="check">✓ Slot terverifikasi</span> · ${formatIDR(perPerson)}/orang</div>
        <div class="box">Total 4 orang: <b>${formatIDR(perPerson * 4)}</b></div>
        <button type="button" class="btn" id="shareBtn">Bagikan itinerary</button>
        <button type="button" class="btn secondary" id="offlineBtn">${state.offlineMode ? "Offline Pocket Guide Aktif ✓" : "Simpan Offline Pocket Guide"}</button>
      `;
    },
    quest: () => `
      <div class="greet">Misi lokal &amp; poin</div><h2>Quest</h2>
      <div class="box">Poin aktif: <b>${state.points}</b> · Selesai: <b>${state.completedQuests.length}/${QUESTS.length}</b></div>
      ${QUESTS.map((q) => {
        const done = state.completedQuests.includes(q.id);
        return `<div class="event"><div style="font-size:24px">${done ? "✅" : "🎯"}</div><div class="event-body"><b>${q.title}</b><br><small>${q.desc}</small></div><button type="button" class="filter" data-quest="${q.id}" ${done ? "disabled" : ""}>${done ? "Selesai" : `+${q.reward}`}</button></div>`;
      }).join("")}
    `,
    profile: () => `
      <div class="greet">Akun SpotIn</div><h2>Profil mahasiswa</h2>
      <div class="box"><b>${state.studentName}</b><br>${state.nim}<br><span class="check">✓ KTM terverifikasi (demo)</span><br>Poin: <b>${state.points}</b> · Booking: <b>${state.bookedEvents.length}</b></div>
    `,
    spotDetail: (id) => {
      const s = SPOTS.find((x) => x.id === id) || SPOTS[0];
      const saved = state.savedIds.includes(s.id);
      return `<div class="back" data-nav="home">← Kembali</div><div class="pic">${s.emoji}</div><h2>${s.name}</h2><div class="box">${s.priceLabel} · ★ ${s.rating}<br>Jam: ${s.hours}<br>${s.goldenHour}</div><button type="button" class="btn" data-event="${EVENTS[0].id}">Pesan micro-event</button><button type="button" class="btn secondary" id="saveSpotBtn" data-spot="${s.id}">${saved ? "Tersimpan ✓" : "Tambah ke itinerary"}</button>`;
    },
    eventDetail: (id) => {
      const ev = EVENTS.find((x) => x.id === id) || EVENTS[0];
      return `<div class="back" data-nav="events">← Kembali</div><div class="pic">${ev.emoji}</div><h2>${ev.title}</h2><div class="box">${ev.schedule} · ${formatIDR(ev.price)}<br>${ev.desc}</div><label for="qty">Jumlah peserta</label><select id="qty" class="field"><option>1</option><option>2</option><option>3</option><option>4</option></select><button type="button" class="btn" id="toBookBtn" data-event="${ev.id}">Pesan slot · Verifikasi KTM</button>`;
    },
    booking: ({ eventId, qty }) => {
      const ev = EVENTS.find((x) => x.id === eventId) || EVENTS[0];
      return `<div class="back" data-event="${ev.id}">← Kembali</div><h2>Verifikasi KTM</h2><div class="box">${ev.title} · ${qty} slot (${formatIDR(ev.price * qty)})</div><input id="ktmName" class="field" value="${state.studentName}"><input id="ktmNumber" class="field" value="${state.nim}"><label><input id="ktmAgree" type="checkbox" checked> Setuju verifikasi demo</label><br><br><button type="button" class="btn" id="confirmBookBtn" data-event="${ev.id}" data-qty="${qty}">Konfirmasi slot</button>`;
    },
    confirmBook: ({ eventId, qty }) => {
      const ev = EVENTS.find((x) => x.id === eventId) || EVENTS[0];
      return `<div style="text-align:center;padding-top:40px"><div style="font-size:56px">🎉</div><h2>Slot diamankan!</h2><div class="box" style="text-align:left"><b>${ev.title}</b><br>${qty} slot · ${formatIDR(ev.price * qty)}</div><button type="button" class="btn" data-nav="plan">Lihat itinerary</button></div>`;
    }
  };
}

function render(name, param = null) {
  currentView = { name, param };
  state.page = name;
  if (["home", "spots", "plan", "quest", "profile"].includes(name)) syncNav(name);
  const v = views();
  screen.innerHTML = (v[name] || v.home)(param);

  const search = document.getElementById("searchInput");
  if (search) {
    search.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      render("home");
      const next = document.getElementById("searchInput");
      if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
    });
  }

  document.getElementById("saveSpotBtn")?.addEventListener("click", (e) => {
    const id = e.currentTarget.dataset.spot;
    const spot = SPOTS.find((s) => s.id === id);
    if (!state.savedIds.includes(id)) {
      state.savedIds.push(id);
      if (spot) state.itinerary.push({ time: "19.30", title: spot.name, cost: spot.price });
    }
    toast("Spot masuk itinerary.");
    render("spotDetail", id);
  });

  document.getElementById("toBookBtn")?.addEventListener("click", (e) => {
    const qty = Number(document.getElementById("qty")?.value || 1);
    render("booking", { eventId: e.currentTarget.dataset.event, qty });
  });

  document.getElementById("confirmBookBtn")?.addEventListener("click", (e) => {
    const nameVal = document.getElementById("ktmName")?.value.trim();
    if (!document.getElementById("ktmAgree")?.checked || !nameVal) return toast("Lengkapi KTM & persetujuan.");
    const eventId = e.currentTarget.dataset.event;
    const qty = Number(e.currentTarget.dataset.qty || 1);
    state.studentName = nameVal;
    state.nim = document.getElementById("ktmNumber")?.value.trim() || state.nim;
    const existing = state.bookedEvents.find((b) => b.id === eventId);
    if (existing) existing.qty += qty;
    else state.bookedEvents.push({ id: eventId, qty });
    state.points += 20;
    render("confirmBook", { eventId, qty });
  });

  document.querySelectorAll("[data-quest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = QUESTS.find((x) => x.id === btn.dataset.quest);
      if (!q || state.completedQuests.includes(q.id)) return;
      state.completedQuests.push(q.id);
      state.points += q.reward;
      toast(`+${q.reward} poin dari ${q.title}`);
      render("quest");
    });
  });

  document.getElementById("shareBtn")?.addEventListener("click", () => toast("Tautan itinerary disalin."));
  document.getElementById("offlineBtn")?.addEventListener("click", () => {
    state.offlineMode = !state.offlineMode;
    toast(state.offlineMode ? "Offline Pocket Guide aktif." : "Mode online normal.");
    render("plan");
  });
}

screen.addEventListener("click", (e) => {
  if (e.target.closest(".back") && currentView.name === "booking") return render("eventDetail", currentView.param.eventId);
  const filter = e.target.closest("[data-filter]");
  if (filter) { state.activeFilter = filter.dataset.filter; return render(currentView.name, currentView.param); }
  const spot = e.target.closest("[data-spot]");
  if (spot && !e.target.closest("#saveSpotBtn")) return render("spotDetail", spot.dataset.spot);
  const ev = e.target.closest("[data-event]");
  if (ev && !e.target.closest("#toBookBtn, #confirmBookBtn")) return render("eventDetail", ev.dataset.event);
  const nav = e.target.closest("[data-nav]");
  if (nav) { state.activeFilter = "Semua"; render(nav.dataset.nav); }
});

document.querySelectorAll(".nav button").forEach((btn) => {
  btn.addEventListener("click", () => { state.activeFilter = "Semua"; render(btn.dataset.page); });
});

render("home");