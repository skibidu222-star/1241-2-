window.AssetManager = (function () {
  const cache = new Map();

  function loadImage(src) {
    if (!src) return Promise.resolve(null);
    if (cache.has(src)) {
      const cached = cache.get(src);
      if (cached.complete) return Promise.resolve(cached);
      return new Promise(function (resolve) {
        const done = function () { resolve(cached); };
        cached.addEventListener("load", done, { once: true });
        cached.addEventListener("error", function () { resolve(null); }, { once: true });
      });
    }
    return new Promise(function (resolve) {
      const img = new Image();
      img.onload = function () {
        cache.set(src, img);
        resolve(img);
      };
      img.onerror = function () {
        resolve(null);
      };
      img.src = src;
      cache.set(src, img);
    });
  }

  function getImage(src) {
    if (!src) return null;
    if (cache.has(src)) return cache.get(src);
    const img = new Image();
    img.src = src;
    cache.set(src, img);
    return img;
  }

  function resolveFacePath(stateKey) {
    if (!stateKey) return null;
    const mapped = window.FACES_CONFIG && window.FACES_CONFIG[stateKey];
    if (mapped) {
      if (mapped.indexOf("assets/") === 0) return mapped;
      return (window.FACES_BASE_PATH || "assets/faces/") + mapped;
    }
    return stateKey;
  }

  function preloadCore() {
    const list = ["dream_mirror_eyes_open","dream_mirror_eyes_closed","hall_family_portrait","dream_erased_portrait"].map(name=>"assets/pictures/"+name+".jpg");
    const sys = window.SYSTEM_CONFIG.assets;
    list.push(sys.dialogueBox, sys.windowSkin, sys.balloons, sys.shadow, sys.loading);
    Object.values(sys.icons).forEach(function (p) { list.push(p); });
    Object.values(window.CHARACTERS_CONFIG).forEach(function (c) { list.push(c.sprite); });
    Object.values(window.MAPS_CONFIG).forEach(function (m) { list.push(m.image); });
    ["Ashley_Default", "Renee_Default", "Renee_Angry", "Ashley_Smug"].forEach(function (k) {
      const p = resolveFacePath(k);
      if (p) list.push(p);
    });
    const loadAll = Promise.all(list.map(loadImage));
    const timeout = new Promise(function (resolve) {
      setTimeout(resolve, 2500);
    });
    return Promise.race([loadAll, timeout]);
  }

  return {
    loadImage: loadImage,
    getImage: getImage,
    resolveFacePath: resolveFacePath,
    preloadCore: preloadCore
  };
})();
