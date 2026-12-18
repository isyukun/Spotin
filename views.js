import { SPOTS, EVENTS, formatIDR } from "./data.js";

const HOME_FILTERS = ["Semua", "Budget hemat", "Golden hour", "Board game"];
const SPOT_FILTERS = ["Semua", "≤ Rp25 ribu", "Cafe", "Aktivitas"];
const EVENT_FILTERS = ["Semua", "Photo walk", "Board game", "Diskusi"];

function filterChips(items, active) {
  return `
    <div class="filters">
      ${items
        .map(
          (item) =>
            `<button type="button" class="filter ${item === active ? "active" : ""}" data-filter="${item}">${item}</button>`
        )
        .join("")}
    </div>
  `;
}

function spotCards(list) {
  if (!list.length) {
    return `<div class="box">Tidak ada spot yang cocok dengan filter/pencarian ini.</div>`;
  }
  return `
    <div class="cards">
      ${list
        .map(
          (s) => `
            <div class="spot" data-spot="${s.id}">
              <div class="pic ${s.picClass}">${s.emoji}</div>
              <div class="spotbody">
                <b>${s.name}</b>
                <small>${s.subtitle}</small>
                <div class="price">${s.priceLabel}</div>
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

export function renderHome(state) {
  const q = state.searchQuery.trim().toLowerCase();
  const filteredSpots = SPOTS.filter((s) => {
    const matchFilter = state.activeFilter === "Semua" || s.tags.includes(state.activeFilter);
    const matchQuery =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.subtitle.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q);
    return matchFilter && matchQuery;
  });

  const featuredEvent = EVENTS[0];

  return `
    <div class="greet">Halo, Raisya 👋</div>
    <h2>Mau kabur sebentar?</h2>
    <label class="search">
      <span>⌕</span>
      <input id="searchInput" type="search" value="${state.searchQuery}" placeholder="Cari tempat, event, atau aktivitas" style="border:0;background:none;outline:none;width:100%;font:inherit;color:inherit">
    </label>
    ${filterChips(HOME_FILTERS, state.activeFilter)}
    <div class="hero">
      <b>Enjoy the Local.</b>
      <p>Micro-event seru bareng teman</p>
      <span class="pill">Mulai dari Rp15.000</span>
    </div>
    <div class="sectionrow"><strong>Spot pilihan minggu ini</strong><a data-nav="spots">Lihat semua &rarr;</a></div>
    ${spotCards(filteredSpots)}
    <div class="sectionrow"><strong>Micro-event terdekat</strong><a data-nav="events">Jelajahi &rarr;</a></div>
    <div class="event" data-event="${featuredEvent.id}">
      <div class="eventicon">${featuredEvent.emoji}</div>
      <div>
        <b>${featuredEvent.title}</b>
        <small>${featuredEvent.schedule} · ${featuredEvent.slotsLeft}/${featuredEvent.slotsTotal} slot tersedia</small>
        <small>${featuredEvent.host}</small>
      </div>
    </div>
  `;
}

export function renderSpots(state) {
  const filtered = SPOTS.filter(
    (s) => state.activeFilter === "Semua" || s.tags.includes(state.activeFilter) || s.category === state.activeFilter
  );
  return `
    <div class="back" data-nav="home">&larr; Kembali</div>
    <h2>Spot ramah mahasiswa</h2>
    ${filterChips(SPOT_FILTERS, state.activeFilter)}
    ${spotCards(filtered)}
    <div class="box">ℹ️ Filter budget, minat, jam buka, dan fasilitas membantu memilih destinasi.</div>
  `;
}

export function renderEvents(state) {
  const filtered = EVENTS.filter((e) => state.activeFilter === "Semua" || e.category === state.activeFilter);
  return `
    <div class="greet">Temukan teman &amp; kegiatan baru</div>
    <h2>Micro-event</h2>
    ${filterChips(EVENT_FILTERS, state.activeFilter)}
    ${filtered
      .map((ev) => {
        const booked = state.bookedEvents.find((b) => b.id === ev.id);
        const remaining = booked ? Math.max(0, ev.slotsLeft - booked.qty) : ev.slotsLeft;
        return `
          <div class="event" data-event="${ev.id}">
            <div class="eventicon">${ev.emoji}</div>
            <div>
              <b>${ev.title}</b>
              <small>${ev.schedule} · ${ev.venue}</small>
              <small>${formatIDR(ev.price)} · ${remaining}/${ev.slotsTotal} slot tersedia</small>
              <small class="check">✓ ${ev.host}</small>
            </div>
          </div>
        `;
      })
      .join("")}
  `;
}

export function renderPlan(state) {
  const totalPerPerson = state.itinerary.reduce((sum, item) => sum + item.cost, 0);
  const groupSize = 4;
  const groupTotal = totalPerPerson * groupSize;

  return `
    <div class="greet">Rencana hangout kamu</div>
    <h2>Itinerary bersama</h2>
    <div class="box">
      <strong>Sabtu santai bareng teman ✨</strong>
      ${state.itinerary.map((item) => `${item.time} — ${item.title}`).join("<br>")}
      <br><br>
      <span class="check">✓ Slot terverifikasi</span> · Budget estimasi ${formatIDR(totalPerPerson)}/orang
    </div>
    <div class="sectionrow"><strong>Split bill otomatis</strong></div>
    <div class="box">Total kelompok <b>${formatIDR(groupTotal)}</b><br>${groupSize} orang · <b>${formatIDR(totalPerPerson)} / orang</b></div>
    <button type="button" class="btn" id="sharePlanBtn">Bagikan itinerary ke grup</button>
    <button type="button" class="btn secondary" id="offlineBtn">Simpan Offline Pocket Guide</button>
  `;
}

