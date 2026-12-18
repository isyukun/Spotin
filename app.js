const screen = document.getElementById("screen");
let toastTimer = null;

function syncNav(page) {
  document.querySelectorAll(".nav button").forEach((btn) => {
    btn.classList.toggle("on", btn.dataset.page === page);
  });
}

function go(page, el) {
  if (el && el.dataset.page) {
    syncNav(el.dataset.page);
  } else if (["home", "events", "plan", "profile"].includes(page)) {
    syncNav(page);
  }
  render(page);
}

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.style.display = "none";
  }, 2600);
}

function render(page) {
  if (page === "home") {
    screen.innerHTML = `
      <div class="greet">Halo, Raisya 👋</div>
      <h2>Mau kabur sebentar?</h2>
      <div class="search">⌕ &nbsp; Cari tempat, event, atau aktivitas</div>
      <div class="filters">
        <button class="filter active">Semua</button>
        <button class="filter">Budget hemat</button>
        <button class="filter">Golden hour</button>
        <button class="filter">Board game</button>
      </div>
      <div class="hero">
        <b>Small plans, big memories.</b>
        <p>Micro-event seru bareng teman</p>
        <span class="pill">Mulai dari Rp15.000</span>
      </div>
      <div class="sectionrow"><strong>Spot pilihan minggu ini</strong><a onclick="go('spots')">Lihat semua &rarr;</a></div>
      <div class="cards">
        <div class="spot" onclick="detail('cafe')">
          <div class="pic cafe">☕</div>
          <div class="spotbody"><b>Ruang Senja Cafe</b><small>Estetik &middot; Golden hour</small><div class="price">Mulai Rp20.000</div></div>
        </div>
        <div class="spot" onclick="detail('game')">
          <div class="pic game">🎲</div>
          <div class="spotbody"><b>Boardgame Corner</b><small>Games &middot; Grup teman</small><div class="price">Rp15.000 / orang</div></div>
        </div>
      </div>
      <div class="sectionrow"><strong>Micro-event terdekat</strong><a onclick="go('events')">Jelajahi &rarr;</a></div>
      <div class="event" onclick="eventDetail()">
        <div class="eventicon">📸</div>
        <div>
          <b>Golden Hour Photo Walk</b>
          <small>Sabtu &middot; 16.30 &middot; 4/8 slot tersedia</small>
          <small>Host terverifikasi ✓</small>
        </div>
      </div>
    `;
  } else if (page === "spots") {
    screen.innerHTML = `
      <div class="back" onclick="go('home')">&larr; Kembali</div>
      <h2>Spot ramah mahasiswa</h2>
      <div class="filters">
        <button class="filter active">Semua</button>
        <button class="filter">&le; Rp25 ribu</button>
        <button class="filter">Cafe</button>
        <button class="filter">Aktivitas</button>
      </div>
      <div class="cards">
        <div class="spot" onclick="detail('cafe')">
          <div class="pic cafe">☕</div>
          <div class="spotbody"><b>Ruang Senja Cafe</b><small>Estetik &middot; Golden hour</small><div class="price">Mulai Rp20.000</div></div>
        </div>
        <div class="spot" onclick="detail('game')">
          <div class="pic game">🎲</div>
          <div class="spotbody"><b>Boardgame Corner</b><small>Board game &middot; Indoor</small><div class="price">Rp15.000 / orang</div></div>
        </div>
      </div>
      <div class="box">ℹ️ Filter budget, minat, jam buka, dan fasilitas akan membantu memilih destinasi.</div>
    `;
  } else if (page === "events") {
    screen.innerHTML = `
      <div class="greet">Temukan teman &amp; kegiatan baru</div>
      <h2>Micro-event</h2>
      <div class="filters">
        <button class="filter active">Semua</button>
        <button class="filter">Photo walk</button>
        <button class="filter">Board game</button>
        <button class="filter">Diskusi</button>
      </div>
      <div class="event" onclick="eventDetail()">
        <div class="eventicon">📸</div>
        <div>
          <b>Golden Hour Photo Walk</b>
          <small>Sabtu, 16.30 &middot; Ruang Senja</small>
          <small>Rp20.000 &middot; 4/8 slot tersedia</small>
          <small class="check">✓ Host &amp; event terverifikasi</small>
        </div>
      </div>
      <div class="event" onclick="eventDetail()">
        <div class="eventicon">🎲</div>
        <div>
          <b>Board Game &amp; Chill</b>
          <small>Minggu, 14.00 &middot; Boardgame Corner</small>
          <small>Rp15.000 &middot; 3/6 slot tersedia</small>
          <small class="check">✓ Host terverifikasi</small>
        </div>
      </div>
    `;
  } else if (page === "plan") {
    screen.innerHTML = `
      <div class="greet">Rencana hangout kamu</div>
      <h2>Itinerary bersama</h2>
      <div class="box">
        <strong>Sabtu santai bareng teman ✨</strong>
        16.00 &mdash; Berkumpul di Ruang Senja<br>
        16.30 &mdash; Golden Hour Photo Walk<br>
        18.00 &mdash; Ngopi &amp; sharing foto<br><br>
        <span class="check">✓ Slot terverifikasi</span> &middot; Budget estimasi Rp35.000/orang
      </div>
      <div class="sectionrow"><strong>Split bill otomatis</strong></div>
      <div class="box">Total kelompok <b>Rp140.000</b><br>4 orang &middot; <b>Rp35.000 / orang</b></div>
      <button class="btn" onclick="toast('Tautan itinerary disalin (simulasi).')">Bagikan itinerary ke grup</button>
      <button class="btn secondary" onclick="toast('Offline Pocket Guide disimpan (simulasi).')">Simpan Offline Pocket Guide</button>
    `;
  } else if (page === "profile") {
    screen.innerHTML = `
      <div class="greet">Akun SpotIn</div>
      <h2>Profil mahasiswa</h2>
      <div class="box">
        <strong>Raisya Putri Khana</strong>
        Mahasiswa &middot; Member SpotIn<br>
        <span class="check">✓ KTM terverifikasi (demo)</span><br><br>
        Minat: Cafe estetik, spot foto, board game<br>
        Budget favorit: Rp15.000&ndash;Rp50.000
      </div>
      <div class="sectionrow"><strong>Poin loyalitas</strong><span class="tag">120 poin</span></div>
      <div class="box">Ulasan terverifikasi: 3<br>Lencana: Spot Explorer 🧭</div>
      <button class="btn secondary" onclick="toast('Preferensi berhasil diperbarui (simulasi).')">Edit preferensi</button>
    `;
  }
}

