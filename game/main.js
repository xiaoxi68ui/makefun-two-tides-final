// TWO TIDES, ONE LIE — entry point. Wires the pure game core to the canvas:
// screens (play / map / codex / ledger / help), tool drawer, pause, result,
// pointer + keyboard input, sound, save, and screenshot presets.
import {
  createGame, tapAt, applyTool, bankCurrentClue, tick,
} from './js/game-core.js';
import { LEFT_PANEL, RIGHT_PANEL, W, H, toPanelPoint } from './js/render/layout-1280x720.js';
import { drawPanel } from './js/render/panel-renderer.js';
import { drawTopHud, drawBottomBar } from './js/render/cover-hud-wrong-tap.js';
import { drawThumbnailStrip } from './js/render/thumbnail-strip.js';
import { drawMagnifier } from './js/render/magnifier-inset.js';
import { drawToolDrawer } from './js/render/tool-drawer.js';
import { drawMap } from './js/render/map-36-scenes.js';
import { drawLedger } from './js/render/ledger-big-numbers.js';
import { drawCodex } from './js/render/codex-help-result.js';
import { drawHelp, drawPause, drawResult } from './js/render/help-pause-result-overlays.js';
import { loadSave, storeSave, emptySave } from './js/state/save-sanitize-never-crash.js';
import { applyResultToSave } from './js/state/stars-and-unlocks.js';
import { KEY_ACTIONS, moveCursor } from './js/input/keyboard-cursor-enter-tap.js';
import { ensureAudio, playFind, playWrong, playBell, playBank } from './js/audio/webaudio-tide-bells.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = W;
canvas.height = H;

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const shotMode = Boolean(shot);

let save = shotMode ? demoSave() : loadSave(window.localStorage);
let state = createGame(Math.min(save.unlocked - 1, 35), performance.now());
let screen = 'play';
let drawerOpen = false;
let paused = false;
let resultRecorded = false;
let buttons = [];
let pointer = { x: RIGHT_PANEL.x + RIGHT_PANEL.w * 0.78, y: RIGHT_PANEL.y + RIGHT_PANEL.h * 0.77 };
let cursor = { x: 0.5, y: 0.5 };
let cursorActive = false;
let lastFrame = performance.now();

function demoSave() {
  const demo = emptySave();
  demo.unlocked = 24;
  demo.scenesWon = 23;
  for (let i = 0; i < 23; i++) demo.stars[i] = i % 4 === 3 ? 1 : i % 3 === 2 ? 2 : 3;
  demo.curios = Array.from({ length: 31 }, (_, i) => i);
  demo.toolsUsed = {
    hint: 9, magnifier: 14, freeze: 6, drain: 4, sandbag: 7, lantern: 5,
    compass: 8, bell: 3, net: 4, anchor: 2, spyglass: 6, chart: 5,
  };
  return demo;
}

function persist() {
  if (!shotMode) storeSave(window.localStorage, save);
}

function startScene(sceneIndex) {
  state = createGame(sceneIndex, performance.now());
  screen = 'play';
  drawerOpen = false;
  paused = false;
  resultRecorded = false;
  cursorActive = false;
}

function recordResultIfOver() {
  if (state.over && !resultRecorded) {
    resultRecorded = true;
    applyResultToSave(save, state.sceneIndex, state);
    persist();
  }
}

function useTool(toolId) {
  const before = state.toolsUsedThisScene[toolId] || 0;
  const result = applyTool(state, toolId, performance.now());
  if ((state.toolsUsedThisScene[toolId] || 0) > before) {
    save.toolsUsed[toolId] = (save.toolsUsed[toolId] || 0) + 1;
    persist();
    if (toolId === 'bell') playBell();
  }
  return result;
}

function doTap(panel, px, py) {
  const point = toPanelPoint(panel, px, py);
  const result = tapAt(state, point.x, point.y, performance.now());
  if (result.kind === 'found') playFind(state.streak);
  else if (result.kind === 'wrong' || result.kind === 'decoy') playWrong();
  recordResultIfOver();
}

function handleAction(action) {
  ensureAudio();
  if (action === 'hint') useTool('hint');
  else if (action === 'magnifier') useTool('magnifier');
  else if (action === 'bank') { if (bankCurrentClue(state, performance.now()).ok) playBank(); }
  else if (action === 'pause') paused = true;
  else if (action === 'resume') paused = false;
  else if (action === 'map') screen = 'map';
  else if (action === 'tools') drawerOpen = true;
  else if (action === 'close') { drawerOpen = false; paused = false; }
  else if (action === 'retry') startScene(state.sceneIndex);
  else if (action.startsWith('tool:')) useTool(action.slice(5));
  else if (action.startsWith('scene:')) startScene(Number(action.slice(6)));
  else if (action.startsWith('nav:')) {
    screen = action.slice(4);
    drawerOpen = false;
    paused = false;
  }
}

function addButton(rect, action) {
  buttons.push({ ...rect, action });
}

