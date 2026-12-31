window.DIALOGUES_CONFIG = {
  hall_hand_mirror_dialogue: {
    nodes: [
      {
        speaker: "AndrewThought",
        leftFace: "Renee_Mirror",
        rightFace: null,
        activeSide: "left",
        text: "На тумбе валяется маленькое ручное зеркало. Машинально хватаю его и подношу к лицу...",
        setFlag: "checked_hand_mirror"
      },
      {
        speaker: "Andrew",
        leftFace: "Renee_Mirror",
        rightFace: null,
        activeSide: "left",
        text: "...Блять. Даже в мелкой стекляшке смотреть на эту рожу невыносимо стрёмно. Мои глаза — и абсолютно чужое женское лицо."
      },
      {
        speaker: "Ashley",
        leftFace: "Renee_Mirror",
        rightFace: "Ashley_Tease",
        activeSide: "right",
        text: "Невтерпёж на себя полюбоваться? Пошли уже в ванную, там хоть зеркало нормальное, а не эта карманная хрень."
      },
      {
        speaker: "Andrew",
        leftFace: "Renee_Nervous",
        rightFace: "Ashley_Tease",
        activeSide: "left",
        text: "Я просто проверил... Ладно, идём."
      }
    ]
  },
  skirt_snag_event: {
    nodes: [
      {
        speaker: "AndrewThought",
        leftFace: "Renee_SkirtSnag",
        rightFace: null,
        activeSide: "left",
        text: "Ой, сука! Чё за... Край юбки намертво зацепился за острый угол тумбочки и резко дёрнул меня назад!"
      },
      {
        speaker: "Andrew",
        leftFace: "Renee_SnagLook",
        rightFace: null,
        activeSide: "left",
        text: "Да ёб твою мать! Отцепись... Если я ещё и порву её прямо посреди коридора, Лейли меня до конца жизни засмеёт!"
      },
      {
        speaker: "AndrewThought",
        leftFace: "Renee_SnagTug",
        rightFace: null,
        activeSide: "left",
        text: "Наклоняюсь, красный до самых ушей, и трясущимися пальцами кое-как снимаю ткань с угла. Сраная юбка... Как бабы в этом вообще живут, не цепляя каждый угол?"
      },
      {
        speaker: "Andrew",
        leftFace: "Renee_Relieved",
        rightFace: null,
        activeSide: "left",
        text: "Фух... Вроде цела. Нахер, буду обходить эту мебель за километр."
      }
    ]
  },
  ashley_bathroom_after: {
    nodes: [
      {
        speaker: "Ashley",
        leftFace: "Renee_Awkward",
        rightFace: "Ashley_Default",
        activeSide: "right",
        text: "Вали уже в спальню, Энди. Побудь один... одна немного, я тебя не трогаю."
      }
    ]
  }
};
