window.SaveManager = (function () {
  function slotKey(slotId) {
    return window.SYSTEM_CONFIG.saveKeyPrefix + slotId;
  }

  function formatPlaytime(seconds) {
    const total = Math.max(0, Math.floor(seconds || 0));
    const h = String(Math.floor(total / 3600)).padStart(2, "0");
    const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const s = String(total % 60).padStart(2, "0");
    return h + ":" + m + ":" + s;
  }

  function getSlotIds() {
    const ids = ["auto1"];
    for (let i = 1; i <= window.SYSTEM_CONFIG.saveSlots; i++) {
      ids.push("file" + i);
    }
    return ids;
  }

  function getSlotLabel(slotId) {
    if (slotId === "auto1") return "Auto 1";
    return "File " + slotId.replace("file", "");
  }

  function save(slotId, state) {
    const mapCfg = window.MAPS_CONFIG[state.mapId] || { name: state.mapId };
    const payload = {
      slotId: slotId,
      title: window.SYSTEM_CONFIG.gameTitle + " " + window.SYSTEM_CONFIG.version,
      mapId: state.mapId,
      mapName: mapCfg.name,
      player: {
        x: Math.round(state.player.x),
        y: Math.round(state.player.y),
        dir: state.player.dir,
        character: state.player.character
      },
      history:(state.history||[]).slice(-1500),
      playtime: state.playtime,
      flags: Object.assign({}, state.flags),
      inventory: state.inventory.slice(),
      savedAt: Date.now()
    };
    try {
      localStorage.setItem(slotKey(slotId), JSON.stringify(payload));
      return true;
    } catch (e) {
      return false;
    }
  }

  function load(slotId) {
    try {
      const raw = localStorage.getItem(slotKey(slotId));
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function remove(slotId) {
    try {
      localStorage.removeItem(slotKey(slotId));
    } catch (e) {}
  }

  function listAll() {
    return getSlotIds().map(function (id) {
      return {
        slotId: id,
        label: getSlotLabel(id),
        isAuto: id === "auto1",
        data: load(id)
      };
    });
  }

  function hasAnySave() {
    return listAll().some(function (entry) { return Boolean(entry.data); });
  }

  function loadSettings() {
    const def = Object.assign({}, window.SYSTEM_CONFIG.defaultSettings);
    try {
      const raw = localStorage.getItem(window.SYSTEM_CONFIG.settingsKey);
      if (!raw) return def;
      return Object.assign(def, JSON.parse(raw));
    } catch (e) {
      return def;
    }
  }

  function saveSettings(settings) {
    try {
      localStorage.setItem(window.SYSTEM_CONFIG.settingsKey, JSON.stringify(settings));
    } catch (e) {}
  }

  return {
    save: save,
    load: load,
    remove: remove,
    listAll: listAll,
    hasAnySave: hasAnySave,
    formatPlaytime: formatPlaytime,
    loadSettings: loadSettings,
    saveSettings: saveSettings
  };
})();
