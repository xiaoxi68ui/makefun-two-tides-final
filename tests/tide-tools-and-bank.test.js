import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, tapAt, applyTool, bankCurrentClue, tick } from '../game/js/game-core.js';
import { TOOLS } from '../game/js/tools/12-tools-all-real.js';
import { MAX_TIDE } from '../game/js/tide/wrong-tap-floods-a-street.js';

const EMPTY = { x: 0.05, y: 0.5 }; // left edge, far from every slot and decoy

test('wrong taps flood streets; six drown the scene', () => {
  const state = createGame(0, 0);
  for (let i = 1; i <= MAX_TIDE; i++) {
    const result = tapAt(state, EMPTY.x, EMPTY.y, i * 100);
    assert.equal(result.kind, 'wrong');
    assert.equal(state.tide, i);
  }
  assert.equal(state.over, true);
  assert.equal(state.won, false);
  assert.match(state.toast, /SIX STREETS DROWNED/);
});

test('decoy reflections flood too, unless the net is armed', () => {
  const state = createGame(2, 0);
  const decoy = state.decoys[0];
  assert.equal(tapAt(state, decoy.x, decoy.y, 10).kind, 'decoy');
  assert.equal(state.tide, 1);
  assert.equal(applyTool(state, 'net', 20).ok, true);
  assert.equal(tapAt(state, decoy.x, decoy.y, 30).kind, 'decoy-caught');
  assert.equal(state.tide, 1);
});

test('bank the clue: +5 seconds and +150 points; empty bank refuses', () => {
  const state = createGame(0, 0);
  state.clues = 0;
  assert.equal(bankCurrentClue(state, 0).ok, false);
  const diff = state.differences[0];
  tapAt(state, diff.x, diff.y, 10);
  assert.equal(state.clues, 1);
  const timeBefore = state.timeLeft;
  const scoreBefore = state.score;
  assert.equal(bankCurrentClue(state, 20).ok, true);
  assert.equal(state.timeLeft, timeBefore + 5);
  assert.equal(state.score, scoreBefore + 150);
  assert.equal(state.banked, 1);
});

test('hint spends a clue and rings a remaining difference', () => {
  const state = createGame(0, 0);
  assert.equal(applyTool(state, 'hint', 0).ok, true);
  assert.ok(state.hintId);
  assert.equal(state.clues, 0);
  assert.equal(applyTool(state, 'hint', 10).ok, false); // no clue left
});

test('all 12 tools really trigger with an observable effect', () => {
  for (const tool of TOOLS) {
    const state = createGame(5, 1000);
    state.tide = 2; // so drain has something to pump
    state.clues = 3;
    const snapshot = JSON.stringify(state, (k, v) => (k === 'differences' || k === 'decoys' ? undefined : v));
    const result = applyTool(state, tool.id, 1000);
    assert.equal(result.ok, true, `${tool.id} should trigger`);
    const after = JSON.stringify(state, (k, v) => (k === 'differences' || k === 'decoys' ? undefined : v));
    assert.notEqual(after, snapshot, `${tool.id} must change state`);
    assert.equal(state.toolsUsedThisScene[tool.id], 1);
  }
});

test('freeze stops the clock, anchor and sandbag block floods, drain lowers tide', () => {
  const state = createGame(0, 0);
  applyTool(state, 'freeze', 0);
  tick(state, 5, 1000);
  assert.equal(state.timeLeft, 90);
  tick(state, 5, 9000); // freeze expired
  assert.equal(state.timeLeft, 85);

  applyTool(state, 'sandbag', 10000);
  tapAt(state, EMPTY.x, EMPTY.y, 10100);
  assert.equal(state.tide, 0);
  applyTool(state, 'anchor', 11000);
  tapAt(state, EMPTY.x, EMPTY.y, 11100);
  assert.equal(state.tide, 0);
  tapAt(state, EMPTY.x, EMPTY.y, 30000); // anchor expired
  assert.equal(state.tide, 1);
  applyTool(state, 'drain', 30100);
  assert.equal(state.tide, 0);
});

test('clock running out loses; streaks multiply points', () => {
  const state = createGame(0, 0);
  const [a, b] = state.differences;
  const first = tapAt(state, a.x, a.y, 0);
  const second = tapAt(state, b.x, b.y, 100);
  assert.equal(first.points, 100);
  assert.equal(second.points, 150);
  assert.equal(state.streak, 2);
  tick(state, 200, 1000);
  assert.equal(state.over, true);
  assert.equal(state.won, false);
  assert.match(state.toast, /TIME/);
});

test('spyglass and chart report the remaining lies', () => {
  const state = createGame(0, 0);
  const spy = applyTool(state, 'spyglass', 0);
  assert.match(spy.message, /SPYGLASS: remaining lies by kind:/);
  const chart = applyTool(state, 'chart', 0);
  assert.match(chart.message, /CHART: top-left \d+, top-right \d+, bottom-left \d+, bottom-right \d+/);
  assert.equal(state.chartOn, true);
});
