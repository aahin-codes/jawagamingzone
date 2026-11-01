export type Console = 'PS2' | 'PS4' | 'PS5' | 'Racing Sim';
export type Category = 'action' | 'sports' | 'racing' | 'fighting' | 'adventure' | 'compilation';

export type Game = {
  id: string;            // unique, e.g. 'god-of-war-ragnarok'
  title: string;
  console: Console[];    // a game can be on more than one console
  category: Category;
  players: number;       // max players: 1, 2, 4
  thumbnail: string;
};


export const ps2GameLists = [ {
    "console":"PS2",
    "title":"25 to Life",
    "category":"action",
    "players":2,
    "thumbnail":"/games/ps2/25-to-life-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Alone in the Dark",
    "category":"adventure",
    "players":1,
    "thumbnail":"/games/ps2/alone-in-the-dark-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Altered Beast",
    "category":"action",
    "players":1,
    "thumbnail":"/games/ps2/altered-beast-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Asterix & Obelix: Kick Buttix",
    "category":"action",
    "players":2,
    "thumbnail":"/games/ps2/asterix-and-obelix-kick-buttix-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Astro Boy",
    "category":"action",
    "players":1,
    "thumbnail":"/games/ps2/astro-boy-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Avatar: The Last Airbender",
    "category":"adventure",
    "players":1,
    "thumbnail":"/games/ps2/avatar-the-last-airbender-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Batman Begins",
    "category":"action",
    "players":1,
    "thumbnail":"/games/ps2/batman-begins-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Batman: Vengeance",
    "category":"action",
    "players":1,
    "thumbnail":"/games/ps2/batman-vengeance-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Ben 10: Alien Force",
    "category":"action",
    "players":2,
    "thumbnail":"/games/ps2/ben-10-alien-force-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Ben 10: Protector of Earth",
    "category":"action",
    "players":1,
    "thumbnail":"/games/ps2/ben-10-protector-of-earth-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Black",
    "category":"action",
    "players":1,
    "thumbnail":"/games/ps2/black-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Brian Lara International Cricket 2007",
    "category":"sports",
    "players":2,
    "thumbnail":"/games/ps2/brian-lara-international-cricket-2007-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Bully",
    "category":"adventure",
    "players":1,
    "thumbnail":"/games/ps2/bully-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Burnout 3: Takedown",
    "category":"racing",
    "players":2,
    "thumbnail":"/games/ps2/burnout-3-takedown-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Burnout Revenge",
    "category":"racing",
    "players":2,
    "thumbnail":"/games/ps2/burnout-revenge-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Cart Kings",
    "category":"racing",
    "players":2,
    "thumbnail":"/games/ps2/cart-kings-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Crash Nitro Kart",
    "category":"racing",
    "players":4,
    "thumbnail":"/games/ps2/crash-nitro-kart-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Crash of the Titans",
    "category":"action",
    "players":2,
    "thumbnail":"/games/ps2/crash-of-the-titans-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"Delta Force: Black Hawk Down",
    "category":"action",
    "players":1,
    "thumbnail":"/games/ps2/delta-force-black-hawk-down-ps2.webp"
  },
  {
    "console":"PS2",
    "title":"WWE SmackDown! Here Comes the Pain",
    "category":"fighting",
    "players":4,
    "thumbnail":"/games/ps2/wwe-smackdown-here-comes-the-pain-ps2.webp"
  },
];

export const ps4GameLists = [ {
    "console":"PS4",
    "title":"A Way Out",
    "category":"adventure",
    "players":2,
    "thumbnail":"/games/ps4/a-way-out-ps4.webp"
  },
  {
    "console":"PS4",
    "title":"Alan Wake: Remastered",
    "category":"compilation",
    "players":1,
    "thumbnail":"/games/ps4/alan-wake-remastered-ps4.webp"
  },
  {
    "console":"PS4",
    "title":"Driveclub",
    "category":"racing",
    "players":1,
    "thumbnail":"/games/ps4/driveclub-ps4.webp"
  },
  {
    "console":"PS4",
    "title":"FC 24",
    "category":"sports",
    "players":1,
    "thumbnail":"/games/ps4/fc-24-ps4.webp"
  },
];

export const ps5GameLists = [ {
    "console":"PS5",
    "title":"Astro Bot",
    "category":"action",
    "players":1,
    "thumbnail":"/games/ps5/astro-bot-ps5.webp"
  },
  {
    "console":"PS5",
    "title":"God of War: Ragnarök",
    "category":"action",
    "players":1,
    "thumbnail":"/games/ps5/god-of-war-ragnarok-ps5.webp"

  },
  {
    "console":"PS5",
    "title":"Resident Evil 4",
    "category":"action",
    "players":1,
    "thumbnail":"/games/ps5/resident-evil-4-ps5.webp"

  },
  {
    "console":"PS5",
    "title":"Ghost of Tsushima: Director's Cut",
    "category":"action",
    "players":1,
    "thumbnail":"/games/ps5/ghost-of-tsushima-directors-cut-ps5.webp"

  },
  {
    "console":"PS5",
    "title":"It Takes Two",
    "category":"action",
    "players":2,
    "thumbnail":"/games/ps5/it-takes-two-ps5.webp"

  },

];

