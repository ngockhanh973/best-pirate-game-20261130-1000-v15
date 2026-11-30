// Voyage actions — what the keys DO to the voyage. Logic only: no canvas,
// no DOM. Every effect lands exactly on the canon numbers in voyage-ledger.
import { LEDGER, SAIL } from './voyage-ledger.js';

export function pickOffer(voyage, key) {
  if (voyage.scene !== 'port') return false;
  if (!['1', '2', '3'].includes(key)) return false;
  voyage.pickedOffer = key;
  return true;
}

export function buyPicked(voyage) {
  if (voyage.scene !== 'port') return false;
  if (voyage.pickedOffer === '1') {
    voyage.gold = LEDGER.afterPortGold;
    voyage.cacao = SAIL.cacaoBought;
    voyage.heel = SAIL.heelLoaded;
    voyage.speed = SAIL.speedLoaded;
    voyage.ballast = SAIL.ballastAfter;
  } else if (voyage.pickedOffer === '2') {
    voyage.gold -= 140;
    voyage.powder = SAIL.powderStart + 8;
    voyage.reload = SAIL.reloadPowder;
    voyage.heel = 17;
  } else {
    voyage.gold -= 200;
    voyage.crew = SAIL.crew + 6;
    voyage.reload = SAIL.reloadCrew;
    voyage.speed = 9.8;
  }
  voyage.ports = SAIL.portsAfter;
  voyage.scene = 'battle';
  voyage.windDir = SAIL.windBattleDir;
  voyage.windKt = SAIL.windBattle;
  return true;
}

export function dumpCargo(voyage) {
  if (voyage.scene !== 'battle' || voyage.dumped) return false;
  voyage.dumped = true;
  voyage.cacao = SAIL.cacaoAfterDump;
  voyage.heel = SAIL.heelLevel;
  voyage.speed = SAIL.speedLevel;
  voyage.ballast = SAIL.ballastAfter;
  return true;
}

export function fireBroadside(voyage) {
  if (voyage.scene !== 'battle' || voyage.fired) return false;
  if (voyage.powder <= 0) return false;
  voyage.fired = true;
  voyage.powder = SAIL.powderAfter;
  voyage.hull = SAIL.hullAfter;
  voyage.kills = SAIL.killsAfter;
  voyage.gold = LEDGER.afterPrizeGold;
  voyage.struck = true;
  voyage.reload = SAIL.reloadBattle;
  return true;
}

export function steer(voyage, dir) {
  if (voyage.scene !== 'sail' && voyage.scene !== 'battle') return voyage.heel;
  voyage.heel = Math.max(4, Math.min(24, voyage.heel + dir * 2));
  return voyage.heel;
}

export function settleTally(voyage) {
  voyage.scene = 'tally';
  voyage.gold = LEDGER.finalGold;
  return LEDGER.finalGold;
}
