// views/shared.js
export const SPOT_FILTERS = ["Semua", "≤ Rp25 ribu", "Cafe", "Aktivitas"];
export const EVENT_FILTERS = ["Semua", "Hari ini", "Sabtu", "Minggu", "Photo walk", "Board game", "Diskusi"];

export function filterChips(items, active) {
  return `
    <div class="filters" role="tablist" aria-label="Filter">
      ${items
        .map(
          (item) =>
            `<button type="button" class="filter ${item === active ? "active" : ""}" data-filter="${item}">${item}</button>`
        )
        .join("")}
    </div>
  `;
}

export function spotCards(list) {
  if (!list.length) {
    return `<div class="box">Tidak ada spot yang cocok dengan pencarian ini.</div>`;
  }
  return `
    <div class="cards">
      ${list
        .map(
          (s) => `
            <div class="spot" data-spot="${s.id}">
              <div class="pic ${s.picClass}">
                <span class="pic-badge">★ ${s.rating}</span>
                <span class="pic-emoji">${s.emoji}</span>
              </div>
              <div class="spotbody">
                <b>${s.name}</b>
                <small>${s.subtitle}</small>
                <div class="price-row">
                  <span class="price">${s.priceLabel}</span>
                  <span class="spot-cta">Detail →</span>
                </div>
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}