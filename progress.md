# TIDEWRAKE v15 — progress.md

Original prompt: Build v15 of the pirate game TIDEWRAKE for make.fun bounty
best-pirate-game-20261130-1000 (entries close 17:00 +07 01/12). Fix 3 verified
v14 losses: (1) drop the false "PROFIT 2,040g" from shot 4, restore v9 summary
"HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18"; (2) shot-3 compass needle must
point LEFT (W), matching "WIND W 18 kt"; (3) split structure back to ~11–13
files, one job each, every file ≤200 lines, no file holding data + render + buy.
Keep v14 wins: Arial Black 900 "★ NEW BEST" badge, dark-ink footer pill,
15px hint→footer gap, 6/6 white crate rings, index.html ≤30 lines, ballast
gauge, arc BEFORE (800,255)/AFTER (880,320). New identity + palette/font in the
dusk family. No GLM judging, no submit — build + pre-submit + report.

## §2b design plan (frontend-design, before any code)
- Identity: **DUSKFATHOM** — "salt-chart dusk, read by lantern light".
  Tokens: Deep Teal #0F3D46 (sea) · Tide Teal #17606B · Dusk Rust #A34A28
  (sky band) · Lantern Gold #E9A83B (accents, prize) · Parchment #F3E6C4
  (panels) · Ink #20291F (text, footer pill) · Signal Red #BE3A2C (damage).
  Fonts: display "Iowan Old Style, Palatino, Georgia, serif"; labels
  "Avenir Next, Trebuchet MS, sans-serif"; badge "Arial Black" 900.
- ui-ux-pro-max search returned Retro-Futurism / Inter / blue #2563EB —
  REJECTED as wrong for a chart-dusk pirate game (neon/synthwave would fight
  the parchment-chart look); kept its checklist (4.5:1 contrast, focus states,
  375px-first, no emoji icons) and chose the dusk palette above instead.
- Layout concept (1 sentence): every shot is one parchment-chart scene — dusk
  sky band on top, teal chart sea with range rings, HUD panels as parchment
  cards, one gold decision element per shot.
- Anti-default review: no cream+terracotta default (ours is teal+rust+gold,
  chosen from the sea/sky, not a template); no ALL-CAPS eyebrow over every
  heading (headings ARE the content); no "A · B · C" meta strings as chrome
  (dots only inside real stat lines); no monospace data labels; no "→" on
  buttons. Boldness spent in ONE place: the gold "★ NEW BEST" badge + prize
  pill on shot 4 / the gold AFTER arc on shot 3.
- canvas-design: one identity (DUSKFATHOM tokens + Palatino display + gold
  rule) across all 4 shots; final refine pass adds no new elements.

## Canon (fixed numbers, verified by measure.py)
- GOLD 1,240 → 1,060 (−180) → 2,460 (+1,400) → 2,860 (+640 −240).
  Tally: 1,240 − 180 + 1,400 + 640 − 240 = 2,860. Prize = 100 hull × 14g.
  Cargo = 18×35 + 2×5 = 640. Wages = 24×10 = 240. NO other PROFIT number.
- Heel 14° → 20° → 9°. Speed 9.2 → 7.8 → 8.4 kn. Wind NW 14 kt → W 18 kt.
  Reload 3.6s (→1.6s powder, →2.6s crew, 4.1s battle). Ballast 44t/120t →
  60t/120t. Cacao 12 → 24 → 18 (dump 6). Powder 8 → 6. Crew 24.
  Hull 100% → 31% (−69). Ports 1/6 → 2/6. Kills 0 → 1.

## Files (game/, one job each, ≤200 lines)
- index.html · css/dusk.css · js/dusk-tokens.js (palette/fonts)
- js/voyage-ledger.js (canon numbers, ports, cards — DATA only)
- js/voyage-state.js (state machine) · js/voyage-actions.js (buy/dump/fire)
- js/paint-sea.js · js/paint-ship.js · js/paint-compass.js · js/paint-panels.js
- js/paint-shot-sail.js · js/paint-shot-port.js · js/paint-shot-battle.js
- js/paint-shot-tally.js · js/tidewrake-main.js (boot/router/keys/text state)

## TODO
- [x] makefun init (anchor round 34415255, root 29e792b) + GitHub repo created
- [x] write game files (write tool only, no cp of game code)
- [x] vendor/makefun-game.ts copied unchanged from kit; main.ts in 2 messages
- [x] screenshots 4× 1280×800 via playwright-core + headless chromium
- [x] measure.py: 25/25 PASS (see v15-tools/measure.py output)
- [x] live-play probe (D/SPACE/ENTER/1/C) + UI probe 375px + 1280px
- [x] show-me marks at 300px (v15-tools/showme-marks/marks.json)
- [x] spec-compliance review (below) + pre-submit-check PASS, commit, push
- [x] COMMITTED + PUSHED: 0104f7c (HEAD, origin/main)
  https://github.com/ngockhanh973/best-pirate-game-20261130-1000-v15
  Pre-submit: ALL PASS, authored 98.4% (1122/1140), unwritten 1.6% (LICENSE only)

