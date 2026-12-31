window.MAPS_CONFIG = {
  basement: {
    id: "basement",
    bgm: "basement",
    bgs: "basementAmbient",
    name: "Подвал",
    image: "assets/map/house/basement.png",
    allowFollower: true,
    bounds: { x: 432, y: 215, w: 465, h: 165 },
    colliders: [
      [432, 315, 190, 62],
      [785, 290, 112, 85],
      [588, 215, 24, 65]
    ],
    portals: [
      {
        id: "basement_to_hall",
        arrivalEvent: "draft",
        x: 840,
        y: 210,
        w: 60,
        h: 58,
        targetMap: "hall",
        targetX: 678,
        targetY: 325,
        targetDir: "down",
        autoTrigger: true
      }
    ],
    npcs: [],
    triggers: [],
    objects: [
      {
        id: "basement_toolbox",
        x: 435,
        y: 310,
        w: 95,
        h: 65,
        icon: "eye",
        lines: [
          "Старые вещи и пыль. От одного взгляда на пол в подвале снова накатывает тошнота — всё ещё не верится, что ритуал закончился вот так.",
          "Надо подняться наверх и дойти до ванной."
        ]
      }
    ]
  },
  mainroom: {
    id: "mainroom",
    bgm: "house",
    bgs: "houseAmbient",
    name: "Гостиная",
    image: "assets/map/house/mainroom.png",
    allowFollower: true,
    bounds: { x: 488, y: 180, w: 365, h: 210 },
    colliders: [
      [488, 175, 92, 82],
      [488, 295, 92, 86],
      [584, 175, 82, 48],
      [668, 175, 165, 58],
      [675, 275, 44, 108],
      [775, 292, 58, 92]
    ],
    portals: [
      {
        id: "to_hall",
        x: 620,
        y: 382,
        w: 58,
        h: 36,
        targetMap: "hall",
        targetX: 590,
        targetY: 505,
        targetDir: "up",
        autoTrigger: true
      },
      {
        id: "to_kitchen_side",
        x: 830,
        y: 235,
        w: 36,
        h: 58,
        targetMap: "kitchen",
        targetX: 775,
        targetY: 270,
        targetDir: "left",
        autoTrigger: true
      }
    ],
    npcs: [],
    triggers: [],
    objects: [
      {
        id: "main_tv",
        x: 765,
        y: 290,
        w: 68,
        h: 88,
        icon: "eye",
        lines: [
          "Старый телевизор с тёмным экраном. В его мутном стекле мелькает чужой силуэт — мой силуэт.",
          "Лучше дойти до нормального зеркала в ванной."
        ]
      },
      {
        id: "main_fridge",
        x: 768,
        y: 175,
        w: 58,
        h: 64,
        icon: "eye",
        lines: [
          "Сейчас вообще не до еды. Внутри всё сжимается от одного вида этих тонких рук."
        ]
      }
    ]
  },
  hall: {
    id: "hall",
    bgm: "house",
    bgs: "houseAmbient",
    name: "Коридор",
    image: "assets/map/house/hall.png",
    allowFollower: true,
    bounds: { x: 438, y: 175, w: 465, h: 365 },
    colliders: [
      [438, 175, 62, 65],
      [608, 175, 58, 72],
      [666, 175, 190, 140],
      [636, 355, 74, 155],
      [485, 392, 82, 118],
      [730, 445, 122, 72],
      [438, 285, 52, 48]
    ],
    portals: [
      {
        id: "hall_to_mainroom",
        x: 572,
        y: 525,
        w: 48,
        h: 35,
        targetMap: "mainroom",
        targetX: 648,
        targetY: 362,
        targetDir: "up",
        autoTrigger: true
      },
      {
        id: "hall_to_outside",
        x: 525,
        y: 162,
        w: 62,
        h: 32,
        targetMap: "outside",
        targetX: 735,
        targetY: 360,
        targetDir: "down",
        autoTrigger: false
      },
      {
        id: "hall_to_kitchen",
        x: 428,
        y: 235,
        w: 32,
        h: 54,
        targetMap: "kitchen",
        targetX: 775,
        targetY: 270,
        targetDir: "left",
        autoTrigger: true
      },
      {
        id: "hall_to_bedroom",
        x: 428,
        y: 345,
        w: 32,
        h: 52,
        targetMap: "bedroom",
        targetX: 520,
        targetY: 295,
        targetDir: "right",
        autoTrigger: true
      },
      {
        id: "hall_to_toilet",
        x: 878,
        y: 370,
        w: 36,
        h: 58,
        targetMap: "toilet",
        targetX: 620,
        targetY: 265,
        targetDir: "right",
        autoTrigger: true
      },
      {
        id: "hall_to_basement",
        x: 650,
        y: 265,
        w: 58,
        h: 45,
        targetMap: "basement",
        targetX: 820,
        targetY: 265,
        targetDir: "left",
        autoTrigger: false
      }
    ],
    npcs: [],
    triggers: [
      {
        id: "skirt_snag_trigger",
        x: 440,
        y: 295,
        w: 185,
        h: 120,
        requireFlag: "private_done",
        requireNotFlag: "done_skirt_snag",
        setFlag: "done_skirt_snag",
        dialogueId: "skirt_snag_event"
      }
    ],
    objects: [
      {
        id: "coat_rack", x: 472, y: 166, w: 27, h: 60, icon: "eye",
        requireNotFlag: "checked_coats", cutsceneId: "coat_rack",
        fallbackLines: ["Пусть пока повисит здесь."]
      },
      {
        id: "hall_hand_mirror",
        x: 580,
        y: 170,
        w: 105,
        h: 110,
        icon: "eye",
        requireNotFlag: "checked_hand_mirror",
        dialogueId: "hall_hand_mirror_dialogue",
        fallbackLines: [
          "Маленькое ручное зеркало всё ещё лежит на тумбе. Второй раз смотреть в него прямо в коридоре не хочется."
        ]
      },
      {
        id: "hall_fireplace",
        x: 755,
        y: 275,
        w: 95,
        h: 65,
        icon: "eye",
        lines: [
          "Холодный пепел в камине. В этом доме всегда было неуютно, но сегодня всё ощущается совсем иначе."
        ]
      },
      {
        id: "hall_phone_table",
        x: 730,
        y: 440,
        w: 120,
        h: 72,
        icon: "eye",
        lines: [
          "Стопка старых счетов. На верхнем листке нарисована сердитая рожица. Почерк Эшли."
        ]
      }
    ]
  },
  kitchen: {
    id: "kitchen",
    bgm: "house",
    bgs: "houseAmbient",
    name: "Кухня",
    image: "assets/map/house/kitchen.png",
    allowFollower: true,
    bounds: { x: 520, y: 245, w: 285, h: 135 },
    colliders: [
      [578, 300, 128, 72]
    ],
    portals: [
      {
        id: "kitchen_to_hall",
        x: 792,
        y: 245,
        w: 32,
        h: 58,
        targetMap: "hall",
        targetX: 472,
        targetY: 262,
        targetDir: "right",
        autoTrigger: true
      }
    ],
    npcs: [],
    triggers: [],
    objects: [
      {
        id: "kitchen_counter",
        x: 530,
        y: 225,
        w: 175,
        h: 36,
        icon: "eye",
        lines: [
          "Раковина и столешница. Странно — раньше она казалась ниже. Я действительно стал заметно ниже ростом."
        ]
      }
    ]
  },
  toilet: {
    id: "toilet",
    bgm: "house",
    bgs: "houseAmbient",
    name: "Ванная",
    image: "assets/map/house/toilet.png",
    allowFollower: false,
    bounds: { x: 585, y: 225, w: 175, h: 110 },
    colliders: [
      [626, 200, 132, 34]
    ],
    portals: [
      {
        id: "toilet_to_hall",
        x: 576,
        y: 242,
        w: 30,
        h: 50,
        targetMap: "hall",
        targetX: 852,
        targetY: 396,
        targetDir: "left",
        autoTrigger: true
      }
    ],
    npcs: [
      {
        id: "npc_ashley_bathroom",
        character: "Ashley",
        x: 645,
        y: 295,
        dir: "up",
        requireFlag: "ashley_in_bathroom",
        dialogueId: "ashley_bathroom_after"
      }
    ],
    triggers: [],
    objects: [
      {
        id: "toilet_mirror",
        x: 635,
        y: 195,
        w: 105,
        h: 55,
        icon: "eye",
        requireNotFlag: "done_bathroom_scene",
        cutsceneId: "bathroom_mirror_scene",
        fallbackLines: [
          "Надо уйти в спальню и немного побыть наедине с собой."
        ]
      }
    ]
  },
  bedroom: {
    id: "bedroom",
    bgm: "house",
    bgs: "houseAmbient",
    name: "Спальня",
    image: "assets/map/house/bedroom.png",
    allowFollower: false,
    bounds: { x: 485, y: 235, w: 325, h: 105 },
    colliders: [
      [626, 215, 92, 82],
      [760, 220, 52, 115]
    ],
    portals: [
      {
        id: "bedroom_to_hall",
        x: 474,
        y: 270,
        w: 30,
        h: 55,
        targetMap: "hall",
        targetX: 472,
        targetY: 368,
        targetDir: "right",
        autoTrigger: true
      }
    ],
    npcs: [],
    triggers: [],
    objects: [
      {
        id: "bedroom_dresser",
        x: 525,
        y: 210,
        w: 96,
        h: 50,
        icon: "eye",
        requireNotFlag: "done_bedroom_check",
        cutsceneId: "bedroom_body_check",
        fallbackLines: [
          "Я уже достаточно насмотрелся... насмотрелась на себя сегодня. Пора лечь."
        ]
      },
      {
        id: "bedroom_bed",
        x: 626,
        y: 215,
        w: 92,
        h: 82,
        icon: "eye",
        requireFlag: "done_bedroom_check",
        cutsceneId: "bedroom_sleep_ending",
        lockedLines: [
          "Сначала стоит спокойно осмотреться у комода и хотя бы немного привыкнуть к этому телу."
        ]
      }
    ]
  },
  outside: {
    id: "outside",
    bgm: "outside",
    bgs: "outsideAmbient",
    name: "Улица",
    image: "assets/map/house/outside.png",
    allowFollower: true,
    bounds: { x: 345, y: 315, w: 655, h: 112 },
    colliders: [
      [345, 315, 360, 42]
    ],
    portals: [
      {
        id: "outside_to_hall",
        x: 710,
        y: 300,
        w: 62,
        h: 45,
        targetMap: "hall",
        targetX: 555,
        targetY: 205,
        targetDir: "down",
        autoTrigger: false
      }
    ],
    npcs: [],
    triggers: [],
    objects: [
      {
        id: "outside_garden",
        x: 850,
        y: 315,
        w: 120,
        h: 60,
        icon: "eye",
        lines: [
          "Прохладный ветер сразу забирается под юбку. Мгновенно становится не по себе — надо вернуться в дом."
        ]
      }
    ]
  }
};
