// views/quest.js
export function renderQuest(state, QUESTS = []) {
  return `
    <div class="greet">Misi lokal &amp; poin</div>
    <h2>Quest</h2>
    <div class="box">
      <strong>Progres kamu</strong>
      Poin aktif: <b>${state.points} poin</b> · Selesai: <b>${state.completedQuests.length}/${QUESTS.length}</b>
    </div>
    ${QUESTS.map((q) => {
      const done = state.completedQuests.includes(q.id);
      return `
        <div class="event event-card--polish">
          <div class="eventicon">${done ? "✅" : "🎯"}</div>
          <div class="event-body">
            <div class="event-head">
              <b>${q.title}</b>
              <span class="slot-pill">+${q.reward} pts</span>
            </div>
            <small>${q.desc}</small>
            <small class="check">${q.tag}</small>
          </div>
          <button type="button" class="btn secondary quest-btn" data-quest="${q.id}" ${done ? "disabled" : ""}>
            ${done ? "Selesai" : "Klaim"}
          </button>
        </div>
      `;
    }).join("")}
  `;
}