// routes.js – search buses by stops or route number, sort results, show route details
(() => {
  const { $, D, params, routeById, between, fullSegment, routeCard, empty, setError, esc, stopName, departures, toTime } = TP;
  const form = $("#route-form"), out = $("#results"), p = params();
  if (p.get("route")) return showDetail(routeById(p.get("route")));
  ["from", "to", "number"].forEach(k => { if (p.get(k)) form.elements[k].value = p.get(k); });
  form.addEventListener("submit", e => { e.preventDefault(); search(); });
  form.elements.sort.addEventListener("change", () => { if (out.innerHTML) search(false); });
  if (p.get("from") || p.get("number")) search();

  function search(save = true) {
    const { from, to, number, sort } = Object.fromEntries(new FormData(form));
    const num = number.trim().toUpperCase();
    setError(form, "");
    if (!num && (!from || !to)) return setError(form, "Choose both stops, or enter a route number such as 21G.");
    if (from && from === to) return setError(form, "Starting point and destination must be different.");
    const byStops = from && to;
    let results = byStops ? between(from, to) : D.routes.map(fullSegment);
    if (num) results = results.filter(s => s.route.number.toUpperCase().includes(num));
    results.sort((a, b) => sort === "fare" ? a.fare - b.fare : sort === "stops" ? a.hops - b.hops : a.duration - b.duration);
    out.innerHTML = '<p class="loading">Searching routes…</p>';
    setTimeout(() => {
      out.innerHTML = results.length
        ? `<p class="lead">${results.length} route(s) found. *Fares are illustrative estimates.</p>` + results.map(s => routeCard(s)).join("")
        : empty('No direct bus found in the sample data. Try other stops, or use the <a href="planner.html">Journey Planner</a> for connecting options.');
    }, 250);
    if (save) Store.addRecent({ from: byStops ? from : "", to: byStops ? to : "", route: num });
  }

  function showDetail(r) {
    $("#search-section").hidden = true;
    if (!r) { out.innerHTML = empty('Route not found. <a href="routes.html">Back to route search</a>'); return; }
    document.title = `Route ${r.number} | Smart Transport Portal`;
    const deps = departures(r);
    out.innerHTML = `<p><a href="routes.html">← Back to route search</a></p>${routeCard(fullSegment(r))}
      <section class="card"><h2>All stops</h2><ol class="stop-list">${r.stops.map(s => `<li>${esc(stopName(s))}</li>`).join("")}</ol></section>
      <section class="card"><h2>Departures from ${esc(stopName(r.stops[0]))}</h2><p class="meta">${deps.length} sample departures, ${esc(r.days)}. Sample timetable, not live tracking.</p>
      <p>${deps.slice(0, 12).map(toTime).join(", ")} … <a href="schedules.html?route=${r.id}">Full schedule</a></p></section>`;
  }
})();
