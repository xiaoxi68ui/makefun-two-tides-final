import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allDifferences, differencesForScene, TOTAL_DIFFERENCES } from '../game/js/scenes/288-differences-8-per-scene.js';
import { allScenes, SCENE_COUNT } from '../game/js/scenes/36-scenes-9-heroes-4-skies.js';
import { decoysForScene } from '../game/js/scenes/3-decoy-reflections.js';
import { createGame, tapAt } from '../game/js/game-core.js';
import { CURIOS } from '../game/js/state/48-curios-codex.js';
import { TOOLS } from '../game/js/tools/12-tools-all-real.js';

test('36 scenes, 288 differences, 12 tools, 48 curios', () => {
  assert.equal(SCENE_COUNT, 36);
  assert.equal(allScenes().length, 36);
  assert.equal(TOTAL_DIFFERENCES, 288);
  assert.equal(allDifferences().length, 288);
  assert.equal(TOOLS.length, 12);
  assert.equal(CURIOS.length, 48);
  assert.equal(new Set(CURIOS).size, 48);
});

test('every scene has 8 named, non-overlapping differences and 3 decoys', () => {
  for (let s = 0; s < 36; s++) {
    const diffs = differencesForScene(s);
    assert.equal(diffs.length, 8);
    assert.equal(new Set(diffs.map((d) => d.type)).size, 8);
    for (const d of diffs) {
      assert.ok(d.name.length > 8, `name for ${d.type}`);
      assert.ok(d.x > 0.03 && d.x < 0.97 && d.y > 0.03 && d.y < 0.97);
    }
    for (let i = 0; i < diffs.length; i++) {
      for (let j = i + 1; j < diffs.length; j++) {
        const dist = Math.hypot(diffs[i].x - diffs[j].x, diffs[i].y - diffs[j].y);
        assert.ok(dist > 0.09, `scene ${s} diffs ${i}/${j} too close: ${dist}`);
      }
    }
    assert.equal(decoysForScene(s).length, 3);
  }
});

test('all 288 differences are tappable and clear their scene', () => {
  let tapped = 0;
  for (let s = 0; s < 36; s++) {
    const state = createGame(s, 1000);
    for (const diff of [...state.differences]) {
      const result = tapAt(state, diff.x, diff.y, 1000 + tapped);
      assert.equal(result.kind, 'found', `scene ${s} ${diff.type}`);
      tapped += 1;
    }
    assert.equal(state.won, true);
    assert.equal(state.over, true);
    assert.ok(state.stars >= 1 && state.stars <= 3);
  }
  assert.equal(tapped, 288);
});

test('scene 18 is the lighthouse and its stripe toast names the lie', () => {
  const state = createGame(17, 0);
  assert.equal(state.hero.id, 'lighthouse');
  const stripe = state.differences.find((d) => d.type === 'stripe-color');
  assert.equal(stripe.name, 'the lighthouse stripe turned teal');
  tapAt(state, stripe.x, stripe.y, 10);
  assert.match(state.toast, /FOUND: the lighthouse stripe turned teal \+\d+ · 7 TO GO/);
});
