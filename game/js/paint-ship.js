// Paint ships — the player's brig TIDEWRAKE and the red Crimson Sloop.
// Silhouettes only; no panels, no text beyond the sloop's name label.
import { DUSK } from './dusk-tokens.js';

export function paintBrig(ctx, x, y, heelDeg, bob) {
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.rotate(((heelDeg - 14) * Math.PI) / 180 / 6);
  ctx.fillStyle = DUSK.hullWood;
  ctx.beginPath();
  ctx.moveTo(-118, 8); ctx.lineTo(118, 8); ctx.lineTo(96, 42);
  ctx.lineTo(-96, 42); ctx.closePath(); ctx.fill();
  ctx.fillStyle = DUSK.lantern;
  for (const px of [-84, -42, 0, 42, 84]) {
    ctx.beginPath(); ctx.arc(px, 26, 7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = DUSK.hullDark;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-30, 8); ctx.lineTo(-30, -128); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(48, 8); ctx.lineTo(48, -108); ctx.stroke();
  ctx.fillStyle = DUSK.sailGold;
  ctx.fillRect(-96, -122, 66, 52);
  ctx.fillRect(-96, -66, 66, 52);
  ctx.fillRect(6, -102, 84, 46);
  ctx.fillRect(6, -52, 84, 46);
  ctx.fillStyle = DUSK.sailShade;
  ctx.fillRect(-96, -74, 66, 8);
  ctx.fillRect(6, -60, 84, 8);
  ctx.fillStyle = DUSK.signal;
  ctx.beginPath();
  ctx.moveTo(-30, -128); ctx.lineTo(2, -118); ctx.lineTo(-30, -108);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function paintSloop(ctx, x, y, scale, labelAbove = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.fillStyle = DUSK.hullDark;
  ctx.beginPath();
  ctx.moveTo(-52, 10); ctx.lineTo(52, 10); ctx.lineTo(38, 30);
  ctx.lineTo(-38, 30); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = DUSK.ink;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, -96); ctx.stroke();
  ctx.fillStyle = DUSK.signal;
  ctx.beginPath();
  ctx.moveTo(0, -96); ctx.lineTo(44, -8); ctx.lineTo(0, -8);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8e2f24';
  ctx.beginPath();
  ctx.moveTo(0, -96); ctx.lineTo(-40, -8); ctx.lineTo(0, -8);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = DUSK.parchment;
  ctx.font = '700 20px "Avenir Next", "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CRIMSON SLOOP', x, labelAbove ? y - 130 : y + 62);
}
