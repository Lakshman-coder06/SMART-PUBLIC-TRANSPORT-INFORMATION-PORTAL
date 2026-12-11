// storage.js – Local Storage for favourites and recent searches (safe if storage is blocked)
const Store = (() => {
  const FAV = "tp_favourites", REC = "tp_recent", MAX_RECENT = 8;
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } };
  return {
    favourites: () => read(FAV, []),
    isFav: id => read(FAV, []).includes(id),
    toggleFav(id) { const f = read(FAV, []), i = f.indexOf(id); i < 0 ? f.push(id) : f.splice(i, 1); write(FAV, f); return i < 0; },
    recents: () => read(REC, []),
    addRecent(s) {
      const list = read(REC, []).filter(x => !(x.from === s.from && x.to === s.to && x.route === s.route));
      list.unshift({ ...s, time: new Date().toISOString() });
      write(REC, list.slice(0, MAX_RECENT));
    },
    clearRecents: () => write(REC, [])
  };
})();
