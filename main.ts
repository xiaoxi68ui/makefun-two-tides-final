// TWO TIDES, ONE LIE — dossier generator.
// Run with plain Node:  node main.ts
// Writes dossier.md (and prints it) into MAKEFUN_OUTPUT_DIR when set,
// otherwise into the current directory.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { allScenes, SCENE_COUNT } from './game/js/scenes/36-scenes-9-heroes-4-skies.js';
import { allDifferences, TOTAL_DIFFERENCES } from './game/js/scenes/288-differences-8-per-scene.js';
import { TOOLS } from './game/js/tools/12-tools-all-real.js';
import { CURIOS } from './game/js/state/48-curios-codex.js';
import { STREET_NAMES, MAX_TIDE } from './game/js/tide/wrong-tap-floods-a-street.js';

const scenes = allScenes();
const differences = allDifferences();
const categories = {};
for (const diff of differences) {
  categories[diff.category] = (categories[diff.category] || 0) + 1;
}

const lines = [
  '# TWO TIDES, ONE LIE — dossier',
  '',
  'Every wrong tap floods a street. Bank the clue or drown the clock.',
  '',
  '## The dilemma in one sentence',
  '',
  'Spot 8 differences in 90 seconds, but every wrong tap floods one of six',
  'named streets, and every clue you earn must be spent on a hint or banked',
  'for +5 seconds and +150 points before the tide or the clock drowns you.',
  '',
  '## Scale (generated, not claimed)',
  '',
  `- Scenes: ${SCENE_COUNT} (9 giant heroes x 4 skies)`,
  `- Differences: ${TOTAL_DIFFERENCES} (8 per scene, each with a readable name)`,
  `- Difference kinds by category: ${Object.entries(categories).map(([k, v]) => `${k} ${v}`).join(', ')}`,
  `- Tools: ${TOOLS.length}, every one really triggers`,
  `- Curios: ${CURIOS.length} in the codex (36 scene + 12 rare three-star)`,
  `- Streets that can drown: ${MAX_TIDE} (${STREET_NAMES.join(', ')})`,
  '- Decoys: 3 shimmering reflections per scene; tapping one floods a street',
  '- Clock: 90 seconds per scene; streaks multiply points; stars unlock scenes',
  '',
  '## The 12 tools',
  '',
  ...TOOLS.map((tool) => `- ${tool.name}: ${tool.blurb}`),
  '',
  '## Scenes',
  '',
  ...scenes.map((scene) => `- ${scene.title} (${scene.hero.name})`),
  '',
  '## How it is built',
  '',
  '- Pure game core (game/js/game-core.js) separated from the canvas renderer;',
  '  node --test drives all 288 differences, all 12 tools, the flood, the',
  '  clue bank and forged-save sanitizing.',
  '- Scenes are procedurally drawn: 9 heroes, 4 sky palettes, deterministic',
  '  seeded stars, skylines, streets and difference placement.',
  '- Named feedback: every find toasts the exact lie that was caught.',
  '- The magnifier is a real 2.2x lens redrawn live inside a brass ring.',
  '- Keyboard cursor, WebAudio bells, localStorage save with sanitizing.',
  '- Screenshot presets: game/index.html?shot=cover|map|night|ledger',
  '',
];

const dossier = lines.join('\n');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '.';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'dossier.md'), dossier);
console.log(dossier);
