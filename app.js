(() => {
  const data = window.GUIDE_DATA;
  const state = { day: "all", budget: "value", map: null, routeLayer: null, markerLayer: null };
  const routeStyles = {
    flight: { color: "#74708c", weight: 3, dashArray: "9 8", opacity: 0.86 },
    transfer: { color: "#77736d", weight: 4, opacity: 0.82 },
    walk: { color: "#6f8662", weight: 5, opacity: 0.9 },
    drive: { color: "#b95f43", weight: 5, opacity: 0.88 },
    sea: { color: "#3e8292", weight: 5, dashArray: "5 7", opacity: 0.9 }
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function markerIcon(marker) {
    return L.divIcon({
      className: "",
      html: `<div class="atlas-marker ${marker.kind}"><span>${marker.label}</span></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 28],
      popupAnchor: [0, -27]
    });
  }

  function routesFor(dayId) {
    if (dayId === "all") {
      return data.days.flatMap((day) => day.routes);
    }
    return data.days.find((day) => day.id === dayId).routes;
  }

  function pointIdsFor(dayId) {
    if (dayId === "all") {
      return [...new Set(data.days.flatMap((day) => day.points))];
    }
    return data.days.find((day) => day.id === dayId).points;
  }

  function drawRoutes() {
    if (!state.map) return;
    state.routeLayer.clearLayers();
    state.markerLayer.clearLayers();
    const bounds = [];

    routesFor(state.day).forEach((route) => {
      const coords = route.points.map((id) => data.markers[id].coords);
      coords.forEach((coord) => bounds.push(coord));
      L.polyline(coords, routeStyles[route.type]).bindPopup(route.label).addTo(state.routeLayer);
    });

    pointIdsFor(state.day).forEach((id) => {
      const marker = data.markers[id];
      bounds.push(marker.coords);
      L.marker(marker.coords, { icon: markerIcon(marker) }).bindPopup(marker.name).addTo(state.markerLayer);
    });

    if (bounds.length) {
      state.map.fitBounds(bounds, { padding: [36, 36], maxZoom: state.day === "all" ? 6 : 12 });
    }
  }

  function renderTrip() {
    byId("trip-eyebrow").textContent = data.trip.eyebrow;
    byId("trip-title").textContent = data.trip.title;
    byId("trip-subtitle").textContent = data.trip.subtitle;
    byId("trip-fare").textContent = data.trip.fare;
    byId("trip-fare-note").textContent = data.trip.fareNote;
    byId("trip-meta").innerHTML = [
      data.trip.dates,
      data.trip.travelers,
      data.trip.nights,
      data.trip.route
    ].map((item) => `<span class="meta-pill">${item}</span>`).join("");
  }

  function renderDayState() {
    document.querySelectorAll("[data-day]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.day === state.day);
    });

    if (state.day === "all") {
      byId("day-date").textContent = data.trip.overviewKicker;
      byId("day-title").textContent = data.trip.overviewTitle;
      byId("day-pace").textContent = "总览";
      byId("day-summary").textContent = data.trip.route;
      byId("day-items").innerHTML = data.days.map((day) => `<li><strong>${day.short}</strong> · ${day.date} · ${day.title}</li>`).join("");
      byId("day-note").textContent = data.trip.overviewNote;
      return;
    }

    const day = data.days.find((item) => item.id === state.day);
    byId("day-date").textContent = day.date;
    byId("day-title").textContent = day.title;
    byId("day-pace").textContent = day.pace;
    byId("day-summary").textContent = day.summary;
    byId("day-items").innerHTML = day.items.map((item) => `<li>${item}</li>`).join("");
    byId("day-note").textContent = day.note;
  }

  function selectDay(dayId) {
    state.day = dayId;
    renderDayState();
    drawRoutes();
  }

  function renderBalloon() {
    byId("balloon-slots").innerHTML = data.balloonSlots.map((slot) => `
      <div class="slot ${slot.status}">
        <span class="slot-date">${slot.date}</span>
        <div class="slot-copy">
          <strong>${slot.label}</strong>
          <small>${slot.detail}</small>
        </div>
      </div>
    `).join("");

    byId("balloon-operators").innerHTML = data.balloonOperators.map((operator) => `
      <div class="operator-item">
        <a href="${operator.href}" target="_blank" rel="noreferrer">${operator.name}</a>
        <p>${operator.meta}</p>
      </div>
    `).join("");
  }

  function renderBudget() {
    const mode = data.budgetModes[state.budget];
    document.querySelectorAll("[data-budget-mode]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.budgetMode === state.budget);
    });
    byId("budget-label").textContent = mode.label.toUpperCase();
    byId("budget-total").textContent = mode.total;
    byId("budget-caption").textContent = mode.caption;
    byId("budget-rows").innerHTML = mode.rows.map((row) => `
      <div class="budget-row">
        <strong>${row.name}</strong>
        <b>${row.value}</b>
        <small>${row.detail}</small>
        <span class="row-tag">${row.tag}</span>
      </div>
    `).join("");
  }

  function renderRoadtrip() {
    byId("roadtrip-list").innerHTML = data.roadSpine.map((stop) => `
      <article class="roadtrip-card ${stop.tone}">
        <span>${stop.label}</span>
        <h3>${stop.title}</h3>
        <p>${stop.text}</p>
      </article>
    `).join("");
    byId("road-warning-list").innerHTML = data.roadWarnings.map((warning) => `<li>${warning}</li>`).join("");
  }

  function renderParagliding() {
    byId("paragliding-slots").innerHTML = data.paraglidingSlots.map((slot, index) => `
      <article class="paragliding-card ${index === 0 ? "preferred" : ""}">
        <span>${slot.date}</span>
        <h3>${slot.label}</h3>
        <p>${slot.detail}</p>
      </article>
    `).join("");
  }

  function selectBudget(mode) {
    state.budget = mode;
    renderBudget();
  }

  function renderBooking() {
    byId("booking-list").innerHTML = data.bookingChecklist.map((step, index) => `
      <article class="booking-card">
        <span class="booking-step">0${index + 1} · ${step.when}</span>
        <h3>${step.item}</h3>
        <p>${step.detail}</p>
      </article>
    `).join("");
  }

  function renderSignals() {
    byId("signal-list").innerHTML = data.signals.map((signal) => `
      <article class="signal-card">
        <span class="signal-type">${signal.type}</span>
        <h3>${signal.title}</h3>
        <p>${signal.text}</p>
      </article>
    `).join("");
  }

  function renderSources() {
    byId("source-list").innerHTML = data.sources.map((source) => `
      <a class="source-link" href="${source.href}" target="_blank" rel="noreferrer">
        <small>${source.tag}</small>
        <strong>${source.label}</strong>
      </a>
    `).join("");
  }

  function initMap() {
    if (!window.L) {
      byId("map").innerHTML = '<div class="map-fallback">地图资源暂时未加载。行程卡片仍可使用，请联网后刷新页面。</div>';
      return;
    }
    state.map = L.map("map", { scrollWheelZoom: false, zoomControl: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(state.map);
    state.routeLayer = L.layerGroup().addTo(state.map);
    state.markerLayer = L.layerGroup().addTo(state.map);
    drawRoutes();
    setTimeout(() => state.map.invalidateSize(), 80);
  }

  function bindEvents() {
    document.querySelectorAll("[data-day]").forEach((button) => {
      button.addEventListener("click", () => selectDay(button.dataset.day));
    });
    document.querySelectorAll("[data-budget-mode]").forEach((button) => {
      button.addEventListener("click", () => selectBudget(button.dataset.budgetMode));
    });
  }

  renderTrip();
  renderDayState();
  renderBalloon();
  renderRoadtrip();
  renderParagliding();
  renderBudget();
  renderBooking();
  renderSignals();
  renderSources();
  bindEvents();
  initMap();
})();
