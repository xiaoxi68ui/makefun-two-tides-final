// Core game state machine. Pure logic, no canvas: the renderer draws this
// state and the tests drive it directly.
import { differencesForScene, DIFFERENCES_PER_SCENE } from './scenes/288-differences-8-per-scene.js';
import { decoysForScene } from './scenes/3-decoy-reflections.js';
import { heroForScene } from './scenes/36-scenes-9-heroes-4-skies.js';
import { MAX_TIDE, STREET_NAMES } from './tide/wrong-tap-floods-a-street.js';
import { bankClue, spendClueOnHint } from './economy/bank-the-clue-or-drown.js';
import { pointsForFind, starsForResult } from './economy/combo-streak-scoring.js';
import { freshCharges, toolById } from './tools/12-tools-all-real.js';
import { foundToast, wrongToast, decoyToast } from './feedback/named-found-toast.js';

export const SCENE_SECONDS = 90;

export function createGame(sceneIndex, now = 0) {
  return {
    sceneIndex,
    hero: heroForScene(sceneIndex),
    differences: differencesForScene(sceneIndex),
    decoys: decoysForScene(sceneIndex),
    found: [],            // difference ids, in find order
    foundAt: {},          // id -> timestamp, drives ring overshoot
    tide: 0,
    tideShown: 0,         // eased flood level for rendering
    timeLeft: SCENE_SECONDS,
    score: 0,
    streak: 0,
    bestStreak: 0,
    clues: 1,             // start with one clue so HINT works immediately
    banked: 0,
    spent: 0,
    charges: freshCharges(),
    toolsUsedThisScene: {},
    magnifierOn: false,
    frozenUntil: 0,
    anchoredUntil: 0,
    sandbagArmed: false,
    netArmed: false,
    lanternOn: false,
    hintId: null,
    compassId: null,
    bellMarkId: null,
    spyglassOn: false,
    chartOn: false,
    toast: 'Two tides, one lie. Tap a difference in either picture.',
    toastKind: 'info',
    toastAt: now,
    over: false,
    won: false,
    stars: 0,
    wrongTaps: 0,
    decoyTaps: 0,
  };
}

export function remaining(state) {
  return state.differences.filter((d) => !state.found.includes(d.id));
}

export function remainingCount(state) {
  return DIFFERENCES_PER_SCENE - state.found.length;
}

function setToast(state, text, kind, now) {
  state.toast = text;
  state.toastKind = kind;
  state.toastAt = now;
}

function finish(state, won, now) {
  state.over = true;
  state.won = won;
  state.stars = starsForResult({ won, tide: state.tide, timeLeft: state.timeLeft });
  if (won) {
    state.score += Math.floor(state.timeLeft) * 10;
    setToast(state, `SCENE CLEAR · ${state.stars} star${state.stars === 1 ? '' : 's'} · score ${state.score}`, 'found', now);
  }
}

// Tap in panel-normalized coordinates (either picture, same geometry).
export function tapAt(state, x, y, now = 0) {
  if (state.over) return { kind: 'over' };
  const hit = remaining(state).find((d) => Math.hypot(d.x - x, (d.y - y) * 1.2) <= d.r);
  if (hit) {
    const points = pointsForFind(state.streak);
    state.found.push(hit.id);
    state.foundAt[hit.id] = now;
    state.score += points;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.clues += 1;
    if (state.hintId === hit.id) state.hintId = null;
    if (state.compassId === hit.id) state.compassId = null;
    if (state.bellMarkId === hit.id) state.bellMarkId = null;
    setToast(state, foundToast(hit, points, remainingCount(state)), 'found', now);
    if (remainingCount(state) === 0) finish(state, true, now);
    return { kind: 'found', diff: hit, points };
  }
  const decoy = state.decoys.find((d) => Math.hypot(d.x - x, (d.y - y) * 1.2) <= d.r);
  if (decoy && state.netArmed) {
    state.netArmed = false;
    setToast(state, 'NET: decoy reflection caught. No flood.', 'info', now);
    return { kind: 'decoy-caught', decoy };
  }
  // Wrong tap: the tide rises and floods a street.
  state.streak = 0;
  state.wrongTaps += 1;
  if (decoy) state.decoyTaps += 1;
  if (state.sandbagArmed) {
    state.sandbagArmed = false;
    setToast(state, 'SANDBAG held the flood. Street saved.', 'info', now);
    return { kind: 'blocked', decoy: Boolean(decoy) };
  }
  if (now < state.anchoredUntil) {
    setToast(state, 'ANCHOR holds: the tide cannot rise yet.', 'info', now);
    return { kind: 'blocked', decoy: Boolean(decoy) };
  }
  state.tide = Math.min(MAX_TIDE, state.tide + 1);
  if (decoy) setToast(state, decoyToast(), 'wrong', now);
  else setToast(state, wrongToast(STREET_NAMES[state.tide - 1], state.tide, MAX_TIDE), 'wrong', now);
  if (state.tide >= MAX_TIDE) {
    finish(state, false, now);
    setToast(state, 'SIX STREETS DROWNED. The tide wins this scene.', 'wrong', now);
  }
  return { kind: decoy ? 'decoy' : 'wrong', tide: state.tide };
}

