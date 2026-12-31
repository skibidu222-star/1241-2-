window.Game = (function () {
  const keys = {};
  let lastTime = 0;

  const state = {
    mapId: window.SYSTEM_CONFIG.startMap,
    player: {
      x: window.SYSTEM_CONFIG.startX,
      y: window.SYSTEM_CONFIG.startY,
      dir: window.SYSTEM_CONFIG.startDir,
      character: window.SYSTEM_CONFIG.startCharacter || "Renee",
      moving: false,
      animFrame: 1,
      animTimer: 0
    },
    playtime: 0,
    flags: {},
    inventory: []
  };

  let settings = window.SaveManager.loadSettings();

  function startNewGame() {
    state.mapId = window.SYSTEM_CONFIG.startMap;
    state.player.x = window.SYSTEM_CONFIG.startX;
    state.player.y = window.SYSTEM_CONFIG.startY;
    state.player.dir = window.SYSTEM_CONFIG.startDir;
    state.player.character = window.SYSTEM_CONFIG.startCharacter || "Renee";
    state.playtime = 0;
    Journal.reset();state.history=[];
    state.flags = {};
    state.inventory = [];
    window.WorldSystem.loadMap(state.mapId, state.player.x, state.player.y, state.player.dir, false);
    window.CutsceneSystem.play("wake_up_intro", function () {
      window.WorldSystem.loadMap(state.mapId, state.player.x, state.player.y, state.player.dir, true);
    });
  }

  function loadFromSave(data) {
    state.mapId = data.mapId || window.SYSTEM_CONFIG.startMap;
    state.player.x = data.player.x;
    state.player.y = data.player.y;
    state.player.dir = data.player.dir || "down";
    state.player.character = data.player.character || "Ashley";
    state.playtime = data.playtime || 0;
    Journal.reset();state.history=(data.history||[]).slice();
    state.flags = Object.assign({}, data.flags || {});
    state.inventory = Array.isArray(data.inventory) ? data.inventory.slice() : [];
    Chapter.migrate(state);
    window.WorldSystem.loadMap(state.mapId, state.player.x, state.player.y, state.player.dir, false);
  }

  function fitViewport() {
    const stage = document.getElementById("game-stage");
    const vw = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    const scale = Math.min(vw / window.SYSTEM_CONFIG.width, vh / window.SYSTEM_CONFIG.height);
    stage.style.transform = "scale(" + scale + ")";
  }

  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTime) / 1000 || 0);
    lastTime = ts;

    Journal.tick();
    if (window.MobileControls) window.MobileControls.tick();
    if(Journal.opened()){requestAnimationFrame(loop);return;}
    const screen = window.UISystem.getScreen();
    if (screen === "title") {
      window.UISystem.updateTitleEffects(dt);
    } else if (screen === "game") {
      state.playtime += dt;
      if (window.CutsceneSystem.isActive()) {
        window.CutsceneSystem.update(dt);
        if (window.DialogueSystem.isActive()) {
          window.DialogueSystem.update(dt);
        }
      } else if (window.DialogueSystem.isActive()) {
        window.DialogueSystem.update(dt);
      } else {
        window.WorldSystem.update(dt, keys);
      }
    }

    if(screen==="game") window.WorldSystem.render();
    requestAnimationFrame(loop);
  }

  function bindInputs() {
    window.addEventListener("pointerdown", function () {
      window.AudioEngine.unlock();
    }, { once: true });

    window.addEventListener("keydown", function (e) {
      window.AudioEngine.unlock();
      if(Journal.key(e)){e.preventDefault();return;}
      if (e.code === "F2") {
        e.preventDefault();
        settings.debugHitboxes = !settings.debugHitboxes;
        window.SaveManager.saveSettings(settings);
        return;
      }

      keys[e.code] = true;

      if (e.code === "Tab") {
        e.preventDefault();
      }
      if (window.UISystem.getScreen() !== "game") {
        if (window.UISystem.handleKey(e.code)) {
          e.preventDefault();
        }
        return;
      }

      if (window.DialogueSystem.isActive()) {
        if (e.repeat || window.DialogueSystem.handleKey(e.code)) {
          e.preventDefault();
        }
        return;
      }

      if (window.CutsceneSystem.isActive()) {
        return;
      }

      if((e.code==="Tab"||e.code==="KeyI")&&!e.repeat){e.preventDefault();window.AudioEngine.cursor();UISystem.showScreen("inventory");return;}
      if (e.code === "Escape" || e.code === "KeyX") {
        e.preventDefault();
        window.AudioEngine.cursor();
        window.UISystem.showScreen("pause");
        return;
      }

      if (e.code === "KeyE" || e.code === "KeyZ" || e.code === "Enter" || e.code === "Space") {
        e.preventDefault();
        window.WorldSystem.interact();
      }
    });

    window.addEventListener("keyup", function (e) {
      keys[e.code] = false;
    });

    window.addEventListener("blur", function () {
      Journal.stop();
      Object.keys(keys).forEach(function (k) { keys[k] = false; });
    });

    document.getElementById("dialogue-box").addEventListener("click", function () {
      if (window.DialogueSystem.isActive()) {
        window.DialogueSystem.advance();
      }
    });
  }

  function boot() {
    window.AudioEngine.setVolume(settings.volume);
    window.AudioEngine.setBgmVolume(settings.bgmVolume !== undefined ? settings.bgmVolume : 0.4);
    window.WorldSystem.init();
    window.DialogueSystem.init();
    window.CutsceneSystem.init();
    window.UISystem.init();
    if (window.MobileControls) window.MobileControls.init();
    bindInputs();
    fitViewport();
    window.addEventListener("resize", fitViewport);
    window.addEventListener("orientationchange", function () { setTimeout(fitViewport, 120); });
    if (window.visualViewport) window.visualViewport.addEventListener("resize", fitViewport);

    const loadingScreen = document.getElementById("loading-screen");
    window.AssetManager.preloadCore().then(function () {
      loadingScreen.classList.add("hidden");
      lastTime = performance.now();
      requestAnimationFrame(loop);
    });
  }

  window.addEventListener("DOMContentLoaded", boot);

  return {
    state: state,
    settings: settings,
    startNewGame: startNewGame,
    loadFromSave: loadFromSave
  };
})();
