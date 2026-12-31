// Each option inserts its own steps into the running scene only.
window.FirstNight = (() => {
  const line = (speaker, text, leftFace, rightFace) => ({
    type: "dialogue", speaker, text, leftFace, rightFace,
    activeSide: speaker === "Ashley" ? "right" : "left"
  });
  const think = (text, face) => line("AndrewThought", text, face);
  const andy = (text, face = "Renee_Default") => line("Andrew", text, face);
  const ash = (text, face = "Ashley_Smug") => line("Ashley", text, null, face);
  const picture = name => ({type:"showPicture", src:"assets/pictures/" + name});
  const option = (text, setFlag, ...steps) => ({text, setFlag, steps});
  const pause = duration => ({type:"wait", duration});
  const fade = type => ({type, duration:320});
  const hair = [
    fade("fadeOut"), picture("basement_standing_up.jpg"), fade("fadeIn"),
    think("Прядь опять лезет прямо в глаз, бесит уже. Стоит на неё дунуть, как Эшли тянется к моему лицу."),
    ash("Дай сюда. У тебя вон за ресницы зацепилось.", "Ashley_Default"),
    andy("Отвали, я сам.", "Renee_Angry"),
    {...think("Эшли хмыкает и показательно прячет руки за спину. И чё мне с этой прядью делать?"), choices:[
      option("Убрать за ухо", "hair_ear", picture("basement_hair_behind_ear.jpg"),
        think("Подцепляю прядь мизинцем и завожу за ухо. Фух, наконец-то вижу обоими глазами.", "Renee_Strand"),
        ash("Ой, как аккуратненько. Энди, так волосы за ухо только бабы убирают."),
        andy("А мужикам положено ослепнуть на один глаз, что ли?", "Renee_Smirk")),
      option("Собрать назад", "hair_back",
        think("Сгребаю волосы обеими руками и затягиваю хвост потуже. Вместе с волосами куда-то на лоб уезжают брови."),
        ash("Вот так, с наклоном башки, волосы только девчонки собирают. Ты где нахватался?"),
        andy("У тебя. Ты каждое утро мне всё зеркало загораживаешь.", "Renee_Angry")),
      option("Забить и не трогать", "hair_leave",
        think("Опускаю руку. Да похуй, пусть висит. За ней хотя бы не видно эту её довольную рожу."))
    ]},
    {type:"setFlag",flag:"hair_done"}, fade("fadeOut"), {type:"hidePicture"}, fade("fadeIn")
  ];
  const reaction = {...ash("Аккуратнее, мисс грация. Может, тебя на ручках до лестницы донести?", "Ashley_Tease"), choices:[
    option("Съязвить в ответ","reply_barb",
      andy("Давай. Заодно проверим, сколько ступенек ты пролетишь со мной на руках.", "Renee_Smirk"),
      ash("Ого. А я уж боялась, что тебе и характер мамин достался.")),
    option("Отмахнуться","reply_wave",
      think("Отмахиваюсь. Эшли тут же хватает меня за ладонь и деловито жмёт её, как на собеседовании."),
      andy("Очень приятно. А теперь отпусти, дура.", "Renee_Angry")),
    option("Промолчать с красной рожей","reply_red",
      think("Чувствую, как жар ползёт от шеи к ушам. Очень вовремя на полу нашлась трещина. Поизучаю её.", "Renee_Red"),
      ash("Ладно, ладно. Всё, молчу.", "Ashley_Default"))
  ]};
  const dream = {...think("А вдруг я всё ещё валяюсь в отключке на том грёбаном полу в подвале?"), choices:[
    option("Ущипнуть себя за руку","dream_pinch",
      picture("bathroom_reality_check.jpg"),
      think("Хватаю двумя пальцами кожу на тыльной стороне ладони и щиплю со всей дури. От неожиданности бьюсь костяшками о кран."),
      andy("Ай, блять!"),
      think("Остались две красные точки. Рука ноет вполне по-настоящему. Нихера это не сон."),
      picture("bathroom_first_reflection.jpg")),
    option("Закрыть глаза и досчитать до пяти","dream_count",
      fade("fadeOut"), pause(700), fade("fadeIn"),
      think("На «пять» открываю глаза. В зеркале всё та же мамаша. На всякий случай считаю до десяти. Зря только время потратил."))
  ]};
  window.DIALOGUES_CONFIG.waistband = {nodes:[
    think("На ходу подхватываю пояс юбки. Сползает, что ли?", "Renee_LookDown"),
    think("Да нет, сидит на месте. Просто там, где я всю жизнь нащупывал ремень, теперь уже широкие бёдра. А талия на целую ладонь выше. Дурдом.", "Renee_Confused")
  ]};
  window.DIALOGUES_CONFIG.short_step = {nodes:[
    think("На повороте между ног забивается складка юбки. Я спотыкаюсь на ровном месте и чуть не лечу носом в пол.", "Renee_Awkward"),
    think("Чуть короче шаг... Во, ткань сама расправилась. Как в этом вообще бегать, блять?", "Renee_Default")
  ]};
  window.DIALOGUES_CONFIG.draft = {nodes:[
    think("Только приоткрываю дверь в коридор, как снизу с лестницы бьёт ледяной сквозняк прямо под юбку. Рефлекторно прижимаю подол обеими руками.", "Renee_Red"),
    think("Дверь с грохотом лупит в стену. Ну да, держать-то её больше нечем. Заебись.", "Renee_Awkward")
  ]};
  const coats = {steps:[
    fade("fadeOut"), picture("hall_coat_rack.jpg"), fade("fadeIn"),
    think("На вешалке папина куртка и мамино пальто. Из кармана торчит уголок автобусного билета — она вечно забывает их выкидывать."),
    think("Рядом пустые плечики. Снимаю пальто, чтобы убрать в шкаф, и на секунду зависаю — в какую секцию его вешать."),
    think("В мамину, понятно. То есть... теперь это типа «моя» секция?", "Renee_Turn"),
    think("Да ну нахер. Вешаю пальто обратно. Билет тоже не трогаю."),
    {type:"setFlag",flag:"checked_coats"},fade("fadeOut"),{type:"hidePicture"},fade("fadeIn")
  ]};
  const night = [
    fade("fadeOut"), picture("bedroom_full_mirror.jpg"), fade("fadeIn"),
    think("Зеваю во весь рот и только в конце замечаю, что сама по себе прикрыла губы ладошкой.", "Renee_Yawn"),
    think("Раньше Эшли грозилась засунуть мне в рот кулак, если я ещё раз так зевну. А теперь даже одёргивать некому — тело само всё делает."),
    fade("fadeOut"), picture("bedroom_closed_door.jpg"), fade("fadeIn"),
    think("У самой кровати в последний раз оглядываюсь на дверь спальни. Под ней всё ещё тянется узкая полоска света."),
    think("Возвращаюсь и поворачиваю ключ в замке."),
    {type:"playSe",key:"nightLock"}, pause(800),
    think("Щёлк."),
    think("Ну вот и всё. День полного пиздеца закончился. Началась первая ночь в этом теле."),
    fade("fadeOut")
  ];
  return {hair, reaction, dream, night, coats};
})();
