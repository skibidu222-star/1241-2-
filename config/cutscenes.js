window.CUTSCENES_CONFIG = {
  coat_rack: FirstNight.coats,
  basement_hair: {id:"basement_hair", steps:FirstNight.hair},
  wake_up_intro: {
    id: "wake_up_intro",
    steps: [
      { type: "fadeOut", duration: 10 },
      { type: "playBgm", key: "cutscene" },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Блять... Башка просто раскалывается. В ушах до сих пор стоит мерзкий, тонкий звон после той ебучей вспышки в подвале."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Спина на холодном бетоне. Пытаюсь сжать кулаки — и сразу какая-то херня. Пальцы до смешного тонкие, запястья вообще как спички. Что с моими руками?"
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Вдыхаю — и на груди лежит какая-то странная, мягкая тяжесть. При каждом вдохе что-то реально приподнимается под тканью и упирается в рубашку. Какого хуя?.."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Плечи узкие до жути. По щекам и шее лезут длинные пряди волос — мои в жизни не доходили даже до воротника."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "А ниже пояса вообще сквозняк гуляет прямо по голым ногам выше колен. Погодите... где мои штаны?! На мне что, блять, юбка?!"
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        text: "...Энди? Эй, ты живой там? Ну давай, открывай глаза, не пугай меня. Дышишь хоть?"
      },
      { type: "showPicture", src: "assets/pictures/basement_ashley_wake.jpg" },
      { type: "fadeIn", duration: 650 },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Кое-как разлепляю веки. Прямо передо мной на корточках сидит Эшли. Глаза по пять копеек, на лице смесь паники, облегчения и какой-то нервной истеричной лыбы."
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        text: "Фух... Слава богу, очнулся. То есть... очнулась? Блять, я вообще не ебу, как теперь к тебе обращаться."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Чё она несёт? Почему она пялится на меня так, будто у меня вторая башка выросла?"
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        text: "Слушай, только не начинай сразу орать, ладно? У меня и так голова гудит. Просто... посмотри вниз."
      },
      { type: "showPicture", src: "assets/pictures/basement_looking_down.jpg" },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Опускаю глаза... и всё внутри просто обрывается к чёртовой матери."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Вдоль лица и на плечи сыплются длинные чёрные волосы. Белая рубашка с воротничком, чёрный вязаный жилет, мамин кулон на цепочке... И светлая плиссированная юбка, сбившаяся складками вокруг коленей."
      },
      { type: "showPicture", src: "assets/pictures/basement_catching_breath.jpg" },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "И сиськи. Настоящая, блин, округлая грудь, заметно выпирающая под жилетом. Ладонь сама дёргается к ней, пальцы сжимаются в воздухе — и я тут же отдёргиваю руку, как от кипятка."
      },
      { type: "shake", intensity: 6, duration: 280 },
      { type: "showPicture", src: "assets/pictures/basement_checking_hands.png" },
      {
        type: "dialogue",
        speaker: "Andrew",
        text: "Ч-что за пиздец?! Лейли, что это?! Что со мной случилось?!"
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Пытаюсь рявкнуть — и сам же давлюсь собственным голосом. Морда вспыхивает таким жаром, что аж в глазах темнеет."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Это не мой голос. Из горла вылетел мягкий, высокий, звонкий женский голос. Голос Рене. Только звучит он сейчас до жути визгливо и испуганно — от этого ещё стыднее, блять."
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_Blush",
        rightFace: "Ashley_Surprised",
        activeSide: "right",
        text: "Эй, тише, тише! Ради всего святого, не ори на меня маминым голосом, у меня реально мурашки по спине побежали!"
      },
      {
        type: "dialogue",
        speaker: "Andrew",
        leftFace: "Renee_Shock",
        rightFace: "Ashley_Surprised",
        activeSide: "left",
        text: "Лейли, блядь, что ты натворила?! Какого хера я в её шмотках?! Почему у меня... почему у меня её тело?! Где моё?!"
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_Shock",
        rightFace: "Ashley_Worried",
        activeSide: "right",
        text: "А я при чём?! Я сама этого не планировала! Ритуал пошёл по пизде в последнюю секунду! Круг вспыхнул, твоё тело просто... испарилось вместо маминого, а тебя каким-то хреном закинуло прямо в неё."
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_Shock",
        rightFace: "Ashley_Tease",
        activeSide: "right",
        text: "Хотя, если честно, ирония просто охуенная. Ты вечно ныл, что приходится со мной нянчиться, а теперь буквально выглядишь как наша мамаша. Поздравляю, Энди — теперь ты баба."
      },
      {
        type: "dialogue",
        speaker: "Andrew",
        leftFace: "Renee_Flustered",
        rightFace: "Ashley_Tease",
        activeSide: "left",
        text: "Заткнись нахер! Вообще не смешно, Лейли! Ты сама себя слышишь?! Моё тело исчезло?! То есть я... я тут навсегда застрял?!"
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_Flustered",
        rightFace: "Ashley_Sad",
        activeSide: "right",
        text: "Ладно... прости. Я не издеваюсь, честно, просто если я сейчас не буду ржать, я сама начну орать. Твоего тела больше нет, Энди. Вообще. Я всё проверила, пока ты в отключке валялся."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "От этих слов внутри всё просто проваливается в пустоту. Никакого обратного билета. Моего тела нет. Эти узкие плечи, длинные патлы, грудь, юбка и тонкий бабский голос — это теперь я. Пиздец."
      },
      {
        type: "dialogue",
        speaker: "Andrew",
        leftFace: "Renee_LookDown",
        rightFace: "Ashley_Sad",
        activeSide: "left",
        text: "Да ну нахуй... Это какой-то бред. Я не могу просто взять и стать... ей. Я парень, Лейли. Я всю жизнь был парнем."
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_LookDown",
        rightFace: "Ashley_Default",
        activeSide: "right",
        text: "Да знаю я. И я не собираюсь звать тебя «мамой» или требовать, чтобы ты мне завтраки готовил, не ссы. Ты всё ещё мой брат. Просто... в очень странной обёртке."
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_LookDown",
        rightFace: "Ashley_Smug",
        activeSide: "right",
        text: "Давай, хватит сидеть на голом бетоне, ещё застудишь себе там всё в этой юбке. Вставай, дойдём до ванной, умоешься и посмотришь на себя нормально."
      },
      { type: "showPicture", src: "assets/pictures/basement_standing_up.jpg" },
      { type: "shake", intensity: 5, duration: 320 },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Упираюсь ладонями в пол и пытаюсь встать. Но тело ведёт себя как чужая машина с убитой подвеской."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Центр тяжести уехал вниз, бёдра ощущаются шире, шаг короткий, а грудь реально перевешивает корпус вперёд. Меня резко ведёт вбок, приходится махнуть руками, чтобы не грохнуться обратно на колени."
      },
      {
        type: "dialogue",
        speaker: "Andrew",
        leftFace: "Renee_Dizzy",
        rightFace: "Ashley_Smug",
        activeSide: "left",
        text: "Блять... Баланс вообще к херам сбился. Ноги как ватные, да ещё эта сраная юбка путается при каждом шаге..."
      },
      { type: "chain", id: "basement_support" }
    ]
  },
  basement_support: {
    id: "basement_support",
    steps: [
      {"type": "showPicture", "src": "assets/pictures/basement_wobble.jpg"},
      {"type": "dialogue", "speaker": "AndrewThought", "text": "Делаю шаг — и меня снова несёт вперёд. Эшли обходит меня со спины."},
      {"type": "dialogue", "speaker": "Ashley", "text": "Стой, Энди. Кажется, я поняла, чё тебя так шатает."},
      {"type": "dialogue", "speaker": "Andrew", "text": "Ну отлично. Поддержи меня секунду."},
      {"type": "playSe", "key": "cloth"},
      {"type": "showPicture", "src": "assets/pictures/basement_support.jpg"},
      {"type": "shake", "duration": 175, "intensity": 4},
      {"type": "dialogue", "speaker": "AndrewThought", "text": "Эта зараза со смешком подхватывает меня прямо под грудь и чуть приподнимает её поверх жилета."},
      {"type": "dialogue", "speaker": "Ashley", "text": "Ну как? Теперь не перевешивает?"},
      {"type": "dialogue", "speaker": "Andrew", "text": "Я ИМЕЛ В ВИДУ ПОД ЛОКОТЬ, БЛЯТЬ!"},
      {"type": "showPicture", "src": "assets/pictures/basement_hands_off.jpg"},
      {"type": "dialogue", "speaker": "AndrewThought", "text": "Она тут же убирает руки. Я разворачиваюсь и тычу пальцем прямо ей в нос."},
      {"type": "dialogue", "speaker": "Andrew", "text": "Вот локоть, Лейли! Он сбоку! Их аж два, выбирай любой!"},
      {"type": "dialogue", "speaker": "Ashley", "text": "Ладно-ладно, прости. Тупая шутка, не удержалась."},
      {"type": "dialogue", "speaker": "AndrewThought", "text": "Эшли держит руки на виду, пока я сам не беру её под локоть."},
      {"type": "dialogue", "speaker": "Andrew", "text": "Вот. Так."},
      {"type": "dialogue", "speaker": "Ashley", "text": "Энди, ты вообще-то уже сам стоишь."},
      {"type": "dialogue", "speaker": "AndrewThought", "text": "Смотрю вниз. И правда стою. Даже не качает."},
      { type: "setFlag", flag: "support_joke" },
      FirstNight.reaction,
      { type: "dialogue", speaker: "Ashley", rightFace: "Ashley_Default", text: "Ладно, пошли наверх. Если что, поймаю. За локоть, обещаю." },
      { type: "setFlag", flag: "ashley_following" },
      { type: "setFlag", flag: "intro_done" },
      { type: "fadeOut", duration: 400 },
      { type: "hidePicture" },
      { type: "playBgm", key: "basement" },
      { type: "fadeIn", duration: 450 }
    ]
  },
  bathroom_mirror_scene: {
    id: "bathroom_mirror_scene",
    steps: [
      { type: "fadeOut", duration: 350 },
      { type: "showPicture", src: "assets/pictures/bathroom_first_reflection.jpg" },
      { type: "fadeIn", duration: 450 },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Захлопываю за собой дверь ванной — Эшли осталась торчать в коридоре. Наконец-то никого рядом, можно хоть выдохнуть."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Подхожу к раковине, вцепляюсь в холодный край и медленно поднимаю глаза на зеркало."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Оттуда на меня пялится женщина. Не просто похожая — натурально Рене. Только в её зелёных глазах нет ни грамма её обычной ледяной стервозности. Там мой собственный ахуй, усталость и паника."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Поднимаю правую руку — отражение послушно тянет вверх тонкую женскую ладонь. Сжимаю пальцы, хмурюсь, кривлю рожу — баба в зеркале без задержки повторяет каждое движение."
      },
      FirstNight.dream,
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Нихера это не сон. Это реально я. Длинный хвост за спиной, мягкий подбородок, тонкая шея... В башке всё ещё по инерции крутится: «я пришёл», «я посмотрел». Но глядя на это лицо, мужской род звучит как какая-то нелепая ошибка."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Если мне реально придётся жить в этом теле дальше, мне придётся переучиваться всему с нуля. Даже говорить о себе, чёрт возьми."
      },
      { type: "showPicture", src: "assets/pictures/bathroom_raised_hand.jpg" },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Взгляд сам сползает ниже — на грудь, плотно обтянутую рубашкой и жилетом. Щёки мгновенно снова вспыхивают."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Застываю перед зеркалом и реально не понимаю, куда деть руки. Скрестишь на груди — чувствуешь её мягкость и объём предплечьями ещё сильнее, аж в дрожь бросает от непривычки."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Опустишь вдоль тела — кажется, что она торчит вперёд и прямо бросается в глаза. Блять, как девушки вообще с этим каждый день ходят и не сходят с ума?"
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "В висках долбит, от перегрузки и стыда реально начинает плыть перед глазами. Надо отойти от зеркала и присесть хоть на минуту..."
      },
      { type: "showPicture", src: "assets/pictures/bathroom_sitting_down.jpg" },
      { type: "dialogue", speaker: "AndrewThought", text: "Нащупываю бортик ванны и плюхаюсь на него. Холодный, сука. Зато пол наконец перестаёт качаться." },
      { type: "showPicture", src: "assets/pictures/bathroom_knees_apart.jpg" },
      { type: "dialogue", speaker: "AndrewThought", text: "Кладу ладони на колени и по привычке широко разваливаю ноги. Секунду сижу так, тупо уставившись в плитку." },
      { type: "dialogue", speaker: "AndrewThought", text: "Погоди... а чё это у меня на коленях натянулось?.." },
      { type: "shake", intensity: 3, duration: 170 },
      { type: "dialogue", speaker: "Andrew", text: "Блять! Юбка!" },
      { type: "playSe", key: "cloth" },
      { type: "showPicture", src: "assets/pictures/bathroom_fixing_hem.jpg" },
      { type: "dialogue", speaker: "AndrewThought", text: "Резко захлопываю колени. Хватаю подол обеими руками и тяну вниз. От рывка чуть не съезжаю с бортика на пол." },
      { type: "showPicture", src: "assets/pictures/bathroom_tub_edge.jpg" },
      { type: "dialogue", speaker: "AndrewThought", text: "Уши горят огнём. Я тут один, дверь на замке, а первым делом всё равно дёрнулся проверить ручку. Пипец, докатился." },
      { type: "dialogue", speaker: "AndrewThought", text: "Разглаживаю складки на коленях. Потом ещё раз. Пальцы почему-то вообще не хотят отпускать ткань." },
      { type: "playSe", key: "door" },
      {
        type: "dialogue",
        speaker: "Ashley",
        text: "Тук-тук... Энди? Ты там не утонул в раковине? Уже пять минут ни звука."
      },
      { type: "fadeOut", duration: 250 },
      { type: "hidePicture" },
      { type: "setFlag", flag: "ashley_waiting_outside" },
      { type: "fadeIn", duration: 300 },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_Shame",
        rightFace: "Ashley_Tease",
        activeSide: "right",
        text: "Я всё ещё за дверью. Мне уже паниковать или ты там просто на себя любуешься?"
      },
      {
        type: "dialogue",
        speaker: "Andrew",
        leftFace: "Renee_Shame",
        rightFace: "Ashley_Tease",
        activeSide: "left",
        text: "Лейли, не заходи. Я… мне просто надо ещё пару минут прийти в себя."
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_Blush",
        rightFace: "Ashley_Worried",
        activeSide: "right",
        text: "Ладно, не лезу. Я тут, под дверью. Энди... у тебя голос дрожит."
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_Blush",
        rightFace: "Ashley_Sad",
        activeSide: "right",
        text: "Энди... скажи мне нормально, без выебонов. Ты вообще как? Я понимаю, что это полный пиздец, и ты на такое не подписывался."
      },
      {
        type: "dialogue",
        speaker: "Andrew",
        leftFace: "Renee_LookDown",
        rightFace: "Ashley_Sad",
        activeSide: "left",
        text: "Я... я просто не вывожу, Лейли. Тут всё чужое, блять. Этот писклявый голос, тонкие руки, волосы постоянно в рожу лезут, грудь мешается и давит..."
      },
      {
        type: "dialogue",
        speaker: "Andrew",
        leftFace: "Renee_LookDown",
        rightFace: "Ashley_Sad",
        activeSide: "left",
        text: "Я сейчас просто сел на край ванны — и забыл, что на мне юбка. Развалился как обычно. Мне стало так стыдно, что хоть сквозь пол провались, хотя я тут вообще один."
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_LookDown",
        rightFace: "Ashley_Default",
        activeSide: "right",
        text: "Энди, ну ты чего... Это просто привычка. Ты восемнадцать лет в штанах ходил, хер ли ты за полчаса перестроишься. Ничего позорного в этом нет."
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_Blush",
        rightFace: "Ashley_Default",
        activeSide: "right",
        text: "Ну вот ты и вышел. Иди сюда, придурок. Дай хоть обниму тебя нормально."
      },
      { type: "fadeOut", duration: 250 },
      { type: "showPicture", src: "assets/pictures/hall_ashley_hug.jpg" },
      { type: "fadeIn", duration: 350 },
      {"type": "playSe", "key": "cloth"},
      {"type": "dialogue", "speaker": "AndrewThought", "text": "Эшли налетает на меня и сжимает так крепко, что я отступаю на шаг. На секунду реально отпускает."},
      {"type": "showPicture", "src": "assets/pictures/hall_hug_pendant.jpg"},
      {"type": "dialogue", "speaker": "AndrewThought", "text": "И тут мы плотно прижимаемся грудью. Мамин кулон встаёт ребром ровно между нами."},
      {"type": "showPicture", "src": "assets/pictures/hall_hug_reaction.jpg"},
      {"type": "shake", "duration": 175, "intensity": 4},
      {"type": "dialogue", "speaker": "Andrew", "text": "Ай, блять!"},
      {"type": "dialogue", "speaker": "Ashley", "text": "Чё такое?"},
      {"type": "dialogue", "speaker": "Andrew", "text": "Мы… Мы обычно не так плотно обнимаемся, Лейли."},
      {"type": "dialogue", "speaker": "Ashley", "text": "Обычно я тебе носом в плечо утыкаюсь. А теперь мне в нос твоя бижутерия прилетела."},
      {"type": "dialogue", "speaker": "Andrew", "text": "Тогда, может, отпустишь уже?"},
      {"type": "showPicture", "src": "assets/pictures/hall_hug_release.jpg"},
      {"type": "dialogue", "speaker": "AndrewThought", "text": "Она сразу отступает. Я поправляю цепочку и делаю вид, что у меня не полыхают уши."},
      {"type": "dialogue", "speaker": "Ashley", "text": "Заметь, в этот раз я даже за локоть тебя не хватала."},
      {"type": "dialogue", "speaker": "Andrew", "text": "А вот сейчас как раз лучше бы за локоть."},
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_Awkward",
        rightFace: "Ashley_Default",
        activeSide: "right",
        text: "Ладно-ладно, всё, молчу. Извини. Хочешь побыть один... одна немного?"
      },
      {
        type: "dialogue",
        speaker: "Andrew",
        leftFace: "Renee_Awkward",
        rightFace: "Ashley_Default",
        activeSide: "left",
        text: "Да. Я пойду на кухню."
      },
      {
        type: "dialogue",
        speaker: "Ashley",
        leftFace: "Renee_Awkward",
        rightFace: "Ashley_Default",
        activeSide: "right",
        text: "Хорошо. Я пойду с тобой."
      },
      { type: "setFlag", flag: "done_bathroom_scene" },
      { type: "setFlag", flag: "ashley_waiting_outside" },
      { type: "fadeOut", duration: 400 },
      { type: "hidePicture" },
      { type: "fadeIn", duration: 400 }
    ]
  },
  bedroom_body_check: {
    id: "bedroom_body_check",
    steps: [
      { type: "fadeOut", duration: 350 },
      { type: "showPicture", src: "assets/pictures/bedroom_full_mirror.jpg" },
      { type: "fadeIn", duration: 450 },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "В спальне наконец-то тихо. Дверь закрыта, никто не пялится и не отпускает тупых шуточек. Можно выдохнуть и без паники разобрать, в чём я вообще застрял."
      },
      { type: "showPicture", src: "assets/pictures/bedroom_mirror_pose.jpg" },
      { type: "dialogue", speaker: "AndrewThought", text: "Отхожу от комода на два шага, чтобы видеть себя в полный рост. Выпрямляюсь, ставлю руку на бедро и чуть поворачиваю голову." },
      { type: "dialogue", speaker: "Andrew", text: "И нахрена я позирую? Тут даже камеры нет." },
      { type: "dialogue", speaker: "AndrewThought", text: "Убираю руку. Снова кладу на бедро. Ну хотя бы понятно, почему мама вечно так вставала на фотках — рука сама туда ложится." },
      { type: "showPicture", src: "assets/pictures/bedroom_mirror_lift.jpg" },
      { type: "playSe", key: "cloth" },
      { type: "dialogue", speaker: "AndrewThought", text: "Осторожно подвожу ладони под грудь поверх жилета и чуть приподнимаю. Смотрю в зеркало. Плечи сами собой опускаются." },
      { type: "dialogue", speaker: "AndrewThought", text: "Ага, так вот какого хрена у меня к вечеру спина заныла. А я весь день думал, что неудачно шлёпнулся в подвале." },
      { type: "showPicture", src: "assets/pictures/bedroom_mirror_side.jpg" },
      { type: "dialogue", speaker: "AndrewThought", text: "Опускаю руки и поворачиваюсь боком. Потом ещё чуть-чуть, разглядывая бёдра и задницу. Пояс сидит выше, чем я привык, а юбка сзади вообще кажется подозрительно короткой." },
      { type: "expand", fn: f => [{type:"dialogue",speaker:"AndrewThought",text:f.done_skirt_snag?"Так вот как я зацепился за ту сраную тумбу. Я ж был уверен, что между мной и углом ещё вагон места.":"Делаю шаг вбок — край юбки сразу цепляет ручку комода. Мда, углы теперь придётся обходить с запасом."}] },
      { type: "showPicture", src: "assets/pictures/bedroom_mirror_skirt.jpg" },
      { type: "playSe", key: "cloth" },
      { type: "dialogue", speaker: "AndrewThought", text: "Провожу ладонями по бокам юбки. Одна складка на бедре завернулась внутрь. Подцепляю её пальцем, расправляю и проверяю в зеркале, ровно ли висит подол." },
      { type: "dialogue", speaker: "Andrew", text: "Ну вот. Теперь ровно. Охуеть, чем я занимаюсь." },
      { type: "showPicture", src: "assets/pictures/bedroom_full_mirror.jpg" },
      { type: "dialogue", speaker: "AndrewThought", text: "Поднимаю глаза. Впервые за вечер успеваю подумать, что видок у меня убитый, ещё до того, как вспоминаю, чья это рожа." },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Осталось самое тупое — перестроить башку. Если мне реально жить в этом теле, нельзя каждый раз дёргаться от собственного голоса и путаться в каждом слове."
      },
      {
        type: "dialogue",
        speaker: "Andrew",
        leftFace: "Renee_Confused",
        rightFace: null,
        activeSide: "left",
        text: "Я... я сама со всем разберусь. Я просто дико устала."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Женский род звучит дико непривычно — внутри всё ещё скребётся старая мужская привычка. Но в этом мягком голосе слова ложатся на удивление ровно. От этого даже чуть отпускает."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Уже собираюсь отойти, когда в зеркале мелькает кулон. Стоп. Я помню эту цепочку."
      },
      { type: "setFlag", flag: "done_bedroom_check" },
      { type: "fadeOut", duration: 400 },
      { type: "hidePicture" },
      { type: "fadeIn", duration: 400 }
    ]
  },
  bedroom_sleep_ending: {
    id: "bedroom_sleep_ending",
    steps: [
      ...FirstNight.night,
      { type: "showPicture", src: "assets/pictures/bedroom_falling_asleep.jpg" },
      { type: "fadeIn", duration: 600 },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Аккуратно ложусь на кровать и натягиваю одеяло до самого подбородка. Даже лежать на боку теперь ощущается по-другому — тело мягче, плечи уже, и приходится искать нормальную позу."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Закрываю глаза. Завтра снова этот цирк: новые привычки, попытки не путаться в словах, не забывать про юбку и не краснеть от каждого шага."
      },
      {
        type: "dialogue",
        speaker: "AndrewThought",
        text: "Но хотя бы Эшли рядом. Пусть она и невыносимая язва, но она не свалила. Значит, как-нибудь выгребем."
      },
      {
        type: "dialogue",
        speaker: "Andrew",
        text: "Спокойной ночи... новая я."
      },
      { type: "fadeOut", duration: 900 },
      { type: "hidePicture" },
      { type: "endChapter", title: "Конец Главы 1", subtitle: "Продолжение следует..." }
    ]
  }
};
