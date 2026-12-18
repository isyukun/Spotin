import { EVENT_FILTERS, filterChips } from "./shared.js";

export function renderEvents(state, EVENTS = [], formatIDR) {
  const f = state.activeFilter;
  const filtered = EVENTS.filter((e) => {
    if (f === "Semua") return true;
    if (f === "Sabtu") return e.schedule.toLowerCase().includes("sabtu");
    if (f === "Minggu") return e.schedule.toLowerCase().includes("minggu");
    if (f === "Hari ini") {
      return e.schedule.toLowerCase().includes("jumat") || e.schedule.toLowerCase().includes("hari ini");
    }
    return e.category === f;
  });

  return `
    <div class="greet">Temukan teman &amp; kegiatan baru</div>
    <h2>Micro-event</h2>
    ${filterChips(EVENT_FILTERS, state.activeFilter)}
    ${
      filtered.length
        ? filtered
            .map((ev) => {
              const booked = state.bookedEvents.find((b) => b.id === ev.id);
              const remaining = booked ? Math.max(0, ev.slotsLeft - booked.qty) : ev.slotsLeft;
              return `
                <div class="event event-card--polish" data-event="${ev.id}">
                  <div class="eventicon">${ev.emoji}</div>
                  <div class="event-body">
                    <div class="event-head">
                      <b>${ev.title}</b>
                      <span class="slot-pill">${remaining}/${ev.slotsTotal} slot</span>
                    </div>
                    <small>${ev.schedule} · ${ev.venue} · ${formatIDR(ev.price)}</small>
                    <small class="check">✓ ${ev.host}</small>
                  </div>
                  <span class="event-arrow">›</span>
                </div>
              `;
            })
            .join("")
        : `<div class="box">Belum ada micro-event untuk filter <b>${f}</b>. Coba pilih <b>Semua</b> atau <b>Sabtu</b>.</div>`
    }
  `;
}

export function renderEventDetail(eventId, state, EVENTS = [], formatIDR) {
  const ev = EVENTS.find((e) => e.id === eventId) || EVENTS[0];
  if (!ev) {
    return `<div class="box">Data event belum tersedia.</div>`;
  }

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

export function renderBooking(eventId, qty, state, EVENTS = [], formatIDR) {
  const ev = EVENTS.find((e) => e.id === eventId) || EVENTS[0];
  if (!ev) {
    return `<div class="box">Data event belum tersedia.</div>`;
  }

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

export function renderConfirmBook(eventId, qty, EVENTS = [], formatIDR) {
  const ev = EVENTS.find((e) => e.id === eventId) || EVENTS[0];
  if (!ev) {
    return `<div class="box">Data konfirmasi event belum tersedia.</div>`;
  }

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