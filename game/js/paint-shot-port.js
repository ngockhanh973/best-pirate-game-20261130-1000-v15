// Shot 2 — PORT: the decision. PICK 1 OF 3 at Copperlaw Reach, ballast
// gauge, enemy 4.5 nm off. Cacao is the picked offer; buying it is what
// loads the ship to heel 20° and sets up the battle.
import { DUSK, TYPE } from './dusk-tokens.js';
import { OFFERS } from './voyage-ledger.js';
import { paintSeaScene, paintSun, paintIsland } from './paint-sea.js';
import { paintBrig, paintSloop } from './paint-ship.js';
import { paintBallast, paintFooter } from './paint-panels.js';

function paintOffer(ctx, x, offer) {
  ctx.fillStyle = DUSK.parchment;
  ctx.strokeStyle = offer.picked ? DUSK.lantern : DUSK.rope;
  ctx.lineWidth = offer.picked ? 5 : 2;
  ctx.beginPath(); ctx.roundRect(x, 175, 300, 350, 14); ctx.fill(); ctx.stroke();
  if (offer.picked) {
    ctx.fillStyle = DUSK.lantern;
    ctx.beginPath(); ctx.roundRect(x + 78, 152, 144, 40, 20); ctx.fill();
    ctx.fillStyle = DUSK.ink;
    ctx.font = `700 21px ${TYPE.label}`;
    ctx.textAlign = 'center';
    ctx.fillText('✓ PICKED', x + 150, 180);
  }
  ctx.fillStyle = DUSK.ink;
  ctx.font = `700 36px ${TYPE.display}`;
  ctx.fillText(offer.title, x + 150, 240);
  ctx.fillStyle = DUSK.signal;
  ctx.font = `700 28px ${TYPE.label}`;
  ctx.fillText(offer.gain, x + 150, 282);
  ctx.fillStyle = DUSK.ink;
  ctx.font = `700 30px ${TYPE.label}`;
  ctx.fillText(offer.cost, x + 150, 322);
  ctx.strokeStyle = DUSK.rope;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 40, 345); ctx.lineTo(x + 260, 345); ctx.stroke();
  ctx.font = `700 22px ${TYPE.label}`;
  offer.lines.forEach((line, i) => ctx.fillText(line, x + 150, 382 + i * 36));
  ctx.font = `italic 700 18px ${TYPE.label}`;
  ctx.fillText(offer.foot, x + 150, 500);
}

export function paintShotPort(ctx) {
  paintSeaScene(ctx, 1280, 800, false);
  paintSun(ctx, 150, 62, 40);
  paintIsland(ctx, 80, 560, 'COPPERLAW');
  paintIsland(ctx, 1080, 590, 'SALTPIRE');
  paintBrig(ctx, 260, 630, 14, 0);
  paintSloop(ctx, 1010, 50, 0.9);
  ctx.fillStyle = DUSK.parchment;
  ctx.font = `700 52px ${TYPE.display}`;
  ctx.textAlign = 'center';
  ctx.fillText('COPPERLAW REACH', 640, 72);
  ctx.font = `italic 700 24px ${TYPE.display}`;
  ctx.fillStyle = DUSK.lantern;
  ctx.fillText('Cheap cacao here — load deep, sell far.', 640, 106);
  ctx.font = `700 28px ${TYPE.label}`;
  ctx.fillStyle = DUSK.lantern;
  ctx.fillText('PICK 1 OF 3 — GOLD 1,240', 640, 142);
  ctx.fillStyle = DUSK.ink;
  ctx.beginPath(); ctx.roundRect(880, 128, 200, 46, 23); ctx.fill();
  ctx.strokeStyle = DUSK.lantern; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = DUSK.parchment;
  ctx.font = `700 21px ${TYPE.label}`;
  ctx.fillText('ENEMY 4.5 nm', 980, 158);
  paintOffer(ctx, 130, OFFERS[0]);
  paintOffer(ctx, 490, OFFERS[1]);
  paintOffer(ctx, 850, OFFERS[2]);
  ctx.fillStyle = DUSK.parchment;
  ctx.strokeStyle = DUSK.rope;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(330, 560, 620, 84, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = DUSK.ink;
  ctx.font = `700 30px ${TYPE.display}`;
  ctx.fillText('HEEL 14° → 20°', 640, 596);
  ctx.font = `700 21px ${TYPE.label}`;
  ctx.fillText('HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 640, 626);
  paintBallast(ctx, 330, 656, 620, 44, 120);
  ctx.fillStyle = DUSK.lantern;
  ctx.beginPath(); ctx.roundRect(560, 724, 160, 52, 26); ctx.fill();
  ctx.fillStyle = DUSK.ink;
  ctx.font = `700 26px ${TYPE.label}`;
  ctx.textAlign = 'center';
  ctx.fillText('SAIL ON', 640, 759);
  paintFooter(ctx, 1280);
}
