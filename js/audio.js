window.AudioEngine = (function () {
  let ctx = null;
  let sfxVolume = 0.55;
  let bgmVolume = 0.4;
  let unlocked = false;

  let currentBgmKey = null;
  let bgmEl = null;
  let currentBgsKey = null;
  let bgsEl = null;
  let pendingBgm = null;
  let pendingBgs = null;
  const sePool = new Map();
  const lockSound = new Audio(resolvePath("se", "nightLock"));
  lockSound.preload = "auto";

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function resolvePath(category, key) {
    if (!key) return null;
    const cfg = window.AUDIO_CONFIG && window.AUDIO_CONFIG[category];
    const mapped = cfg && cfg[key]; if(!mapped)return null;
    if (mapped.indexOf("assets/") === 0) return mapped;
    return (window.AUDIO_BASE_PATH || "assets/audio/") + mapped;
  }

  function unlock() {
    if (unlocked) return;
    unlocked = true;
    ensureContext();
    if (pendingBgm) {
      const k = pendingBgm;
      pendingBgm = null;
      playBgm(k);
    } else if (bgmEl && bgmEl.paused) {
      bgmEl.play().catch(function () {});
    }
    if (pendingBgs) {
      const k = pendingBgs;
      pendingBgs = null;
      playBgs(k);
    } else if (bgsEl && bgsEl.paused) {
      bgsEl.play().catch(function () {});
    }
  }

  function fadeAudio(el, targetVol, durationMs, onDone) {
    if (!el) {
      if (onDone) onDone();
      return;
    }
    clearInterval(el._fadeTimer);
    const startVol = el.volume;
    const steps = Math.max(1, Math.round((durationMs || 400) / 30));
    let step = 0;
    el._fadeTimer = setInterval(function () {
      step++;
      const t = step / steps;
      el.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * t));
      if (step >= steps) {
        clearInterval(el._fadeTimer);
        if (onDone) onDone();
      }
    }, 30);
  }

  function playBgm(key) {
    if(key)key=["basement","night","cutscene"].includes(key)?"night":"home";
    if (!key) {
      stopBgm();
      return;
    }
    if (currentBgmKey === key && bgmEl && !bgmEl.paused) return;
    currentBgmKey = key;
    if (!unlocked) {
      pendingBgm = key;
      return;
    }
    const src = resolvePath("bgm", key);
    if (!src) return;
    const oldEl = bgmEl;
    if (oldEl) {
      fadeAudio(oldEl, 0, 420, function () {
        oldEl.pause();
        oldEl.src = "";
      });
    }
    const nextEl = new Audio(src);
    nextEl.loop = true;
    nextEl.volume = 0;
    bgmEl = nextEl;
    nextEl.play().then(function () {
      if(nextEl===bgmEl) fadeAudio(nextEl, bgmVolume, 1050);
    }).catch(function () {
      pendingBgm = key;
    });
  }

  function stopBgm() {
    currentBgmKey = null;
    pendingBgm = null;
    if (bgmEl) {
      const oldEl = bgmEl;
      bgmEl = null;
      fadeAudio(oldEl, 0, 400, function () {
        oldEl.pause();
        oldEl.src = "";
      });
    }
  }

  function playBgs(key) {
    if (!key) {
      stopBgs();
      return;
    }
    if (currentBgsKey === key && bgsEl && !bgsEl.paused) return;
    currentBgsKey = key;
    if (!unlocked) {
      pendingBgs = key;
      return;
    }
    const src = resolvePath("bgs", key);
    if (!src) return;
    const oldEl = bgsEl;
    if (oldEl) {
      fadeAudio(oldEl, 0, 420, function () {
        oldEl.pause();
        oldEl.src = "";
      });
    }
    const nextEl = new Audio(src);
    nextEl.loop = true;
    nextEl.volume = 0;
    bgsEl = nextEl;
    nextEl.play().then(function () {
      fadeAudio(nextEl, bgmVolume * 0.65, 650);
    }).catch(function () {
      pendingBgs = key;
    });
  }

  function stopBgs() {
    currentBgsKey = null;
    pendingBgs = null;
    if (bgsEl) {
      const oldEl = bgsEl;
      bgsEl = null;
      fadeAudio(oldEl, 0, 400, function () {
        oldEl.pause();
        oldEl.src = "";
      });
    }
  }

  function playFile(category, key, volScale, fallbackFn) {
    if (sfxVolume <= 0.001) return;
    const src = resolvePath(category, key);
    if (!src) {
      if (fallbackFn) fallbackFn();
      return;
    }
    let base = sePool.get(src);
    if (!base) {
      base = new Audio(src);
      sePool.set(src, base);
    }
    const inst = base.cloneNode(true);
    inst.volume = Math.max(0, Math.min(1, sfxVolume * (volScale || 0.85)));
    inst.play().catch(function () {
      if (fallbackFn) fallbackFn();
    });
  }

  function setVolume(v) {
    sfxVolume = Math.max(0, Math.min(1, Number(v) || 0));
  }

  function setBgmVolume(v) {
    bgmVolume = Math.max(0, Math.min(1, Number(v) || 0));
    if (bgmEl) {clearInterval(bgmEl._fadeTimer);bgmEl.volume = bgmVolume;}
    if (bgsEl) bgsEl.volume = bgmVolume * 0.65;
  }

  function playTone(freq, duration, type, gainScale) {
    if (sfxVolume <= 0.001) return;
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, now);
    const g = sfxVolume * (gainScale || 0.2);
    gain.gain.setValueAtTime(g, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    unlock: unlock,
    setVolume: setVolume,
    setBgmVolume: setBgmVolume,
    playBgm: playBgm,
    stopBgm: stopBgm,
    playBgs: playBgs,
    stopBgs: stopBgs,
    playSe: function (key, volScale) {
      if (key === "nightLock") {
        lockSound.currentTime = 0;
        lockSound.volume = sfxVolume;
        lockSound.play().catch(() => {});
        return;
      }
      playFile("se", key, volScale);
    },
    playMe: function (key, volScale) {
      playFile("me", key, volScale || 0.9);
    },
    cursor: function () {
      playFile("se", "cursor", 0.55, function () { playTone(440, 0.04, "square", 0.1); });
    },
    confirm: function () {
      playFile("se", "confirm", 0.7, function () { playTone(560, 0.06, "triangle", 0.15); });
    },
    cancel: function () {
      playFile("se", "cancel", 0.65, function () { playTone(260, 0.07, "sawtooth", 0.11); });
    },
    blip: function (pitch) {
      const jitter = (Math.random() - 0.5) * 35;
      playTone((pitch || 360) + jitter, 0.03, "triangle", 0.09);
    },
    door: function () {
      playFile("se","nightLock",0.36);
      playFile("se", "door", 0.8, function () { playTone(140, 0.14, "sawtooth", 0.13); });
    },
    step: function () {
      playFile("se", "step", 0.35, function () { playTone(95 + Math.random() * 20, 0.028, "sine", 0.07); });
    },
    interact: function () {
      playFile("se", "interact", 0.7, function () { playTone(500, 0.05, "triangle", 0.13); });
    }
  };
})();
