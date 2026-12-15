// 36 scenes x 8 differences = 288 differences, generated deterministically.
// The moon and the hero stripe always lie; the other six rotate through the
// remaining ten types so every scene mixes sky, hero, street and harbor lies.
import { DIFFERENCE_TYPES, SIGNATURE_TYPES } from './difference-names-you-can-read.js';
import { heroForScene, SCENE_COUNT } from './36-scenes-9-heroes-4-skies.js';
import { hashSeed, mulberry32 } from '../rng/seeded-deterministic.js';

export const DIFFERENCES_PER_SCENE = 8;
export const TOTAL_DIFFERENCES = SCENE_COUNT * DIFFERENCES_PER_SCENE; // 288

export function differencesForScene(sceneIndex) {
  const hero = heroForScene(sceneIndex);
  const rng = mulberry32(hashSeed(`scene-${sceneIndex}-differences`));
  const rest = DIFFERENCE_TYPES.filter((d) => !SIGNATURE_TYPES.includes(d.type));
  const rotated = rest.map((_, i) => rest[(i + sceneIndex * 3) % rest.length]);
  const chosen = [
    ...DIFFERENCE_TYPES.filter((d) => SIGNATURE_TYPES.includes(d.type)),
    ...rotated.slice(0, DIFFERENCES_PER_SCENE - SIGNATURE_TYPES.length),
  ];
  return chosen.map((def, i) => {
    // Tiny deterministic jitter keeps scenes from feeling stamped out,
    // while the fixed slots guarantee differences never overlap.
    const jx = (rng() - 0.5) * 0.02;
    const jy = (rng() - 0.5) * 0.02;
    return {
      id: `${sceneIndex}-${def.type}`,
      index: i,
      type: def.type,
      category: def.category,
      x: def.slot[0] + jx,
      y: def.slot[1] + jy,
      r: def.r,
      name: def.name(hero),
    };
  });
}

export function allDifferences() {
  return Array.from({ length: SCENE_COUNT }, (_, i) => differencesForScene(i)).flat();
}
