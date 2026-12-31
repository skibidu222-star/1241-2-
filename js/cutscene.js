window.CutsceneSystem = (function () {
  let active = false;
  let steps = [];
  let stepIndex = 0;
  let onCompleteCb = null;
  let timer = 0;
  let waitMode = null;
  let shakeTime = 0;
  let shakeIntensity = 0;

  const els = {};

  function init() {
    els.layer = document.getElementById("cutscene-layer");
    els.img = document.getElementById("cutscene-image");
    els.memory = new Image();
    els.memory.src = "assets/pictures/dream_erased_portrait.jpg";
    els.memory.className = "photo-memory";
    els.layer.appendChild(els.memory);
    els.note=document.createElement("aside");els.note.id="night-note";
    els.note.innerHTML="<small>На обороте листка</small><br>Если Энди опять приснится коридор, пусть смотрит на фотографию.<br><br>Сначала два коротких стука, потом один длинный.<br><strong>· · —　 Р.</strong>";
    els.layer.appendChild(els.note);
    els.fade = document.getElementById("fade-overlay");
  }

  function isActive() {
    return active;
  }

  function play(cutsceneId, onComplete) {
    const cfg = window.CUTSCENES_CONFIG[cutsceneId];
    if (!cfg || !cfg.steps || !cfg.steps.length) {
      if (onComplete) onComplete();
      return;
    }
    Journal.begin(cutsceneId);
    active = true;
    steps = cfg.steps.slice();
    stepIndex = 0;
    onCompleteCb = onComplete || null;
    waitMode = null;
    timer = 0;
    shakeTime = 0;
    els.note.classList.remove("out");
    els.layer.classList.remove("hidden");
    els.img.classList.add("hidden");
    els.layer.classList.toggle("inspect",!["wake_up_intro","sleepGlass"].includes(cutsceneId));
    if(els.layer.classList.contains("inspect"))els.layer.animate([{opacity:0},{opacity:0,offset:.38},{opacity:1}],{duration:420});
    runCurrentStep();
  }

  function runCurrentStep() {
    if (!active) return;
    if (stepIndex >= steps.length) {
      finish();
      return;
    }
    const step = steps[stepIndex];
    if(step.type==="chain"){
      Journal.finish();
      play(step.id,onCompleteCb);
    } else if(step.type==="note"||step.type==="putAway"){
      els.note.classList.toggle("out",step.type==="note");
      stepIndex++;runCurrentStep();
    } else if(["dreamStart","wakeUp","follow"].includes(step.type)){
      if(step.type==="follow")WorldSystem.follow();
      else Nightmare.switchWorld(step.type==="dreamStart");
      stepIndex++;runCurrentStep();
    } else if (step.type === "expand") {
      steps.splice(stepIndex,1,...step.fn(window.Game.state.flags));
      runCurrentStep();
    } else if (step.type === "quiet") {
      window.AudioEngine.stopBgm();
      window.AudioEngine.stopBgs();
      stepIndex++;
      runCurrentStep();
    } else if (step.type === "fadePhoto") {
      els.memory.classList.add("fading");
      stepIndex++;
      runCurrentStep();
    } else if (step.type === "panMirror") {
      els.img.classList.add("pan-night");
      stepIndex++;
      runCurrentStep();
    } else if (step.type === "fadeOut") {
      els.fade.style.transitionDuration = (step.duration || 400) + "ms";
      els.fade.classList.add("visible");
      waitMode = "timer";
      timer = (step.duration || 400) / 1000;
    } else if (step.type === "fadeIn") {
      els.fade.style.transitionDuration = (step.duration || 400) + "ms";
      els.fade.classList.remove("visible");
      waitMode = "timer";
      timer = (step.duration || 400) / 1000;
    } else if (step.type === "showPicture") {
      els.memory.classList.remove("fading");
      els.img.classList.remove("pan-night");
      Journal.picture(step.src);
      els.img.src = step.src;
      if(/(kitchen_filling_glass|bedroom_diary_and_photo|hall_coat_rack|kitchen_at_table|bathroom_reality_check|basement_hair_behind_ear|bedroom_closed_door)\./.test(step.src))
        els.img.animate([{transform:"translateY(7px) scale(.97)",opacity:0.55},{transform:"none",opacity:1}],{duration:440,easing:"ease-out"});
      els.img.classList.remove("hidden");
      els.img.classList.toggle("framed", Boolean(step.framed));
      stepIndex++;
      runCurrentStep();
    } else if (step.type === "hidePicture") {
      els.img.classList.add("hidden");
      Journal.picture("");els.img.removeAttribute("src");
      stepIndex++;
      runCurrentStep();
    } else if (step.type === "wait") {
      waitMode = "timer";
      timer = (step.duration || 500) / 1000;
    } else if (step.type === "shake") {
      shakeIntensity = step.intensity || 6;
      shakeTime = (step.duration || 350) / 1000;
      waitMode = "timer";
      timer = shakeTime;
    } else if (step.type === "playBgm") {
      window.AudioEngine.playBgm(step.key);
      stepIndex++;
      runCurrentStep();
    } else if (step.type === "playSe") {
      window.AudioEngine.playSe(step.key);
      if(step.key==="water" || step.key==="dishes" || step.key==="cloth"){
        const tilt=step.key==="water"?1.035:1.015;
        els.img.animate([{transform:"none"},{transform:"translateY(-4px) scale("+tilt+")"},{transform:"none"}],{duration:step.key==="water"?1450:500,easing:"ease-in-out"});
      }
      stepIndex++;
      runCurrentStep();
    } else if (step.type === "playMe") {
      window.AudioEngine.playMe(step.key);
      stepIndex++;
      runCurrentStep();
    } else if (step.type === "setFlag") {
      if (window.Game && step.flag) {
        window.Game.state.flags[step.flag] = true;
        Chapter.syncInventory(Game.state);
      }
      stepIndex++;
      runCurrentStep();
    } else if (step.type === "teleport") {
      if (window.WorldSystem && step.mapId) {
        window.WorldSystem.loadMap(step.mapId, step.x, step.y, step.dir || "down", false);
      }
      stepIndex++;
      runCurrentStep();
    } else if (step.type === "endChapter") {
      finish();
      if (window.UISystem && window.UISystem.showEnding) {
        window.UISystem.showEnding(step.title, step.subtitle);
      }
      return;
    } else if (step.type === "dialogue") {
      waitMode = "dialogue";
      window.DialogueSystem.startSingleCutsceneLine(step, function (selectedSteps) {
        if (selectedSteps) steps.splice(stepIndex + 1, 0, ...selectedSteps);
        waitMode = null;
        stepIndex++;
        runCurrentStep();
      });
    } else {
      stepIndex++;
      runCurrentStep();
    }
  }

  function update(dt) {
    if (!active) return;
    if (shakeTime > 0) {
      shakeTime = Math.max(0, shakeTime - dt);
      const dx = (Math.random() - 0.5) * 2 * shakeIntensity;
      const dy = (Math.random() - 0.5) * 2 * shakeIntensity;
      els.img.style.transform = shakeTime > 0 ? "translate(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px)" : "";
    }
    if (waitMode === "timer") {
      timer -= dt;
      if (timer <= 0) {
        waitMode = null;
        stepIndex++;
        runCurrentStep();
      }
    }
  }

  function finish() {
    Journal.finish();
    active = false;
    waitMode = null;
    els.img.style.transform = "";
    els.img.classList.add("hidden");
    els.layer.classList.add("hidden");
    els.fade.classList.remove("visible");
    const cb = onCompleteCb;
    onCompleteCb = null;
    if (cb) cb();
  }

  function forceClose() {
    active = false;
    waitMode = null;
    onCompleteCb = null;
    els.img.style.transform = "";
    els.img.classList.add("hidden");
    els.layer.classList.add("hidden");
  }

  return {
    init: init,
    isActive: isActive,
    play: play,
    update: update,
    forceClose: forceClose
  };
})();