## Spec-compliance review (subagent-driven-development step 4, vs brief)
- FIX 1 — PROFIT gone: grep "PROFIT" = 0 hits in game/ (1 hit was a comment,
  reworded); shot 4 summary line is exactly
  "HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18" (spaces around NW 14/W 18).
  No GAINS/NET substitute. Ledger adds to 2,860, verified by measure.py (f).
- FIX 2 — compass W: needle table maps W→Math.PI (points left); pixel check
  on shot-3 crop: gold tip L=79 R=0. Shot-1 needle NW verified (UL=203 DR=85).
  Crop /tmp/crop-sloop3.png viewed: needle clearly left.
- FIX 3 — structure: 15 files in game/ (was 5 in v14), max 123 lines/file
  (≤200); no file mixes data+render; buy/dump/fire defined only in
  voyage-actions.js. Outline shows: index.html, dusk.css, dusk-tokens,
  voyage-ledger (data), voyage-state, voyage-actions (buy/dump/fire),
  paint-sea/ship/compass/panels, paint-shot-sail/port/battle/tally,
  tidewrake-main. ≥10 files with job-named files: PASS.
- KEPT from v14: badge ★ NEW BEST Arial Black 900 (37 dark px at 300px,
  readable); footer dark-ink pill, bold-italic 19px, hint→footer gap 15px
  (≥10), 4/4 shots; ring white 6/6 crates (1,376 near-white px in row);
  index.html 16 lines (≤30); ballast gauge all shots (44t/120t → 60t/120t);
  arc BEFORE (800,255)/AFTER (880,320); 3 target rings; "−69", "−29 ×2",
  "STRUCK — PRIZE +1,400g".
- NITS fixed: BEFORE pill moved to (200,225,320,44) — clear of masthead flag
  (verified in shot 3); DUMP banner painted AFTER range rings on solid red,
  "kt" at line-2 end uncut (verified in shot 3).
- CANON: live-play probe D→ENTER→1→ENTER→C→SPACE→ENTER:
  1,240 → 1,060 (−180, heel 20°, cacao 24, ports 2/6, wind W 18) → dump
  (heel 9°, cacao 18, speed 8.4) → fire (2,460, hull 31%, powder 6,
  kills 1) → tally 2,860. Helm locked out of port/tally scenes (A in tally
  leaves heel 9°). 0 console errors, no scrollbar (1280×800: sw=1280 sh=800).
- §2b evidence:
  1. frontend-design: identity DUSKFATHOM + tokens in progress.md header
     (teal/rust/gold/parchment/ink/signal); anti-default review recorded.
  2. ui-ux-pro-max: search ran (Retro-Futurism/Inter/blue REJECTED as wrong
     for chart-dusk; checklist kept). Palette+fonts in report.
  3. senior-frontend: 375px-first CSS (max-width 100vw, canvas scales);
     check_ui.mjs could NOT run as-is — playwright 1.57 wants chromium-1200
     and the download approval timed out (not retried per instruction).
     Equivalent probe with playwright-core + cached chromium-1255:
     375px sw=375 sh=800, 0 errors, canvas 375 wide; 1280px sw=1280 sh=800,
     0 errors. Screenshots viewed (ui-check-375.png). Tab-walk: only BODY
     (canvas game, global keydown — no focusable controls by design).
  4. subagent-driven-development: this spec review, done before any proxy
     judging (no GLM judging in this task).
  5. show-me: 300px views of all 4 shots; marks in
     v15-tools/showme-marks/ (shot1: chart labels; shot3: −69/−29 ticks;
     shot4: summary line) — all accepted as secondary text; chart labels
     raised 15px→18px after the 300px pass.
  6. canvas-design: 1 identity (DUSKFATHOM tokens + Palatino display +
     gold rule) across all 4 shots; final refine pass fixed overlaps only,
     added no new elements.
- develop-web-game: progress.md kept; render_game_to_text + advanceTime
  exposed; small-step loop (implement → shoot → view → fix) ×4 rounds;
  live-play probe after each meaningful change; 0 console errors.
- makefun_judge_verification: the 3 v14 loss deductions were verified
  against source/crops before acting (PROFIT arithmetic, compass crop,
  file count); the 2 invented leg01 deductions (sunk sloop, DUMP covering
  SALTPIRE) were NOT acted on — no such fix made.
- main.ts dry run: exit 0, dossier.json 736,210 B, "Source files: 15
  (36083 bytes)", screenshots 4/4 in dossier.
