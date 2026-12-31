window.MobileControls = (function () {
  const isTouchDevice = Boolean(
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches)
  );

  let enabled = isTouchDevice;
  let root = null;
  let stickZone = null;
  let stickBase = null;
  let stickKnob = null;
  let interactBtn = null;
  let bagBtn = null;
  let menuBtn = null;
  let actionGroup = null;

  let activePointerId = null;
  let baseX = 0;
  let baseY = 0;
  let vx = 0;
  let vy = 0;
  let running = false;
  const maxRadius = 48;

  function resetStick() {
    activePointerId = null;
    vx = 0;
    vy = 0;
    running = false;
    if (stickKnob) {
      stickKnob.style.transform = "translate(-50%, -50%)";
    }
    if (stickBase) {
      stickBase.classList.remove("active", "sprinting");
    }
  }

  function updateStickFromPoint(clientX, clientY) {
    const dx = clientX - baseX;
    const dy = clientY - baseY;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxRadius);
    const angle = Math.atan2(dy, dx);
    const ox = Math.cos(angle) * clamped;
    const oy = Math.sin(angle) * clamped;

    if (stickKnob) {
      stickKnob.style.transform = "translate(calc(-50% + " + ox.toFixed(1) + "px), calc(-50% + " + oy.toFixed(1) + "px))";
    }

    const norm = clamped / maxRadius;
    if (norm < 0.16) {
      vx = 0;
      vy = 0;
      running = false;
    } else {
      vx = Math.cos(angle) * norm;
      vy = Math.sin(angle) * norm;
      running = norm > 0.82;
    }

    if (stickBase) {
      stickBase.classList.add("active");
      stickBase.classList.toggle("sprinting", running);
    }
  }

  function init() {
    if (window.Game && window.Game.settings && typeof window.Game.settings.mobileControls === "boolean") {
      enabled = window.Game.settings.mobileControls;
    } else {
      enabled = isTouchDevice;
      if (window.Game && window.Game.settings) {
        window.Game.settings.mobileControls = enabled;
      }
    }

    const viewport = document.getElementById("viewport");
    if (!viewport) return;

    root = document.createElement("div");
    root.id = "mobile-controls";
    root.hidden = true;
    root.innerHTML =
      '<div id="touch-stick-zone" aria-label="Движение">' +
        '<div id="touch-stick-base"><div id="touch-stick-knob"></div></div>' +
      "</div>" +
      '<div id="mobile-top-right">' +
        '<button id="mobile-bag-btn" class="mobile-pill-btn" type="button">Инвентарь</button>' +
        '<button id="mobile-menu-btn" class="mobile-pill-btn" type="button">☰ Меню</button>' +
      "</div>" +
      '<div id="mobile-action-group">' +
        '<button id="mobile-interact-btn" type="button" aria-label="Взаимодействовать">' +
          '<span class="mobile-btn-key">E</span>' +
          '<span class="mobile-btn-label">Осмотр</span>' +
        "</button>" +
      "</div>";
    viewport.appendChild(root);

    stickZone = document.getElementById("touch-stick-zone");
    stickBase = document.getElementById("touch-stick-base");
    stickKnob = document.getElementById("touch-stick-knob");
    interactBtn = document.getElementById("mobile-interact-btn");
    bagBtn = document.getElementById("mobile-bag-btn");
    menuBtn = document.getElementById("mobile-menu-btn");
    actionGroup = document.getElementById("mobile-action-group");

    stickZone.addEventListener("pointerdown", function (e) {
      if (activePointerId !== null) return;
      e.preventDefault();
      window.AudioEngine.unlock();
      activePointerId = e.pointerId;
      stickZone.setPointerCapture(e.pointerId);
      const rect = stickBase.getBoundingClientRect();
      baseX = rect.left + rect.width / 2;
      baseY = rect.top + rect.height / 2;
      updateStickFromPoint(e.clientX, e.clientY);
    });

    stickZone.addEventListener("pointermove", function (e) {
      if (e.pointerId !== activePointerId) return;
      e.preventDefault();
      updateStickFromPoint(e.clientX, e.clientY);
    });

    const endStick = function (e) {
      if (e.pointerId !== activePointerId) return;
      e.preventDefault();
      resetStick();
    };
    stickZone.addEventListener("pointerup", endStick);
    stickZone.addEventListener("pointercancel", endStick);
    stickZone.addEventListener("lostpointercapture", resetStick);

    interactBtn.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      window.AudioEngine.unlock();
      interactBtn.classList.add("pressed");
      if (window.DialogueSystem.isActive()) {
        window.DialogueSystem.advance();
      } else if (!window.CutsceneSystem.isActive() && window.UISystem.getScreen() === "game") {
        window.WorldSystem.interact();
      }
    });
    const releaseInteract = function () { interactBtn.classList.remove("pressed"); };
    interactBtn.addEventListener("pointerup", releaseInteract);
    interactBtn.addEventListener("pointercancel", releaseInteract);

    bagBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.AudioEngine.unlock();
      if (window.UISystem.getScreen() === "game" && !window.DialogueSystem.isActive() && !window.CutsceneSystem.isActive() && !window.Journal.opened()) {
        resetStick();
        window.AudioEngine.cursor();
        window.UISystem.showScreen("inventory");
      }
    });

    menuBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.AudioEngine.unlock();
      if (window.UISystem.getScreen() === "game" && !window.Journal.opened()) {
        resetStick();
        window.AudioEngine.cursor();
        window.UISystem.showScreen("pause");
      }
    });

    // Tap anywhere on the dialogue layer (outside choices/box) to advance text on mobile
    const dialogueLayer = document.getElementById("dialogue-layer");
    if (dialogueLayer) {
      dialogueLayer.addEventListener("click", function (e) {
        if (!window.DialogueSystem.isActive()) return;
        if (e.target.closest("#dialogue-choices") || e.target.closest("#dialogue-box")) return;
        window.DialogueSystem.advance();
      });
    }

    window.addEventListener("blur", resetStick);
  }

  function tick() {
    if (!root) return;
    const screen = window.UISystem.getScreen();
    const inGame = screen === "game";
    const busy = window.DialogueSystem.isActive() || window.CutsceneSystem.isActive() || window.Journal.opened();

    if (!enabled || !inGame || window.Journal.opened()) {
      root.hidden = true;
      if (activePointerId !== null) resetStick();
      return;
    }

    root.hidden = false;
    stickZone.hidden = busy;
    actionGroup.hidden = busy;
    bagBtn.hidden = busy;
    menuBtn.hidden = window.CutsceneSystem.isActive();

    if (busy && activePointerId !== null) {
      resetStick();
    }

    if (!busy && interactBtn && window.WorldSystem.hasNearbyTarget) {
      interactBtn.classList.toggle("ready", window.WorldSystem.hasNearbyTarget());
    }
  }

  function getMoveVector() {
    if (!enabled || activePointerId === null) return null;
    return { vx: vx, vy: vy, run: running };
  }

  function isEnabled() {
    return enabled;
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    if (!enabled) resetStick();
    tick();
  }

  return {
    init: init,
    tick: tick,
    getMoveVector: getMoveVector,
    isEnabled: isEnabled,
    setEnabled: setEnabled,
    resetStick: resetStick
  };
})();