export function applyTool(state, toolId, now = 0) {
  const tool = toolById(toolId);
  if (!tool) return { ok: false, message: 'Unknown tool' };
  if (state.over && toolId !== 'magnifier') return { ok: false, message: 'Scene is over' };
  if (state.charges[toolId] <= 0) {
    setToast(state, `${tool.name}: no charges left this scene.`, 'info', now);
    return { ok: false, message: 'No charges left' };
  }
  const left = remaining(state);
  let message = '';
  switch (toolId) {
    case 'hint': {
      if (!left.length) return { ok: false, message: 'Nothing left to hint' };
      const spend = spendClueOnHint(state);
      if (!spend.ok) { setToast(state, spend.message, 'info', now); return spend; }
      state.hintId = left[0].id;
      message = `HINT: look near the ${left[0].category}. One lie is ringed.`;
      break;
    }
    case 'magnifier':
      state.magnifierOn = !state.magnifierOn;
      message = state.magnifierOn ? 'MAGNIFIER on: the lens follows your pointer.' : 'MAGNIFIER off.';
      break;
    case 'freeze':
      state.frozenUntil = now + 8000;
      message = 'FREEZE: the clock stops for 8 seconds.';
      break;
    case 'drain':
      if (state.tide <= 0) { setToast(state, 'DRAIN: streets are already dry.', 'info', now); return { ok: false, message: 'Already dry' }; }
      state.tide -= 1;
      message = `DRAIN: one street pumped dry. Tide ${state.tide}/${MAX_TIDE}.`;
      break;
    case 'sandbag':
      state.sandbagArmed = true;
      message = 'SANDBAG placed: the next flood is blocked.';
      break;
    case 'lantern':
      state.lanternOn = true;
      message = 'LANTERN lit: decoy reflections glow amber.';
      break;
    case 'compass':
      if (!left.length) return { ok: false, message: 'Nothing left' };
      state.compassId = left[left.length - 1].id;
      message = 'COMPASS: the arrow points at a remaining lie.';
      break;
    case 'bell':
      if (!left.length) return { ok: false, message: 'Nothing left' };
      state.bellMarkId = left[Math.floor(left.length / 2)].id;
      message = 'BELL rings: one difference is marked with a chime.';
      break;
    case 'net':
      state.netArmed = true;
      message = 'NET ready: the next decoy tap is caught.';
      break;
    case 'anchor':
      state.anchoredUntil = now + 15000;
      message = 'ANCHOR dropped: tide cannot rise for 15 seconds.';
      break;
    case 'spyglass': {
      state.spyglassOn = true;
      const cats = {};
      for (const d of left) cats[d.category] = (cats[d.category] || 0) + 1;
      message = 'SPYGLASS: remaining lies by kind: ' +
        Object.entries(cats).map(([k, v]) => `${k} x${v}`).join(', ');
      break;
    }
    case 'chart': {
      state.chartOn = true;
      const q = [0, 0, 0, 0];
      for (const d of left) q[(d.y >= 0.5 ? 2 : 0) + (d.x >= 0.5 ? 1 : 0)] += 1;
      message = `CHART: top-left ${q[0]}, top-right ${q[1]}, bottom-left ${q[2]}, bottom-right ${q[3]}.`;
      break;
    }
    default:
      return { ok: false, message: 'Unknown tool' };
  }
  if (toolId !== 'magnifier') state.charges[toolId] -= 1;
  state.toolsUsedThisScene[toolId] = (state.toolsUsedThisScene[toolId] || 0) + 1;
  setToast(state, message, 'info', now);
  return { ok: true, message };
}

export function bankCurrentClue(state, now = 0) {
  const result = bankClue(state);
  setToast(state, result.message, result.ok ? 'found' : 'info', now);
  return result;
}

export function tick(state, dtSeconds, now = 0) {
  // Ease the rendered flood toward the real tide level.
  const target = state.tide;
  state.tideShown += (target - state.tideShown) * Math.min(1, dtSeconds * 3);
  if (Math.abs(target - state.tideShown) < 0.001) state.tideShown = target;
  if (state.over) return;
  if (now < state.frozenUntil) return;
  state.timeLeft -= dtSeconds;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    finish(state, false, now);
    setToast(state, 'TIME: the clock drowned. Bank clues to buy seconds.', 'wrong', now);
  }
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
