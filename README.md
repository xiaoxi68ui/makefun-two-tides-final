# TWO TIDES, ONE LIE: every wrong tap floods a street — bank the clue or drown the clock. 36 scenes, 288 differences, 12 tools, 48 curios

[![make.fun bounty](https://img.shields.io/badge/make.fun-best--spot--the--difference--game-ff2d78)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![play](https://img.shields.io/badge/play-game%2Findex.html-0d7a3a)](game/index.html)
[![license](https://img.shields.io/badge/license-MIT-f2b84b)](LICENSE)

Two pictures. Eight differences. One of them is lying.

**WRONG TAP = TIDE RISES.** Every wrong tap floods one of six named streets —
Lantern Row, Saltmarket, Bell Alley, Harbor Steps, Clock Square, the High
Street. Flood all six and the scene drowns. Three shimmering reflections in
each scene are decoys: tap one and the tide rises just the same.

Every find earns a **clue**. Spend it on a hint, or **bank the clue** for
+5 seconds and +150 points. Bank the clue or drown the clock: 90 seconds per
scene, streaks multiply points, stars unlock the next scene.

## Scale

- **36 scenes** — 9 giant heroes (lighthouse, moon bell, clock tower,
  windmill, ferris wheel, pagoda, whale, spire, ship) x 4 skies
  (dawn, dusk, teal night, deep night), all procedurally drawn.
- **288 differences** — 8 per scene, each with a readable name. Finding one
  toasts the exact lie: `FOUND: the lighthouse stripe turned teal +300`.
- **12 tools**, every one real: hint, magnifier (a true 2.2x live lens),
  freeze, drain, sandbag, lantern, compass, bell, net, anchor, spyglass,
  chart.
- **48 curios** in the codex, a scene map with stars, and a ledger that
  audits stars, curios, tool uses and banked clues.

## Play

Open `game/index.html` in a browser (or serve the folder statically).
Tap a difference in either picture. Buttons: HINT, MAGNIFIER, BANK CLUE,
PAUSE, MAP; the 12 TOOLS tab opens the tool drawer.
Keyboard: arrows move the cursor, Enter taps, M lens, B bank, T tools,
P pause. Progress saves to localStorage (sanitized against forged saves).

Screenshot presets: `game/index.html?shot=cover`, `?shot=map`,
`?shot=night`, `?shot=ledger`.

## Develop

```sh
node --test          # 288 differences tappable, 12 tools, flood, bank, saves
node main.ts         # copies game/ + screenshots/, writes dossier.json via vendor/makefun-game.ts (MAKEFUN_OUTPUT_DIR respected)
```

The game core (`game/js/game-core.js`) is pure logic with no canvas
dependency; the renderer draws it. File names encode the mechanics:
`scenes/288-differences-8-per-scene.js`, `tide/wrong-tap-floods-a-street.js`,
`economy/bank-the-clue-or-drown.js`, `tools/magnifier-lens-zoom.js`,
`feedback/named-found-toast.js`.

MIT licensed. Built for the make.fun spot-the-difference bounty.
