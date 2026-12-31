// Decisions are stored as ordinary save flags. Derive the three traits without
// accumulating points on repeat visits or on loading a save.
window.Chapter = (() => {
  const maps = window.MAPS_CONFIG, scenes = window.CUTSCENES_CONFIG;
  const flags = () => Game.state.flags;
  const t = (text,leftFace) => ({type:"dialogue",speaker:"AndrewThought",text,leftFace});
  const a = (text,leftFace="Renee_Default") => ({type:"dialogue",speaker:"Andrew",text,leftFace});
  const l = (text,rightFace="Ashley_Default") => ({type:"dialogue",speaker:"Ashley",text,rightFace});
  const say = (speaker,text) => ({type:"dialogue",speaker,text});
  const pic = name => ({type:"showPicture",src:"assets/pictures/"+name});
  const set = flag => ({type:"setFlag",flag});
  const wait = duration => ({type:"wait",duration});
  const dark = {type:"fadeOut",duration:320}, light = {type:"fadeIn",duration:340};
  const option = (text,setFlag,...steps) => ({text,setFlag,steps});
  const choose = (text,...choices) => ({...t(text),choices});
  const when = fn => ({type:"expand",fn});
  const scene = (id, image, ...steps) => {
    scenes[id] = {id,steps:[dark,image,light,...steps,dark,{type:"hidePicture"},light]};
    return id;
  };
  const point = (id,label,x,y,w,h,cutsceneId,once) => ({
    id,label,x,y,w,h,cutsceneId,icon:"eye",requireNotFlag:once,
    fallbackLines:["Здесь я уже всё облазил."]
  });
  function traits(f) {
    const points = (...keys) => keys.reduce((sum,key)=>sum+Number(!!f[key]),0);
    return {
      self: 3*points("still_me","undo")+points("my_name","hold_face","own_voice"),
      acceptance: 3*points("adapt")+points("hair_ear","hair_back","accept_voice","let_go"),
      trust: points("stay_near","tell","ask_help","door_open","reply_barb","share_joke","open_table")-points("push_away","hide")
    };
  }
  function ending(f) {
    const {self,acceptance,trust}=traits(f);
    if ((f.avoid || f.read_diary) && self<3 && trust<2) return "C";
    return self>=acceptance ? "A" : "B";
  }
  const hair = scenes.basement_hair.steps;
  hair.splice(hair.findIndex(s=>s.flag==="hair_done"),0,
    pic("basement_stride.jpg"),{type:"playSe",key:"cloth"},
    t("От столба до лестницы всегда было четыре нормальных шага. Расправляю плечи и иду как раньше — а на четвёртом шаге до коврика ещё полметра. Да твою мать, я реально стал коротышкой."),
    l("Энди, ты чё через воображаемые лужи перешагиваешь?","Ashley_Tease"),a("Я пытаюсь ходить как нормальный человек, а не семенить."),
    l("Тогда хватит пялиться себе под ноги. Ты раньше всегда оглядывался, не отстала ли я."),
    t("Оборачиваюсь. Эшли лыбится. И ведь правда — до лестницы в этот раз дошёл, даже не считая шаги."),
    pic("basement_hair_behind_ear.jpg"),set("old_stride"),
    t("Пока стоим рядом, до меня доходит, что я вижу пробор Эшли вообще с другого угла. Выпрямляюсь. Нихера не меняется."),
    l("А ну-ка скажи «Эшли». Только как раньше."),
    a("Эш…", "Renee_Awkward"),
    t("Пытаюсь выдавить бас. Получается так, будто мама простыла, но всё равно припёрлась орать на родительское собрание."),
    choose("Она всё ещё ждёт и еле сдерживает ржач.",
      option("Попробовать ещё раз","own_voice",a("Эшли. Отвали от лестницы."),l("О! Вот этот командный тон я узнаю.","Ashley_Smug")),
      option("Говорить как получается","accept_voice",a("Эшли, хватит уже."),l("Мам, я же…"),wait(500),l("Блин. Прости, Энди.","Ashley_Worried"))),
    when(f=>f.own_voice?[l("Мам, можно я…"),t("Мы разом затыкаемся. Она первой отводит глаза. Мда, жутковато вышло.")]:[]),
    t("Несёт мамиными духами. Я даже оборачиваюсь проверить, не стоит ли она за спиной.","Renee_Turn"),
    t("Запах поворачивается вместе со мной. Блять, это от меня так пахнет. Прижимаю пальцы к запястью, на десятом ударе сбиваюсь и начинаю сначала.")
  );
  const box = maps.basement.objects[0];
  Object.assign(box,{label:"Ящик с инструментами",cutsceneId:scene("tools",pic("basement_standing_up.jpg"),
    t("Хватаю ящик за ручку. Раньше я его одной рукой таскал, а теперь, блять, только царапаю уголком бетон. Что за дохлые руки?!"),
    l("Помочь, силач?","Ashley_Smug"),a("Отвали, я просто проверял, на месте ли пол."),
    t("Под ящиком листок и огрызок карандаша. Пишу «Эндрю». Буквы мои, разве что строчка чуть уползает вниз."),
    choose("Эшли тянется через моё плечо.",
      option("Подписать листок","my_name",t("Эндрю Грейвс. Нажимаю так злобно, что карандаш прорывает бумагу насквозь.")),
      option("Показать Эшли","tell",l("Твоя уродская буква «д». Ну хоть мозги на месте остались.","Ashley_Smug"))),
    set("tools")),requireNotFlag:"tools",fallbackLines:["Ящик пусть тут гниёт. Как и моя подпись."]});
  const photo = pic("hall_family_portrait.jpg"), lost = pic("dream_erased_portrait.jpg");
  const hall = maps.hall;
  hall.objects.find(o=>o.id==="hall_hand_mirror").cutsceneId=scene("pocketMirror",pic("hall_hand_mirror.jpg"),
    ...DIALOGUES_CONFIG.hall_hand_mirror_dialogue.nodes.map(n=>({...n,type:"dialogue"})),
    t("На автомате сую зеркало в карман. Ручка тупо скользит по гладкой юбке, еле успеваю поймать его у колена."),
    l("Карманное зеркало есть, а карманов — хуй.","Ashley_Tease"),
    a("Хорошо хоть не разбил, сука."),t("Кладу его обратно к ключам."),set("checked_hand_mirror"));
  hall.objects.push(point("photo","Семейное фото",502,284,45,42,scene("photo",photo,
    t("Вот он я, нормальный. Скосил глаза на Эшли — она мне за секунду до вспышки мокрую салфетку за шиворот запихала."),
    l("У тебя тут такая рожа, будто тебя в заложниках держат."),a("А разве нет?"),
    set("photo_seen"))));
  hall.objects.push(point("shoes","Обувь у двери",503,211,23,28,scene("shoes",pic("hall_coat_rack.jpg"),
    t("Мои кроссовки. Правый до сих пор валяется поперёк левого, на носке засохла подвальная пыль. Нога туда теперь, наверное, как в ведро провалится."),
    t("Пробую поставить их ровно. Эшли тут же пинает один носком. По её мнению, так уютнее."),set("shoes")),"shoes"));
  hall.objects.push(point("elastic","Резинка на тумбе",503,392,49,34,scene("elastic",pic("basement_hair_behind_ear.jpg"),
    t("На тумбе чёрная резинка. На третьем обороте она срывается и со всей дури щёлкает меня по пальцам. Сука!"),
    l("Показать, как надо?"),a("Да я почти победил её, отстань."),set("elastic")),"elastic"));
  Object.assign(maps.mainroom.objects[0],{label:"Экран телевизора",cutsceneId:scene("screen",pic("dream_mirror_eyes_open.jpg"),
    t("В выключенном телеке прямо за моей спиной стоит мама. Резко оборачиваюсь.","Renee_Turn"),
    t("Никого. Делаю шаг вбок — женщина в стекле тоже. Блять, сердце чуть не встало."))});
  maps.mainroom.objects.push(point("window","Окно",586,183,78,42,scene("window",pic("dream_mirror_eyes_open.jpg"),
    t("За окном кто-то поднял руку. Опускаю свою — в стекле остаются только огни соседнего дома."),
    t("Сколько раз за этот вечер я ещё буду шарахаться от собственной рожи?"))));
  // The first look is mandatory. Later interactions open a small inspection menu.
  const bath=scenes.bathroom_mirror_scene.steps;
  bath.splice(bath.findIndex(s=>s.src?.endsWith("bathroom_raised_hand.jpg")),0,
    pic("bathroom_hairpin.jpg"),t("На полочке под зеркалом лежит шпилька. Хватаю её, пока не улетела в слив."),
    when(f=>f.checked_hand_mirror?[t("Рука опять сама тянется к бедру. Истории с зеркалом мне, видимо, было мало.")]:[
      t("По привычке тяну руку к правому бедру. Провожу пальцами по шву. На всякий случай проверяю левое."),
      a("Серьёзно, блять?! Ни одного кармана?!","Renee_Awkward")]),
    t("Цепляю шпильку за манжету. Хоть бы не забыть, куда её сунул."),set("hairpin"));
  const dream=bath.indexOf(FirstNight.dream);
  bath.splice(dream+1,0,
    t("Строю свою старую кривую ухмылку. Левый уголок вверх, правый вниз. Ну?"),
    t("Рожа выходит такая кислая, что я впервые за вечер реально пробиваюсь на нервный смешок."),
    choose("И кто я теперь, нахуй?",
      option("Я всё ещё Эндрю","still_me",a("Эндрю Грейвс. Мне чё, двадцать раз за день это повторять, чтобы башка не поехала?")),
      option("Это временно. Я всё верну","undo",t("Утром спущусь в подвал. Разберусь, как отмотать этот пиздец назад.")),
      option("Придётся привыкать к Рене","adapt",t("Для начала хотя бы перестать дёргаться каждый раз, когда открываю рот.")),
      option("Не хочу об этом думать","avoid",t("Тупо считаю трещины на плитке, пока этот вопрос не затыкается в голове."))),
    t("За дверью еле слышно скрипит половица."),
    a("Лейли, убери ухо от двери, блять."),l("А ты откуда знаешь?!","Ashley_Surprised"));
  bath.find(s=>s.text?.startsWith("Да. Я пойду")).text="Да. Во рту как в пустыне. Пойду на кухню, налью воды.";
  bath.find(s=>s.text?.startsWith("Хорошо. Я пойду")).text="Пойдём вместе. Чур, мой стакан без трещины.";
  const bathMap=maps.toilet;
  bathMap.npcs=[];
  bathMap.allowFollower=false;
  const hug=bath.splice(bath.findIndex(s=>s.text?.startsWith("Ну вот ты и вышел")));
  scenes.hall_hug={id:"hall_hug",steps:hug.filter(s=>s.type!=="setFlag")};
  bath.push(a("Сейчас выйду. Только отойди на шаг, а то дверью по лбу получишь."),
    set("done_bathroom_scene"),set("hallHugPending"),set("ashley_following"),dark,{type:"hidePicture"},light);
  const mirror=bathMap.objects[0];
  Object.assign(mirror,{x:675,w:42,label:"Зеркало и раковина"});
  scene("sink",pic("bathroom_first_reflection.jpg"),
    choose("На раковине всё как обычно. Даже колпачок от пасты до сих пор валяется в мыльнице.",
      option("Умыться ледяной водой","washed",{type:"playSe",key:"water"},t("Ледяная вода перехватывает дыхание. Поднимаю башку — Рене с мокрой чёлкой пялится в ответ.")),
      option("Посмотреть на зубные щётки","brushes",t("Моя синяя. Мамина белая. Беру синюю и замираю. Блять, а какой мне теперь зубы чистить?!"),t("В итоге просто полощу рот.")),
      option("Скорчить рожу зеркалу","grimace",t("Показываю язык. На этот раз одновременно. Ну хоть синхронизация работает.")),
      option("Собрать высокий хвост","ponytail",{type:"playSe",key:"cloth"},
        t("Зажимаю резинку в зубах, наклоняюсь и пытаюсь сгрести эти патлы на макушку. Стоит перехватить — половина прядей тут же вываливается.","Renee_Ponytail"),
        t("Со второй попытки вроде держится. Криво-косо, зато хоть умыться можно без волос во рту.")),
      option("Отойти")));
  bathMap.objects.push(point("cabinet","Полка и стиральная машина",721,196,44,45,scene("bath_items",pic("bathroom_first_reflection.jpg"),
    choose("На стиралке навалена целая баррикада из маминого барахла.",
      option("Взять расчёску","comb",t("Расчёска намертво застревает в первом же колтуне. Ай! Пробую с кончиков — так реально проще.","Renee_Strand")),
      option("Заглянуть в косметичку","cosmetics",t("Под пудреницей две заколки и мой молочный зуб в пакетике. Подписан моим именем. Я думал, она его сто лет назад выкинула.")),
      option("Открыть флакон духов","perfume",t("Мне снова семь. Уткнулся носом в мамино пальто, пока она ищет ключи. На секунду она позволяет мне держаться за рукав."),t("Закрываю флакон. Нахрен, не думал, что до сих пор это помню.")),
      option("Потянуться за полотенцем","towel",t("Рука сама тянется к синему полотенцу. На секунду торможу. Да похуй. Оно моё."))))));
  bathMap.objects.push(point("scales","Весы у душа",708,309,45,24,scene("scales",pic("bathroom_tub_edge.jpg"),
    t("Стрелка качается и встаёт на пятидесяти восьми. Схожу, проверяю ноль, встаю обратно."),
    t("Пятьдесят восемь килограмм, блять. Минус двадцатка с лишним. Ну теперь понятно, почему ящик в подвале не поднялся."),set("weighed")),"weighed"));
  const kitchen=maps.kitchen, glass=pic("kitchen_filling_glass.jpg"), table=pic("kitchen_at_table.jpg");
  kitchen.objects=[
    point("glass","Взять стакан",482,286,47,50,scene("takeGlass",pic("kitchen_empty_glass.jpg"),
      t("У кофейника стоит мой стакан. Узнаю мелкую щербинку на краю."),
      {type:"playSe",key:"dishes"},set("hasGlass"),t("Пустой. Теперь к крану."))),
    point("tap","Кран · налить воды",522,206,95,48,scene("pour",glass,
      choose("Подставляю стакан под струю.",
        option("Налить до краёв","full",{type:"playSe",key:"water"},wait(950),t("Вода переливается через край прямо на пальцы. Делаю пару глотков над раковиной.")),
        option("Налить полстакана","half",{type:"playSe",key:"water"},wait(650),t("Закрываю кран. Стекло снаружи сразу запотевает."))),
      t("Колени до сих пор потряхивает. Сяду-ка за стол."),set("water"))),
    point("table","Обеденный стол",573,291,138,78,scene("sit",pic("kitchen_sitting_close.jpg"),
      t("Отодвигаю стул ногой, ставлю стакан и по привычке придвигаюсь вплотную к столешнице."),
      t("Что-то мешает наклониться вперёд. Опускаю глаза — и охуеваю. Мои сиськи буквально лежат на столе.","Renee_Red"),
      t("От шока так резко отпрыгиваю назад, что ножки стула визжат на всю кухню."),
      table,l("Ты сейчас со стулом подрался, что ли?","Ashley_Tease"),
      choose("Эшли плюхается напротив. Ну конечно. Именно в эту секунду.",
        option("Признаться, в чём дело","open_table",a("Я ещё не понял, на каком расстоянии мне теперь сидеть, блять. Только не ржи.","Renee_Red"),
          l("Да не ржу я. На, подвинь стакан."),t("Она толкает его сама — прямо по луже, которую я успел наплескать.")),
        option("Свалить всё на стул","hide",a("Ножка шатается, хрень какая-то."),l("Ага, конечно. А красный как рак почему-то ты.","Ashley_Smug"))),
      t("Допиваю воду. Секунду прижимаю холодный стакан к щеке, чтобы остыть.","Renee_Drink"),
      l("Слушай, а пожрать сделаешь? Я с обеда ни крошки не ела."),
      a("Хлеб поджарю. На большее не рассчитывай, я и так еле на ногах держусь."),
      {type:"playSe",key:"dishes"},t("Пока вожусь с тостером, Эшли ставит две тарелки. На одной из хлебных корок выложена кривая рожица."),
      l("Ну как? Вылитый ты?"),choose("У рожицы один глаз подозрительно съехал вниз.",
        option("Поправить глаз","share_joke",a("Вот теперь вылитый."),l("Ну вот. Я ж знала, что ты ещё не совсем скис.")),
        option("Съесть улику","change_topic",t("Откусываю полбашки. Эшли возмущённо ахает."))),
      t("Доедаем молча. Когда встаю из-за стола, до меня доходит новая проблема: мне реально надо в туалет."),
      a("Мне опять в ванную."),l("Я в коридоре подожду."),set("table_done"))),
    point("shelf","Верхняя полка",633,193,76,56,scene("shelf",glass,
      t("Встаю на цыпочки. До края полки достаю, а до дальней кружки — хрен там. Какой умник вообще засунул её так далеко?"),
      t("Ах да. Я.")))
  ];
  scene("hipCorner",pic("kitchen_bumped_hip.jpg"),{type:"playSe",key:"cloth"},{type:"shake",duration:140,intensity:3},
    t("Прохожу боком между столом и стеной. Бац! Угол столешницы впечатывается мне прямо в бедро."),
    a("Ай, блять! Я ж тут раньше с двумя пакетами спокойно проходил!","Renee_Shock"),
    l("Пакеты ты над столом нёс. С задницей такой фокус не прокатит.","Ashley_Smug"),
    t("Прикидываю ладонями разницу между талией и бёдрами. Охереть габариты. Сдвигаюсь на полшага и осторожно протискиваюсь."));
  kitchen.triggers.push({id:"hip",x:535,y:304,w:33,h:48,requireNotFlag:"hipCorner",setFlag:"hipCorner",cutsceneId:"hipCorner"});
  bathMap.objects.push(point("wc","Туалет",622,176,49,62,scene("second_visit",pic("wc_closed_door.jpg"),
    {type:"playSe",key:"nightLock"},t("Проверяю щеколду. Эшли осталась в коридоре. На автомате тянусь расстегнуть ширинку — и лапаю складку юбки."),
    a("Твою мать. И как я теперь должен ссать?","Renee_Awkward"),
    t("Стыдно даже вслух спрашивать пустую ванную. Я прекрасно знаю, как. Просто за всю жизнь мне ни разу не приходилось об этом думать."),
    choose("За дверью тихо, только слышно, как Эшли постукивает каблуком." ,
      option("Разобраться самому","privacy",t("Сесть. Просто, блять, сесть. Выдыхаю, подбираю юбку. Не высшая математика.")),
      option("Тихо позвать Эшли","ask_help",a("Эшли? Ты там? Только не открывай."),wait(450),
        l("Тут я. Чё случилось?"),a("Я… торможу, Лейли. Как мне теперь вообще в туалет ходить?","Renee_Red"),
        l("Сядь, Энди. Я пока цветочки на обоях в коридоре пересчитаю."),t("Она даже не заржала. Удивительно."))),
    dark,wait(850),pic("wc_quiet_moment.jpg"),light,
    t("Закончив, опускаю крышку и тупо сажусь сверху. Просто чтобы ещё пару минут никуда не тащиться."),
    t("Проходит несколько минут. В трубе за спиной замолкает вода. Я всё сижу, сцепив пальцы."),
    a("Утром я бы даже не вспомнил, сколько раз за день сюда заходил. А теперь сижу и думаю, какой ад меня ждёт завтра."),
    t("Из-за двери доносится голос Эшли."),l("Сорок шесть."),a("Чего?"),l("Цветочков на обоях. Сорок шесть. Хочешь — ещё раз пересчитаю."),
    t("Невольно фыркаю. Наконец встаю и иду мыть руки."),pic("wc_washing_hands.jpg"),{type:"playSe",key:"water"},
    when(f=>[t(f.still_me?"Ну вот, Эндрю, выжил. Теперь бы ещё научиться без паники в эту комнату заходить.":f.undo?"Завтра разберусь с ритуалом. На сегодня мне этого цирка хватило выше крыши.":f.adapt?"В следующий раз хоть ширинку на юбке искать не стану.":"Даже не смотрю в зеркало, пока вытираю руки.")]),
    t("Перед выходом пытаюсь завязать волосы в высокий хвост. Один оборот, второй…","Renee_Ponytail"),{type:"playSe",key:"cloth"},
    when(f=>[t(f.ponytail?"В этот раз почти ровно. Вот что практика делает.":"На третий оборот резинки не хватает. Оставляю два — вроде не разваливается.","Renee_Strand")]),
    t("Отпираю дверь и выглядываю в коридор."),a("Пошли. Только в спальню я один."),l("Добро."),set("private_done"))));
  const room=maps.bedroom, dresser=pic("bedroom_diary_and_photo.jpg"),lock=pic("bedroom_closed_door.jpg");
  const check=scenes.bedroom_body_check.steps;
  const speech=check.findIndex(s=>s.text?.startsWith("Я... я сама"));
  const original=check.slice(speech,speech+2);
  check.splice(speech,2,when(f=>f.still_me||f.undo?[
    a("Я сам справлюсь. Я просто вымотался.","Renee_Default"),
    t("В мамином голосе звучит диковато. Повторяю ещё раз. Так получше.")
  ]:f.avoid?[t("Набираю воздуха, чтобы сказать хоть что-то, и забиваю.")]:original));
  const endCheck=check.findIndex(s=>s.flag==="done_bedroom_check");
  check.splice(endCheck,0,
    pic("bedroom_top_drawer.jpg"),{type:"playSe",key:"cloth"},
    t("Хочу убрать кулон в комод. Выдвигаю верхний ящик — и что-то цепляется за манжету и тянется следом."),
    pic("bedroom_bra.jpg"),{type:"playSe",key:"cloth"},
    t("Поднимаю руку. С запястья болтается лифчик с мелким бантиком."),
    a("Да ёб твою мать…",null),
    pic("hall_listening.jpg"),
    l("Энди? Нашёл?",null),
    a("Ты чё, всё это время под дверью торчала?!",null),
    l("Не, мимо шла. У тебя там случайно не бежевый? С бантиком?",null),
    pic("bedroom_bra.jpg"),
    a("Откуда ты знаешь?!",null),
    l("Мама вечно путает наши шмотки после стирки. Я его неделю ищу.",null),
    t("Уже открываю рот, чтобы спросить, куда его сунуть — и тут за дверью раздаётся ехидный смешок."),
    pic("hall_listening.jpg"),
    l("Хотя можешь себе оставить. Ты ж в подвале сам поддержки просил.",null),
    a("Эшли. Что я просил тебя поддержать?",null),
    wait(400),l("…Локоть.",null),
    a("Вот и представь, как я напялю это на локоть, дура.",null),
    pic("bedroom_top_drawer.jpg"),{type:"playSe",key:"cloth"},
    t("За дверью кто-то реально давится смехом. Кидаю лифчик обратно и задвигаю ящик. Сам еле сдерживаю лыбу."),
    set("drawer_joke"),pic("bedroom_full_mirror.jpg"),
    choose("Резинка весь вечер тянет волосы у висков, аж башка ноет. На комоде лежит расчёска.",
      option("Распустить волосы и расчесать самому","combed",
        {type:"playSe",key:"cloth"},pic("bedroom_comb.jpg"),
        t("Стягиваю резинку. Волосы валятся на глаза, и расчёска намертво втыкается в первый же узел."),
        a("Ладно, спокойно. По одной пряди. С концов."),
        t("Прижимаю прядь пальцами выше узла и аккуратно вычёсываю. Получилось. Даже без мата."),
        when(f=>f.hairpin?[t("Снимаю шпильку с манжеты. Вот и пригодилась. Закалываю чёлку и собираю свободный хвост."),set("pinUsed")]:[t("Собираю волосы обратно, на этот раз не так туго.")])),
      option("Просто ослабить резинку","loosened",t("Оттягиваю резинку на пару сантиметров. Фух, наконец-то перестало тянуть кожу."))),
    pic("bedroom_pendant.jpg"), t("Кручу в пальцах цепочку, нахожу застёжку и снимаю кулон. С обратной стороны мелкая гравировка: «Р. Г. От детей»."),
    t("Мы с Эшли скидывались на него из карманных. Мама тогда сказала, что побрякушки ей мешают. А сама таскала каждый день."),
    dresser,{type:"playSe",key:"cloth"},t("В ящике под платками лежит моя школьная фотка. А за ней тетрадь с датами на корешке."),
    choose("Узнаю мамин дневник.",
      option("Прочитать последнюю запись","read_diary",t("«Эндрю опять приснился тот коридор. Уверяет, что ночью все двери выходят в одну комнату»."),
        t("Мне тогда было восемь. Я вообще наглухо забыл этот сон.")),
      option("Закрыть ящик","respect",t("Нахер на сегодня чужие секреты. Кладу фотку поверх тетради."))),
    t("Кладу кулон сверху. Хватит с меня на сегодня. Пора спать."));
  room.objects[0].label="Комод";
  room.objects[0].fallbackLines=["Кулон и фотка лежат рядом. Пускай до утра."];
  room.objects[1].label="Кровать";
  const night=FirstNight.night;
  scenes.bedroom_sleep_ending.steps=[
    dark,dresser,light,...night.slice(3,5),dark,lock,light,
    t("В детстве я ссал заходить сюда даже днём. За дверью висел длинный халат, и я был уверен, что в темноте он слезает с крючка."),
    t("Тук-тук. Пауза. Ещё один тихий стук."),
    l("Энди? Можно к тебе на минуту?"),
    choose("По полоске света под дверью скользит тень.",
      option("Попросить её остаться за дверью","stay_near",a("Посиди со мной. Только там, в коридоре."),l("Ладно. Если станет стрёмно, стукни два раза."),t("Слышу, как она садится на пол по ту сторону двери.")),
      option("Поговорить через дверь","through",a("Давай так. Я тебя слышу."),l("Скажи, что завтра ты всё ещё будешь моим братом."),a("Я и сегодня им остался, дура.")),
      option("Попросить её уйти","push_away",a("Не сегодня, Лейли. Серьёзно."),l("Ага. Поняла."),t("Пару секунд её тень стоит на месте. Потом уходит."))),
    t("Уже у кровати в последний раз оглядываюсь на дверь."),
    choose("Свет в коридоре всё ещё горит.",
      option("Запереть дверь","door_locked",t("Возвращаюсь и поворачиваю ключ."),{type:"playSe",key:"nightLock"},wait(700),t("Щёлк.")),
      option("Оставить дверь приоткрытой","door_open",t("Прижимаю язычок замка, чтобы дверь не захлопнулась. На пол ложится узкая полоска света."))),
    t("Ну вот и всё. День полного пиздеца закончился. Началась первая ночь в этом теле."),
    dresser,t("На автомате шарю рядом с подушкой в поисках телефона. Вместо него под пальцами шуршит сложенный вчетверо листок."),
    {type:"note"},t("Мамин почерк. «Если Энди опять приснится коридор, пусть смотрит на фотографию. Сначала два коротких стука, потом один длинный. Р.»"),
    {type:"putAway"},t("Какого хрена она держала это под подушкой? Кладу листок на тумбочку."),
    {type:"playSe",key:"cloth"},dark,pic("bedroom_falling_asleep.jpg"),light,
    t("Пытаюсь лечь как всегда, на живот, подсунув руку под подушку. Хер там — грудь мешает и давит. На спине тоже неудобно."),
    t("Переворачиваюсь на бок. Волосы сразу натянулись под плечом. Вытаскиваю прядь, обнимаю край одеяла. Вот так жить можно."),
    when(f=>[t(traits(f).trust>=2?"Эшли дважды стучит в стену. Наш старый сигнал. Дважды стучу в ответ.":f.door_open?"Сквозь щель слышно, как Эшли бродит по коридору. Но так и не заходит.":"Дом затихает. Даже половица у двери больше не скрипит.")]),
    pic("bedroom_sleeping.jpg"),t("Закрываю глаза. Пытаюсь представить своё старое лицо. Помню синяк на подбородке, кривую ухмылку... Какого чёрта я не могу собрать их вместе?"),
    choose("Из темноты доносится мой прежний голос. «Эй. Ты ещё там?»",
      option("Назвать себя по имени","hold_face",a("Эндрю. Эндрю Грейвс.",null)),
      option("Позволить себе уснуть","let_go",t("Я слишком вымотан, чтобы отвечать."))),
    dark,{type:"dreamStart"},{type:"hidePicture"},light
  ];
  scenes.wake_final={steps:[dark,{type:"wakeUp"},pic("bedroom_waking_confused.jpg"),light,
    when(f=>[t("Рывком подрываюсь в постели. Три часа ночи. "+(f.stay_near?"Из коридора слышно сонное сопение Эшли. ":"В доме гробовая тишина. ")+"На тумбочке белеет записка.")]),
    when(f=>[t(f.wrong_knock?"Ладонь реально саднит, будто я и правда колотил в дверь.":"Два коротких. Один длинный. Пальцы до сих пор потряхивает.")]),
    when(f=>{
      const id=ending(f);
      const paths={
        A:[photo,t("Вспоминаю ту мокрую салфетку за воротником — и сразу вижу себя целиком. Злой, лохматый, живой."),a("Эндрю Грейвс. Эндрю…",null)],
        B:[t("В тёмном стекле у кровати вижу уже знакомый за этот день профиль. Впервые мне не хочется шарахнуться в сторону."),t("Утром надо будет найти вторую резинку. С этой мыслью я и отрубаюсь.")],
        C:[wait(700),{type:"panMirror"},wait(1900),pic("dream_mirror_eyes_closed.jpg"),wait(1200),pic("dream_mirror_eyes_open.jpg"),wait(950),say("ReneeNight","Наконец-то он уснул.")]
      };
      return [set("ending_"+id),...paths[id],dark,wait(500),{type:"hidePicture"},{type:"endChapter",title:({A:"Я всё ещё здесь",B:"Привыкание",C:"Доброй ночи, Эндрю"})[id],subtitle:"Конец главы 1  ·  "+id+"  ·  Продолжение следует…"}];
    })
  ]};
  SYSTEM_CONFIG.speakers.ReneeNight={name:"Рене",color:"#bed490",pitch:285};
  const labels={hall_hand_mirror:"Ручное зеркало",coat_rack:"Вешалка",hall_phone_table:"Стопка счетов",hall_fireplace:"Камин",main_fridge:"Холодильник"};
  for(const map of Object.values(maps)) for(const obj of map.objects) obj.label ||= labels[obj.id];
  function objective(f,map) {
    if(f.dream)return Nightmare.objective(f,map);
    if(!f.done_bathroom_scene) return map==="basement"?"Подняться по лестнице справа":map==="toilet"?"Посмотреть в зеркало над раковиной":"Ванная · правая дверь в коридоре";
    if(!f.hasGlass&&!f.water) return map==="kitchen"?"Взять стакан · слева у кофейника":"Кухня · верхняя дверь слева в коридоре";
    if(!f.water) return map==="kitchen"?"Налить воды · кран слева на кухне":"Кухня · верхняя дверь слева в коридоре";
    if(!f.table_done) return map==="kitchen"?"Сесть за обеденный стол":"Вернуться на кухню к столу";
    if(!f.private_done) return map==="toilet"?"Подойти к унитазу слева от раковины":"Вернуться в ванную · справа в коридоре";
    if(map!=="bedroom") return "Спальня · нижняя дверь слева в коридоре";
    if(!f.done_bedroom_check) return "Осмотреть комод слева от кровати";
    return "Лечь в кровать";
  }
  function resolve(obj,f){
    const hint=text=>({lines:[text]});
    switch(obj.id){
      case "toilet_mirror": if(f.done_bathroom_scene)return {cutsceneId:"sink"};break;
      case "glass": if(!f.done_bathroom_scene)return hint("Сначала надо дойти до зеркала.");
        if(f.hasGlass||f.water)return hint(f.table_done?"Стакан остался на столе.":"Стакан уже у меня.");break;
      case "tap": if(!f.done_bathroom_scene)return hint("Сначала мне надо увидеть себя в зеркале.");
        if(!f.water&&!f.hasGlass)return hint("Нужен стакан. Стоит слева, у кофейника.");
        if(f.water)return hint(f.table_done?"Я уже напился.":"Стакан в руке. Осталось сесть.");break;
      case "table": if(!f.water)return hint(f.done_bathroom_scene?"Сначала налью воды. Кран слева.":"Сначала надо дойти до ванной.");
        if(f.table_done)return hint("На скатерти вокруг стакана расплылось мокрое кольцо.");break;
      case "wc": if(!f.table_done)return hint(f.water?"Я ещё даже за стол не сел.":f.done_bathroom_scene?"В горле пересохло, сначала на кухню.":"Зеркало чуть правее.");
        if(f.private_done)return hint("Я уже помыл руки. Пора спать.");break;
      case "hall_hand_mirror": if(f.done_bathroom_scene)return hint("Хватит с меня зеркал на сегодня.");break;
      case "basement_toolbox": if(f.done_bathroom_scene)return hint("Ящик никуда не денется. Завтра разберусь.");break;
    }
    return obj;
  }
  function canEnter(portal,f){return portal.targetMap!=="bedroom" || !!f.private_done;}
  function syncInventory(state){
    const f=state.flags;
    const ids=["chapter_water","glass","pin","photo","note","key"];
    state.inventory=(state.inventory||[]).filter(it=>!ids.includes(it.id));
    const add=(id,name)=>state.inventory.push({id,name});
    if(f.dream){
      if(f.readDreamNote)add("note","Записка матери");
      if(f.foundPhoto)add("photo","Семейное фото");
      return;
    }
    if(!f.table_done){
      if(f.water)add("chapter_water",f.full?"Полный стакан воды":"Полстакана воды");
      else if(f.hasGlass)add("glass","Пустой стакан");
    }
    if(f.hairpin&&!f.pinUsed)add("pin","Шпилька");
  }
  function migrate(state){
    syncInventory(state);
    delete state.flags.ashley_waiting_outside;
    const f=state.flags;
    if(state.mapId==="bedroom" && !f.private_done){
      state.mapId="hall";Object.assign(state.player,{x:472,y:368,dir:"right"});
    }
  }
  return {objective,resolve,canEnter,migrate,traits,ending,syncInventory};
})();