(()=>{
 const words={
   turn:[["На повороте чуть не сношу плечом косяк. Эшли успевает поймать меня за локоть."],["Поворотники включай, Энди.","Ashley"],["Я сначала с тормозами в этом теле разберусь.","Andrew"]],
   sill:[["У порога делаю слишком короткий шаг и чуть не цепляюсь носком за планку."],["Ступеньки пересчитываешь?","Ashley"],["Пытаюсь понять, какого хрена у меня ноги стали короче.","Andrew"]],
   tapGlass:[["Вода в стакане плещется в такт шагам. Приходится затормозить, чтобы не облить юбку."],["Если дойдёшь до стола с пустым стаканом, я всё равно засчитаю.","Ashley"]],
   sofa:[["Пробую протиснуться мимо дивана боком — рукав цепляется за обивку. Эшли молча поправляет мне манжету."],["Я бы и сам справился.","Andrew"],["А я уже закончила, не ной.","Ashley"]],
   steps:[["На первой ступеньке вниз я замираю. Эшли протягивает руку."],["Можешь держаться. Я никому не скажу, честно.","Ashley"]],
   air:[["На улице ветер сразу швыряет волосы прямо в рожу. На этот раз успеваю перехватить прядь до того, как наемся ею."]],
   quietWalk:[["Идём молча. Через пару шагов замечаю, что Эшли специально подстраивается под мой шаг."],["Тебе необязательно плестись так медленно.","Andrew"],["А тебе необязательно каждые три секунды проверять, иду ли я следом.","Ashley"]],
   kitchenDoor:[["У входа по инерции тянусь придержать дверь на старой высоте и хватаю пустой воздух. Эшли перехватывает ручку."],["После вас, сэр.","Ashley"],["Спасибо, блять, мадам.","Andrew"]]
 };
 for(const [id,lines] of Object.entries(words))DIALOGUES_CONFIG[id]={nodes:lines.map(([text,speaker])=>({text,speaker:speaker||"AndrewThought",...(speaker==="Ashley"?{rightFace:"Ashley_Smug"}:{leftFace:"Renee_Awkward"})}))};
 const reactions={
   turn:["Renee_Dizzy","Ashley_Playful","Renee_Awkward"],
   sill:["Renee_Shock","Ashley_Tease","Renee_Confused"],
   tapGlass:["Renee_LookDown","Ashley_Playful"],
   sofa:["Renee_SnagLook","Renee_Blush","Ashley_Smug"],
   steps:["Renee_Nervous","Ashley_Soft"],
   air:["Renee_Strand"],
   quietWalk:["Renee_Turn","Renee_Default","Ashley_Soft"],
   kitchenDoor:["Renee_Awkward","Ashley_Playful","Renee_Smirk"]
 };
 for(const [id,names] of Object.entries(reactions))
   DIALOGUES_CONFIG[id].nodes.forEach((n,i)=>{n[n.speaker==="Ashley"?"rightFace":"leftFace"]=names[i]});
 DIALOGUES_CONFIG.steps.nodes[1].choices=[{text:"Взять за руку",next:"yes"},{text:"Взяться за перила",next:"no"}];
 DIALOGUES_CONFIG.steps.branches={yes:[{speaker:"AndrewThought",text:"Ладонь у неё тёплая. До самой последней ступеньки оба молча смотрим под ноги."}],no:[{speaker:"AndrewThought",text:"С перилами спокойнее. Внизу оборачиваюсь — она всё это время держала руку наготове."}]};
 window.walkMoment=(m,p,f,meters,turn)=>{
   if(m==="hall"&&f.done_bathroom_scene&&!f.water&&p.x<620&&p.y<315&&!f.kitchenDoor)return "kitchenDoor";
   if(m==="kitchen"&&f.water&&!f.table_done&&meters>32&&!f.tapGlass)return "tapGlass";
   if(m==="hall"&&f.private_done&&meters>95&&!f.quietWalk)return "quietWalk";
   if(m==="hall"&&!f.done_bathroom_scene&&p.x>810&&!f.sill)return "sill";
   if(m==="hall"&&f.table_done&&!f.private_done&&turn&&meters>55&&!f.turn)return "turn";
   if(m==="mainroom"&&meters>48&&!f.sofa)return "sofa";
   if(m==="outside"&&meters>30&&!f.air)return "air";
   if(m==="basement"&&f.draft&&!f.steps&&meters>12)return "steps";
 };
})();
