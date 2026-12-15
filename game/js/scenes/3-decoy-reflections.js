// Three decoys per scene: shimmering reflections in the floodwater that look
// like differences but are not. Tapping one floods a street like any wrong
// tap, unless the net tool is armed. The lantern tool makes them glow.
import { hashSeed, mulberry32 } from '../rng/seeded-deterministic.js';

export const DECOYS_PER_SCENE = 3;

export function decoysForScene(sceneIndex) {
  const rng = mulberry32(hashSeed(`scene-${sceneIndex}-decoys`));
  const anchors = [[0.14, 0.90], [0.52, 0.94], [0.86, 0.90]];
  return anchors.map(([x, y], i) => ({
    id: `${sceneIndex}-decoy-${i}`,
    x: x + (rng() - 0.5) * 0.04,
    y: y + (rng() - 0.5) * 0.02,
    r: 0.055,
    name: 'a decoy reflection, not a difference',
  }));
}
