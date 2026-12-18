import { state, SPOTS, EVENTS } from "./data.js";
import {
  renderHome,
  renderSpots,
  renderEvents,
  renderPlan,
  renderProfile,
  renderSpotDetail,
  renderEventDetail,
  renderBooking,
  renderConfirmBook
} from "./views.js";

const screen = document.getElementById("screen");
const toastEl = document.getElementById("toast");
let toastTimer = null;
let currentView = { name: "home", param: null };

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.style.display = "none";
  }, 2600);
}

function syncNav(page) {
  document.querySelectorAll(".nav button").forEach((btn) => {
    btn.classList.toggle("on", btn.dataset.page === page);
  });
}

function render(name, param = null) {
  currentView = { name, param };
  state.page = name;

  if (["home", "events", "plan", "profile"].includes(name)) {
    syncNav(name);
  }

  const templates = {
    home: () => renderHome(state),
    spots: () => renderSpots(state),
    events: () => renderEvents(state),
    plan: () => renderPlan(state),
    profile: () => renderProfile(state),
    spotDetail: () => renderSpotDetail(param, state),
    eventDetail: () => renderEventDetail(param, state),
    confirmBook: () => renderConfirmBook(param.eventId, param.qty)
  };

  screen.innerHTML = templates[name] ? templates[name]() : renderHome(state);
  bindDynamicControls();
}

function bindDynamicControls() {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      render("home");
      const nextInput = document.getElementById("searchInput");
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
      }
    });
  }

  document.getElementById("saveSpotBtn")?.addEventListener("click", (e) => {
    const id = e.currentTarget.dataset.spot;
    const spot = SPOTS.find((s) => s.id === id);
    if (!state.savedIds.includes(id)) {
      state.savedIds.push(id);
      if (spot) {
        state.itinerary.push({ time: "19.30", title: spot.name, cost: spot.price });
      }
    }
    toast("Spot ditambahkan ke itinerary (simulasi).");
    render("spotDetail", id);
  });

  document.getElementById("saveEventBtn")?.addEventListener("click", (e) => {
    const id = e.currentTarget.dataset.event;
    const ev = EVENTS.find((item) => item.id === id);
    if (ev) {
      state.itinerary.push({ time: "16.30", title: ev.title, cost: ev.price });
    }
    toast("Event ditambahkan ke itinerary (simulasi).");
  });

  document.getElementById("startBookingBtn")?.addEventListener("click", (e) => {
    const eventId = e.currentTarget.dataset.event;
    const qty = Number(document.getElementById("qty")?.value || 1);
    screen.innerHTML = renderBooking(eventId, qty, state);

    document.querySelector("#screen .back")?.addEventListener("click", () => {
      render("eventDetail", eventId);
    });

    document.getElementById("confirmBookBtn")?.addEventListener("click", () => {
      const agreed = document.getElementById("ktmAgree")?.checked;
      const nameVal = document.getElementById("ktmName")?.value.trim();
      if (!agreed || !nameVal) {
        toast("Lengkapi nama KTM dan centang persetujuan demo.");
        return;
      }
      state.studentName = nameVal;
      state.nim = document.getElementById("ktmNumber")?.value.trim() || state.nim;
      state.bookedEvents.push({ id: eventId, qty });
      state.points += 20;
      render("confirmBook", { eventId, qty });
    });
  });

  document.getElementById("sharePlanBtn")?.addEventListener("click", () => {
    toast("Tautan itinerary disalin (simulasi).");
  });

  document.getElementById("offlineBtn")?.addEventListener("click", () => {
    toast("Offline Pocket Guide disimpan (simulasi).");
  });

  document.getElementById("editPrefBtn")?.addEventListener("click", () => {
    toast("Preferensi berhasil diperbarui (simulasi).");
  });
}

screen.addEventListener("click", (e) => {
  const filterBtn = e.target.closest("[data-filter]");
  if (filterBtn) {
    state.activeFilter = filterBtn.dataset.filter;
    render(currentView.name, currentView.param);
    return;
  }

  const spotCard = e.target.closest("[data-spot]");
  if (spotCard && !e.target.closest("#saveSpotBtn")) {
    render("spotDetail", spotCard.dataset.spot);
    return;
  }

  const eventCard = e.target.closest("[data-event]");
  if (eventCard && !e.target.closest("#startBookingBtn, #saveEventBtn, #confirmBookBtn")) {
    render("eventDetail", eventCard.dataset.event);
    return;
  }

  const navTrigger = e.target.closest("[data-nav]");
  if (navTrigger) {
    state.activeFilter = "Semua";
    render(navTrigger.dataset.nav);
  }
});

document.querySelectorAll(".nav button").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.activeFilter = "Semua";
    render(btn.dataset.page);
  });
});

render("home");