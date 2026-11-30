// Paint the sea — sky band, sun, chart grid, range rings, islands.
// Background only; ships, panels and text live in their own painters.
import { DUSK } from './dusk-tokens.js';

export function paintSky(ctx, w, withSun = true) {
  const sky = ctx.createLinearGradient(0, 0, 0, 110);
  sky.addColorStop(0, DUSK.duskRust);
  sky.addColorStop(1, DUSK.duskBand);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, 110);
  if (!withSun) return;
  ctx.fillStyle = '#e9a83b';
  ctx.beginPath(); ctx.arc(472, 62, 46, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f6d789';
  ctx.beginPath(); ctx.arc(472, 62, 30, 0, Math.PI * 2); ctx.fill();
}

export function paintSun(ctx, x, y, r = 46) {
  ctx.fillStyle = '#e9a83b';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f6d789';
  ctx.beginPath(); ctx.arc(x, y, r * 0.65, 0, Math.PI * 2); ctx.fill();
}

export function paintSea(ctx, w, h) {
  const sea = ctx.createLinearGradient(0, 110, 0, h);
  sea.addColorStop(0, DUSK.seaMid);
  sea.addColorStop(1, DUSK.seaDeep);
  ctx.fillStyle = sea;
  ctx.fillRect(0, 110, w, h - 110);
  ctx.strokeStyle = 'rgba(42,125,138,0.35)';
  ctx.lineWidth = 1;
  for (let x = 40; x < w; x += 80) {
    ctx.beginPath(); ctx.moveTo(x, 110); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 150; y < h; y += 80) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
}

export function paintRings(ctx, cx, cy) {
  ctx.strokeStyle = 'rgba(216,232,220,0.28)';
  ctx.lineWidth = 2;
  for (const r of [130, 250, 370]) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  }
}

export function paintIsland(ctx, x, y, label, sub) {
  ctx.fillStyle = '#d9c08a';
  ctx.beginPath(); ctx.ellipse(x, y, 78, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6b3f';
  ctx.beginPath(); ctx.arc(x - 28, y - 2, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 30, y + 3, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = DUSK.parchment;
  ctx.font = '700 19px "Avenir Next", "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x, y + 52);
  if (sub) {
    ctx.font = 'italic 700 16px "Avenir Next", "Trebuchet MS", Verdana, sans-serif';
    ctx.fillText(sub, x, y + 74);
  }
}

export function paintSeaScene(ctx, w, h, withSun = true) {
  paintSky(ctx, w, withSun);
  paintSea(ctx, w, h);
  paintRings(ctx, 640, 470);
}
