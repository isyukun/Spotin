export function renderPlan(state, formatIDR) {
  const totalPerPerson = state.itinerary.reduce((sum, item) => sum + Number(item.cost || 0), 0);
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
    <button type="button" class="btn secondary" id="offlineBtn">
      ${state.offlineMode ? "Offline Pocket Guide Aktif ✓" : "Simpan Offline Pocket Guide"}
    </button>
  `;
}

export function renderProfile(state) {
  return `
    <div class="greet">Akun SpotIn</div>
    <h2>Profil mahasiswa</h2>
    <div class="box">
      <strong>${state.studentName}</strong>
      Mahasiswa · Member SpotIn<br>
      <span class="check">✓ ${state.ktmVerified ? "KTM terverifikasi (demo)" : "Menunggu verifikasi KTM"}</span><br><br>
      Minat: Cafe estetik, spot foto, board game<br>
      Budget favorit: Rp15.000&ndash;Rp50.000
    </div>
    <div class="sectionrow"><strong>Poin loyalitas</strong><span class="tag">${state.points} poin</span></div>
    <div class="box">
      Ulasan terverifikasi: 3<br>
      Event diamankan (demo): ${state.bookedEvents.length}<br>
      Quest selesai: ${state.completedQuests.length}<br>
      Lencana: Spot Explorer 🧭
    </div>
    <button type="button" class="btn secondary" id="editPrefBtn">Edit preferensi</button>
  `;
}