// map.js – Leaflet + OpenStreetMap view of sample stops and routes
(() => {
  const { $, D, params, esc, stopName, routeById } = TP;
  const sel = $("#map-route"), info = $("#map-info"), CENTER = [13.03, 80.22];
  sel.innerHTML += D.routes.map(r => `<option value="${r.id}">${esc(r.number)}: ${esc(r.name)}</option>`).join("");
  if (typeof L === "undefined") {
    $("#map").innerHTML = '<p class="empty">The map could not load. Check your internet connection. Every other feature still works offline.</p>';
    return;
  }
  const map = L.map("map").setView(CENTER, 11);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
  L.control.scale().addTo(map);
  Object.entries(D.stops).forEach(([id, [name, lat, lng]]) =>
    L.circleMarker([lat, lng], { radius: 5, color: "#0b2a5b", fillOpacity: 0.8 })
      .bindPopup(`<b>${esc(name)}</b><br>Routes: ${D.routes.filter(r => r.stops.includes(id)).map(r => r.number).join(", ")}`).addTo(map));
  const layer = L.layerGroup().addTo(map);

  function show(id) {
    layer.clearLayers();
    const r = routeById(id);
    if (!r) { info.textContent = "Showing all sample stops. Choose a route to highlight it."; map.setView(CENTER, 11); return; }
    const pts = r.stops.map(s => D.stops[s].slice(1));
    L.polyline(pts, { color: "#0d9488", weight: 3, dashArray: "6 8" }).addTo(layer);
    L.circleMarker(pts[0], { radius: 9, color: "#16a34a", fillOpacity: 1 }).bindPopup(`Start: ${esc(stopName(r.stops[0]))}`).addTo(layer);
    L.circleMarker(pts.at(-1), { radius: 9, color: "#dc2626", fillOpacity: 1 }).bindPopup(`End: ${esc(stopName(r.stops.at(-1)))}`).addTo(layer);
    map.fitBounds(pts, { padding: [30, 30] });
    info.innerHTML = `<strong>${esc(r.number)}</strong> ${esc(r.name)}: ${r.stops.length} stops, about ${r.duration} min. Green is the start, red is the end. The dashed line only joins stops in order; it is <em>not</em> the real road path.`;
  }
  sel.addEventListener("change", () => show(sel.value));
  sel.value = routeById(params().get("route")) ? params().get("route") : "";
  show(sel.value);
})();
