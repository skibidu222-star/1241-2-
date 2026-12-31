window.SYSTEM_CONFIG = {
  gameTitle: "The Coffin of Andy and Leyley",
  dlcSubtitle: "DLC: Новая оболочка",
  version: "v1.5.0",
  width: 1296,
  height: 720,
  startMap: "basement",
  startX: 640,
  startY: 300,
  startDir: "down",
  startCharacter: "Renee",
  saveKeyPrefix: "tcoaal_dlc_save_",
  settingsKey: "tcoaal_dlc_settings",
  saveSlots: 5,
  assets: {
    dialogueBox: "assets/System/dialogue_box.png",
    windowSkin: "assets/System/window_skin.png",
    balloons: "assets/System/emotes.png",
    shadow: "assets/System/character_shadow.png",
    loading: "assets/System/loading.png",
    icons: {
      newGame: "assets/System/new_game.png",
      continueGame: "assets/System/continue.png",
      options: "assets/System/options.png",
      credits: "assets/System/credits.png",
      quit: "assets/System/quit.png",
      interact: "assets/System/interact.png",
      talk: "assets/System/talk.png"
    }
  },
  speakers: {
    Ashley: { name: "Эшли", color: "#ff72b6", pitch: 520 },
    Andrew: { name: "Эндрю", color: "#8ee68e", pitch: 440 },
    AndrewThought: { name: "Эндрю (мысли)", color: "#c8e6c9", pitch: 350, thought: true },
    Renee: { name: "Рене", color: "#8ee68e", pitch: 430 },
    ReneeSpirit: { name: "???", color: "#b794f4", pitch: 260 },
    Narrator: { name: "", color: "#ece6d6", pitch: 300, thought: true }
  },
  defaultSettings: {
    textSpeed: 32,
    volume: 0.55,
    bgmVolume: 0.4,
    debugHitboxes: false
  }
};
