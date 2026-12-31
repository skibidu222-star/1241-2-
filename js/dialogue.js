window.DialogueSystem = (function () {
  let active = false;
  let ctrl=false;
  window.addEventListener("keydown",e=>{if(e.key==="Control")ctrl=true});
  window.addEventListener("keyup",e=>{if(e.key==="Control")ctrl=false});
  window.addEventListener("blur",()=>ctrl=false);
  let queue = [];
  let branches = {};
  let index = 0;
  let fullText = "";
  let shownChars = 0;
  let charTimer = 0;
  let waitingChoice = false;
  let choiceIndex = 0;
  let currentChoices = [];
  let onCompleteCb = null;
  let pendingCutscene = null;
  let isCutsceneMode = false;
  let lastLeftKey = null;
  let lastRightKey = null;

  const els = {};

  function init() {
    els.layer = document.getElementById("dialogue-layer");
    els.leftFace = document.getElementById("face-left");
    els.rightFace = document.getElementById("face-right");
    els.box = document.getElementById("dialogue-box");
    els.speaker = document.getElementById("dialogue-speaker");
    els.text = document.getElementById("dialogue-text");
    els.arrow = document.getElementById("dialogue-arrow");
    els.choices = document.getElementById("dialogue-choices");
  }

  function isActive() {
    return active;
  }

  function restartAnim(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function startDialogue(dialogueId, onComplete) {
    const cfg = window.DIALOGUES_CONFIG[dialogueId];
    if (!cfg || !cfg.nodes || !cfg.nodes.length) {
      if (onComplete) onComplete();
      return;
    }
    active = true;
    isCutsceneMode = false;
    lastLeftKey = null;
    lastRightKey = null;
    queue = cfg.nodes.slice();
    branches = cfg.branches || {};
    index = 0;
    onCompleteCb = onComplete || null;
    pendingCutscene = null;
    els.layer.classList.remove("hidden", "narration-mode", "cutscene-dialogue");
    restartAnim(els.box, "anim-box-in");
    showNode(queue[0]);
  }

  function startNarration(lines, onComplete) {
    const arr = Array.isArray(lines) ? lines : [lines];
    active = true;
    isCutsceneMode = false;
    lastLeftKey = null;
    lastRightKey = null;
    queue = arr.map(function (t) {
      return { speaker: "Narrator", text: t, leftFace: null, rightFace: null };
    });
    branches = {};
    index = 0;
    onCompleteCb = onComplete || null;
    pendingCutscene = null;
    els.layer.classList.remove("hidden", "cutscene-dialogue");
    els.layer.classList.add("narration-mode");
    restartAnim(els.box, "anim-box-in");
    showNode(queue[0]);
  }

  function startSingleCutsceneLine(step, onComplete) {
    active = true;
    isCutsceneMode = true;
    lastLeftKey = null;
    lastRightKey = null;
    queue = [{
      speaker: step.speaker || "Narrator",
      text: step.text || "",
      leftFace: step.leftFace || null,
      rightFace: step.rightFace || null,
      activeSide: step.activeSide || null,
      choices: step.choices
    }];
    branches = {};
    index = 0;
    onCompleteCb = onComplete || null;
    pendingCutscene = null;
    els.layer.classList.remove("hidden", "narration-mode");
    els.layer.classList.add("cutscene-dialogue");
    restartAnim(els.box, "anim-box-in");
    showNode(queue[0]);
  }

  function applyFace(imgEl, stateKey, isDimmed, isLeft) {
    if (!stateKey) {
      imgEl.classList.add("hidden");
      imgEl.removeAttribute("src");
      if (isLeft) lastLeftKey = null;
      else lastRightKey = null;
      return;
    }
    const prev = isLeft ? lastLeftKey : lastRightKey;
    const path = window.AssetManager.resolveFacePath(stateKey);
    imgEl.src = path;
    imgEl.classList.remove("hidden");
    imgEl.classList.toggle("dimmed", Boolean(isDimmed));
    if (prev !== stateKey) {
      restartAnim(imgEl, isLeft ? "anim-face-left" : "anim-face-right");
      if (isLeft) lastLeftKey = stateKey;
      else lastRightKey = stateKey;
    }
  }

  function showNode(node) {
    if (!node) {
      finish();
      return;
    }
    waitingChoice = false;
    currentChoices = [];
    els.choices.classList.add("hidden");
    els.choices.innerHTML = "";

    const spk = window.SYSTEM_CONFIG.speakers[node.speaker] || { name: node.speaker || "", color: "#ece6d6", pitch: 350 };
    els.speaker.textContent = spk.name;
    els.speaker.classList.toggle("hidden", !spk.name);
    els.text.style.color = spk.color;

    if (node.speaker === "Narrator" && !node.leftFace && !node.rightFace) {
      els.layer.classList.add("narration-mode");
    } else {
      els.layer.classList.remove("narration-mode");
    }

    const leftDim = node.activeSide === "right";
    const rightDim = node.activeSide === "left";
    applyFace(els.leftFace, node.leftFace, leftDim, true);
    applyFace(els.rightFace, node.rightFace, rightDim, false);

    if (node.setFlag && window.Game) {
      window.Game.state.flags[node.setFlag] = true;
    }
    if (node.startCutscene) {
      pendingCutscene = node.startCutscene;
    }

    Journal.start(node);
    fullText = (node.speaker === "Narrator" || spk.thought) ? node.text : '"' + node.text + '"';
    els.text.style.fontStyle = spk.thought ? "italic" : "normal";
    els.text.style.fontSize = fullText.length > 175 ? "18px" : (fullText.length > 125 ? "20px" : "22px");
    shownChars = 0;
    charTimer = 0;
    els.text.textContent = "";
    els.arrow.classList.add("hidden");
  }

  function renderChoices(choices) {
    waitingChoice = true;
    currentChoices = choices.filter(function (c) {
      if (c.requireFlag && !window.Game.state.flags[c.requireFlag]) return false;
      return true;
    });
    choiceIndex = 0;
    els.choices.innerHTML = "";
    currentChoices.forEach(function (choice, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-item anim-choice-in" + (i === 0 ? " selected" : "");
      btn.style.animationDelay = (i * 55) + "ms";
      btn.textContent = choice.text;
      btn.addEventListener("mouseenter", function () {
        if (choiceIndex !== i) {
          choiceIndex = i;
          updateChoiceSelection();
          window.AudioEngine.cursor();
        }
      });
      btn.addEventListener("click", function () {
        choiceIndex = i;
        selectChoice();
      });
      els.choices.appendChild(btn);
    });
    els.choices.classList.remove("hidden");
    els.arrow.classList.add("hidden");
  }

  function updateChoiceSelection() {
    const items = els.choices.querySelectorAll(".choice-item");
    items.forEach(function (el, i) {
      el.classList.toggle("selected", i === choiceIndex);
    });
  }

  function selectChoice() {
    const chosen = currentChoices[choiceIndex];
    if (!chosen) return;
    window.AudioEngine.confirm();
    Journal.choose(chosen);
    if (chosen.setFlag) {
      window.Game.state.flags[chosen.setFlag] = true;
    }
    if (chosen.startCutscene) {
      pendingCutscene = chosen.startCutscene;
    }
    waitingChoice = false;
    els.choices.classList.add("hidden");
    els.choices.innerHTML = "";

    if (isCutsceneMode && chosen.steps) {
      finish(chosen.steps);
    } else if (chosen.next && branches[chosen.next]) {
      queue = branches[chosen.next].slice();
      index = 0;
      showNode(queue[0]);
    } else {
      index++;
      showNode(queue[index]);
    }
  }

  function update(dt) {
    if (!active || waitingChoice) return;
    const node = queue[index];
    if (!node) return;

    if((Journal.fast() || (ctrl && Journal.seen())) && !node.choices) {advance();return;}
    if (shownChars < fullText.length) {
      const speed = (window.Game && window.Game.settings.textSpeed) || 28;
      charTimer += dt * speed;
      const nextCount = Math.min(fullText.length, Math.floor(charTimer));
      if (nextCount > shownChars) {
        const prev = shownChars;
        shownChars = nextCount;
        els.text.textContent = fullText.slice(0, shownChars);
        if (Math.floor(shownChars / 2) > Math.floor(prev / 2)) {
          const spk = window.SYSTEM_CONFIG.speakers[node.speaker] || { pitch: 350 };
          window.AudioEngine.blip(spk.pitch);
        }
      }
      if (shownChars >= fullText.length) {
        onTextFinished(node);
      }
    }
  }

  function onTextFinished(node) {
    Journal.complete(node);
    if (node.choices && node.choices.length) {
      renderChoices(node.choices);
    } else {
      els.arrow.classList.remove("hidden");
    }
  }

  function advance() {
    if (!active) return;
    if (waitingChoice) {
      selectChoice();
      return;
    }
    const node = queue[index];
    if (!node) {
      finish();
      return;
    }
    if (shownChars < fullText.length) {
      shownChars = fullText.length;
      els.text.textContent = fullText;
      onTextFinished(node);
      return;
    }
    window.AudioEngine.cursor();
    index++;
    if (index < queue.length) {
      showNode(queue[index]);
    } else {
      finish();
    }
  }

  function handleKey(code) {
    if (!active) return false;
    if (waitingChoice) {
      if (code === "ArrowUp" || code === "KeyW") {
        choiceIndex = (choiceIndex - 1 + currentChoices.length) % currentChoices.length;
        updateChoiceSelection();
        window.AudioEngine.cursor();
        return true;
      }
      if (code === "ArrowDown" || code === "KeyS") {
        choiceIndex = (choiceIndex + 1) % currentChoices.length;
        updateChoiceSelection();
        window.AudioEngine.cursor();
        return true;
      }
      if (code === "Enter" || code === "Space" || code === "KeyZ" || code === "KeyE") {
        selectChoice();
        return true;
      }
      return true;
    }
    if (code === "Enter" || code === "Space" || code === "KeyZ" || code === "KeyE") {
      advance();
      return true;
    }
    return false;
  }

  function finish(selectedSteps) {
    active = false;
    waitingChoice = false;
    lastLeftKey = null;
    lastRightKey = null;
    const cb = onCompleteCb;
    const nextCutscene = pendingCutscene;
    onCompleteCb = null;
    pendingCutscene = null;
    els.layer.classList.add("hidden");
    els.leftFace.classList.add("hidden");
    els.rightFace.classList.add("hidden");
    els.choices.classList.add("hidden");
    if (nextCutscene && !isCutsceneMode) {
      window.CutsceneSystem.play(nextCutscene, cb);
      return;
    }
    if (cb) cb(selectedSteps);
  }

  function forceClose() {
    active = false;
    waitingChoice = false;
    lastLeftKey = null;
    lastRightKey = null;
    onCompleteCb = null;
    pendingCutscene = null;
    els.layer.classList.add("hidden");
  }

  return {
    init: init,
    isActive: isActive,
    startDialogue: startDialogue,
    startNarration: startNarration,
    startSingleCutsceneLine: startSingleCutsceneLine,
    update: update,
    advance: advance,
    handleKey: handleKey,
    forceClose: forceClose
  };
})();
