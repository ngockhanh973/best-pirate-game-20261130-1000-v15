// TIDEWRAKE v15 — the make.fun hand-in program (Node 22, stdlib only).
// It copies this repo's game/ and screenshots/ beside it into /output (or
// MAKEFUN_OUTPUT_DIR) and writes /output/dossier.json with the kit library,
// the summary the judge reads. It never regenerates anything: the game is
// already complete in game/, the screenshots already taken from its code.
//
// Serve locally first: node serve.ts (serves game/ on localhost:8080).
// Dry run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps, from the kit's gate: the text cap shapes the bytes,
// the rest refuse an entry the scorer would refuse outright.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(listRefusals(out, caps, err));
  process.exitCode = 1;
}

// ---- refusal listing (part 2 of this entrypoint, appended below) ----

import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES } from './vendor/makefun-game.ts';

// Every refusal buildDossier would make of the output dir, one line each.
// buildDossier itself stops at the first; this lists them all so one run
// shows everything to fix. It reads only listings and 8-byte file heads.
function listRefusals(dir: string, caps: DossierCaps, first: Error): string {
  const found: string[] = [];
  const gameDir = join(dir, 'game');
  const entries: string[] = [];
  const walk = (rel: string) => {
    let items;
    try { items = readdirSync(rel === '' ? gameDir : join(gameDir, rel), { withFileTypes: true }); }
    catch { found.push(`dossier: game/${rel} cannot be read`); return; }
    for (const e of items) {
      const p = rel === '' ? e.name : `${rel}/${e.name}`;
      entries.push(p);
      if (Buffer.byteLength(p) > 1000) found.push(`dossier cap: game/${p} path over 1000 bytes`);
      const st = lstatSync(join(gameDir, p));
      if (st.isDirectory()) walk(p);
      else if (!st.isFile()) found.push(`dossier: game/${p} is not a plain file`);
    }
  };
  try { walk(''); } catch { found.push('dossier: game/ is missing'); }
  if (entries.length > 993) found.push(`dossier cap: game/ has ${entries.length} entries (max 993)`);
  const indexBytes = (() => { try { return lstatSync(join(gameDir, 'index.html')).size; } catch { return -1; } })();
  if (indexBytes < 0) found.push('dossier: game/index.html is missing');
  else if (indexBytes > INDEX_HTML_MAX_BYTES) found.push(`dossier cap: game/index.html is ${indexBytes} bytes (max ${INDEX_HTML_MAX_BYTES})`);
  const shotsDir = join(dir, 'screenshots');
  let shots: string[] = [];
  try {
    shots = readdirSync(shotsDir, { withFileTypes: true }).filter((e) => e.isFile() && !e.name.startsWith('.')).map((e) => e.name).sort();
  } catch { found.push('dossier: screenshots/ is missing'); }
  if (shots.length === 0) found.push('dossier: screenshots/ holds no image');
  if (shots.length > 4) found.push(`dossier cap: screenshots/ has ${shots.length} files (max 4)`);
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const name of shots) {
    if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) found.push(`dossier: screenshots/${name}: bad name`);
    const size = lstatSync(join(shotsDir, name)).size;
    if (size > DOSSIER_MAX_BYTES) found.push(`dossier cap: screenshots/${name} is ${size} bytes (max ${DOSSIER_MAX_BYTES})`);
    const head = Buffer.alloc(8);
    const fd = openSync(join(shotsDir, name), 'r');
    try { readSync(fd, head, 0, 8, 0); } finally { closeSync(fd); }
    if (!head.equals(png) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
      found.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG`);
    }
  }
  void DOSSIER_MAX_IMAGES; void GAME_PATH_MAX_BYTES;
  if (found.length === 0) return `main.ts: no dossier.json written: ${first.message}`;
  return [
    `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length} reason${found.length === 1 ? '' : 's'}):`,
    ...found.map((line) => `  ${line}`),
    `(buildDossier stopped at the first it met: ${first.message})`,
  ].join('\n');
}
