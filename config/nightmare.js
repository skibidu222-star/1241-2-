window.Nightmare=(()=>{
  const maps=MAPS_CONFIG,scenes=CUTSCENES_CONFIG;
  CHARACTERS_CONFIG.Andrew={...CHARACTERS_CONFIG.Renee,sprite:"assets/characters/Andrew.png?v=4",drawWidth:62,drawHeight:86,offsetY:1};
  const line=(text,speaker="AndrewThought",portrait)=>({type:"dialogue",text,speaker,
    ...(portrait ? {leftFace:portrait} : speaker==="Ashley"?{rightFace:"Ashley_Frightened"}:{})});
  const flag=flag=>({type:"setFlag",flag});
  const pic=name=>({type:"showPicture",src:"assets/pictures/"+name+".jpg"});
  const wait=duration=>({type:"wait",duration});
  const se=key=>({type:"playSe",key});
  const expand=fn=>({type:"expand",fn});
  const obj=(id,label,x,y,w,h)=>({id,label,x,y,w,h,cutsceneId:id});
  const room=(from,id,name,objects,exits)=>{
    const src=maps[from];
    maps[id]={...src,id,name,bgm:"night",bgs:null,allowFollower:false,objects,npcs:[],triggers:[],
      portals:src.portals.filter(p=>exits[p.id]).map(p=>({...p,targetMap:exits[p.id]}))};
  };
  room("bedroom","sleepRoom","Сон · спальня",[obj("sleepNote","Записка",626,215,92,82)],{bedroom_to_hall:"sleepHall"});
  room("hall","sleepHall","Сон · коридор",[
    obj("sleepHandMirror","Ручное зеркало",585,175,48,56),
    obj("sleepPhoto","Пустая рамка",502,284,45,42),
    obj("sleepVoice","Голос за дверью",439,345,29,52),
    obj("sleepKnock","Постучать",876,367,36,62),
    obj("sleepExit","Выход",530,165,55,45)
  ],{});
  maps.sleepHall.npcs.push({character:"Ashley",x:760,y:382,dir:"left",label:"Эшли",cutsceneId:"sleepSister"});
  room("toilet","sleepMirror","Сон · ванная",[obj("sleepGlass","Отражение",670,192,65,59)],{toilet_to_hall:"sleepHall"});
  maps.sleepRoom.objects.push(obj("sleepDresser","Зеркало у комода",525,205,96,53));
  const sleep=scenes.bedroom_sleep_ending.steps;
  sleep.splice(sleep.findIndex(s=>s.type==="dreamStart"),1,{type:"chain",id:"oldBody"});
  scenes.oldBody={steps:[pic("dream_own_body"),{type:"fadeIn",duration:400},
    line("Просыпаюсь оттого, что рукав сполз на ладонь. Мой старый чёрный свитер. Мои нормальные руки. Твою мать, неужели отпустило?!"),
    line("Эшли?","Andrew","Andrew_Stunned"),line("И голос мой! Срываю одеяло и вскакиваю на пол."),
    pic("dream_wrong_reflection"),line("В зеркале у комода встаёт мама. Поднимаю руку — а она, сука, оставляет свои по швам."),
    {type:"dreamStart"},{type:"hidePicture"}]};
  make("sleepDresser","dream_wrong_reflection",line("Зажмуриваюсь и снова открываю глаза. В зеркале всё та же Рене. Она не смотрит на меня — она пялится на дверь."));
  make("sleepHandMirror","hall_hand_mirror",line("Прикрываю левый глаз. В ручном зеркале Рене по-прежнему смотрит прямо на меня обоими глазами. Да что за хрень..."));
  function make(id,image,...steps){scenes[id]={id,steps:[pic(image),...steps,{type:"hidePicture"}]};}
  make("sleepNote","dream_note",flag("readDreamNote"),line("На подушке лежит записка. Сквозь бумагу проступают три знака. Два коротких, один длинный."),line("Руки... Это реально мои руки! Надо срочно найти Эшли.","AndrewThought","Andrew_Stunned"));
  make("sleepPhoto","hall_family_portrait",line("Под стеклом шевелится край бумаги. Вытаскиваю снимок из рамки.","AndrewThought","Andrew_Pensive"),{type:"fadePhoto"},wait(1400),pic("dream_erased_portrait"),
    line("Моё лицо стёрто нахер. На обороте знакомым почерком выведено «·· —». Рядом нарисована дверь ванной."),flag("foundPhoto"));
  make("sleepExit","bedroom_closed_door",se("door"),line("Дёргаю ручку. За дверью опять этот же грёбаный коридор. Захлопываю, пока оттуда никто не вылез."));
  make("sleepSister","dream_erased_portrait",line("Эшли! Смотри, я снова в своём теле...","Andrew","Andrew_Stunned"),line("Кто вы?! И почему вы зовёте меня по имени?!","Ashley"),
    line("Она шарахается назад. Из-за двери спальни слева вдруг раздаётся мой голос."),flag("metSister"));
  make("sleepVoice","bedroom_closed_door",line("Лейли, не открывай ему. Я здесь, в спальне.","Andrew"),
    line("Зажимаю себе рот ладонью. А голос за дверью всё равно продолжает говорить.","AndrewThought","Andrew_Resolve"),
    expand(f=>f.metSister?[line("Пока он здесь, ты можешь уйти через зеркало. Я подержу дверь.","Ashley"),flag("heardVoice")]:[line("Надо найти Эшли. Она должна была ждать в коридоре.")]));
  function knock(seq=""){
    if(seq.length===3){
      if(seq==="..-")return [se("door"),line("Замок щёлкает. Изнутри тянет ледяным холодом."),flag("dreamUnlocked"),{type:"teleport",mapId:"sleepMirror",x:627,y:264,dir:"right"}];
      return [flag("wrong_knock"),{type:"shake",intensity:6,duration:300},line("Мне отвечают изнутри. Два коротких удара. Один длинный. Попробую ещё раз."),...knock()];
    }
    return [{...line("Стук "+(seq.length+1)+" из 3. "+(seq?"Уже прозвучало "+seq.replaceAll(".","· ").replaceAll("-","— "):"Вспомни записку.")),
      choices:[...[".","-"].map((mark,i)=>({text:i?"Длинный":"Короткий",steps:[se(i?"door":"nightLock"),wait(i?700:260),expand(()=>knock(seq+mark))]})),{text:"Отойти",steps:[]}]}];
  }
  make("sleepKnock","bedroom_closed_door",expand(f=>f.dreamUnlocked?[{type:"teleport",mapId:"sleepMirror",x:627,y:264,dir:"right"}]:f.heardVoice&&f.foundPhoto?knock():[line("Ручка не поддаётся. "+objective(f,"sleepHall"))]));
  scenes.sleepGlass={steps:[pic("dream_wrong_reflection"),
    line("Опять мама. Провожу ладонью по стеклу — её пальцы даже не шевелятся."),pic("dream_mirror_eyes_open"),
    line("Эндрю. Обернись.","ReneeNight"),pic("dream_renee_as_andrew"),
    line("За спиной стоит ещё один я. В руке у него тот самый кулон, который я оставил на комоде."),
    line("Я три раза просила тебя не спускаться в подвал.","ReneeNight"),
    line("Мам?..","Andrew","Andrew_Stunned"),line("Да, Энди. Ты смотришь на меня. Просто теперь у меня твоё лицо.","ReneeNight"),
    {...line("Она протягивает цепочку. За её спиной в зеркале по-прежнему стоит Рене."),choices:[
      {text:"Коснуться стекла",setFlag:"touchGlass",steps:[line("Тянусь мимо неё. Стекло под пальцами странно тёплое.")]},
      {text:"Позвать Эшли",setFlag:"callSister",steps:[line("Энди! Просыпайся!","Ashley"),line("Мы с мамой одновременно оборачиваемся.")]}]},
    {type:"shake",duration:320,intensity:9},{type:"fadeOut",duration:260},{type:"chain",id:"falseWake"}]};
  scenes.falseWake={steps:[pic("dream_own_body"),{type:"fadeIn",duration:380},line("Открываю глаза. Простыня скомкана в ногах. Фух... Просто ёбаный кошмар."),
    expand(f=>[line(f.callSister?"Слышу голос Эшли. Только звук идёт почему-то сверху.":"На ладони отпечаталась трещина от стекла. С потолка сыплется штукатурка.")]),
    se("nightLock"),wait(250),se("nightLock"),wait(450),se("door"),pic("dream_false_awakening"),
    line("Дверь спальни прямо у меня над головой. Кто-то медленно опускает ручку с той стороны."),
    line("Эндрю, ты ещё спишь.","ReneeNight"),{type:"fadeOut",duration:270},wait(480),{type:"chain",id:"wake_final"}]};
  function objective(f,map){
    if(map==="sleepRoom")return "Выйти в коридор через левую дверь";
    if(map==="sleepMirror")return "Подойти к зеркалу";
    if(!f.foundPhoto)return "Осмотреть рамку слева от лестницы";
    if(!f.metSister)return "Найти Эшли возле камина";
    if(!f.heardVoice)return "Прислушаться у двери спальни слева";
    return "Постучать в дверь ванной справа";
  }
  function switchWorld(on){
    const state=Game.state;
    state.flags.dream=on;
    state.player.character=on?"Andrew":"Renee";
    Chapter.syncInventory(state);
    WorldSystem.loadMap(on?"sleepRoom":"bedroom",653,316,"left",on);
  }
  return {objective,switchWorld};
})();
