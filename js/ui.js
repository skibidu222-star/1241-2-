window.UISystem = (function () {
  let screen = "title", bagFrom="game", bagIndex=0;
  let titleIdx = 0;
  let pauseIdx = 0;
  let saveMode = "load";
  let saveReturnScreen = "title";
  let saveIdx = 0;
  let optionsReturnScreen = "title";
  let titleCanvas = null;
  let titleCtx = null;
  const titleEmbers = [];

  const titleActions = ["new", "continue", "options", "credits", "quit"];
  const pauseActions = ["resume", "inventory", "history", "gallery", "save", "load", "options", "title"];

  const els = {};

  function initTitleEffects() {
    titleCanvas = document.getElementById("title-particles");
    if (titleCanvas) {
      titleCtx = titleCanvas.getContext("2d");
      titleCanvas.width = window.SYSTEM_CONFIG.width;
      titleCanvas.height = window.SYSTEM_CONFIG.height;
      titleEmbers.length = 0;
      for (let i = 0; i < 48; i++) {
        titleEmbers.push({
          x: Math.random() * titleCanvas.width,
          y: Math.random() * titleCanvas.height,
          r: 1.2 + Math.random() * 2.4,
          vx: (Math.random() - 0.5) * 18,
          vy: -12 - Math.random() * 26,
          alpha: 0.2 + Math.random() * 0.5,
          isRed: Math.random() < 0.45,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    const leftChar = document.getElementById("title-char-left");
    const rightChar = document.getElementById("title-char-right");
    const coffin = document.querySelector(".title-coffin");
    const logo = document.querySelector(".title-logo");

    window.addEventListener("mousemove", function (e) {
      if (screen !== "title") return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      if (leftChar) leftChar.style.setProperty("--px", (nx * -12).toFixed(1) + "px");
      if (rightChar) rightChar.style.setProperty("--px", (nx * 12).toFixed(1) + "px");
      if (coffin) coffin.style.setProperty("--px", (nx * 6).toFixed(1) + "px");
      if (logo) logo.style.setProperty("--py", (ny * 5).toFixed(1) + "px");
    });
  }

  function updateTitleEffects(dt) {
    if (screen !== "title" || !titleCtx) return;
    titleCtx.clearRect(0, 0, titleCanvas.width, titleCanvas.height);
    const now = performance.now() / 1000;
    titleEmbers.forEach(function (p) {
      p.x += (p.vx + Math.sin(now + p.phase) * 8) * dt;
      p.y += p.vy * dt;
      if (p.y < -10) {
        p.y = titleCanvas.height + 10;
        p.x = Math.random() * titleCanvas.width;
      }
      if (p.x < -10) p.x = titleCanvas.width + 10;
      if (p.x > titleCanvas.width + 10) p.x = -10;
      const pulse = 0.55 + 0.45 * Math.sin(now * 2.6 + p.phase);
      titleCtx.fillStyle = p.isRed
        ? "rgba(235, 58, 42, " + (p.alpha * pulse).toFixed(3) + ")"
        : "rgba(230, 215, 195, " + (p.alpha * pulse * 0.7).toFixed(3) + ")";
      titleCtx.beginPath();
      titleCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      titleCtx.fill();
    });
  }

  function init() {
    els.title = document.getElementById("title-screen");
    els.titleList = document.getElementById("title-menu-list");
    els.save = document.getElementById("save-screen");
    els.saveHeader = document.getElementById("save-header-text");
    els.saveList = document.getElementById("save-slot-list");
    els.options = document.getElementById("options-screen");
    els.credits = document.getElementById("credits-screen");
    els.pause = document.getElementById("pause-screen");
    els.pauseList = document.getElementById("pause-menu-list");
    els.inventory = document.getElementById("inventory-screen");
    els.inventoryList = document.getElementById("inventory-list");
    els.ending = document.getElementById("ending-screen");
    els.endingTitle = document.getElementById("ending-title");
    els.endingSub = document.getElementById("ending-subtitle");

    const titleLeft = document.getElementById("title-char-left");
    const titleRight = document.getElementById("title-char-right");
    titleLeft.src = window.AssetManager.resolveFacePath("Renee_Default");
    titleRight.src = window.AssetManager.resolveFacePath("Ashley_Default");

    initTitleEffects();
    buildTitleMenu();
    buildPauseMenu();
    bindOptionsControls();
    bindBackButtons();
    showScreen("title");
  }

  function buildTitleMenu() {
    const icons = window.SYSTEM_CONFIG.assets.icons;
    const labels = [
      { id: "new", text: "New Game", icon: icons.newGame },
      { id: "continue", text: "Continue", icon: icons.continueGame },
      { id: "options", text: "Options", icon: icons.options },
      { id: "credits", text: "Credits", icon: icons.credits },
      { id: "quit", text: "Quit Game", icon: icons.quit }
    ];
    els.titleList.innerHTML = "";
    labels.forEach(function (item, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "menu-btn";
      btn.dataset.action = item.id;
      btn.innerHTML = '<img class="menu-icon" src="' + item.icon + '" alt=""><span>' + item.text + "</span>";
      btn.addEventListener("mouseenter", function () {
        if (titleIdx !== i) {
          titleIdx = i;
          updateTitleSelection();
          window.AudioEngine.cursor();
        }
      });
      btn.addEventListener("click", function () {
        titleIdx = i;
        activateTitleItem();
      });
      els.titleList.appendChild(btn);
    });
  }

  function buildPauseMenu() {
    const labels = [
      { id: "resume", text: "Продолжить" },
      { id: "inventory", text: "Инвентарь (Tab)" },
      { id: "history", text: "История диалогов (H)" },
      { id: "gallery", text: "Галерея сцен (G)" },
      { id: "save", text: "Сохранить игру" },
      { id: "load", text: "Загрузить игру" },
      { id: "options", text: "Настройки" },
      { id: "title", text: "Главное меню" }
    ];
    els.pauseList.innerHTML = "";
    labels.forEach(function (item, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "menu-btn";
      btn.textContent = item.text;
      btn.addEventListener("mouseenter", function () {
        if (pauseIdx !== i) {
          pauseIdx = i;
          updatePauseSelection();
          window.AudioEngine.cursor();
        }
      });
      btn.addEventListener("click", function () {
        pauseIdx = i;
        activatePauseItem();
      });
      els.pauseList.appendChild(btn);
    });
  }

  function bindOptionsControls() {
    const bgm = document.getElementById("opt-bgm");
    const bgmVal = document.getElementById("opt-bgm-val");
    const vol = document.getElementById("opt-volume");
    const volVal = document.getElementById("opt-volume-val");
    const spd = document.getElementById("opt-textspeed");
    const spdVal = document.getElementById("opt-textspeed-val");
    const mob = document.getElementById("opt-mobile");
    const dbg = document.getElementById("opt-debug");
    const fsBtn = document.getElementById("opt-fullscreen");

    bgm.addEventListener("input", function () {
      const v = Number(bgm.value) / 100;
      window.Game.settings.bgmVolume = v;
      window.AudioEngine.setBgmVolume(v);
      bgmVal.textContent = bgm.value + "%";
      window.SaveManager.saveSettings(window.Game.settings);
    });

    vol.addEventListener("input", function () {
      const v = Number(vol.value) / 100;
      window.Game.settings.volume = v;
      window.AudioEngine.setVolume(v);
      volVal.textContent = vol.value + "%";
      window.SaveManager.saveSettings(window.Game.settings);
    });

    spd.addEventListener("input", function () {
      window.Game.settings.textSpeed = Number(spd.value);
      spdVal.textContent = spd.value;
      window.SaveManager.saveSettings(window.Game.settings);
    });

    if (mob) {
      mob.addEventListener("change", function () {
        window.Game.settings.mobileControls = mob.checked;
        window.SaveManager.saveSettings(window.Game.settings);
        if (window.MobileControls) window.MobileControls.setEnabled(mob.checked);
      });
    }

    dbg.addEventListener("change", function () {
      window.Game.settings.debugHitboxes = dbg.checked;
      window.SaveManager.saveSettings(window.Game.settings);
    });

    fsBtn.addEventListener("click", function () {
      window.AudioEngine.confirm();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(function () {});
      } else {
        document.exitFullscreen().catch(function () {});
      }
    });
  }

  function syncOptionsUI() {
    const s = window.Game.settings;
    const bgm = document.getElementById("opt-bgm");
    const bgmVal = document.getElementById("opt-bgm-val");
    const vol = document.getElementById("opt-volume");
    const volVal = document.getElementById("opt-volume-val");
    const spd = document.getElementById("opt-textspeed");
    const spdVal = document.getElementById("opt-textspeed-val");
    const mob = document.getElementById("opt-mobile");
    const dbg = document.getElementById("opt-debug");
    bgm.value = Math.round((s.bgmVolume !== undefined ? s.bgmVolume : 0.4) * 100);
    bgmVal.textContent = bgm.value + "%";
    vol.value = Math.round(s.volume * 100);
    volVal.textContent = vol.value + "%";
    spd.value = s.textSpeed;
    spdVal.textContent = s.textSpeed;
    if (mob) mob.checked = window.MobileControls ? window.MobileControls.isEnabled() : Boolean(s.mobileControls);
    dbg.checked = Boolean(s.debugHitboxes);
  }

  function bindBackButtons() {
    document.getElementById("save-back-btn").addEventListener("click", function () {
      window.AudioEngine.cancel();
      showScreen(saveReturnScreen);
    });
    document.getElementById("options-back-btn").addEventListener("click", function () {
      window.AudioEngine.cancel();
      showScreen(optionsReturnScreen);
    });
    document.getElementById("credits-back-btn").addEventListener("click", function () {
      window.AudioEngine.cancel();
      showScreen("title");
    });
    document.getElementById("inventory-back-btn").addEventListener("click", function () {
      window.AudioEngine.cancel();
      showScreen(bagFrom);
    });
    document.getElementById("ending-title-btn").addEventListener("click", function () {
      window.AudioEngine.confirm();
      showScreen("title");
    });
  }

  function showScreen(name) {
    if(name==="inventory"){bagFrom=screen==="pause"?"pause":"game";bagIndex=0;}
    screen = name;
    [els.title, els.save, els.options, els.credits, els.pause, els.inventory, els.ending].forEach(function (el) {
      el.classList.add("hidden");
    });
    if (name === "title") {
      els.title.classList.remove("hidden");
      titleIdx = window.SaveManager.hasAnySave() ? 1 : 0;
      updateTitleSelection();
      window.AudioEngine.playBgm("title");
      window.AudioEngine.playBgs("titleAmbient");
    } else if (name === "save") {
      els.save.classList.remove("hidden");
      renderSaveSlots();
    } else if (name === "options") {
      syncOptionsUI();
      els.options.classList.remove("hidden");
    } else if (name === "credits") {
      els.credits.classList.remove("hidden");
    } else if (name === "pause") {
      els.pause.classList.remove("hidden");
      pauseIdx = 0;
      updatePauseSelection();
    } else if (name === "inventory") {
      renderInventory();
      els.inventory.classList.remove("hidden");
    }
  }

  function getScreen() {
    return screen;
  }

  function updateTitleSelection() {
    const hasSave = window.SaveManager.hasAnySave();
    const btns = els.titleList.querySelectorAll(".menu-btn");
    btns.forEach(function (b, i) {
      b.classList.toggle("selected", i === titleIdx);
      if (b.dataset.action === "continue") {
        b.classList.toggle("disabled", !hasSave);
      }
    });
  }

  function updatePauseSelection() {
    const btns = els.pauseList.querySelectorAll(".menu-btn");
    btns.forEach(function (b, i) {
      b.classList.toggle("selected", i === pauseIdx);
    });
  }

  function activateTitleItem() {
    const act = titleActions[titleIdx];
    if (act === "new") {
      window.AudioEngine.confirm();
      window.Game.startNewGame();
      showScreen("game");
    } else if (act === "continue") {
      if (!window.SaveManager.hasAnySave()) {
        window.AudioEngine.cancel();
        return;
      }
      window.AudioEngine.confirm();
      openSaveScreen("load", "title");
    } else if (act === "options") {
      window.AudioEngine.confirm();
      optionsReturnScreen = "title";
      showScreen("options");
    } else if (act === "credits") {
      window.AudioEngine.confirm();
      showScreen("credits");
    } else if (act === "quit") {
      window.AudioEngine.cancel();
      window.close();
    }
  }

  function activatePauseItem() {
    const act = pauseActions[pauseIdx];
    if (act === "resume") {
      window.AudioEngine.confirm();
      showScreen("game");
    } else if (act === "save") {
      window.AudioEngine.confirm();
      openSaveScreen("save", "pause");
    } else if (act === "load") {
      window.AudioEngine.confirm();
      openSaveScreen("load", "pause");
    } else if (act === "inventory") {
      window.AudioEngine.confirm();
      showScreen("inventory");
    } else if (act === "history") {
      window.AudioEngine.confirm();
      window.Journal.openHistory();
    } else if (act === "gallery") {
      window.AudioEngine.confirm();
      window.Journal.openGallery();
    } else if (act === "options") {
      window.AudioEngine.confirm();
      optionsReturnScreen = "pause";
      showScreen("options");
    } else if (act === "title") {
      window.AudioEngine.cancel();
      window.DialogueSystem.forceClose();
      window.CutsceneSystem.forceClose();
      showScreen("title");
    }
  }

  function openSaveScreen(mode, returnTo) {
    saveMode = mode;
    saveReturnScreen = returnTo;
    saveIdx = mode === "save" ? 1 : 0;
    els.saveHeader.textContent = mode === "save" ? "Save to which file?" : "Load which file?";
    showScreen("save");
  }

  function renderSaveSlots() {
    const slots = window.SaveManager.listAll();
    els.saveList.innerHTML = "";
    slots.forEach(function (slot, i) {
      const row = document.createElement("div");
      row.className = "save-slot" + (i === saveIdx ? " selected" : "") + (slot.isAuto && saveMode === "save" ? " disabled" : "");

      const left = document.createElement("div");
      left.className = "save-slot-label" + (slot.isAuto ? " auto-label" : "");
      left.textContent = slot.label;

      const mid = document.createElement("div");
      mid.className = "save-slot-info";

      const right = document.createElement("div");
      right.className = "save-slot-time";

      if (slot.data) {
        const titleLine = document.createElement("div");
        titleLine.className = "save-slot-title";
        titleLine.textContent = slot.data.title + " — " + (slot.data.mapName || slot.data.mapId);
        const spriteBox = document.createElement("div");
        spriteBox.className = "save-slot-sprite";
        const charCfg = window.CHARACTERS_CONFIG[slot.data.player.character] || window.CHARACTERS_CONFIG.Ashley;
        spriteBox.style.backgroundImage = 'url("' + charCfg.sprite + '")';
        mid.appendChild(titleLine);
        mid.appendChild(spriteBox);
        right.textContent = window.SaveManager.formatPlaytime(slot.data.playtime);
      } else {
        const empty = document.createElement("div");
        empty.className = "save-slot-empty";
        empty.textContent = "— Empty —";
        mid.appendChild(empty);
      }

      row.appendChild(left);
      row.appendChild(mid);
      row.appendChild(right);

      row.addEventListener("mouseenter", function () {
        if (saveIdx !== i) {
          saveIdx = i;
          updateSaveSelection();
          window.AudioEngine.cursor();
        }
      });
      row.addEventListener("click", function () {
        saveIdx = i;
        activateSaveSlot();
      });

      els.saveList.appendChild(row);
    });
  }

  function updateSaveSelection() {
    const rows = els.saveList.querySelectorAll(".save-slot");
    rows.forEach(function (r, i) {
      r.classList.toggle("selected", i === saveIdx);
    });
  }

  function activateSaveSlot() {
    const slots = window.SaveManager.listAll();
    const slot = slots[saveIdx];
    if (!slot) return;

    if (saveMode === "save") {
      if (slot.isAuto) {
        window.AudioEngine.cancel();
        return;
      }
      window.SaveManager.save(slot.slotId, window.Game.state);
      window.AudioEngine.confirm();
      renderSaveSlots();
    } else {
      if (!slot.data) {
        window.AudioEngine.cancel();
        return;
      }
      window.AudioEngine.confirm();
      window.Game.loadFromSave(slot.data);
      showScreen("game");
    }
  }

  function renderInventory(){
    const state=Game.state,f=state.flags;
    Chapter.syncInventory(state);
    const items=state.inventory,root=els.inventoryList;
    const info={
      pin:["Ванная","Нашёл у зеркала. Зацепил за манжету. Пригодится, если опять придётся собирать волосы."],
      glass:["Кухня","Мой стакан. На краю крошечная щербинка. Надо подойти к раковине и налить воды."],
      chapter_water:["Кухня",f.full?"Чуть наклоню, и вода снова польётся через край. Пора присесть за стол.":"На этот раз не разлил ни капли. Пора сесть за стол."],
      note:["Спальня во сне","На обороте маминой записки три знака. Два коротких стука, один длинный."],
      photo:["Коридор во сне","Под пальцем пустое место там, где должно быть моё лицо. На обороте нарисована дверь ванной."]
    };
    document.getElementById("bag-count").textContent=items.length+" "+(items.length===1?"предмет":items.length>=2&&items.length<5?"предмета":"предметов");
    const el=(parent,tag,txt)=>{const n=document.createElement(tag);parent.append(n);if(txt)n.textContent=txt;return n};
    const icon=(parent,it,size)=>{
      const c=el(parent,"canvas");c.width=c.height=size*2;c.style.width=c.style.height=size+"px";
      House.item(c.getContext("2d"),it.id==="chapter_water"?(f.full?"water":"half"):it.id,size,size,size*1.55);
    };
    root.replaceChildren();
    const list=el(root,"div"),details=el(root,"article");
    list.className="bag-slots";
    items.forEach((it,i)=>{
      const b=el(list,"button");b.classList.toggle("focus",bagIndex===i);icon(b,it,54);el(b,"span",it.name);
      b.onclick=()=>{bagIndex=i;AudioEngine.cursor();renderInventory()};
    });
    if(!items.length)el(list,"p","Пока пусто");
    const it=items[bagIndex];
    if(it){
      const [source,desc]=info[it.id]||["Находка",it.name];
      el(details,"small",source);icon(details,it,126);el(details,"h3",it.name);el(details,"p",desc);
    }else{el(details,"h3","С собой ничего нет");el(details,"p",Chapter.objective(f,state.mapId))}
    el(list,"small",items.length>1?"↑ ↓　Выбрать предмет":"Осматривайте предметы клавишей E");
  }

  function handleKey(code) {
    if (screen === "title") {
      if (code === "ArrowUp" || code === "KeyW") {
        titleIdx = (titleIdx - 1 + titleActions.length) % titleActions.length;
        updateTitleSelection();
        window.AudioEngine.cursor();
        return true;
      }
      if (code === "ArrowDown" || code === "KeyS") {
        titleIdx = (titleIdx + 1) % titleActions.length;
        updateTitleSelection();
        window.AudioEngine.cursor();
        return true;
      }
      if (code === "Enter" || code === "Space" || code === "KeyZ") {
        activateTitleItem();
        return true;
      }
      return true;
    }

    if (screen === "pause") {
      if (code === "Escape" || code === "KeyX") {
        window.AudioEngine.cancel();
        showScreen("game");
        return true;
      }
      if (code === "ArrowUp" || code === "KeyW") {
        pauseIdx = (pauseIdx - 1 + pauseActions.length) % pauseActions.length;
        updatePauseSelection();
        window.AudioEngine.cursor();
        return true;
      }
      if (code === "ArrowDown" || code === "KeyS") {
        pauseIdx = (pauseIdx + 1) % pauseActions.length;
        updatePauseSelection();
        window.AudioEngine.cursor();
        return true;
      }
      if (code === "Enter" || code === "Space" || code === "KeyZ") {
        activatePauseItem();
        return true;
      }
      return true;
    }

    if (screen === "save") {
      const count = window.SaveManager.listAll().length;
      if (code === "Escape" || code === "KeyX") {
        window.AudioEngine.cancel();
        showScreen(saveReturnScreen);
        return true;
      }
      if (code === "ArrowUp" || code === "KeyW") {
        saveIdx = (saveIdx - 1 + count) % count;
        updateSaveSelection();
        window.AudioEngine.cursor();
        return true;
      }
      if (code === "ArrowDown" || code === "KeyS") {
        saveIdx = (saveIdx + 1) % count;
        updateSaveSelection();
        window.AudioEngine.cursor();
        return true;
      }
      if (code === "Enter" || code === "Space" || code === "KeyZ") {
        activateSaveSlot();
        return true;
      }
      return true;
    }

    if (screen === "options") {
      if (code === "Escape" || code === "KeyX") {
        window.AudioEngine.cancel();
        showScreen(optionsReturnScreen);
        return true;
      }
      return true;
    }

    if (screen === "credits") {
      if (code === "Escape" || code === "KeyX" || code === "Enter" || code === "Space") {
        window.AudioEngine.cancel();
        showScreen("title");
        return true;
      }
      return true;
    }

    if(screen==="inventory"){
      if(["Escape","KeyX","KeyI","Tab"].includes(code)){AudioEngine.cancel();showScreen(bagFrom)}
      else if(["ArrowDown","KeyS","ArrowUp","KeyW"].includes(code)&&Game.state.inventory.length){
        const n=Game.state.inventory.length;
        bagIndex=(bagIndex+n+(["ArrowDown","KeyS"].includes(code)?1:-1))%n;
        AudioEngine.cursor();renderInventory();
      }
      return true;
    }
    return false;
  }

  function showEnding(title, subtitle) {
    if (els.endingTitle) els.endingTitle.textContent = title || "Конец Главы 1";
    if (els.endingSub) els.endingSub.textContent = subtitle || "Продолжение следует...";
    showScreen("ending");
    els.ending.classList.remove("hidden");
  }

  return {
    init: init,
    showEnding: showEnding,
    showScreen: showScreen,
    getScreen: getScreen,
    handleKey: handleKey,
    updateTitleEffects: updateTitleEffects
  };
})();
