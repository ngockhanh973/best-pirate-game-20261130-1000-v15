// TIDEWRAKE boot — routes ?shot=1..4 to a fixed snapshot, otherwise runs
// the live voyage: A/D helm, SPACE fire, C dump, 1/2/3 pick, ENTER buy or
// sail on. Exposes render_game_to_text and advanceTime for the test loop.
import { freshVoyage, describeVoyage, advanceScene } from './voyage-state.js';
import { pickOffer, buyPicked, dumpCargo, fireBroadside, steer, settleTally } from './voyage-actions.js';
import { paintShotSail } from './paint-shot-sail.js';
import { paintShotPort } from './paint-shot-port.js';
import { paintShotBattle } from './paint-shot-battle.js';
import { paintShotTally } from './paint-shot-tally.js';

const SHOT_PAINT = { 1: paintShotSail, 2: paintShotPort, 3: paintShotBattle, 4: paintShotTally };
const SCENE_PAINT = { sail: paintShotSail, port: paintShotPort, battle: paintShotBattle, tally: paintShotTally };
const canvas = document.getElementById('sea');
const ctx = canvas.getContext('2d');
const voyage = freshVoyage();
let shotOverride = 0;

function draw() {
  ctx.clearRect(0, 0, 1280, 800);
  if (shotOverride) { SHOT_PAINT[shotOverride](ctx); return; }
  SCENE_PAINT[voyage.scene](ctx);
}

function handleKey(key) {
  const k = key.toLowerCase();
  if (k === 'a' || k === 'arrowleft') { steer(voyage, -1); }
  else if (k === 'd' || k === 'arrowright') { steer(voyage, 1); }
  else if (k === ' ') { fireBroadside(voyage); }
  else if (k === 'c') { dumpCargo(voyage); }
  else if (k === '1' || k === '2' || k === '3') { pickOffer(voyage, k); }
  else if (k === 'enter') {
    if (voyage.scene === 'port') buyPicked(voyage);
    else if (voyage.scene === 'battle') settleTally(voyage);
    else advanceScene(voyage);
  } else return;
  draw();
}

window.addEventListener('keydown', (event) => {
  if ([' ', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(event.key.toLowerCase())) event.preventDefault();
  handleKey(event.key);
});

window.render_game_to_text = () => describeVoyage(voyage);
window.advanceTime = (ms) => { voyage.bob = (voyage.bob + ms / 240) % (Math.PI * 2); draw(); };
window.__voyage = voyage;

const params = new URLSearchParams(location.search);
const shot = Number(params.get('shot') || 0);
if (shot >= 1 && shot <= 4) shotOverride = shot;
draw();
