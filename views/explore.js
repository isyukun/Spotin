import { SPOT_FILTERS, filterChips, spotCards } from "./shared.js";

export function renderHome(state, SPOTS = [], EVENTS = []) {
  const q = (state.searchQuery || "").trim().toLowerCase();
  const filteredSpots = SPOTS.filter((s) => {
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      s.subtitle.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q)
    );
  });

  const featuredEvent = EVENTS[0] || {
    id: "photo-walk",
    emoji: "📸",
    title: "Golden Hour Photo Walk",
    slotsLeft: 4,
    slotsTotal: 8,
    schedule: "Sabtu · 16.30–18.00",
    venue: "Ruang Senja",
    host: "Host Mahasiswa ✓ Terverifikasi"
  };

  return `
    <div class="greet">Halo, ${state.studentName.split(" ")[0] || "Raisya"} 👋</div>
    <h2>Mau kabur sebentar?</h2>
    <label class="search">
      <span>⌕</span>
      <input id="searchInput" type="search" value="${state.searchQuery}" placeholder="Cari tempat, event, atau aktivitas">
    </label>

    <div class="sectionrow"><strong>Featured spot</strong><span class="meta-pill">Enjoy the Local</span></div>
    <div class="featured-spot" data-spot="cafe">
      <div class="featured-top">
        <span class="featured-badge">✦ Featured · Golden Hour</span>
        <span class="featured-price">Mulai Rp15.000</span>
      </div>
      <b>Enjoy the Local.</b>
      <p>Ruang Senja &amp; micro-event kecil bareng teman kampus.</p>
      <div class="featured-foot">
        <span class="pill">Buka slot &amp; cek rute →</span>
      </div>
    </div>

    <div class="sectionrow"><strong>Spot pilihan minggu ini</strong><a data-nav="spots">Lihat semua &rarr;</a></div>
    ${spotCards(filteredSpots)}

    <div class="sectionrow"><strong>Micro-event terdekat</strong><a data-nav="events">Jelajahi &rarr;</a></div>
    <div class="event event-card--polish" data-event="${featuredEvent.id}">
      <div class="eventicon">${featuredEvent.emoji}</div>
      <div class="event-body">
        <div class="event-head">
          <b>${featuredEvent.title}</b>
          <span class="slot-pill">${featuredEvent.slotsLeft}/${featuredEvent.slotsTotal} slot</span>
        </div>
        <small>${featuredEvent.schedule} · ${featuredEvent.venue}</small>
        <small class="check">✓ ${featuredEvent.host}</small>
      </div>
      <span class="event-arrow">›</span>
    </div>
  `;
}

export function renderSpots(state, SPOTS = []) {
  const filtered = SPOTS.filter(
    (s) =>
      state.activeFilter === "Semua" ||
      (Array.isArray(s.tags) && s.tags.includes(state.activeFilter)) ||
      s.category === state.activeFilter
  );

  return `
    <div class="back" data-nav="home">&larr; Kembali</div>
    <h2>Spot ramah mahasiswa</h2>
    ${filterChips(SPOT_FILTERS, state.activeFilter)}
    ${spotCards(filtered)}
    <div class="box">ℹ️ Filter budget, minat, jam buka, dan fasilitas membantu memilih destinasi.</div>
  `;
}

export function renderSpotDetail(spotId, state, SPOTS = [], EVENTS = []) {
  const spot = SPOTS.find((s) => s.id === spotId) || SPOTS[0];
  if (!spot) {
    return `<div class="box">Data spot belum tersedia.</div>`;
  }

  const isSaved = state.savedIds.includes(spot.id);
  const firstEventId = EVENTS[0]?.id || "photo-walk";

  return `
    <div class="back" data-nav="home">&larr; Kembali</div>
    <div class="detailpic">${spot.emoji}</div>
    <h2>${spot.name}</h2>
    <div class="detailrow"><span>${spot.subtitle}</span><span>★ ${spot.rating}</span></div>
    <div class="box">
      <strong>Informasi transparan</strong>
      Harga ${spot.priceLabel.toLowerCase()}<br>
      Jam buka: ${spot.hours}<br>
      Fasilitas: ${spot.facilities}<br>
      <span class="check">✓ Venue terkurasi</span>
    </div>
    <div class="box"><strong>Golden Hour</strong>${spot.goldenHour}</div>
    <button type="button" class="btn" data-event="${firstEventId}">Lihat / pesan micro-event</button>
    <button type="button" class="btn secondary" id="saveSpotBtn" data-spot="${spot.id}">
      ${isSaved ? "Tersimpan di itinerary ✓" : "Tambah ke itinerary"}
    </button>
  `;
}