// Shot 3 — BATTLE: dump to level the guns, then the broadside lands.
// The compass needle points LEFT (W) — the wind is W 18 kt, and the needle
// is drawn from the direction name, so it cannot point the wrong way again.
// The DUMP banner is painted AFTER the range rings, on solid red, so no
// ring line can cut its second line. The BEFORE pill sits clear of the
// masthead flag.
import { DUSK, TYPE } from './dusk-tokens.js';
import { paintSeaScene, paintIsland } from './paint-sea.js';
import { paintBrig, paintSloop } from './paint-ship.js';
import { paintCompass } from './paint-compass.js';
import { card, paintHullBar, paintBallast, paintMiniChart, paintFooter } from './paint-panels.js';

function paintCrate(ctx, x, y) {
  ctx.strokeStyle = DUSK.parchment;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x, y + 62, 52, 14, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(x - 34, y, 68, 56);
  ctx.strokeStyle = '#3d2712';
  ctx.lineWidth = 4;
  ctx.strokeRect(x - 34, y, 68, 56);
  ctx.beginPath();
  ctx.moveTo(x - 34, y); ctx.lineTo(x + 34, y + 56);
  ctx.moveTo(x + 34, y); ctx.lineTo(x - 34, y + 56);
  ctx.stroke();
}

export function paintShotBattle(ctx) {
  paintSeaScene(ctx, 1280, 800);
  paintIsland(ctx, 300, 130, 'GULLREST');
  paintIsland(ctx, 110, 270, 'MARROW CAY');
  paintIsland(ctx, 110, 590, 'COPPERLAW REACH');
  paintBrig(ctx, 430, 415, 9, 0);
  paintSloop(ctx, 1080, 345, 1.3, true);
  paintCompass(ctx, 1110, 460, 'W');
  ctx.strokeStyle = DUSK.signal;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(470, 375); ctx.quadraticCurveTo(640, 300, 800, 255);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = DUSK.lantern;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(470, 400); ctx.quadraticCurveTo(680, 380, 880, 320);
  ctx.stroke();
  ctx.strokeStyle = DUSK.parchment;
  ctx.lineWidth = 3;
  for (const r of [30, 60, 92]) {
    ctx.beginPath(); ctx.arc(880, 320, r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = DUSK.parchment;
  ctx.beginPath(); ctx.arc(880, 320, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = DUSK.signal;
  ctx.beginPath(); ctx.roundRect(380, 158, 520, 66, 10); ctx.fill();
  ctx.fillStyle = DUSK.parchment;
  ctx.textAlign = 'center';
  ctx.font = `700 27px ${TYPE.label}`;
  ctx.fillText('DUMP CARGO TO LEVEL GUNS', 640, 188);
  ctx.font = `700 19px ${TYPE.label}`;
  ctx.fillText('HEEL 20° → 9° · SPEED 7.8 → 8.4 kn · WIND W 18 kt', 640, 212);
  ctx.fillStyle = DUSK.signal;
  ctx.beginPath(); ctx.roundRect(200, 225, 320, 44, 22); ctx.fill();
  ctx.fillStyle = DUSK.parchment;
  ctx.font = `700 21px ${TYPE.label}`;
  ctx.fillText('BEFORE — HEEL 20° · WIDE', 360, 254);
  ctx.fillStyle = DUSK.lantern;
  ctx.beginPath(); ctx.roundRect(330, 488, 430, 46, 23); ctx.fill();
  ctx.fillStyle = DUSK.ink;
  ctx.font = `700 21px ${TYPE.label}`;
  ctx.fillText('AFTER DUMP — HEEL 9° · ON TARGET', 545, 518);
  ctx.fillStyle = DUSK.signal;
  ctx.font = `700 34px ${TYPE.label}`;
  ctx.textAlign = 'left';
  ctx.fillText('−69', 150, 360);
  ctx.fillText('−29', 640, 360);
  ctx.beginPath(); ctx.roundRect(700, 545, 130, 44, 22); ctx.fill();
  ctx.fillStyle = DUSK.parchment;
  ctx.font = `700 22px ${TYPE.label}`;
  ctx.textAlign = 'center';
  ctx.fillText('−29 ×2', 765, 575);
  for (let i = 0; i < 6; i++) paintCrate(ctx, 260 + i * 76, 600);
  ctx.fillStyle = DUSK.parchment;
  ctx.font = `700 21px ${TYPE.label}`;
  ctx.textAlign = 'center';
  ctx.fillText('— 6 CRATES OVERBOARD', 490, 692);
  ctx.fillStyle = DUSK.lantern;
  ctx.beginPath(); ctx.roundRect(880, 692, 376, 44, 22); ctx.fill();
  ctx.fillStyle = DUSK.ink;
  ctx.font = `italic 700 22px ${TYPE.label}`;
  ctx.fillText('STRUCK — PRIZE +1,400g', 1068, 722);
  ctx.fillStyle = DUSK.ink;
  ctx.beginPath(); ctx.roundRect(790, 440, 210, 46, 23); ctx.fill();
  ctx.strokeStyle = DUSK.lantern; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = DUSK.parchment;
  ctx.font = `700 21px ${TYPE.label}`;
  ctx.fillText('ENEMY HULL 42%', 895, 470);
  card(ctx, 24, 16, 380, 150);
  ctx.fillStyle = DUSK.ink;
  ctx.textAlign = 'left';
  ctx.font = `700 34px ${TYPE.display}`;
  ctx.fillText('TIDEWRAKE', 44, 58);
  ctx.font = `700 26px ${TYPE.label}`;
  ctx.fillText('GOLD 2,460', 44, 94);
  ctx.font = `700 21px ${TYPE.label}`;
  ctx.fillText('HULL 31%', 44, 128);
  paintHullBar(ctx, 170, 114, 190, 31);
  ctx.fillStyle = DUSK.ink;
  ctx.font = `700 20px ${TYPE.label}`;
  ctx.fillText('CREW 24 · CACAO 18 · POWDER 6', 44, 154);
  card(ctx, 880, 16, 376, 150);
  ctx.fillStyle = DUSK.ink;
  ctx.font = `700 30px ${TYPE.display}`;
  ctx.fillText('HEEL 9°', 904, 56);
  ctx.fillText('SPEED 8.4 kn', 904, 92);
  ctx.fillText('WIND W 18 kt', 904, 128);
  ctx.font = `700 19px ${TYPE.label}`;
  ctx.fillText('Reload 4.1s · Kills 1 · Ports 2/6', 904, 156);
  paintMiniChart(ctx, 880, 520, 376, 160);
  paintBallast(ctx, 520, 728, 330, 60, 120);
  paintFooter(ctx, 1280);
}
