/*
  Game suggestions for Save Point.

  To add a game, copy one entry and fill in every field.
  - moods:     any of the ids in MOODS below
  - session:   "bite"  (good in 15–30 minute sessions)
               "short" (finishable in an afternoon or two, roughly under 5 hours)
               "long"  (a longer or open-ended commitment)
  - intensity: "gentle" | "moderate" | "heavy"   (emotional weight, not difficulty)
  - notes:     content notes. Be specific and kind. Use [] if there are none worth flagging.
  - art:       optional. Official artwork URL from the game's store or publisher
               (e.g. a Steam header image, 460x215, or a Nintendo store image).
               Leave it out and the card shows a generated tile instead.
  - artPosition: optional CSS object-position if the default center crop cuts off
               something important, e.g. "center top".

  Please describe games honestly and from your own play; don't copy store-page text.
*/

window.MOODS = [
  { id: "unwind",  label: "I need to unwind",              emoji: "🌙" },
  { id: "lonely",  label: "I feel lonely",                  emoji: "🫂" },
  { id: "process", label: "I'm carrying something heavy",   emoji: "🪨" },
  { id: "focus",   label: "My brain won't settle",          emoji: "🌀" },
  { id: "win",     label: "I need a small win",             emoji: "⭐" },
  { id: "create",  label: "I want to make something",       emoji: "🎨" },
  { id: "move",    label: "I want to move my body",         emoji: "🏃" }
];

