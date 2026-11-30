// Voyage state — the four scenes and where the player stands in each.
// Pure state transitions; the numbers come from voyage-ledger, the effects
// from voyage-actions, the pictures from the paint-shot-* files.
import { LEDGER, SAIL } from './voyage-ledger.js';

export const SCENES = ['sail', 'port', 'battle', 'tally'];

export function freshVoyage() {
  return {
    scene: 'sail',
    gold: LEDGER.startGold,
    hull: SAIL.hullStart,
    heel: SAIL.heelStart,
    speed: SAIL.speedStart,
    windDir: SAIL.windStartDir,
    windKt: SAIL.windStart,
    reload: SAIL.reloadStart,
    ballast: SAIL.ballastStart,
    cacao: SAIL.cacaoStart,
    powder: SAIL.powderStart,
    crew: SAIL.crew,
    ports: SAIL.portsStart,
    kills: SAIL.killsStart,
    pickedOffer: '1',
    dumped: false,
    fired: false,
    struck: false,
    helm: 0,
    bob: 0,
  };
}

export function sceneIndex(voyage) {
  return SCENES.indexOf(voyage.scene);
}

export function goScene(voyage, name) {
  if (SCENES.includes(name)) voyage.scene = name;
  return voyage.scene;
}

export function advanceScene(voyage) {
  const next = Math.min(sceneIndex(voyage) + 1, SCENES.length - 1);
  voyage.scene = SCENES[next];
  return voyage.scene;
}

export function describeVoyage(voyage) {
  return [
    `scene=${voyage.scene}`,
    `gold=${voyage.gold}`,
    `hull=${voyage.hull}%`,
    `heel=${voyage.heel}°`,
    `speed=${voyage.speed} kn`,
    `wind=${voyage.windDir} ${voyage.windKt} kt`,
    `cacao=${voyage.cacao}`,
    `powder=${voyage.powder}`,
    `crew=${voyage.crew}`,
    `ballast=${voyage.ballast}t`,
    `ports=${voyage.ports}/6`,
    `kills=${voyage.kills}`,
  ].join(' · ');
}