function detail(type) {
  const isCafe = type === "cafe";
  screen.innerHTML = `
    <div class="back" onclick="go('home')">&larr; Kembali</div>
    <div class="detailpic">${isCafe ? "☕" : "🎲"}</div>
    <h2>${isCafe ? "Ruang Senja Cafe" : "Boardgame Corner"}</h2>
    <div class="detailrow"><span>${isCafe ? "Cafe estetik &middot; Golden hour" : "Board game &middot; Indoor"}</span><span>★ 4.8</span></div>
    <div class="box">
      <strong>Informasi transparan</strong>
      Harga ${isCafe ? "mulai Rp20.000" : "Rp15.000/orang"}<br>
      Jam buka: 10.00&ndash;21.00<br>
      Fasilitas: Wi-Fi, tempat duduk, area foto<br>
      <span class="check">✓ Venue terkurasi</span>
    </div>
    <div class="box">
      <strong>Golden Hour</strong>
      ${isCafe ? "16.30&ndash;17.45 &middot; Cahaya sore terbaik" : "Aktivitas indoor, cocok saat hujan"}
    </div>
    <button class="btn" onclick="eventDetail()">Lihat / pesan micro-event</button>
    <button class="btn secondary" onclick="toast('Spot ditambahkan ke itinerary (simulasi).')">Tambah ke itinerary</button>
  `;
}

function eventDetail() {
  screen.innerHTML = `
    <div class="back" onclick="go('events')">&larr; Kembali ke event</div>
    <div class="detailpic">📸</div>
    <h2>Golden Hour Photo Walk</h2>
    <div class="detailrow"><span>Sabtu &middot; 16.30&ndash;18.00</span><span>Rp20.000</span></div>
    <div class="box">
      <strong>Host Mahasiswa <span class="check">✓ Terverifikasi</span></strong>
      Event kecil untuk berburu spot foto sore, sharing tips, dan kenalan dengan komunitas.
    </div>
    <div class="box">
      <strong>Slot tersedia</strong>
      4 dari 8 slot tersisa<br>
      <strong>Alur aman SpotIn</strong>
      Buka event &rarr; pilih slot &rarr; verifikasi KTM &rarr; check-in QR &rarr; ikut event<br>
      <small>Escrow dan pembayaran nyata tidak aktif dalam demo.</small>
    </div>
    <label>Jumlah peserta</label>
    <select class="field" id="qty">
      <option>1</option>
      <option>2</option>
      <option>3</option>
      <option>4</option>
    </select>
    <button class="btn" onclick="booking()">Pesan slot &middot; Verifikasi KTM</button>
    <button class="btn secondary" onclick="toast('Event ditambahkan ke itinerary (simulasi).')">Simpan ke itinerary</button>
  `;
}

function booking() {
  screen.innerHTML = `
    <div class="back" onclick="eventDetail()">&larr; Kembali</div>
    <h2>Verifikasi mahasiswa</h2>
    <div class="box">
      <strong>Verifikasi KTM (simulasi)</strong>
      SpotIn menggunakan verifikasi mahasiswa untuk akses slot dan diskon khusus KTM.
    </div>
    <label>Nama sesuai KTM</label>
    <input class="field" placeholder="Nama mahasiswa">
    <label>Nomor mahasiswa (demo)</label>
    <input class="field" placeholder="Masukkan nomor KTM">
    <label><input type="checkbox" style="width:auto"> Saya setuju data digunakan untuk verifikasi demo.</label>
    <button class="btn" onclick="confirmBook()">Verifikasi &amp; konfirmasi slot</button>
  `;
}

function confirmBook() {
  screen.innerHTML = `
    <div style="text-align:center;padding-top:60px">
      <div style="font-size:65px">🎉</div>
      <h2>Slot berhasil diamankan!</h2>
      <p style="color:var(--muted)">Status booking: <span class="check">Terkonfirmasi (simulasi)</span></p>
      <div class="box" style="text-align:left">
        <strong>Golden Hour Photo Walk</strong>
        Sabtu &middot; 16.30<br>
        Check-in QR tersedia saat event<br>
        Biaya demo: Rp20.000
      </div>
      <button class="btn" onclick="go('plan')">Lihat itinerary</button>
      <button class="btn secondary" onclick="go('home')">Kembali ke beranda</button>
    </div>
  `;
}

render("home");