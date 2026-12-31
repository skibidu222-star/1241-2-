window.WorldSystem = (function () {
  let canvas = null;
  let ctx = null;
  let currentMap = null;
  let transitioning = false;
  let animTime = 0;
  let walkAxis = null;
  let distanceWalked = 0;
  let stepCooldown = 0;
  let nearbyTarget = null;
  let dragStart = null;
  let dragEnd = null;
  let mousePos = { x: 0, y: 0 };
  const dustParticles = [];
  const trail = [];
  const follower = { active: false, character: "Ashley", x: 650, y: 260, dir: "down", frame: 1, moving: false, animTimer: 0 };

  function initParticles() {
    dustParticles.length = 0;
    for (let i = 0; i < 36; i++) {
      dustParticles.push({
        x: Math.random() * window.SYSTEM_CONFIG.width,
        y: Math.random() * window.SYSTEM_CONFIG.height,
        r: 1 + Math.random() * 2,
        vx: (Math.random() - 0.5) * 10,
        vy: -4 - Math.random() * 10,
        alpha: 0.12 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function init() {
    canvas = document.getElementById("game-canvas");
    ctx = canvas.getContext("2d");
    canvas.width=SYSTEM_CONFIG.width*2;
    canvas.height=SYSTEM_CONFIG.height*2;
    ctx.scale(2,2);
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality="low";
    initParticles();

    canvas.addEventListener("mousemove", function (e) {
      const rect = canvas.getBoundingClientRect();
      mousePos.x = Math.round(((e.clientX - rect.left) / rect.width) * SYSTEM_CONFIG.width);
      mousePos.y = Math.round(((e.clientY - rect.top) / rect.height) * SYSTEM_CONFIG.height);
      if (dragStart) dragEnd = { x: mousePos.x, y: mousePos.y };
    });

    canvas.addEventListener("mousedown", function () {
      if (window.Game && window.Game.settings.debugHitboxes) {
        dragStart = { x: mousePos.x, y: mousePos.y };
        dragEnd = { x: mousePos.x, y: mousePos.y };
      }
    });

    window.addEventListener("mouseup", function () {
      if (dragStart && dragEnd && window.Game && window.Game.settings.debugHitboxes) {
        const x = Math.min(dragStart.x, dragEnd.x);
        const y = Math.min(dragStart.y, dragEnd.y);
        const w = Math.abs(dragEnd.x - dragStart.x);
        const h = Math.abs(dragEnd.y - dragStart.y);
        if (w > 4 && h > 4) {
          const text = "[" + x + ", " + y + ", " + w + ", " + h + "]";
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(function () {});
          }
          const hud = document.getElementById("debug-hud");
          if (hud) hud.dataset.lastRect = text;
        }
      }
      dragStart = null;
      dragEnd = null;
    });
  }

  function loadMap(mapId, x, y, dir, doAutoSave) {
    const cfg = window.MAPS_CONFIG[mapId];
    if (!cfg) return;
    currentMap = cfg;
    canvas.classList.toggle("dream",!!Game.state.flags.dream);
    nearbyTarget = null;
    distanceWalked = 0;
    walkAxis = null;
    window.Game.state.mapId = mapId;
    window.Game.state.player.x = x;
    window.Game.state.player.y = y;
    window.Game.state.player.dir = dir || "down";
    window.Game.state.player.moving = false;
    window.Game.state.player.animFrame = 1;
    // Re-seat older saves that fall inside a changed wall or furnishing.
    if (!canMoveTo(x,y)) {
      search: for(let radius=1;radius<=160;radius++){
        for(let n=0;n<24;n++){
          const a=Math.PI*n/12, tx=Math.round(x+radius*Math.cos(a)),ty=Math.round(y+radius*Math.sin(a));
          if(canMoveTo(tx,ty)){x=tx;y=ty;break search;}
        }
      }
      Object.assign(Game.state.player,{x,y});
    }
    window.AssetManager.loadImage(cfg.image);
    if (cfg.bgm) window.AudioEngine.playBgm(cfg.bgm);
    if (cfg.bgs) window.AudioEngine.playBgs(cfg.bgs);
    trail.length = 0;
    const flags = window.Game.state.flags;
    const shouldFollow = Boolean((flags.ashley_following || mapId === "basement") && mapId!=="toilet" && cfg.allowFollower);
    follower.active = shouldFollow;
    if (shouldFollow) {
      const side=dir==="right"?-1:1;
      const places=[[46*side,0],[-46*side,0],[40,28],[-40,28],[40,-28],[-40,-28],[0,-76],[0,76],[0,-44],[0,44]];
      const [dx,dy]=places.find(([dx,dy])=>canMoveTo(x+dx,y+dy)) || [0,26];
      follower.x=x+dx;
      follower.y=y+dy;
      follower.dir = mapId === "basement" ? "left" : (dir || "down");
      follower.frame = 1;
      follower.moving = false;
    }
    updateObjectiveHud();
    if (doAutoSave) {
      window.SaveManager.save("auto1", window.Game.state);
    }
    const label = document.getElementById("room-label");
    if (label) {
      label.textContent = cfg.name;
      label.classList.remove("visible");
      void label.offsetWidth;
      label.classList.add("visible");
      clearTimeout(label._hideTimer);
      label._hideTimer = setTimeout(function () {
        label.classList.remove("visible");
      }, 2100);
    }
  }

  function rectOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  function canMoveTo(nx, ny) {
    if (!currentMap) return false;
    const pCfg = window.CHARACTERS_CONFIG[window.Game.state.player.character];
    const hw = pCfg.hitboxWidth / 2;
    const hh = pCfg.hitboxHeight / 2;
    const px = nx - hw;
    const py = ny - hh - 5;
    const b = currentMap.bounds;

    if (px < b.x || py < b.y || px + pCfg.hitboxWidth > b.x + b.w || py + pCfg.hitboxHeight > b.y + b.h) {
      return false;
    }

    for (let i = 0; i < currentMap.colliders.length; i++) {
      const c = currentMap.colliders[i];
      if (rectOverlap(px, py, pCfg.hitboxWidth, pCfg.hitboxHeight, c[0], c[1], c[2], c[3])) {
        return false;
      }
    }

    for (let i = 0; i < currentMap.npcs.length; i++) {
      const npc = currentMap.npcs[i];
      if (npc.requireFlag && !window.Game.state.flags[npc.requireFlag]) continue;
      if (npc.requireNotFlag && window.Game.state.flags[npc.requireNotFlag]) continue;
      const nCfg = window.CHARACTERS_CONFIG[npc.character];
      if (rectOverlap(px, py, pCfg.hitboxWidth, pCfg.hitboxHeight, npc.x - nCfg.hitboxWidth / 2, npc.y - nCfg.hitboxHeight / 2 - 5, nCfg.hitboxWidth, nCfg.hitboxHeight)) {
        return false;
      }
    }

    return true;
  }

  function triggerPortal(portal) {
    if (transitioning) return;
    if (!Chapter.canEnter(portal,window.Game.state.flags)) {
      const player=window.Game.state.player;
      player.x=483;
      player.dir="right";
      window.DialogueSystem.startNarration(["Сначала — "+Chapter.objective(window.Game.state.flags,currentMap.id)+"."]);
      return;
    }
    transitioning = true;
    window.AudioEngine.door();
    const fade = document.getElementById("fade-overlay");
    fade.style.transitionDuration = "220ms";
    fade.classList.add("visible");
    setTimeout(function () {
      if (portal.arrivalEvent && !window.Game.state.flags[portal.arrivalEvent]) {
        window.Game.state.flags.pendingArrival = portal.arrivalEvent;
      }
      loadMap(portal.targetMap, portal.targetX, portal.targetY, portal.targetDir, true);
      setTimeout(function () {
        fade.classList.remove("visible");
        transitioning = false;
      }, 90);
    }, 230);
  }

  function findNearbyTarget() {
    if (!currentMap) return null;
    const p = window.Game.state.player;
    const reach = 28;
    let fx = p.x;
    let fy = p.y;
    if (p.dir === "up") fy -= reach;
    else if (p.dir === "down") fy += reach;
    else if (p.dir === "left") fx -= reach;
    else if (p.dir === "right") fx += reach;

    for (let i = 0; i < currentMap.npcs.length; i++) {
      const npc = currentMap.npcs[i];
      if (npc.requireFlag && !window.Game.state.flags[npc.requireFlag]) continue;
      if (npc.requireNotFlag && window.Game.state.flags[npc.requireNotFlag]) continue;
      const dist = Math.hypot(npc.x - p.x, npc.y - p.y);
      if (dist < 56) {
        return { kind: "npc", data: npc, x: npc.x, y: npc.y };
      }
    }

    for (let i = 0; i < currentMap.portals.length; i++) {
      const pt = currentMap.portals[i];
      if (!pt.autoTrigger && rectOverlap(fx - 20, fy - 20, 40, 40, pt.x, pt.y, pt.w, pt.h)) {
        return { kind: "portal", data: pt, x: pt.x + pt.w / 2, y: pt.y + pt.h / 2 };
      }
    }

    // Rank by distance from the point the player faces, so neighbouring
    // hotspots remain separately selectable in the small bathroom.
    let best=null, score=Infinity;
    for (const obj of currentMap.objects) {
      if(obj.id==="glass"&&(Game.state.flags.hasGlass||Game.state.flags.water))continue;
      const dist=(x,y)=>Math.hypot(Math.max(obj.x-x,0,x-obj.x-obj.w),Math.max(obj.y-y,0,y-obj.y-obj.h));
      const x=obj.x+obj.w/2, y=obj.y+obj.h/2;
      const d=dist(fx,fy);
      if(d>28 && dist(p.x,p.y)>23) continue;
      const rank=d+0.13*Math.hypot(x-fx,y-fy);
      if(rank<score){score=rank;best={kind:"object",data:obj,x,y};}
    }
    return best;

  }

  let gesture=null;
  function afterScene(){
    Chapter.syncInventory(Game.state);updateObjectiveHud();
    if(Game.state.flags.dream)SaveManager.save("auto1",Game.state);
  }
  function interact() {
    if (transitioning || !nearbyTarget) return false;
    const target = nearbyTarget;


    if(target.kind!=="portal"){
      gesture={time:performance.now(),x:target.x??target.data.x,y:target.y??target.data.y};
      AudioEngine.playSe("cloth",.45);
    }
    if (target.kind === "npc") {
      const npc = target.data;
      const p = window.Game.state.player;
      const dx = p.x - npc.x;
      const dy = p.y - npc.y;
      if (Math.abs(dx) > Math.abs(dy)) npc.dir = dx > 0 ? "right" : "left";
      else npc.dir = dy > 0 ? "down" : "up";
      window.AudioEngine.interact();
      if(npc.cutsceneId){
        window.CutsceneSystem.play(npc.cutsceneId,afterScene);return true;
      }
      if (npc.dialogueId) {
        window.DialogueSystem.startDialogue(npc.dialogueId);
      }
      return true;
    }

    if (target.kind === "portal") {
      triggerPortal(target.data);
      return true;
    }

    if (target.kind === "object") {
      const obj = Chapter.resolve(target.data,window.Game.state.flags);
      const flags = window.Game.state.flags;
      const inv = window.Game.state.inventory;
      window.AudioEngine.interact();

      if (obj.requireFlag && !flags[obj.requireFlag]) {
        window.DialogueSystem.startNarration(obj.lockedLines || ["Пока рано."]);
        return true;
      }

      if (obj.requireNotFlag && flags[obj.requireNotFlag]) {
        window.DialogueSystem.startNarration(obj.fallbackLines || ["Больше здесь нечего смотреть."]);
        return true;
      }

      if (obj.cutsceneId) {
        window.CutsceneSystem.play(obj.cutsceneId, function () {
          Chapter.syncInventory(window.Game.state);
          updateObjectiveHud();
          if (!["sleepGlass"].includes(obj.cutsceneId))
            window.SaveManager.save("auto1",window.Game.state);
        });
        return true;
      }

      if (obj.dialogueId) {
        window.DialogueSystem.startDialogue(obj.dialogueId);
        return true;
      }

      if (obj.requireFlag && !flags[obj.requireFlag]) {
        window.DialogueSystem.startNarration(obj.lockedLines || ["Пока рано."]);
        return true;
      }

      if (obj.requireNotFlag && flags[obj.requireNotFlag]) {
        window.DialogueSystem.startNarration(obj.fallbackLines || ["Nothing else here."]);
        return true;
      }

      if (obj.requireItem) {
        const hasItem = inv.some(function (it) { return it.id === obj.requireItem; });
        if (!hasItem) {
          window.DialogueSystem.startNarration(obj.lockedLines || ["It is locked."]);
          return true;
        }
      }

      if (obj.giveItem) {
        const exists = inv.some(function (it) { return it.id === obj.giveItem.id; });
        if (!exists) {
          inv.push({ id: obj.giveItem.id, name: obj.giveItem.name });
          window.AudioEngine.playMe("itemGet");
        }
      }

      if (obj.setFlag) {
        flags[obj.setFlag] = true;
      }

      window.DialogueSystem.startNarration(obj.lines || ["Nothing unusual."]);
      return true;
    }

    return false;
  }

  function update(dt, keys) {
    animTime += dt;
    dustParticles.forEach(function (pt) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.y < -10) {
        pt.y = SYSTEM_CONFIG.height + 10;
        pt.x = Math.random() * SYSTEM_CONFIG.width;
      }
      if (pt.x < -10) pt.x = SYSTEM_CONFIG.width + 10;
      if (pt.x > SYSTEM_CONFIG.width + 10) pt.x = -10;
    });

    if (!currentMap || transitioning) return;

    const p = window.Game.state.player;
    const flags = window.Game.state.flags;
    if(currentMap.id==="hall" && flags.hallHugPending){
      delete flags.hallHugPending;
      CutsceneSystem.play("hall_hug",()=>SaveManager.save("auto1",Game.state));
      return;
    }
    if (flags.pendingArrival) {
      const event = flags.pendingArrival;
      delete flags.pendingArrival;
      flags[event] = true;
      window.DialogueSystem.startDialogue(event, () => window.SaveManager.save("auto1", window.Game.state));
      return;
    }
    if (currentMap.id === "basement" && !flags.hair_done && !flags.done_bathroom_scene) {
      window.CutsceneSystem.play("basement_hair", () => window.SaveManager.save("auto1", window.Game.state));
      return;
    }
    const pCfg = window.CHARACTERS_CONFIG[p.character];
    let vx = 0;
    let vy = 0;

    if (keys["ArrowUp"] || keys["KeyW"]) vy -= 1;
    if (keys["ArrowDown"] || keys["KeyS"]) vy += 1;
    if (keys["ArrowLeft"] || keys["KeyA"]) vx -= 1;
    if (keys["ArrowRight"] || keys["KeyD"]) vx += 1;

    let stickRun = false;
    const stick = window.MobileControls ? window.MobileControls.getMoveVector() : null;
    if (vx === 0 && vy === 0 && stick && (stick.vx || stick.vy)) {
      vx = stick.vx;
      vy = stick.vy;
      stickRun = stick.run;
    }

    if (vx !== 0 || vy !== 0) {
      if (Math.abs(vx) >= Math.abs(vy)) p.dir = vx > 0 ? "right" : "left";
      else p.dir = vy > 0 ? "down" : "up";

      const len = Math.hypot(vx, vy);
      if (len > 1 || !stick || (keys["ArrowUp"] || keys["KeyW"] || keys["ArrowDown"] || keys["KeyS"] || keys["ArrowLeft"] || keys["KeyA"] || keys["ArrowRight"] || keys["KeyD"])) {
        vx /= len;
        vy /= len;
      }
      const isRunning = Boolean(keys["ShiftLeft"] || keys["ShiftRight"] || stickRun);
      const spd = isRunning ? pCfg.runSpeed : pCfg.walkSpeed;

      const ox = p.x, oy = p.y;
      const nx = p.x + vx * spd * dt;
      if (canMoveTo(nx, p.y)) p.x = nx;

      const ny = p.y + vy * spd * dt;
      if (canMoveTo(p.x, ny)) p.y = ny;

      const moved = Math.hypot(p.x - ox, p.y - oy);
      if (moved && !flags.dream) {
        const axis = Math.abs(p.x - ox) >= Math.abs(p.y - oy) ? "x" : "y";
        const turned = walkAxis && axis !== walkAxis;
        walkAxis = axis;
        distanceWalked += moved;
        let event;
        if (["hall","basement"].includes(currentMap.id) && !flags.short_step && turned && (flags.waistband || distanceWalked >= 24)) event = "short_step";
        else if (["hall","basement"].includes(currentMap.id)&&!flags.waistband && distanceWalked >= 64) event = "waistband";
        else event=walkMoment(currentMap.id,p,flags,distanceWalked,turned);
        if (event) {
          flags[event] = true;
          distanceWalked = 0;
          p.moving = false;
          p.animFrame = 1;
          AudioEngine.playSe("cloth",.75);window.DialogueSystem.startDialogue(event);
          return;
        }
      }
      p.moving = !!moved;
      p.animTimer = (p.animTimer || 0) + dt * pCfg.animSpeed;
      const seq = [0, 1, 2, 1];
      p.animFrame = moved ? seq[Math.floor(p.animTimer) % seq.length] : 1;

      stepCooldown -= dt;
      if (moved && stepCooldown <= 0) {
        window.AudioEngine.step();
        stepCooldown = isRunning ? 0.25 : 0.37;
      }

      const lastPt = trail[trail.length - 1];
      if (!lastPt || Math.hypot(p.x - lastPt.x, p.y - lastPt.y) > 4) {
        trail.push({ x: p.x, y: p.y, dir: p.dir });
        if (trail.length > 40) trail.shift();
      }
    } else {
      p.moving = false;
      p.animFrame = 1;
      stepCooldown = 0;
    }

    if (follower.active) {
      if (trail.length > 10) {
        const targetPt = trail[trail.length - 11];
        const dx = targetPt.x - follower.x;
        const dy = targetPt.y - follower.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 3) {
          const fSpd = (keys["ShiftLeft"] || keys["ShiftRight"] || stickRun) ? 235 : 150;
          follower.x += (dx / dist) * Math.min(dist, fSpd * dt);
          follower.y += (dy / dist) * Math.min(dist, fSpd * dt);
          follower.dir = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
          follower.moving = true;
          follower.animTimer += dt * 7.5;
          const seq = [0, 1, 2, 1];
          follower.frame = seq[Math.floor(follower.animTimer) % seq.length];
        } else {
          follower.moving = false;
          follower.frame = 1;
        }
      } else {
        follower.moving = false;
        follower.frame = 1;
      }
    }

    if (currentMap.triggers && currentMap.triggers.length) {
      const flags = window.Game.state.flags;
      for (let i = 0; i < currentMap.triggers.length; i++) {
        const tr = currentMap.triggers[i];
        if (tr.requireFlag && !flags[tr.requireFlag]) continue;
        if (tr.requireNotFlag && flags[tr.requireNotFlag]) continue;
        if (rectOverlap(p.x - 10, p.y - 8, 20, 16, tr.x, tr.y, tr.w, tr.h)) {
          if (tr.setFlag) flags[tr.setFlag] = true;
          p.moving = false;
          p.animFrame = 1;
          if (tr.dialogueId) {
            window.DialogueSystem.startDialogue(tr.dialogueId);
            return;
          }
          if (tr.cutsceneId) {
            window.CutsceneSystem.play(tr.cutsceneId);
            return;
          }
        }
      }
    }

    for (let i = 0; i < currentMap.portals.length; i++) {
      const pt = currentMap.portals[i];
      if (pt.autoTrigger && rectOverlap(p.x - 10, p.y - 8, 20, 16, pt.x, pt.y, pt.w, pt.h)) {
        triggerPortal(pt);
        return;
      }
    }

    nearbyTarget = findNearbyTarget();
  }

  function drawCharacter(characterName, x, y, dir, frame, isMoving, moveTimer) {
    const cfg = window.CHARACTERS_CONFIG[characterName];
    if (!cfg) return;
    const sheet = window.AssetManager.getImage(cfg.sprite);
    const shadow = window.AssetManager.getImage(window.SYSTEM_CONFIG.assets.shadow);

    if (shadow && shadow.complete && shadow.naturalWidth) {
      ctx.save();
      ctx.globalAlpha = 0.6;
      const shOffY = cfg.shadowOffsetY || 0;
      ctx.drawImage(shadow, Math.round(x - 20), Math.round(y - 22 + shOffY), 40, 26);
      ctx.restore();
    }

    if (!sheet || !sheet.complete || !sheet.naturalWidth) return;
    const actualRows = cfg.rows;
    const sw = sheet.naturalWidth / cfg.cols;
    const sh = sheet.naturalHeight / actualRows;
    const rawRow = cfg.dirMap[dir] !== undefined ? cfg.dirMap[dir] : 0;
    const row = Math.min(actualRows - 1, rawRow);
    const col = Math.max(0, Math.min(cfg.cols - 1, frame));
    const offsetY = cfg.offsetY !== undefined ? cfg.offsetY : 11;
    const walkBob = isMoving ? Math.round(Math.abs(Math.sin((moveTimer || 0) * Math.PI))) : 0;

    ctx.drawImage(
      House.sprite(sheet),
      col * sw,
      row * sh,
      sw,
      sh,
      Math.round(x - cfg.drawWidth / 2),
      Math.round(y - cfg.drawHeight + offsetY + walkBob),
      cfg.drawWidth,
      cfg.drawHeight - walkBob
    );
  }

  function drawEyeIcon(x, y) {
    const balloons = window.AssetManager.getImage(window.SYSTEM_CONFIG.assets.balloons);
    if (!balloons || !balloons.complete || !balloons.naturalWidth) return;
    const frameW = 48;
    const frameH = 48;
    const frameIdx = Math.floor(animTime * 8) % 8;
    const rowIdx = 14;
    const bob = Math.sin(animTime * 5.5) * 3.5;
    ctx.drawImage(
      balloons,
      frameIdx * frameW,
      rowIdx * frameH,
      frameW,
      frameH,
      Math.round(x - 20),
      Math.round(y - 114 + bob),
      40,
      40
    );
  }

  function render() {
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, SYSTEM_CONFIG.width, SYSTEM_CONFIG.height);

    if (!currentMap) return;

    const mapImg = window.AssetManager.getImage(currentMap.image);
    if (mapImg && mapImg.complete && mapImg.naturalWidth) {
      ctx.drawImage(mapImg, 0, 0, SYSTEM_CONFIG.width, SYSTEM_CONFIG.height);
    }

    House.render(ctx,currentMap.id,Game.state.flags,animTime);
    if(currentMap.id==="hall"||currentMap.id==="sleepHall"){
      const torn=Game.state.flags.dream&&Game.state.flags.foundPhoto;
      const portrait=AssetManager.getImage("assets/pictures/"+(torn?"dream_erased_portrait":"hall_family_portrait")+".jpg");
      ctx.save();
      ctx.translate(528,280);
      ctx.rotate(torn?-.12:.04);
      ctx.shadowColor="#100804";ctx.shadowBlur=6;ctx.shadowOffsetY=4;
      ctx.fillStyle="#372b22";ctx.fillRect(-23,-16,46,32);
      ctx.shadowBlur=0;ctx.shadowOffsetY=0;
      ctx.strokeStyle="#ceb897";ctx.strokeRect(-21,-14,42,28);
      if(portrait?.naturalWidth)ctx.drawImage(portrait,180,38,520,359,-19,-12,38,24);
      ctx.restore();
    }
    if(currentMap.id==="sleepRoom"){
      ctx.save();ctx.translate(653,176);ctx.rotate(-.23);
      ctx.fillStyle="#f5e5ba";ctx.fillRect(-11,-8,22,16);
      ctx.fillStyle="#6f5843";for(let j=0;j<3;j++)ctx.fillRect(-7,-4+j*3,14,1);ctx.restore();
    }
    const actors = [];
    const p = window.Game.state.player;
    actors.push({ type: "player", character: p.character, x: p.x, y: p.y, dir: p.dir, frame: p.animFrame, moving: p.moving, timer: p.animTimer });

    if (follower.active) {
      actors.push({ type: "follower", character: follower.character, x: follower.x, y: follower.y, dir: follower.dir, frame: follower.frame, moving: follower.moving, timer: follower.animTimer });
    }

    currentMap.npcs.forEach(function (npc) {
      if (npc.requireFlag && !window.Game.state.flags[npc.requireFlag]) return;
      if (npc.requireNotFlag && window.Game.state.flags[npc.requireNotFlag]) return;
      actors.push({ type: "npc", character: npc.character, x: npc.x, y: npc.y, dir: npc.dir || "down", frame: 1, moving: false, timer: 0 });
    });

    actors.sort(function (a, b) { return a.y - b.y; });
    actors.forEach(function (a) {
      ctx.save();
      if(a.type==="player"&&gesture){
        const u=(performance.now()-gesture.time)/390;
        if(u>=1)gesture=null;
        else{
          const bend=Math.sin(Math.PI*u);
          ctx.translate(a.x,a.y);ctx.rotate(Math.sign(gesture.x-a.x)*.17*bend);
          ctx.scale(1,1-.12*bend);ctx.translate(-a.x,-a.y);
        }
      }
      drawCharacter(a.character, a.x, a.y, a.dir, a.frame, a.moving, a.timer);
      if(a.type==="player"&&a.dir!=="up"){
        const f=Game.state.flags;
        if(!f.dream&&!f.table_done&&(f.hasGlass||f.water))
          House.item(ctx,f.water?(f.full?"water":"half"):"glass",a.x+(a.dir==="left"?-14:14),a.y-24,16);
      }
      ctx.restore();
    });

    const hint=document.getElementById("action-hint");
    const label=nearbyTarget?.data.label;
    hint.hidden=!label || transitioning || window.DialogueSystem.isActive() || window.CutsceneSystem.isActive();
    if(!hint.hidden && hint.textContent!=="E  ·  "+label) hint.textContent="E  ·  "+label;
    if (nearbyTarget && !window.DialogueSystem.isActive() && !window.CutsceneSystem.isActive()) {
      drawEyeIcon(p.x, p.y);
    }

    ctx.save();
    dustParticles.forEach(function (pt) {
      const flicker = 0.65 + 0.35 * Math.sin(animTime * 2 + pt.phase);
      ctx.fillStyle = "rgba(235, 224, 200, " + (pt.alpha * flicker).toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
    if(Game.state.flags.dream){
      ctx.save();
      const halo=ctx.createRadialGradient(p.x,p.y-40,46,p.x,p.y-40,325);
      halo.addColorStop(0,"rgba(0,0,0,0)");halo.addColorStop(1,"rgba(0,0,0,.49)");
      ctx.fillStyle=halo;ctx.fillRect(0,0,SYSTEM_CONFIG.width,SYSTEM_CONFIG.height);
      if(currentMap.id==="sleepHall"){
        const f=Game.state.flags;
        const [x,y]=!f.foundPhoto?[528,280]:!f.metSister?[760,311]:!f.heardVoice?[450,328]:[884,344];
        ctx.fillStyle="#fff2d6";ctx.shadowColor="#ffd193";ctx.shadowBlur=12;
        ctx.globalAlpha=.68+.29*Math.sin(animTime*3);
        ctx.translate(x,y-21+Math.sin(animTime*3)*3);ctx.rotate(Math.PI/4);ctx.fillRect(-4,-4,8,8);
      }
      ctx.restore();
    }

    const debugHud = document.getElementById("debug-hud");
    if (window.Game && window.Game.settings.debugHitboxes) {
      renderDebug();
      if (debugHud) {
        debugHud.classList.remove("hidden");
        const last = debugHud.dataset.lastRect ? " | Copied: " + debugHud.dataset.lastRect : "";
        debugHud.textContent = "F2 DEBUG | Map: " + currentMap.id + " | Player: (" + Math.round(p.x) + ", " + Math.round(p.y) + ") | Mouse: (" + mousePos.x + ", " + mousePos.y + ")" + last;
      }
    } else if (debugHud) {
      debugHud.classList.add("hidden");
    }
  }

  function renderDebug() {
    const b = currentMap.bounds;
    ctx.save();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#22c55e";
    ctx.strokeRect(b.x, b.y, b.w, b.h);

    ctx.strokeStyle = "#ef4444";
    ctx.fillStyle = "rgba(239,68,68,0.22)";
    currentMap.colliders.forEach(function (c) {
      ctx.fillRect(c[0], c[1], c[2], c[3]);
      ctx.strokeRect(c[0], c[1], c[2], c[3]);
    });

    ctx.strokeStyle = "#38bdf8";
    ctx.fillStyle = "rgba(56,189,248,0.22)";
    currentMap.portals.forEach(function (pt) {
      ctx.fillRect(pt.x, pt.y, pt.w, pt.h);
      ctx.strokeRect(pt.x, pt.y, pt.w, pt.h);
    });

    ctx.strokeStyle = "#facc15";
    ctx.fillStyle = "rgba(250,204,21,0.2)";
    currentMap.objects.forEach(function (ob) {
      ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
      ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);
    });

    const p = window.Game.state.player;
    const pCfg = window.CHARACTERS_CONFIG[p.character];
    ctx.strokeStyle = "#ffffff";
    ctx.strokeRect(p.x - pCfg.hitboxWidth / 2, p.y - pCfg.hitboxHeight / 2 - 5, pCfg.hitboxWidth, pCfg.hitboxHeight);

    if (dragStart && dragEnd) {
      const x = Math.min(dragStart.x, dragEnd.x);
      const y = Math.min(dragStart.y, dragEnd.y);
      const w = Math.abs(dragEnd.x - dragStart.x);
      const h = Math.abs(dragEnd.y - dragStart.y);
      ctx.strokeStyle = "#ff00ff";
      ctx.fillStyle = "rgba(255,0,255,0.2)";
      ctx.fillRect(x, y, w, h);
      ctx.strokeRect(x, y, w, h);
    }
    ctx.restore();
  }

  function updateObjectiveHud() {
    const hud = document.getElementById("objective-hud");
    if (!hud || !window.Game) return;
    const f = window.Game.state.flags;
    const txt="Цель  ·  "+Chapter.objective(f,window.Game.state.mapId);
    hud.textContent = txt;
    hud.classList.remove("hidden");
  }

  return {
    init: init,
    hasNearbyTarget: function () { return Boolean(nearbyTarget); },
    updateObjectiveHud: updateObjectiveHud,
    follow(){
      Game.state.flags.ashley_following=true;
      follower.active=Boolean(currentMap?.allowFollower); trail.length=0;
    },
    following:()=>follower.active,
    loadMap: loadMap,
    update: update,
    render: render,
    interact: interact
  };
})();
