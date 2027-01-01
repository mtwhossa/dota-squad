// Dota Squad inhouse games.
// matches: lobby match IDs that OpenDota can load by itself.
// manual: games typed in from the end-of-game scoreboard (for lobbies Valve doesn't share).
//   hero = OpenDota hero id, radiant = true/false, steamId for squad members, name for guests.
window.INHOUSE = {
  matches: [],
  manual: [
    { id: "9186233589", date: "2027-01-01", order: 5, radiantWin: false, score: [37, 38], players: [
      { steamId: "76561198037061955", radiant: true, hero: 67, k: 9, d: 7, a: 22, nw: 23043 }, // hossa · Spectre
      { steamId: "76561198046928219", radiant: true, hero: 15, k: 11, d: 4, a: 15, nw: 23752 }, // Riemenmann · Razor
      { steamId: "76561198086357851", radiant: true, hero: 26, k: 6, d: 7, a: 21, nw: 9604 }, // gille · Lion
      { steamId: "76561198056782992", radiant: true, hero: 5, k: 2, d: 12, a: 20, nw: 8202 }, // FaBro · Crystal Maiden
      { steamId: "76561198057142131", radiant: true, hero: 104, k: 9, d: 8, a: 18, nw: 19304 }, // bryng.benni · Legion Commander
      { steamId: "76561198009073632", radiant: false, hero: 32, k: 16, d: 6, a: 11, nw: 32576 }, // ShizzleMaNizzle · Riki
      { steamId: "76561197987707362", radiant: false, hero: 74, k: 6, d: 6, a: 25, nw: 20529 }, // aleX300 · Invoker
      { steamId: "76561197960276285", radiant: false, hero: 54, k: 5, d: 7, a: 17, nw: 21475 }, // sonny · Lifestealer
      { steamId: "76561198059352794", radiant: false, hero: 30, k: 5, d: 10, a: 25, nw: 13429 }, // SirDuncan · Witch Doctor
      { steamId: "76561197960324539", radiant: false, hero: 135, k: 6, d: 8, a: 17, nw: 22372 }, // sw1ft · Dawnbreaker
    ] },
    { id: "9186128098", date: "2027-01-01", order: 4, radiantWin: false, score: [32, 42], players: [
      { steamId: "76561198037061955", radiant: true, hero: 76, k: 7, d: 8, a: 9, nw: 19748 }, // hossa · Outworld Destroyer
      { steamId: "76561198046928219", radiant: true, hero: 28, k: 7, d: 9, a: 7, nw: 16546 }, // Riemenmann · Slardar
      { steamId: "76561198056782992", radiant: true, hero: 5, k: 1, d: 12, a: 16, nw: 6513 }, // FaBro · Crystal Maiden
      { steamId: "76561198086357851", radiant: true, hero: 27, k: 2, d: 8, a: 21, nw: 8160 }, // gille · Shadow Shaman
      { steamId: "76561198057142131", radiant: true, hero: 63, k: 14, d: 5, a: 7, nw: 23236 }, // bryng.benni · Weaver
      { steamId: "76561197960276285", radiant: false, hero: 54, k: 8, d: 2, a: 18, nw: 26130 }, // sonny · Lifestealer
      { steamId: "76561197987707362", radiant: false, hero: 74, k: 10, d: 9, a: 18, nw: 19678 }, // aleX300 · Invoker
      { steamId: "76561197960324539", radiant: false, hero: 29, k: 5, d: 6, a: 21, nw: 18420 }, // sw1ft · Tidehunter
      { steamId: "76561198059352794", radiant: false, hero: 68, k: 5, d: 8, a: 23, nw: 13849 }, // SirDuncan · Ancient Apparition
      { steamId: "76561198009073632", radiant: false, hero: 32, k: 14, d: 7, a: 20, nw: 25390 }, // ShizzleMaNizzle · Riki
    ] },
    { id: "9186031545", date: "2027-01-01", order: 3, radiantWin: true, score: [42, 17], players: [
      { steamId: "76561198037061955", radiant: true, hero: 4, k: 17, d: 4, a: 14, nw: 22024 }, // hossa · Bloodseeker
      { steamId: "76561197960276285", radiant: true, hero: 42, k: 3, d: 2, a: 34, nw: 21544 }, // sonny · Wraith King
      { steamId: "76561198009073632", radiant: true, hero: 102, k: 7, d: 5, a: 20, nw: 19628 }, // ShizzleMaNizzle · Abaddon
      { steamId: "76561198056782992", radiant: true, hero: 30, k: 8, d: 4, a: 26, nw: 12383 }, // FaBro · Witch Doctor
      { steamId: "76561198057142131", radiant: true, hero: 123, k: 7, d: 2, a: 24, nw: 13704 }, // bryng.benni · Hoodwink
      { steamId: "76561197987707362", radiant: false, hero: 19, k: 6, d: 6, a: 8, nw: 15757 }, // aleX300 · Tiny
      { steamId: "76561198046928219", radiant: false, hero: 15, k: 3, d: 9, a: 5, nw: 12812 }, // Riemenmann · Razor
      { steamId: "76561198059352794", radiant: false, hero: 40, k: 3, d: 7, a: 10, nw: 9541 }, // SirDuncan · Venomancer
      { steamId: "76561198050765262", radiant: false, hero: 137, k: 1, d: 13, a: 10, nw: 8186 }, // GORILLA · Primal Beast
      { steamId: "76561198086357851", radiant: false, hero: 86, k: 4, d: 7, a: 9, nw: 6392 }, // gille · Rubick
    ] },
    { id: "9185923790", date: "2027-01-01", order: 2, radiantWin: true, score: [47, 24], players: [
      { steamId: "76561198037061955", radiant: true, hero: 32, k: 23, d: 5, a: 14, nw: 26033 }, // hossa · Riki
      { steamId: "76561198009073632", radiant: true, hero: 67, k: 10, d: 5, a: 16, nw: 25430 }, // ShizzleMaNizzle · Spectre
      { steamId: "76561197960276285", radiant: true, hero: 2, k: 4, d: 4, a: 22, nw: 18925 }, // sonny · Axe
      { steamId: "76561198056782992", radiant: true, hero: 31, k: 8, d: 7, a: 22, nw: 11062 }, // FaBro · Lich
      { steamId: "76561198057142131", radiant: true, hero: 123, k: 2, d: 3, a: 31, nw: 14000 }, // bryng.benni · Hoodwink
      { steamId: "76561198046928219", radiant: false, hero: 56, k: 11, d: 7, a: 6, nw: 21910 }, // Riemenmann · Clinkz
      { steamId: "76561197987707362", radiant: false, hero: 114, k: 4, d: 8, a: 11, nw: 18586 }, // aleX300 · Monkey King
      { steamId: "76561198050765262", radiant: false, hero: 57, k: 4, d: 12, a: 12, nw: 12078 }, // GORILLA · Omniknight
      { steamId: "76561198059352794", radiant: false, hero: 20, k: 0, d: 13, a: 15, nw: 9118 }, // SirDuncan · Vengeful Spirit
      { steamId: "76561198086357851", radiant: false, hero: 86, k: 3, d: 8, a: 16, nw: 8842 }, // gille · Rubick
    ] },
    { id: "9185858444", date: "2027-01-01", order: 1, radiantWin: true, score: [28, 9], players: [
      { steamId: "76561198037061955", radiant: true, hero: 14, k: 9, d: 3, a: 13, nw: 9668 }, // hossa · Pudge
      { steamId: "76561198046928219", radiant: true, hero: 63, k: 1, d: 2, a: 5, nw: 8423 }, // Riemenmann · Weaver
      { steamId: "76561198009073632", radiant: true, hero: 50, k: 6, d: 1, a: 16, nw: 7011 }, // ShizzleMaNizzle · Dazzle
      { steamId: "76561197960276285", radiant: true, hero: 15, k: 9, d: 1, a: 5, nw: 10348 }, // sonny · Razor
      { steamId: "76561198050765262", radiant: true, hero: 37, k: 3, d: 2, a: 9, nw: 4596 }, // GORILLA · Warlock
      { steamId: "76561197987707362", radiant: false, hero: 69, k: 3, d: 4, a: 2, nw: 7400 }, // aleX300 · Doom
      { steamId: "76561198086357851", radiant: false, hero: 53, k: 2, d: 4, a: 4, nw: 3996 }, // gille · Nature's Prophet
      { steamId: "76561197972249658", radiant: false, hero: 16, k: 2, d: 3, a: 0, nw: 7586 }, // rub1kon · Sand King
      { steamId: "76561198056782992", radiant: false, hero: 30, k: 1, d: 10, a: 3, nw: 3542 }, // FaBro · Witch Doctor
      { steamId: "76561198057142131", radiant: false, hero: 8, k: 1, d: 7, a: 4, nw: 7544 }, // bryng.benni · Juggernaut
    ] },
    { id: "9171393999", date: "2026-12-26", order: 3, radiantWin: false, score: [27, 44], players: [
      { steamId: "76561197972249658", radiant: true, hero: 42, k: 5, d: 5, a: 13, nw: 21276 }, // rub1kon · Wraith King
      { steamId: "76561198059352794", radiant: true, hero: 26, k: 5, d: 11, a: 13, nw: 7194 }, // SirDuncan · Lion
      { steamId: "76561198057142131", radiant: true, hero: 150, k: 7, d: 10, a: 12, nw: 7420 }, // bryng.benni · Bex & Bogg
      { steamId: "76561197987707362", radiant: true, hero: 4, k: 7, d: 8, a: 11, nw: 16800 }, // aleX300 · Bloodseeker
      { steamId: "76561197960276285", radiant: true, hero: 2, k: 3, d: 10, a: 10, nw: 11781 }, // sonny · Axe
      { steamId: "76561198037061955", radiant: false, hero: 32, k: 7, d: 8, a: 20, nw: 17567 }, // hossa · Riki
      { steamId: "76561198009073632", radiant: false, hero: 57, k: 8, d: 6, a: 20, nw: 19663 }, // ShizzleMaNizzle · Omniknight
      { steamId: "76561198086357851", radiant: false, hero: 20, k: 6, d: 4, a: 17, nw: 10859 }, // gille · Vengeful Spirit
      { steamId: "76561198056782992", radiant: false, hero: 30, k: 10, d: 4, a: 27, nw: 12785 }, // FaBro · Witch Doctor
      { steamId: "76561198046928219", radiant: false, hero: 15, k: 13, d: 5, a: 23, nw: 23576 }, // Riemenmann · Razor
    ] },
    { id: "9171198228", date: "2026-12-26", order: 1, radiantWin: false, score: [24, 51], players: [
      { steamId: "76561198037061955", radiant: true, hero: 54, k: 2, d: 7, a: 14, nw: 20793 }, // hossa · Lifestealer
      { steamId: "76561198046928219", radiant: true, hero: 56, k: 9, d: 8, a: 7, nw: 25078 }, // Riemenmann · Clinkz
      { steamId: "76561198009073632", radiant: true, hero: 57, k: 6, d: 9, a: 10, nw: 17328 }, // ShizzleMaNizzle · Omniknight
      { steamId: "76561198056782992", radiant: true, hero: 30, k: 4, d: 14, a: 11, nw: 8286 }, // FaBro · Witch Doctor
      { steamId: "76561198086357851", radiant: true, hero: 86, k: 3, d: 13, a: 13, nw: 9729 }, // gille · Rubick
      { steamId: "76561197987707362", radiant: false, hero: 32, k: 17, d: 8, a: 22, nw: 23083 }, // aleX300 · Riki
      { steamId: "76561197960276285", radiant: false, hero: 2, k: 14, d: 4, a: 20, nw: 22206 }, // sonny · Axe
      { steamId: "76561198057142131", radiant: false, hero: 123, k: 3, d: 1, a: 35, nw: 16065 }, // bryng.benni · Hoodwink
      { steamId: "76561198059352794", radiant: false, hero: 26, k: 5, d: 6, a: 30, nw: 13220 }, // SirDuncan · Lion
      { steamId: "76561197972249658", radiant: false, hero: 18, k: 12, d: 5, a: 11, nw: 35645 }, // rub1kon · Sven
    ] },
    { id: "9171317637", date: "2026-12-26", order: 2, radiantWin: true, score: [30, 16], players: [
      { steamId: "76561198037061955", radiant: true, hero: 32, k: 6, d: 1, a: 9, nw: 13765 }, // hossa · Riki
      { steamId: "76561198086357851", radiant: true, hero: 20, k: 4, d: 5, a: 21, nw: 8063 }, // gille · Vengeful Spirit
      { steamId: "76561198009073632", radiant: true, hero: 57, k: 8, d: 2, a: 16, nw: 13228 }, // ShizzleMaNizzle · Omniknight
      { steamId: "76561198046928219", radiant: true, hero: 77, k: 10, d: 2, a: 15, nw: 14812 }, // Riemenmann · Lycan
      { steamId: "76561198056782992", radiant: true, hero: 30, k: 2, d: 6, a: 19, nw: 7088 }, // FaBro · Witch Doctor
      { steamId: "76561197987707362", radiant: false, hero: 16, k: 8, d: 6, a: 4, nw: 9926 }, // aleX300 · Sand King
      { steamId: "76561198057142131", radiant: false, hero: 72, k: 1, d: 7, a: 2, nw: 5064 }, // bryng.benni · Gyrocopter
      { steamId: "76561197972249658", radiant: false, hero: 63, k: 0, d: 5, a: 10, nw: 8912 }, // rub1kon · Weaver
      { steamId: "76561197960276285", radiant: false, hero: 104, k: 3, d: 6, a: 4, nw: 8580 }, // sonny · Legion Commander
      { steamId: "76561198059352794", radiant: false, hero: 84, k: 3, d: 6, a: 8, nw: 5306 }, // SirDuncan · Ogre Magi
    ] },
    { id: "9168679899", date: "2026-12-25", order: 1, radiantWin: false, score: [29, 47], players: [
      { steamId: "76561198037061955", radiant: true, hero: 126, k: 17, d: 7, a: 3, nw: 18832 }, // hossa · Void Spirit
      { steamId: "76561198086357851", radiant: true, hero: 86, k: 1, d: 7, a: 17, nw: 6919 }, // gille · Rubick
      { steamId: "76561198003010698", radiant: true, hero: 9, k: 0, d: 13, a: 13, nw: 7931 }, // MirGriff · Mirana
      { steamId: "76561197972249658", radiant: true, hero: 70, k: 8, d: 9, a: 9, nw: 18824 }, // rub1kon · Ursa
      { steamId: "76561198009073632", radiant: true, hero: 104, k: 2, d: 11, a: 17, nw: 15290 }, // ShizzleMaNizzle · Legion Commander
      { steamId: "76561197987707362", radiant: false, hero: 74, k: 11, d: 4, a: 29, nw: 24678 }, // aleX300 · Invoker
      { steamId: "76561198056782992", radiant: false, hero: 31, k: 6, d: 12, a: 32, nw: 12528 }, // FaBro · Lich
      { name: "detto", radiant: false, hero: 96, k: 10, d: 3, a: 28, nw: 22528 }, // detto · Centaur Warrunner
      { steamId: "76561198050839975", radiant: false, hero: 37, k: 5, d: 5, a: 37, nw: 17854 }, // Mesut Özil 10 · Warlock
      { steamId: "76561198057142131", radiant: false, hero: 93, k: 14, d: 5, a: 16, nw: 22843 }, // bryng.benni · Slark
    ] },
    { id: "9168793590", date: "2026-12-25", order: 2, radiantWin: true, score: [50, 46], players: [
      { steamId: "76561198037061955", radiant: true, hero: 32, k: 24, d: 7, a: 15, nw: 31541 }, // hossa · Riki
      { steamId: "76561198009073632", radiant: true, hero: 57, k: 14, d: 7, a: 24, nw: 35175 }, // ShizzleMaNizzle · Omniknight
      { steamId: "76561197972249658", radiant: true, hero: 94, k: 7, d: 5, a: 14, nw: 41010 }, // rub1kon · Medusa
      { steamId: "76561198086357851", radiant: true, hero: 26, k: 4, d: 12, a: 17, nw: 15928 }, // gille · Lion
      { steamId: "76561198003010698", radiant: true, hero: 20, k: 1, d: 15, a: 22, nw: 13121 }, // MirGriff · Vengeful Spirit
      { steamId: "76561197987707362", radiant: false, hero: 35, k: 20, d: 10, a: 20, nw: 34298 }, // aleX300 · Sniper
      { steamId: "76561198050839975", radiant: false, hero: 87, k: 1, d: 14, a: 31, nw: 11646 }, // Mesut Özil 10 · Disruptor
      { name: "detto", radiant: false, hero: 2, k: 9, d: 8, a: 26, nw: 23883 }, // detto · Axe
      { steamId: "76561198056782992", radiant: false, hero: 30, k: 8, d: 11, a: 24, nw: 12772 }, // FaBro · Witch Doctor
      { steamId: "76561198057142131", radiant: false, hero: 1, k: 8, d: 7, a: 17, nw: 31913 }, // bryng.benni · Anti-Mage
    ] },
    { id: "9168892500", date: "2026-12-25", order: 3, radiantWin: true, score: [54, 29], players: [
      { steamId: "76561198037061955", radiant: true, hero: 39, k: 12, d: 5, a: 30, nw: 29777 }, // hossa · Queen of Pain
      { steamId: "76561198003010698", radiant: true, hero: 20, k: 4, d: 7, a: 19, nw: 14831 }, // MirGriff · Vengeful Spirit
      { steamId: "76561198009073632", radiant: true, hero: 57, k: 17, d: 6, a: 19, nw: 25049 }, // ShizzleMaNizzle · Omniknight
      { steamId: "76561198086357851", radiant: true, hero: 26, k: 4, d: 8, a: 30, nw: 11769 }, // gille · Lion
      { steamId: "76561197972249658", radiant: true, hero: 63, k: 16, d: 3, a: 25, nw: 33671 }, // rub1kon · Weaver
      { steamId: "76561197987707362", radiant: false, hero: 23, k: 9, d: 12, a: 12, nw: 22230 }, // aleX300 · Kunkka
      { name: "detto", radiant: false, hero: 96, k: 1, d: 13, a: 24, nw: 18520 }, // detto · Centaur Warrunner
      { steamId: "76561198056782992", radiant: false, hero: 5, k: 4, d: 10, a: 19, nw: 12296 }, // FaBro · Crystal Maiden
      { steamId: "76561198050839975", radiant: false, hero: 37, k: 5, d: 11, a: 21, nw: 13530 }, // Mesut Özil 10 · Warlock
      { steamId: "76561198057142131", radiant: false, hero: 93, k: 8, d: 8, a: 14, nw: 26220 }, // bryng.benni · Slark
    ] },
  ],
  // Default players pre-selected in the team builder
  lineup: [
    "76561198046928219", // Riemenmann
    "76561198037061955", // hossa
    "76561197987707362", // aleX300
    "76561198059352794", // SirDuncan
    "76561197972249658", // rub1kon
    "76561198057142131", // bryng.benni
    "76561198086357851", // gille
    "76561198056782992", // FaBro
    "76561198009073632", // ShizzleMaNizzle
    "76561197960276285", // sonny
  ],
};
