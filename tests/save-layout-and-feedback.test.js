import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeSave, loadSave, emptySave } from '../game/js/state/save-sanitize-never-crash.js';
import { applyResultToSave, totalStars } from '../game/js/state/stars-and-unlocks.js';
import { panelCoverage, PANEL_W, PANEL_H } from '../game/js/render/layout-1280x720.js';
import { foundToast } from '../game/js/feedback/named-found-toast.js';
import { ringScale, easeOutBack } from '../game/js/feedback/found-ring-overshoot.js';
import { moveCursor } from '../game/js/input/keyboard-cursor-enter-tap.js';
import { lensSourceRect } from '../game/js/tools/magnifier-lens-zoom.js';

test('forged saves are sanitized, never crash, never over-unlock', () => {
  const forged = {
    unlocked: 9999, scenesWon: -50,
    stars: { 0: 99, 35: 2, 99: 3, '-1': 3, x: 3 },
    best: { 0: 10 ** 12 },
    curios: [0, 0, 47, 48, -3, '7', null, {}],
    toolsUsed: { hint: 5, 'bad key!': 9, drain: -2 },
  };
  const save = sanitizeSave(forged);
  assert.equal(save.unlocked, 36);
  assert.equal(save.scenesWon, 0);
  assert.deepEqual(save.stars, { 0: 3, 35: 2 });
  assert.deepEqual(save.curios, [0, 7, 47]);
  assert.deepEqual(save.toolsUsed, { hint: 5, drain: 0 });
  for (const junk of [null, undefined, 42, 'text', [], { stars: 'x' }]) {
    assert.deepEqual(sanitizeSave(junk), emptySave());
  }
  const brokenStorage = { getItem: () => '{not json' };
  assert.deepEqual(loadSave(brokenStorage), emptySave());
});

test('winning unlocks the next scene, banks stars and curios', () => {
  const save = emptySave();
  applyResultToSave(save, 0, { won: true, stars: 3, score: 1200 });
  assert.equal(save.unlocked, 2);
  assert.equal(totalStars(save), 3);
  assert.ok(save.curios.includes(0));
  assert.ok(save.curios.includes(36)); // rare curio for 3-star scene 1
  applyResultToSave(save, 1, { won: false, stars: 0, score: 0 });
  assert.equal(save.unlocked, 2);
});

test('the two pictures cover at least 65% of the 1280x720 frame', () => {
  assert.equal(PANEL_W, 612);
  assert.equal(PANEL_H, 512);
  assert.ok(panelCoverage() >= 0.65, `coverage ${panelCoverage()}`);
});

test('named feedback and overshoot motion behave', () => {
  assert.equal(
    foundToast({ name: 'the moon turned ember orange' }, 250, 4),
    'FOUND: the moon turned ember orange +250 · 4 TO GO');
  assert.equal(foundToast({ name: 'x' }, 100, 0), 'FOUND: x +100 · SCENE CLEAR');
  assert.ok(easeOutBack(0.6) > 1); // overshoots before settling
  assert.equal(ringScale(10000), 1);
  assert.ok(ringScale(120) > 0.2);
});

test('keyboard cursor clamps to the picture; lens rect stays inside', () => {
  let cursor = { x: 0.99, y: 0.01 };
  cursor = moveCursor(cursor, 'right');
  cursor = moveCursor(cursor, 'up');
  assert.ok(cursor.x <= 0.99 && cursor.y >= 0.01);
  const panel = { x: 652, y: 104, w: 612, h: 512 };
  const rect = lensSourceRect(652, 104, panel);
  assert.ok(rect.sx >= panel.x && rect.sy >= panel.y);
  assert.ok(rect.sx + rect.size <= panel.x + panel.w + 0.001);
});
