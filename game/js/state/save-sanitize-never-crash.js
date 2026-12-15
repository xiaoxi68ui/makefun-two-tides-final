// Save sanitizing: a forged, corrupted or ancient localStorage save must
// never crash the game or unlock nonsense. Everything is clamped and typed.
import { SCENE_COUNT } from '../scenes/36-scenes-9-heroes-4-skies.js';

export const SAVE_KEY = 'two-tides-one-lie-save-v1';
export const CURIO_COUNT = 48;

export function emptySave() {
  return { unlocked: 1, stars: {}, best: {}, curios: [], toolsUsed: {}, scenesWon: 0 };
}

function clampInt(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(n)));
}

export function sanitizeSave(raw) {
  const save = emptySave();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return save;
  save.unlocked = clampInt(raw.unlocked, 1, SCENE_COUNT, 1);
  save.scenesWon = clampInt(raw.scenesWon, 0, 100000, 0);
  if (raw.stars && typeof raw.stars === 'object') {
    for (const [k, v] of Object.entries(raw.stars)) {
      const scene = clampInt(k, 0, SCENE_COUNT - 1, -1);
      if (scene >= 0 && String(scene) === String(k)) {
        save.stars[scene] = clampInt(v, 0, 3, 0);
      }
    }
  }
  if (raw.best && typeof raw.best === 'object') {
    for (const [k, v] of Object.entries(raw.best)) {
      const scene = clampInt(k, 0, SCENE_COUNT - 1, -1);
      if (scene >= 0 && String(scene) === String(k)) {
        save.best[scene] = clampInt(v, 0, 1000000, 0);
      }
    }
  }
  if (Array.isArray(raw.curios)) {
    save.curios = [...new Set(raw.curios
      .map((c) => clampInt(c, 0, CURIO_COUNT - 1, -1))
      .filter((c) => c >= 0))].sort((a, b) => a - b);
  }
  if (raw.toolsUsed && typeof raw.toolsUsed === 'object') {
    for (const [k, v] of Object.entries(raw.toolsUsed)) {
      if (/^[a-z-]{2,20}$/.test(k)) save.toolsUsed[k] = clampInt(v, 0, 100000, 0);
    }
  }
  return save;
}

export function loadSave(storage) {
  try {
    const text = storage.getItem(SAVE_KEY);
    if (!text) return emptySave();
    return sanitizeSave(JSON.parse(text));
  } catch {
    return emptySave();
  }
}

export function storeSave(storage, save) {
  try {
    storage.setItem(SAVE_KEY, JSON.stringify(sanitizeSave(save)));
    return true;
  } catch {
    return false;
  }
}