window.GAMES = [
  {
    title: "A Short Hike",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1055540/header.jpg",
    year: 2019,
    platforms: "PC, Switch, PlayStation, Xbox",
    moods: ["unwind", "win"],
    session: "short",
    intensity: "gentle",
    why: "A small island, a mountain to climb, and no pressure to climb it fast. Every detour pays off with a kind conversation or a tiny discovery.",
    notes: []
  },
  {
    title: "Celeste",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg",
    year: 2018,
    platforms: "PC, Switch, PlayStation, Xbox",
    moods: ["process", "win"],
    session: "long",
    intensity: "moderate",
    why: "A hard platformer about climbing a mountain while living with anxiety and self-doubt. Assist Mode lets you slow the game down or skip the hardest parts, and the game says plainly that's okay.",
    notes: ["Panic attack depiction", "Harsh inner voice / self-criticism", "Challenging gameplay (adjustable)"]
  },
  {
    title: "Spiritfarer",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/972660/header.jpg",
    year: 2020,
    platforms: "PC, Switch, PlayStation, Xbox",
    moods: ["process", "unwind"],
    session: "long",
    intensity: "heavy",
    why: "You run a boat that carries spirits to the afterlife. Cooking, fishing and building for them is cozy; saying goodbye to each one is not. A gentle way into thinking about loss.",
    notes: ["Death and dying", "Terminal illness", "Grief"]
  },
  {
    title: "Gris",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/683320/header.jpg",
    year: 2018,
    platforms: "PC, Switch, PlayStation, Xbox, mobile",
    moods: ["process", "unwind"],
    session: "short",
    intensity: "moderate",
    why: "A wordless, watercolor journey through grief. There's no way to fail, so you can let the music and color carry you.",
    notes: ["Grief and loss"]
  },
  {
    title: "Hellblade: Senua's Sacrifice",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/414340/header.jpg",
    year: 2017,
    platforms: "PC, PlayStation, Xbox, Switch",
    moods: ["process"],
    session: "short",
    intensity: "heavy",
    why: "Made in consultation with mental health experts and people with lived experience of psychosis. Best with headphones. Powerful, but not a relaxing play.",
    notes: ["Psychosis and hearing voices", "Graphic violence", "Trauma", "Death"]
  },
  {
    title: "Night in the Woods",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/481510/header.jpg",
    year: 2017,
    platforms: "PC, Switch, PlayStation, Xbox",
    moods: ["process", "lonely"],
    session: "long",
    intensity: "heavy",
    why: "A college dropout comes home to a small town where things have changed. Funny and sharp, and honest about depression, dissociation and feeling stuck.",
    notes: ["Depression", "Dissociation", "Violence", "Economic hardship"]
  },
  {
    title: "Stardew Valley",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg",
    year: 2016,
    platforms: "PC, Switch, PlayStation, Xbox, mobile",
    moods: ["unwind", "win", "lonely"],
    session: "bite",
    intensity: "gentle",
    why: "Plant, harvest, repeat. Each in-game day is short, so it's easy to stop. Co-op lets you farm with friends.",
    notes: ["One optional character arc touches on depression, alcohol use and suicidal thoughts"]
  },
  {
    title: "Unpacking",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1135690/header.jpg",
    year: 2021,
    platforms: "PC, Switch, PlayStation, Xbox, mobile",
    moods: ["unwind", "create", "win"],
    session: "short",
    intensity: "gentle",
    why: "Unpack boxes, find each thing a home, and piece together a life from the objects in it. Tidy and quietly moving.",
    notes: ["Implied end of a relationship"]
  },
  {
    title: "Kind Words (lo fi chill beats to write to)",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1070710/header.jpg",
    year: 2019,
    platforms: "PC",
    moods: ["lonely"],
    session: "bite",
    intensity: "moderate",
    why: "Write anonymous letters about what's on your mind and get kind replies from strangers, or write some yourself. Feeling helpful helps too.",
    notes: ["Other players' letters may describe hard experiences", "Player-written content"]
  },
  {
    title: "Chicory: A Colorful Tale",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1123450/header.jpg",
    year: 2021,
    platforms: "PC, Switch, PlayStation",
    moods: ["create", "process"],
    session: "long",
    intensity: "moderate",
    why: "Paint a colorless world back to life. Underneath is a story about impostor syndrome, creative burnout and depression that many players found validating.",
    notes: ["Depression", "Self-doubt", "Some tense boss fights"]
  },
  {
    title: "Before Your Eyes",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1082430/header.jpg",
    year: 2021,
    platforms: "PC (needs a webcam) and more",
    moods: ["process"],
    session: "short",
    intensity: "heavy",
    why: "A life story you move through by blinking (via webcam). About two hours long, and many players need a moment afterward.",
    notes: ["Childhood illness", "Death", "Grief", "Family conflict"]
  },
  {
    title: "Journey",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/638230/header.jpg",
    year: 2012,
    platforms: "PC, PlayStation, mobile",
    moods: ["lonely", "unwind"],
    session: "short",
    intensity: "gentle",
    why: "Cross a desert toward a distant mountain. You may meet an anonymous stranger online who can't talk to you, only chirp. It's surprising how much company that is.",
    notes: []
  },
  {
    title: "Tetris Effect: Connected",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1003590/11d98bbb08ca8e16d015ae4a40b60920ae8dbe36/header.jpg",
    year: 2020,
    platforms: "PC, Switch, PlayStation, Xbox, VR",
    moods: ["focus", "unwind"],
    session: "bite",
    intensity: "gentle",
    why: "Tetris, but the music and visuals react to how you play. Includes relaxed modes for when you want flow without stress.",
    notes: ["Bright, flashing visual effects"]
  },
  {
    title: "Alto's Odyssey",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2837600/ss_a48635656dc7e04bb4d732ba26e6c94409237878.600x338.jpg",
    year: 2018,
    platforms: "Mobile, PC, Switch, PlayStation, Xbox",
    moods: ["focus", "unwind"],
    session: "bite",
    intensity: "gentle",
    why: "Endless sandboarding over dunes. Zen Mode has no score and no game over: just the slope and the music.",
    notes: []
  },
  {
    title: "Dorfromantik",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1455840/header.jpg",
    year: 2022,
    platforms: "PC, Switch and more",
    moods: ["focus", "unwind", "create"],
    session: "bite",
    intensity: "gentle",
    why: "Place hex tiles to grow a peaceful landscape of forests, fields and rivers. A creative mode removes the score entirely.",
    notes: []
  },
  {
    title: "Mini Motorways",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1127500/cb2bf5e828d15bf9c2fc46effd248badfccb3df2/header.jpg",
    year: 2021,
    platforms: "PC, Switch, mobile",
    moods: ["focus"],
    session: "bite",
    intensity: "gentle",
    why: "Draw roads for a growing city. Simple rules, absorbing puzzles, and each run lasts about as long as a coffee break.",
    notes: ["Can get hectic near the end of a run"]
  },
  {
    title: "Sea of Solitude",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1225590/header.jpg",
    year: 2019,
    platforms: "PC, Switch, PlayStation, Xbox",
    moods: ["process", "lonely"],
    session: "short",
    intensity: "heavy",
    why: "A young woman whose loneliness has turned her into a monster sails a flooded city. About family, being unseen and asking for help.",
    notes: ["Loneliness and depression", "Bullying", "Family conflict"]
  },
  {
    title: "Animal Crossing: New Horizons",
    art: "https://assets.nintendo.com/image/upload/c_fill,w_920/q_auto/f_auto/store/software/switch/70010000027619/9989957eae3a6b545194c42fec2071675c34aadacd65e6b33fdfe7b3b6a86c3a",
    year: 2020,
    platforms: "Switch",
    moods: ["unwind", "create", "lonely"],
    session: "bite",
    intensity: "gentle",
    why: "Build an island at your own pace. Real-time days mean there's always a reason to check in briefly, and friends can visit.",
    notes: []
  },
  {
    title: "Psychonauts 2",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/607080/header.jpg",
    year: 2021,
    platforms: "PC, PlayStation, Xbox",
    moods: ["process", "win"],
    session: "long",
    intensity: "moderate",
    why: "A platformer set inside people's minds. Goofy and warm, and treats anxiety, addiction and trauma with real care.",
    notes: ["Addiction", "Trauma and PTSD", "Cartoon combat"]
  },
  {
    title: "Minecraft",
    art: "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/key-art/About-Minecraft_Featured-Image-0_570x321.jpg",
    artPosition: "center top",
    year: 2011,
    platforms: "PC, Switch, PlayStation, Xbox, mobile",
    moods: ["create", "unwind", "lonely"],
    session: "bite",
    intensity: "gentle",
    why: "Creative mode on Peaceful difficulty is pure building with nothing chasing you. Great to play quietly alongside friends.",
    notes: ["Online servers vary; pick a moderated one or play with people you know"]
  },
  {
    title: "Venba",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1491670/header.jpg",
    year: 2023,
    platforms: "PC, Switch, PlayStation, Xbox",
    moods: ["process", "unwind"],
    session: "short",
    intensity: "moderate",
    why: "Cook South Indian recipes from a damaged family cookbook and follow an immigrant family over the years. Short, warm and bittersweet.",
    notes: ["Racism", "Family conflict", "Loss"]
  },
  {
    title: "Ring Fit Adventure",
    art: "https://assets.nintendo.com/image/upload/c_fill,w_920/q_auto/f_auto/ncom/en_US/products/games/switch/ring-fit-adventure/110583-switch-ring-fit-adventure-ss-1-1280x720",
    artPosition: "center top",
    year: 2019,
    platforms: "Switch",
    moods: ["move", "win"],
    session: "bite",
    intensity: "gentle",
    why: "An adventure game where squats and ring squeezes are your attacks. Adjustable difficulty, and it checks in on you to take breaks and drink water.",
    notes: ["Physical exercise: start easy and go at your own pace"]
  },
  {
    title: "Beat Saber",
    art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620980/3067664ee110fed550f5c3a1b74340cabd7d53f0/header.jpg",
    year: 2019,
    platforms: "VR (Quest, PC VR, PlayStation VR/VR2)",
    moods: ["move", "focus", "win"],
    session: "bite",
    intensity: "gentle",
    why: "Slice blocks to the beat. Five minutes and your heart rate is up and your head is clearer.",
    notes: ["Physical exercise", "Bright, fast visuals"]
  }
];