function draw(now) {
  buttons = [];
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#160b33');
  bg.addColorStop(1, '#0d0620');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  if (screen === 'map') { drawMap(ctx, state, save, addButton); return; }
  if (screen === 'ledger') { drawLedger(ctx, state, save, addButton); return; }
  if (screen === 'codex') { drawCodex(ctx, save, addButton); return; }
  if (screen === 'help') { drawHelp(ctx, addButton); return; }
  drawPanel(ctx, LEFT_PANEL, state, 'left', now);
  drawPanel(ctx, RIGHT_PANEL, state, 'right', now, { cursor: cursorActive ? cursor : null });
  if (state.magnifierOn) drawMagnifier(ctx, state, pointer.x, pointer.y, now);
  drawTopHud(ctx, state, now);
  drawBottomBar(ctx, state, addButton, {});
  drawThumbnailStrip(ctx, state, save, addButton);
  if (drawerOpen) drawToolDrawer(ctx, state, addButton);
  else if (paused) drawPause(ctx, addButton);
  else if (state.over) drawResult(ctx, state, addButton);
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (screen === 'play' && !paused && !drawerOpen && !shotMode) {
    tick(state, dt, now);
    recordResultIfOver();
  } else if (shotMode) {
    tick(state, 0, now); // keep flood easing settled without draining the clock
  }
  draw(now);
  requestAnimationFrame(frame);
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (W / rect.width),
    y: (event.clientY - rect.top) * (H / rect.height),
  };
}

canvas.addEventListener('pointermove', (event) => {
  pointer = canvasPoint(event);
  cursorActive = false;
});

canvas.addEventListener('pointerdown', (event) => {
  ensureAudio();
  const point = canvasPoint(event);
  pointer = point;
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h) {
      handleAction(b.action);
      return;
    }
  }
  if (screen !== 'play' || paused || drawerOpen || state.over) return;
  for (const panel of [LEFT_PANEL, RIGHT_PANEL]) {
    if (point.x >= panel.x && point.x <= panel.x + panel.w &&
        point.y >= panel.y && point.y <= panel.y + panel.h) {
      doTap(panel, point.x, point.y);
      return;
    }
  }
});

window.addEventListener('keydown', (event) => {
  const action = KEY_ACTIONS[event.key] || KEY_ACTIONS[event.key.toLowerCase()];
  if (!action) return;
  event.preventDefault();
  ensureAudio();
  if (['left', 'right', 'up', 'down'].includes(action)) {
    cursor = moveCursor(cursor, action);
    cursorActive = true;
    pointer = {
      x: RIGHT_PANEL.x + cursor.x * RIGHT_PANEL.w,
      y: RIGHT_PANEL.y + cursor.y * RIGHT_PANEL.h,
    };
  } else if (action === 'tap') {
    if (screen === 'play' && !paused && !drawerOpen && !state.over) {
      const result = tapAt(state, cursor.x, cursor.y, performance.now());
      if (result.kind === 'found') playFind(state.streak);
      else if (result.kind === 'wrong' || result.kind === 'decoy') playWrong();
      recordResultIfOver();
    }
  } else if (action === 'tools') drawerOpen = !drawerOpen;
  else if (action === 'magnifier') useTool('magnifier');
  else if (action === 'bank') { if (bankCurrentClue(state, performance.now()).ok) playBank(); }
  else if (action === 'hint') useTool('hint');
  else if (action === 'pause') paused = !paused;
  else if (action === 'close') { drawerOpen = false; paused = false; if (screen !== 'play') screen = 'play'; }
});

function fitCanvas() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

// Screenshot presets: deterministic mid-game states for the four cover shots.
function applyShotPreset(name) {
  const now = performance.now();
  if (name === 'cover') {
    startScene(17); // Scene 18: lighthouse at dusk
    const [moon, stripe, third] = state.differences;
    state.found = [moon.id, third.id, stripe.id];
    for (const id of state.found) state.foundAt[id] = now - 3000;
    state.tide = 2; state.tideShown = 2;
    state.timeLeft = 42;
    state.streak = 4; state.bestStreak = 4;
    state.score = 900; state.clues = 3; state.banked = 1;
    state.magnifierOn = true;
    pointer = { x: 1096, y: 392 }; // lens over the crimson banner lie
    state.toast = 'FOUND: the lighthouse stripe turned teal +300 · 5 TO GO';
    state.toastKind = 'found'; state.toastAt = now - 3000;
  } else if (name === 'night') {
    startScene(34); // Scene 35: Moon Bell, deep night
    state.found = state.differences.slice(0, 7).map((d) => d.id);
    for (const id of state.found) state.foundAt[id] = now - 3000;
    state.tide = 4; state.tideShown = 4;
    state.timeLeft = 18;
    state.streak = 0; state.bestStreak = 6;
    state.score = 2450; state.clues = 4; state.banked = 2;
    state.magnifierOn = true;
    const last = state.differences[7];
    pointer = {
      x: RIGHT_PANEL.x + last.x * RIGHT_PANEL.w,
      y: RIGHT_PANEL.y + last.y * RIGHT_PANEL.h,
    };
    state.toast = 'WRONG TAP: Harbor Steps flooded · tide 4/6';
    state.toastKind = 'wrong'; state.toastAt = now - 3000;
  } else if (name === 'map') {
    startScene(17);
    screen = 'map';
  } else if (name === 'ledger') {
    startScene(17);
    state.score = 900; state.clues = 3; state.banked = 1; state.bestStreak = 4;
    screen = 'ledger';
  }
}

if (shotMode) applyShotPreset(shot);
window.__twoTides = { get state() { return state; }, get save() { return save; }, startScene, useTool };
requestAnimationFrame(frame);
