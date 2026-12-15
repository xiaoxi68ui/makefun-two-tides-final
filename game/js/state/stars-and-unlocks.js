// Progression: winning unlocks the next scene, stars and best score are
// kept per scene, curios accumulate in the codex.
import { SCENE_COUNT } from '../scenes/36-scenes-9-heroes-4-skies.js';
import { curioForScene, rareCurioForScene } from './48-curios-codex.js';

export function applyResultToSave(save, sceneIndex, result) {
  if (!result.won) return save;
  save.unlocked = Math.max(save.unlocked, Math.min(SCENE_COUNT, sceneIndex + 2));
  save.stars[sceneIndex] = Math.max(save.stars[sceneIndex] || 0, result.stars);
  save.best[sceneIndex] = Math.max(save.best[sceneIndex] || 0, result.score);
  save.scenesWon += 1;
  const earned = [curioForScene(sceneIndex)];
  if (result.stars >= 3) {
    const rare = rareCurioForScene(sceneIndex);
    if (rare >= 0) earned.push(rare);
  }
  for (const curio of earned) {
    if (!save.curios.includes(curio)) save.curios.push(curio);
  }
  save.curios.sort((a, b) => a - b);
  return save;
}

export function totalStars(save) {
  return Object.values(save.stars).reduce((sum, s) => sum + s, 0);
}
