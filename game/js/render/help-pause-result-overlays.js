// Help screen, pause overlay and result overlay.
import { drawNav } from './nav-five-screens.js';
import { drawButton } from './cover-hud-wrong-tap.js';
import { MAX_TIDE } from '../tide/wrong-tap-floods-a-street.js';

export function drawHelp(ctx, addButton) {
  const bg = ctx.createLinearGradient(0, 0, 0, 720);
  bg.addColorStop(0, '#0d2b12'); bg.addColorStop(1, '#14532d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#7dffb0';
  ctx.font = '900 64px system-ui, sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('HOW TO PLAY', 36, 56);
  const lines = [
    'Two pictures. Eight differences. One of them is lying.',
    'Tap a difference in either picture to ring it and name the lie.',
    'WRONG TAP = TIDE RISES. Six flooded streets and the scene drowns.',
    'Three shimmering reflections are decoys. Tapping one floods a street.',
    'Every find earns a clue. Spend it on a HINT, or BANK it: +5s, +150.',
    '90 seconds per scene. Streaks multiply points. Stars unlock scenes.',
    '12 tools in the drawer (T): freeze, drain, sandbag, lantern, compass,',
    'bell, net, anchor, spyglass, chart, hint and the magnifier lens.',
    'Keyboard: arrows move the cursor, Enter taps, M lens, B bank, P pause.',
  ];
  ctx.font = 'bold 30px system-ui, sans-serif';
  lines.forEach((line, i) => {
    ctx.fillStyle = i === 2 ? '#ff8fa0' : '#ffffff';
    ctx.fillText(line, 48, 140 + i * 54);
  });
  drawNav(ctx, addButton, 'help');
}

export function drawPause(ctx, addButton) {
  ctx.fillStyle = 'rgba(5,2,16,0.78)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 84px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('PAUSED', 640, 260);
  ctx.font = 'bold 28px system-ui, sans-serif';
  ctx.fillStyle = '#cfd8ff';
  ctx.fillText('The tide waits for no one. Well, just this once.', 640, 330);
  addButton(drawButton(ctx, 500, 390, 280, 60, 'RESUME', { color: '#0d7a3a', fontSize: 30 }), 'resume');
  addButton(drawButton(ctx, 500, 468, 280, 60, 'MAP', { color: '#06394a', fontSize: 30 }), 'nav:map');
}

export function drawResult(ctx, state, addButton) {
  ctx.fillStyle = 'rgba(5,2,16,0.72)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = state.won ? '#7dffb0' : '#ff2d3f';
  ctx.font = '900 80px system-ui, sans-serif';
  ctx.fillText(state.won ? 'SCENE CLEAR' : 'THE TIDE WINS', 640, 210);
  ctx.font = '64px system-ui, sans-serif';
  ctx.fillStyle = '#ffd76a';
  ctx.fillText('★'.repeat(state.stars) + '☆'.repeat(3 - state.stars), 640, 292);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 32px system-ui, sans-serif';
  ctx.fillText(
    `Found ${state.found.length}/8 · tide ${state.tide}/${MAX_TIDE} · score ${state.score} · banked ${state.banked}`,
    640, 362);
  ctx.font = 'bold 27px system-ui, sans-serif';
  ctx.fillStyle = '#cfd8ff';
  ctx.fillText(state.toast, 640, 412);
  addButton(drawButton(ctx, 380, 468, 240, 60, 'RETRY', { color: '#3d1663', fontSize: 29 }), 'retry');
  if (state.won && state.sceneIndex < 35) {
    addButton(drawButton(ctx, 652, 468, 240, 60, 'NEXT SCENE', { color: '#0d7a3a', fontSize: 29 }),
      `scene:${state.sceneIndex + 1}`);
  } else {
    addButton(drawButton(ctx, 652, 468, 240, 60, 'MAP', { color: '#06394a', fontSize: 29 }), 'nav:map');
  }
}
