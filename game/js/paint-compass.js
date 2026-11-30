// Paint the compass — the wind needle MUST point where the wind blows FROM
// the label: NW points up-left, W points straight LEFT. A wrong needle is a
// wrong game, so the angle is computed from the direction name, never typed.
import { DUSK } from './dusk-tokens.js';

const NEEDLE_ANGLE = {
  N: -Math.PI / 2, NE: -Math.PI / 4, E: 0, SE: Math.PI / 4,
  S: Math.PI / 2, SW: (3 * Math.PI) / 4, W: Math.PI, NW: (-3 * Math.PI) / 4,
};

export function needleAngleFor(dir) {
  return NEEDLE_ANGLE[dir] ?? NEEDLE_ANGLE.NW;
}

export function paintCompass(ctx, x, y, dir) {
  ctx.fillStyle = '#0d2b33';
  ctx.beginPath(); ctx.arc(x, y, 58, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = DUSK.parchment;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 58, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(243,230,196,0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(x, y, 34, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = DUSK.parchment;
  ctx.font = '700 20px "Avenir Next", "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('N', x, y - 66);
  ctx.fillText('S', x, y + 84);
  ctx.fillText('W', x - 72, y + 7);
  ctx.fillText('E', x + 72, y + 7);
  const a = needleAngleFor(dir);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.fillStyle = DUSK.lantern;
  ctx.beginPath();
  ctx.moveTo(40, 0); ctx.lineTo(-12, -11); ctx.lineTo(-12, 11);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = DUSK.parchment;
  ctx.beginPath();
  ctx.moveTo(-34, 0); ctx.lineTo(-12, -8); ctx.lineTo(-12, 8);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = DUSK.ink;
  ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
}
