// planner.js – direct journeys, plus one-change journeys when no direct bus exists
(() => {
  const { $, D, between, segment, routeCard, empty, setError, esc, stopName, departures, toMin, toTime, money } = TP;
  const form = $("#planner-form"), out = $("#results");

  // Estimated time the next sample bus reaches the boarding stop
  function nextBus(seg, time) {
    if (!time) return "";
    const r = seg.route, n = r.stops.length - 1, i = r.stops.indexOf(seg.stops[0]);
    const forward = r.stops.indexOf(seg.stops.at(-1)) > i;
    const offset = Math.round(r.duration * (forward ? i : n - i) / n);
    const t = departures(r).map(d => d + offset).find(d => d >= toMin(time));
    return `<p class="tag">${t === undefined ? "No more sample departures after this time" : `Next sample bus at your stop ≈ ${toTime(t)}, arriving ≈ ${toTime(t + seg.duration)}`}</p>`;
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const { from, to, time } = Object.fromEntries(new FormData(form));
    setError(form, "");
    if (!from || !to) return setError(form, "Choose both a starting point and a destination.");
    if (from === to) return setError(form, "Starting point and destination must be different.");
    const direct = between(from, to).sort((a, b) => a.duration - b.duration);
    const transfers = [];
    if (!direct.length) D.routes.forEach(a => {
      if (!a.stops.includes(from)) return;
      D.routes.forEach(b => {
        if (a === b || !b.stops.includes(to)) return;
        const best = b.stops.filter(x => x !== from && x !== to && a.stops.includes(x))
          .map(x => [segment(a, from, x), segment(b, x, to)])
          .sort((p, q) => p[0].hops + p[1].hops - q[0].hops - q[1].hops)[0];
        if (best) transfers.push(best);
      });
    });
    const legs = s => s.stops.map(stopName).map(esc).join(" → ");
    const transferHtml = transfers.slice(0, 3).map(([s1, s2]) => `<article class="card"><span class="tag">1 change, built from sample routes</span>
      <h3>Bus ${esc(s1.route.number)}, change at ${esc(stopName(s2.stops[0]))}, then bus ${esc(s2.route.number)}</h3>
      <p class="meta"><span>⏱ ~${s1.duration + s2.duration} min plus waiting</span><span>💰 ${money(s1.fare + s2.fare)}*</span><span>🔢 ${s1.hops + s2.hops} stops</span></p>
      <p class="stops"><strong>Leg 1:</strong> ${legs(s1)}<br><strong>Leg 2:</strong> ${legs(s2)}</p></article>`).join("");
    out.innerHTML = direct.length ? `<h2>Direct buses</h2>${direct.map(s => routeCard(s, nextBus(s, time))).join("")}`
      : transfers.length ? `<div class="notice">No direct bus in the sample data. These options connect two sample routes at a shared stop. Confirm with MTC before travelling.</div>${transferHtml}`
      : empty("No direct or one-change journey found in the sample data.");
    Store.addRecent({ from, to, route: "" });
  });
})();
