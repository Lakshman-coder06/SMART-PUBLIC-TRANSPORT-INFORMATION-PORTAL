// app.js – shared helpers, navigation, reusable components, home + favourites page logic
const TP = (() => {
  const D = window.TRANSPORT_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const params = () => new URLSearchParams(location.search);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const stopName = id => (D.stops[id] || ["Unknown stop"])[0];
  const routeById = id => D.routes.find(r => r.id === id);
  const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const toTime = m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const money = n => D.fareConfig.currency + n;
  const empty = msg => `<p class="card empty">${msg}</p>`;
  const setError = (form, msg) => { form.querySelector(".form-error").textContent = msg; };

  // Illustrative fare: base + perStop × stops travelled, capped at max
  const fare = hops => Math.min(D.fareConfig.max, Math.round(D.fareConfig.base + D.fareConfig.perStop * hops));

  // Part of a route between two stops (buses run in both directions)
  function segment(route, from, to) {
    const i = route.stops.indexOf(from), j = route.stops.indexOf(to);
    if (i < 0 || j < 0 || i === j) return null;
    const stops = i < j ? route.stops.slice(i, j + 1) : route.stops.slice(j, i + 1).reverse();
    const hops = stops.length - 1;
    return { route, stops, hops, fare: fare(hops), duration: Math.round(route.duration * hops / (route.stops.length - 1)) };
  }
  const fullSegment = r => segment(r, r.stops[0], r.stops[r.stops.length - 1]);
  const between = (from, to) => D.routes.map(r => segment(r, from, to)).filter(Boolean);

  // Sample departure times (minutes after midnight) from a route's first stop
  function departures(r) { const out = []; for (let t = toMin(r.first); t <= toMin(r.last); t += r.every) out.push(t); return out; }

  // Straight-line distance (km) summed between consecutive stops
  function distance(stops) {
    let km = 0; const rad = Math.PI / 180;
    for (let k = 1; k < stops.length; k++) {
      const [, a1, o1] = D.stops[stops[k - 1]], [, a2, o2] = D.stops[stops[k]];
      const h = Math.sin((a2 - a1) * rad / 2) ** 2 + Math.cos(a1 * rad) * Math.cos(a2 * rad) * Math.sin((o2 - o1) * rad / 2) ** 2;
      km += 2 * 6371 * Math.asin(Math.sqrt(h));
    }
    return km.toFixed(1);
  }

  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t.timer); t.timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  const favLabel = id => Store.isFav(id) ? "★ Saved" : "☆ Save";
  // Reusable route card. extra = optional HTML shown above the buttons
  function routeCard(seg, extra = "") {
    const r = seg.route;
    return `<article class="card">
      <div class="route-head"><span class="badge">${esc(r.number)}</span><h3>${esc(r.name)}</h3></div>
      <p class="meta"><span>🚏 ${esc(stopName(seg.stops[0]))} to ${esc(stopName(seg.stops.at(-1)))}</span><span>⏱ ~${seg.duration} min</span><span>💰 ${money(seg.fare)}*</span><span>🔢 ${seg.hops} stops</span><span>🕔 ${r.first}–${r.last}, every ${r.every} min (${esc(r.days)})</span></p>
      <p class="stops"><strong>Major stops:</strong> ${seg.stops.map(s => esc(stopName(s))).join(" → ")}</p>${extra}
      <div class="actions"><a class="btn sm" href="routes.html?route=${r.id}">Route details</a><a class="btn sm ghost" href="map.html?route=${r.id}">View on map</a><button class="btn sm ghost fav-btn" type="button" data-fav="${r.id}">${favLabel(r.id)}</button></div>
    </article>`;
  }

  function renderRecents(el) {
    if (!el) return;
    const list = Store.recents();
    el.innerHTML = list.length ? list.map(s => {
      const title = s.from ? `${esc(stopName(s.from))} to ${esc(stopName(s.to))}` : `Route ${esc(s.route)}`;
      const link = s.from ? `routes.html?from=${s.from}&to=${s.to}` : `routes.html?number=${encodeURIComponent(s.route)}`;
      return `<div class="card"><strong>${title}</strong>${s.from && s.route ? ` <span class="tag">Route ${esc(s.route)}</span>` : ""}<p class="meta">${new Date(s.time).toLocaleString()}</p><a class="btn sm" href="${link}">Search again</a></div>`;
    }).join("") : empty("No recent searches yet. Your searches will appear here.");
  }

  // ---- Runs on every page ----
  const nav = $(".nav"), toggle = $(".nav-toggle");
  toggle?.addEventListener("click", () => toggle.setAttribute("aria-expanded", nav.classList.toggle("open")));
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(a => { if (a.getAttribute("href") === page) { a.classList.add("active"); a.setAttribute("aria-current", "page"); } });

  // Fill every <select data-stops> with sorted stop names
  const stopOptions = Object.keys(D.stops).sort((a, b) => stopName(a).localeCompare(stopName(b)))
    .map(id => `<option value="${id}">${esc(stopName(id))}</option>`).join("");
  document.querySelectorAll("select[data-stops]").forEach(s => { s.innerHTML = `<option value="">Select a stop</option>${stopOptions}`; });

  // Favourite buttons (event delegation)
  document.addEventListener("click", e => {
    const b = e.target.closest(".fav-btn"); if (!b) return;
    const id = b.dataset.fav, added = Store.toggleFav(id);
    document.querySelectorAll(`[data-fav="${id}"]`).forEach(x => { x.textContent = favLabel(id); });
    toast(added ? "Route saved to favourites" : "Route removed from favourites");
    document.dispatchEvent(new CustomEvent("favchange"));
  });

  // ---- Home page ----
  const home = $("#home-search");
  if (home) {
    home.addEventListener("submit", e => {
      e.preventDefault();
      const f = home.elements.from.value, t = home.elements.to.value;
      if (!f || !t) return setError(home, "Choose both a starting point and a destination.");
      if (f === t) return setError(home, "Starting point and destination must be different.");
      location.href = `routes.html?from=${f}&to=${t}`;
    });
    $("#popular").innerHTML = D.routes.slice(0, 3).map(r => routeCard(fullSegment(r))).join("");
    $("#summary").innerHTML = [[D.routes.length, "Bus routes"], [Object.keys(D.stops).length, "Bus stops"],
      [D.routes.reduce((n, r) => n + departures(r).length, 0), "Sample daily departures"], [Store.favourites().length, "Saved favourites"]]
      .map(([n, l]) => `<div class="card"><div class="stat">${n}</div>${l}</div>`).join("");
    renderRecents($("#recent"));
  }

  // ---- Favourites page ----
  const favList = $("#fav-list");
  if (favList) {
    const draw = () => {
      const favs = Store.favourites().map(routeById).filter(Boolean);
      favList.innerHTML = favs.length ? favs.map(r => routeCard(fullSegment(r))).join("") : empty("No favourite routes yet. Select “☆ Save” on any route to keep it here.");
    };
    draw(); document.addEventListener("favchange", draw);
    renderRecents($("#recent"));
    $("#clear-recent").addEventListener("click", () => {
      if (!Store.recents().length) return toast("Search history is already empty");
      Store.clearRecents(); renderRecents($("#recent")); toast("Search history cleared");
    });
  }

  return { D, $, esc, params, stopName, routeById, segment, fullSegment, between, departures, toMin, toTime, money, distance, routeCard, empty, setError, toast };
})();
