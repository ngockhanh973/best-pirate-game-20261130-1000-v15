// Voyage ledger — every fixed number in TIDEWRAKE. DATA ONLY: no drawing,
// no input, no buying here. The tally must always add up to 2,860.
export const LEDGER = {
  startGold: 1240,
  cacaoCost: 180,
  afterPortGold: 1060,
  prizeGold: 1400,
  prizeHull: 100,
  prizeRate: 14,
  afterPrizeGold: 2460,
  cargoCrates: 18,
  cargoRate: 35,
  cargoBonus: 10,
  cargoGold: 640,
  crewHands: 24,
  wageRate: 10,
  wagesGold: 240,
  finalGold: 2860,
};
export const SAIL = {
  heelStart: 14, heelLoaded: 20, heelLevel: 9,
  speedStart: 9.2, speedLoaded: 7.8, speedLevel: 8.4,
  windStartDir: 'NW', windStart: 14, windBattleDir: 'W', windBattle: 18,
  reloadStart: 3.6, reloadPowder: 1.6, reloadCrew: 2.6, reloadBattle: 4.1,
  ballastStart: 44, ballastAfter: 60, ballastMax: 120,
  cacaoStart: 12, cacaoBought: 24, cacaoAfterDump: 18, cacaoDumped: 6,
  powderStart: 8, powderAfter: 6, crew: 24,
  hullStart: 100, hullAfter: 31, hullLost: 69,
  portsStart: 1, portsAfter: 2, portsTotal: 6,
  killsStart: 0, killsAfter: 1,
  enemySailNm: 2.1, enemyPortNm: 4.5, enemyHull: 42,
};
export const PORTS = [
  { name: 'COPPERLAW', short: 'COPPERLAW', x: 88, y: 655, done: true },
  { name: 'MARROW CAY', short: 'MARROW', x: 205, y: 545, done: false },
  { name: 'GULLREST', short: 'GULLREST', x: 560, y: 545, done: true },
  { name: 'SALTPIRE', short: 'SALTPIRE', x: 745, y: 545, done: true },
  { name: 'WRECKBELL SOUND', short: 'WRECKBELL', x: 560, y: 660, done: false },
  { name: 'BLACKTIDE', short: 'BLACKTIDE', x: 745, y: 660, done: false },
];
export const OFFERS = [
  {
    key: '1', title: 'CACAO', gain: '+12 crates', cost: '−180g',
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
    foot: 'Press 1 to select · ENTER to buy', picked: true,
  },
  {
    key: '2', title: 'POWDER', gain: '+8 kegs', cost: '−140g',
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
    foot: 'Press 2 to select · ENTER to buy', picked: false,
  },
  {
    key: '3', title: 'CREW', gain: '+6 hands', cost: '−200g',
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
    foot: 'Press 3 to select · ENTER to buy', picked: false,
  },
];
export const NEXT_VOYAGES = [
  '1 · SAIL NORTH — ICE & IVORY',
  '2 · SAIL EAST — SPICE & STORM',
  '3 · SAIL SOUTH — WRECK & GOLD',
];
export const IDENTITY = 'DUSKFATHOM';
export const SHIP_NAME = 'TIDEWRAKE';