export function renderProfile(state) {
  return `
    <div class="greet">Akun SpotIn</div>
    <h2>Profil mahasiswa</h2>
    <div class="box">
      <strong>${state.studentName}</strong>
      Mahasiswa · Member SpotIn<br>
      <span class="check">✓ KTM terverifikasi (demo)</span><br><br>
      Minat: Cafe estetik, spot foto, board game<br>
      Budget favorit: Rp15.000&ndash;Rp50.000
    </div>
    <div class="sectionrow"><strong>Poin loyalitas</strong><span class="tag">${state.points} poin</span></div>
    <div class="box">
      Ulasan terverifikasi: 3<br>
      Event diamankan (demo): ${state.bookedEvents.length}<br>
      Lencana: Spot Explorer 🧭
    </div>
    <button type="button" class="btn secondary" id="editPrefBtn">Edit preferensi</button>
  `;
}

export function renderSpotDetail(spotId, state) {
  const spot = SPOTS.find((s) => s.id === spotId) || SPOTS[0];
  const isSaved = state.savedIds.includes(spot.id);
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
    <button type="button" class="btn" data-event="${EVENTS[0].id}">Lihat / pesan micro-event</button>
    <button type="button" class="btn secondary" id="saveSpotBtn" data-spot="${spot.id}">
      ${isSaved ? "Tersimpan di itinerary ✓" : "Tambah ke itinerary"}
    </button>
  `;
}

export function renderEventDetail(eventId, state) {
  const ev = EVENTS.find((e) => e.id === eventId) || EVENTS[0];
  const booked = state.bookedEvents.find((b) => b.id === ev.id);
  const remaining = booked ? Math.max(0, ev.slotsLeft - booked.qty) : ev.slotsLeft;

  return `
    <div class="back" data-nav="events">&larr; Kembali ke event</div>
    <div class="detailpic">${ev.emoji}</div>
    <h2>${ev.title}</h2>
    <div class="detailrow"><span>${ev.schedule}</span><span>${formatIDR(ev.price)}</span></div>
    <div class="box"><strong>${ev.host}</strong>${ev.desc}</div>
    <div class="box">
      <strong>Slot tersedia</strong>
      ${remaining} dari ${ev.slotsTotal} slot tersisa<br>
      <strong>Alur aman SpotIn</strong>
      Buka event &rarr; buka slot &rarr; verifikasi event &rarr; masuk &amp; enjoy<br>
      <small>Escrow dan pembayaran nyata tidak aktif dalam demo.</small>
    </div>
    <label for="qty">Jumlah peserta</label>
    <select class="field" id="qty">
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
    </select>
    <button type="button" class="btn" id="startBookingBtn" data-event="${ev.id}">Pesan slot · Verifikasi KTM</button>
    <button type="button" class="btn secondary" id="saveEventBtn" data-event="${ev.id}">Simpan ke itinerary</button>
  `;
}

export function renderBooking(eventId, qty, state) {
  const ev = EVENTS.find((e) => e.id === eventId) || EVENTS[0];
  return `
    <div class="back" data-event="${ev.id}">&larr; Kembali</div>
    <h2>Verifikasi mahasiswa</h2>
    <div class="box">
      <strong>Verifikasi KTM (simulasi)</strong>
      ${ev.title} · ${qty} slot (${formatIDR(ev.price * qty)})
    </div>
    <label for="ktmName">Nama sesuai KTM</label>
    <input id="ktmName" class="field" value="${state.studentName}" placeholder="Nama mahasiswa">
    <label for="ktmNumber">Nomor mahasiswa (demo)</label>
    <input id="ktmNumber" class="field" value="${state.nim}" placeholder="Masukkan nomor KTM">
    <label><input id="ktmAgree" type="checkbox" style="width:auto" checked> Saya setuju data digunakan untuk verifikasi demo.</label>
    <button type="button" class="btn" id="confirmBookBtn" data-event="${ev.id}" data-qty="${qty}">Verifikasi &amp; konfirmasi slot</button>
  `;
}

export function renderConfirmBook(eventId, qty) {
  const ev = EVENTS.find((e) => e.id === eventId) || EVENTS[0];
  return `
    <div style="text-align:center;padding-top:60px">
      <div style="font-size:65px">🎉</div>
      <h2>Slot berhasil diamankan!</h2>
      <p style="color:var(--muted)">Status booking: <span class="check">Terkonfirmasi (simulasi)</span></p>
      <div class="box" style="text-align:left">
        <strong>${ev.title}</strong>
        ${ev.schedule}<br>
        Jumlah slot: ${qty}<br>
        Check-in QR tersedia saat event<br>
        Biaya demo: ${formatIDR(ev.price * qty)}
      </div>
      <button type="button" class="btn" data-nav="plan">Lihat itinerary</button>
      <button type="button" class="btn secondary" data-nav="home">Kembali ke beranda</button>
    </div>
  `;
}