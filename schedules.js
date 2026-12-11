// schedules.js – sample timetable with route, text and time filters
(() => {
  const { $, D, params, esc, stopName, departures, toMin, toTime } = TP;
  const form = $("#schedule-form"), body = $("#schedule-body"), count = $("#schedule-count"), LIMIT = 60;
  form.elements.route.innerHTML += D.routes.map(r => `<option value="${r.id}">${esc(r.number)}: ${esc(r.name)}</option>`).join("");
  if (params().get("route")) form.elements.route.value = params().get("route");
  form.addEventListener("input", render);
  form.addEventListener("submit", e => { e.preventDefault(); render(); });
  render();

  function render() {
    const { route, q, after } = Object.fromEntries(new FormData(form));
    const text = q.trim().toLowerCase(), from = after ? toMin(after) : 0;
    const rows = D.routes.filter(r => !route || r.id === route)
      .filter(r => !text || r.number.toLowerCase().includes(text) || r.stops.some(s => stopName(s).toLowerCase().includes(text)))
      .flatMap(r => departures(r).filter(t => t >= from).map(t => ({ r, t })))
      .sort((a, b) => a.t - b.t);
    count.textContent = `${rows.length} sample departure(s)${rows.length > LIMIT ? `, showing the first ${LIMIT}` : ""}`;
    body.innerHTML = rows.length ? rows.slice(0, LIMIT).map(({ r, t }) => `<tr><td><span class="badge">${esc(r.number)}</span></td><td>${esc(stopName(r.stops[0]))}</td><td>${esc(stopName(r.stops.at(-1)))}</td><td>${toTime(t)}</td><td>${toTime(t + r.duration)}</td><td>${r.duration} min</td><td>${esc(r.days)}</td></tr>`).join("")
      : '<tr><td colspan="7" class="empty">No departures match these filters.</td></tr>';
  }
})();
