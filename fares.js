// fares.js – illustrative fare estimator (not official MTC fares)
(() => {
  const { $, D, between, esc, stopName, money, distance, setError, empty } = TP;
  const form = $("#fare-form"), routeSel = form.elements.route, out = $("#fare-result"), c = D.fareConfig;
  $("#fare-rule").textContent = `Sample rule: ${money(c.base)} base + ${money(c.perStop)} per stop, rounded, capped at ${money(c.max)}.`;

  function updateRoutes() {
    const { from, to } = Object.fromEntries(new FormData(form));
    const segs = from && to && from !== to ? between(from, to) : [];
    routeSel.innerHTML = segs.length ? segs.map(s => `<option value="${s.route.id}">${esc(s.route.number)}: ${esc(s.route.name)}</option>`).join("")
      : '<option value="">Choose two stops on the same route</option>';
  }
  form.elements.from.addEventListener("change", updateRoutes);
  form.elements.to.addEventListener("change", updateRoutes);
  updateRoutes();

  form.addEventListener("submit", e => {
    e.preventDefault(); setError(form, "");
    const { from, to, route } = Object.fromEntries(new FormData(form));
    if (!from || !to) return setError(form, "Choose both stops.");
    if (from === to) return setError(form, "Starting point and destination must be different.");
    const seg = between(from, to).find(s => s.route.id === route);
    if (!seg) { out.innerHTML = empty('No direct sample route connects these stops. Try the <a href="planner.html">Journey Planner</a>.'); return; }
    out.innerHTML = `<div class="card"><p class="lead">Estimated fare on bus ${esc(seg.route.number)}</p><div class="fare-result">${money(seg.fare)}</div>
      <p class="meta"><span>🔢 ${seg.hops} stops</span><span>📏 ~${distance(seg.stops)} km straight-line between stops</span><span>⏱ ~${seg.duration} min</span></p>
      <p class="stops">${seg.stops.map(stopName).map(esc).join(" → ")}</p>
      <p class="notice">Illustrative estimate only. This is not an official MTC Chennai fare.</p></div>`;
  });
})();
