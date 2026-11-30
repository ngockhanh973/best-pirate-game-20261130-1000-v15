// Paint panels — HUD cards, ballast gauge, mini chart, footer pill.
// One shared look: parchment cards, ink text, gold rules, 20px bold-italic
// footer on a dark-ink pill with a 15px gap above it.
import { DUSK, TYPE } from './dusk-tokens.js';
import { PORTS, IDENTITY } from './voyage-ledger.js';

export function card(ctx, x, y, w, h) {
  ctx.fillStyle = DUSK.parchment;
  ctx.strokeStyle = DUSK.rope;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.stroke();
}

export function paintHullBar(ctx, x, y, w, pct) {
  ctx.fillStyle = '#c9b98f';
  ctx.beginPath(); ctx.roundRect(x, y, w, 18, 9); ctx.fill();
  ctx.fillStyle = pct > 50 ? DUSK.seaMid : DUSK.signal;
  ctx.beginPath(); ctx.roundRect(x, y, Math.max(18, (w * pct) / 100), 18, 9); ctx.fill();
}

export function paintBallast(ctx, x, y, w, tons, max) {
  card(ctx, x, y, w, 56);
  const pct = Math.round((tons / max) * 100);
  ctx.fillStyle = DUSK.ink;
  ctx.font = `700 21px ${TYPE.label}`;
  ctx.textAlign = 'left';
  ctx.fillText(`BALLAST ${tons}t / ${max}t`, x + 18, y + 26);
  ctx.textAlign = 'right';
  ctx.fillStyle = DUSK.seaMid;
  ctx.fillText(`${pct}%`, x + w - 18, y + 26);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#c9b98f';
  ctx.beginPath(); ctx.roundRect(x + 18, y + 34, w - 36, 12, 6); ctx.fill();
  ctx.fillStyle = DUSK.seaMid;
  ctx.beginPath();
  ctx.roundRect(x + 18, y + 34, ((w - 36) * pct) / 100, 12, 6); ctx.fill();
}

export function paintMiniChart(ctx, x, y, w, h) {
  ctx.fillStyle = '#0d2b33';
  ctx.strokeStyle = DUSK.signal;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = DUSK.lantern;
  ctx.font = `700 20px ${TYPE.label}`;
  ctx.textAlign = 'left';
  ctx.fillText('CHART — 6 PORTS', x + 14, y + 28);
  const pts = { COPPERLAW: [52, 118], MARROW: [96, 78], GULLREST: [190, 44], SALTPIRE: [300, 44], WRECKBELL: [190, 118], BLACKTIDE: [300, 118] };
  ctx.strokeStyle = DUSK.lantern;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + pts.COPPERLAW[0], y + pts.COPPERLAW[1]);
  ctx.lineTo(x + pts.GULLREST[0], y + pts.GULLREST[1]);
  ctx.lineTo(x + pts.SALTPIRE[0], y + pts.SALTPIRE[1]);
  ctx.stroke();
  ctx.font = `700 18px ${TYPE.label}`;
  for (const p of PORTS) {
    const key = p.short === 'MARROW' ? 'MARROW' : p.short;
    const pt = pts[key] || pts.COPPERLAW;
    ctx.fillStyle = p.done ? DUSK.lantern : DUSK.parchment;
    ctx.beginPath(); ctx.arc(x + pt[0], y + pt[1], p.done ? 7 : 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = DUSK.parchment;
    ctx.textAlign = 'center';
    // Labels sit on the side AWAY from the route line: the two top ports
    // and Copperlaw label below their dots, the other three above.
    const below = ['GULLREST', 'SALTPIRE', 'COPPERLAW'].includes(p.short);
    const ly = below ? pt[1] + 26 : pt[1] - 14;
    ctx.fillText(p.short, x + pt[0], y + ly);
  }
  ctx.textAlign = 'left';
}

export function paintFooter(ctx, w) {
  ctx.fillStyle = DUSK.parchment;
  ctx.font = `700 21px ${TYPE.label}`;
  ctx.textAlign = 'left';
  ctx.fillText('WASD HELM · SPACE FIRE · C DUMP', 24, 728);
  ctx.fillStyle = DUSK.ink;
  const label = `CHART OF THE SIX PORTS — ${IDENTITY}`;
  ctx.font = `italic 700 19px ${TYPE.label}`;
  const tw = ctx.measureText(label).width;
  ctx.beginPath(); ctx.roundRect(24, 743, tw + 36, 36, 18); ctx.fill();
  ctx.fillStyle = DUSK.parchment;
  ctx.fillText(label, 42, 768);
}
