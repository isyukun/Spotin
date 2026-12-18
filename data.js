export const state = {
  page: "home",
  activeFilter: "Semua",
  searchQuery: "",
  ktmVerified: true,
  studentName: "Raisya Putri Khana",
  nim: "DEMO-2026-014",
  points: 120,
  savedIds: ["cafe"],
  bookedEvents: [],
  itinerary: [
    { time: "16.00", title: "Berkumpul di Ruang Senja", cost: 0 },
    { time: "16.30", title: "Golden Hour Photo Walk", cost: 20000 },
    { time: "18.00", title: "Ngopi & sharing foto", cost: 15000 }
  ]
};

export const SPOTS = [
  {
    id: "cafe",
    name: "Ruang Senja Cafe",
    category: "Cafe",
    tags: ["Semua", "Budget hemat", "Golden hour", "≤ Rp25 ribu"],
    emoji: "☕",
    picClass: "cafe",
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
    picClass: "game",
    subtitle: "Games · Grup teman",
    priceLabel: "Rp15.000 / orang",
    price: 15000,
    rating: "4.8",
    hours: "11.00–22.00",
    facilities: "Board game set, AC, meja grup",
    goldenHour: "Aktivitas indoor, cocok saat hujan"
  }
];

export const EVENTS = [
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
    host: "Host Mahasiswa ✓ Terverifikasi",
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
    host: "Komunitas Kampus ✓ Terverifikasi",
    desc: "Sesi casual board game ramah pemula dengan kuota kecil dan biaya transparan."
  }
];

export function formatIDR(amount) {
  return "Rp" + Number(amount || 0).toLocaleString("id-ID");
}