// Shot 4 — TALLY: the debrief. The ledger must add up in public, and the
// summary line under FINAL GOLD carries hull, heel and wind ONLY — no
// gain figure of any kind appears anywhere on this shot.
// Graph labels sit ABOVE their dots, as on the v9 tally.
import { DUSK, TYPE } from './dusk-tokens.js';
import { LEDGER, NEXT_VOYAGES } from './voyage-ledger.js';
import { paintSeaScene } from './paint-sea.js';
import { paintMiniChart, paintFooter } from './paint-panels.js';

function paintGraph(ctx, x, y, title, values, color, max) {
  ctx.fillStyle = DUSK.parchment;
  ctx.strokeStyle = DUSK.rope;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, 190, 110, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = DUSK.ink;
  ctx.font = `700 18px ${TYPE.label}`;
  ctx.textAlign = 'left';
  ctx.fillText(title, x + 12, y + 24);
  const px = (i) => x + 30 + i * 65;
  const py = (v) => y + 92 - (v / max) * 52;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(px(i), py(v)) : ctx.lineTo(px(i), py(v))));
  ctx.stroke();
  ctx.font = `700 19px ${TYPE.label}`;
  ctx.textAlign = 'center';
  values.forEach((v, i) => {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(px(i), py(v), 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = DUSK.ink;
    ctx.fillText(String(v), px(i), py(v) - 14);
  });
}

export function paintShotTally(ctx) {
  paintSeaScene(ctx, 1280, 800);
  ctx.fillStyle = DUSK.parchment;
  ctx.strokeStyle = DUSK.rope;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(90, 40, 1100, 660, 16); ctx.fill(); ctx.stroke();
  ctx.fillStyle = DUSK.ink;
  ctx.textAlign = 'center';
  ctx.font = `700 52px ${TYPE.display}`;
  ctx.fillText('THE TALLY', 640, 102);
  ctx.fillStyle = '#8a6d1f';
  ctx.font = `700 44px ${TYPE.display}`;
  ctx.fillText(`GOLD ${LEDGER.finalGold.toLocaleString('en-US')}`, 640, 152);
  ctx.fillStyle = DUSK.lantern;
  ctx.strokeStyle = DUSK.ink;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(520, 168, 240, 52, 26); ctx.fill(); ctx.stroke();
  ctx.fillStyle = DUSK.ink;
  ctx.font = `900 28px ${TYPE.badge}`;
  ctx.fillText('★ NEW BEST', 640, 203);
  ctx.textAlign = 'left';
  ctx.font = `700 30px ${TYPE.display}`;
  ctx.fillText('THE VOYAGE', 140, 262);
  paintMiniChart(ctx, 140, 272, 380, 150);
  ctx.fillStyle = DUSK.ink;
  ctx.font = `italic 700 19px ${TYPE.display}`;
  ctx.fillText('Copperlaw Reach → Gullrest → Saltpire', 140, 448);
  paintGraph(ctx, 140, 462, 'HEEL °', [14, 20, 9], DUSK.signal, 22);
  paintGraph(ctx, 350, 462, 'WIND kt', [14, 14, 18], DUSK.seaMid, 20);
  ctx.font = `700 30px ${TYPE.display}`;
  ctx.fillText('LEDGER', 620, 262);
  const rows = [
    ['START GOLD', '1,240'],
    ['PORT: CACAO', '−180'],
    ['PRIZE', '+1,400'],
    ['CARGO SOLD 18 crates', '+640'],
    ['CREW WAGES 24 hands', '−240'],
  ];
  ctx.font = `700 25px ${TYPE.label}`;
  rows.forEach((row, i) => {
    ctx.fillText(row[0], 620, 302 + i * 40);
    ctx.textAlign = 'right';
    ctx.fillText(row[1], 1140, 302 + i * 40);
    ctx.textAlign = 'left';
  });
  ctx.strokeStyle = DUSK.ink;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(620, 512); ctx.lineTo(1140, 512); ctx.stroke();
  ctx.font = `700 30px ${TYPE.display}`;
  ctx.fillText('FINAL GOLD', 620, 548);
  ctx.textAlign = 'right';
  ctx.fillText('2,860', 1140, 548);
  ctx.textAlign = 'left';
  ctx.font = `700 19px ${TYPE.label}`;
  ctx.fillText('HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', 620, 578);
  ctx.font = `700 26px ${TYPE.display}`;
  ctx.fillText('NEXT VOYAGE — PICK 1 OF 3', 620, 616);
  ctx.font = `700 22px ${TYPE.label}`;
  NEXT_VOYAGES.forEach((line, i) => ctx.fillText(line, 620, 644 + i * 26));
  paintFooter(ctx, 1280);
}
