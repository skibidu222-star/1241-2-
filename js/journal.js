window.Journal=(()=>{
 const get=(key,def)=>{try{return JSON.parse(localStorage.getItem("night."+key))||def}catch{return def}};
 const put=(key,val)=>{try{localStorage.setItem("night."+key,JSON.stringify(val))}catch{}};
 const read=new Set(get("read",[])),gallery=get("gallery",{}),stage=document.querySelector("#game-stage");
 // A prior gallery could contain the retired laundry scene in the basement.
 if(gallery.basement_support?.some(frame=>frame.pic?.endsWith("/basement_laundry.jpg"))){
   const frames=gallery.basement_support;
   const first=frames.findIndex(frame=>frame.text?.startsWith("Секунды три она"));
   const last=frames.findIndex(frame=>frame.text==="Вот. Так.");
   if(first>=0&&last>first)frames.splice(first,last-first,{s:"AndrewThought",pic:"assets/pictures/basement_hands_off.jpg",text:"Эшли держит руки на виду, пока я сам не беру её под локоть."});
 }
 const priorNames={
  "basement_laundry.jpg":"bedroom_bra.jpg",
  "bathroom_ashley_hug.jpg":"hall_ashley_hug.jpg",
  "coats.jpg": "hall_coat_rack.jpg",
  "Gemini_Generated_Image(5).jpeg": "bathroom_first_reflection.jpg",
  "sleep.jpg": "bedroom_sleeping.jpg",
  "Gemini_Generated_Image(10).png": "bedroom_pendant.jpg",
  "Gemini_Generated_Image(4).jpeg": "basement_standing_up.jpg",
  "Gemini_Generated_Image(8).jpeg": "bathroom_raised_hand.jpg",
  "table.jpg": "kitchen_at_table.jpg",
  "eyes_closed.jpg": "dream_mirror_eyes_closed.jpg",
  "pinch.jpg": "bathroom_reality_check.jpg",
  "Gemini_Generated_Image(1).jpeg": "bedroom_waking_confused.jpg",
  "Gemini_Generated_Image(12).jpeg": "bedroom_full_mirror.jpg",
  "Gemini_Generated_Image(11).jpeg": "hall_ashley_hug.jpg",
  "lock.jpg": "bedroom_closed_door.jpg",
  "Gemini_Generated_Image(9).png": "basement_checking_hands.png",
  "water.jpg": "kitchen_filling_glass.jpg",
  "Gemini_Generated_Image(6).jpeg": "bathroom_tub_edge.jpg",
  "lost.jpg": "dream_erased_portrait.jpg",
  "Gemini_Generated_Image(2)_fixed.png": "basement_catching_breath.jpg",
  "dresser.jpg": "bedroom_diary_and_photo.jpg",
  "reflection.jpg": "dream_mirror_eyes_open.jpg",
  "Gemini_Generated_Image(2).jpeg": "basement_catching_breath.jpg",
  "strand.jpg": "basement_hair_behind_ear.jpg",
  "Gemini_Generated_Image(3).jpeg": "basement_looking_down.jpg",
  "family.jpg": "hall_family_portrait.jpg",
  "Gemini_Generated_Image(13).jpeg": "bedroom_falling_asleep.jpg"
};
 for(const frames of Object.values(gallery))for(const frame of frames){
   const rename=priorNames[frame.pic?.split("/").pop()];
   if(rename)frame.pic="assets/pictures/"+rename;
 }
 const node=(tag,parent,text)=>{const n=document.createElement(tag);parent.append(n);if(text)n.textContent=text;return n};
 function button(parent,label,fn){const b=node("button",parent,label);b.onclick=()=>{b.blur();fn()};return b}
 const bar=node("nav",stage);bar.id="journal-tools";
 const panel=node("section",stage);panel.id="journal";panel.hidden=true;
 let scene="",frames=[],picture="",current=null,skip=false,mode="",pos=0,album=[];
 const title={basement_support:"Поддержка",circle:"Сорванный ритуал",pocketMirror:"Без карманов",sleepHandMirror:"В стекле",oldBody:"Снова я",sleepDresser:"Чужое отражение",falseWake:"Ложное пробуждение",wake_final:"Три часа ночи",hipCorner:"Угол стола",takeGlass:"За кофейником",hall_hug:"За дверью",wake_up_intro:"Пробуждение",basement_hair:"Прядь",tools:"Ящик",photo:"Семейное фото",shoes:"У порога",elastic:"Резинка",coat_rack:"Вешалка",screen:"Телевизор",window:"Отражение в окне",bathroom_mirror_scene:"У зеркала",sink:"У раковины",bath_items:"Мелочи на полке",scales:"Весы",pour:"Стакан воды",sit:"За столом",shelf:"Верхняя полка",second_visit:"Сорок шесть",bedroom_body_check:"У зеркала над комодом",bedroom_sleep_ending:"Записка под подушкой",sleepNote:"Сон · записка",sleepPhoto:"Сон · рамка",sleepVoice:"Сон · голос",sleepExit:"Сон · выход",sleepSister:"Сон · Эшли",sleepKnock:"Сон · стук",sleepGlass:"По ту сторону"};
 const name=s=>SYSTEM_CONFIG.speakers[s]?.name||"";
 function clear(){mode="";panel.hidden=true;panel.replaceChildren();skip=false}
 function page(label,m){
   skip=false;mode=m;panel.hidden=false;panel.replaceChildren();
   const head=node("header",panel);node("h2",head,label);button(head,"Закрыть  ·  Esc",clear);
   const body=node("div",panel);body.className="journal-body";return body;
 }
 function history(){
   const body=page("История диалогов","history");
   const list=Game.state.history||[];
   if(!list.length)node("p",body,"Здесь появятся прочитанные реплики.");
   for(const [speaker,text] of list){const row=node("p",body);const b=node("b",row,speaker==="choice"?"Ваш выбор":name(speaker));b.style.color=SYSTEM_CONFIG.speakers[speaker]?.color||"#d8b88d";node("span",row,text)}
   body.scrollTop=body.scrollHeight;
 }
 function showGallery(){
   const body=page("Открытые сцены","gallery");body.classList.add("grid");
   if(!Object.keys(gallery).length)node("p",body,"Завершите первую катсцену, чтобы открыть её здесь.");
   for(const [k,entries] of Object.entries(gallery)){
     const b=button(body,"",()=>{album=entries;pos=0;view()});
     const cover=entries.find(x=>x.pic)?.pic;if(cover)node("img",b).src=cover;
     node("span",b,(title[k.split("-")[0]]||"Глава 1")+(k.includes("-")?" · "+k.split("-")[1]:""));
   }
 }
 function view(){
   const body=page("Просмотр  ·  "+(pos+1)+" / "+album.length,"view");body.classList.add("album");
   const entry=album[pos];const art=node("div",body);art.className="still";
   if(entry.pic)node("img",art).src=entry.pic;
   for(const [key,side] of [[entry.left,"left"],[entry.right,"right"]]){
     if(key){const face=node("img",art);face.className="replay-"+side;face.src=AssetManager.resolveFacePath(key);}
   }
   const row=node("p",body);node("b",row,entry.s==="choice"?"Ваш выбор":name(entry.s));node("span",row,entry.text);
   const nav=node("footer",body);button(nav,"← Назад",()=>move(-1));button(nav,"К сценам",showGallery);button(nav,"Далее →",()=>move(1));
 }
 function move(d){pos=Math.min(album.length-1,Math.max(0,pos+d));view()}
 // Top bar only shows Skip during dialogue; History, Gallery & Inventory live in Esc Menu
 const toggle=button(bar,"Ctrl  Пропуск",()=>{skip=!skip});
 function log(s,text){
   const h=Game.state.history ||= [];h.push([s,text]);if(h.length>1500)h.shift();
   if(scene)frames.push({s,text,pic:picture,left:current?.node.leftFace,right:current?.node.rightFace});
 }
 function finish(){
   if(scene&&frames.length){
     const key=scene+(["sleepGlass","wake_final","falseWake"].includes(scene)?"-"+Chapter.ending(Game.state.flags):"");
     gallery[key]=frames;put("gallery",gallery);
   }
   scene="";frames=[];picture="";
 }
 function key(e){
   if(mode){
     if(e.key==="Escape")clear();
     else if(mode==="view"&&["ArrowRight","Enter","Space"].includes(e.code))move(1);
     else if(mode==="view"&&e.code==="ArrowLeft")move(-1);
     else if(e.code==="KeyG")showGallery();
     else if(mode==="history"&&e.code==="KeyH")clear();
     else if(mode==="history")panel.lastChild.scrollBy(0,({ArrowUp:-65,ArrowDown:65,PageUp:-400,PageDown:400})[e.code]||0);
     return true;
   }
   if(e.repeat)return false;
   if(e.code==="KeyG"){showGallery();return true}
   if(e.code==="KeyH"){history();return true}
   return false;
 }
 function tick(){
   const screen=UISystem.getScreen();
   const showSkip=screen==="game"&&DialogueSystem.isActive()&&!mode;
   bar.hidden=!showSkip;
   toggle.hidden=!showSkip;
   toggle.classList.toggle("skipping",skip);
   if(skip&&(!DialogueSystem.isActive()||!current?.seen))skip=false;
 }
 return {key,tick,opened:()=>!!mode,openHistory:history,openGallery:showGallery,begin(id){scene=id;frames=[];picture=""},finish,
  picture(src){picture=src},start(n){current={seen:read.has(n.speaker+"|"+n.text),node:n};if(!current.seen)skip=false},
  complete(n){if(current?.logged)return;current.logged=true;log(n.speaker,n.text);read.add(n.speaker+"|"+n.text);put("read",[...read]);if(n.choices)skip=false},
  choose(c){log("choice",c.text);skip=false},seen:()=>current?.seen,fast:()=>skip&&current?.seen,stop(){skip=false},reset(){clear();scene="";frames=[];current=null}
 };
})();
