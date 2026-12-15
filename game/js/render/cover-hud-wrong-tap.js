// Cover HUD: the consequence is the headline. WRONG TAP = TIDE RISES in red,
// a pink LEFT block, the clock, scene progress, the named-feedback toast,
// and the scale strip with word buttons along the bottom.
import { W, H } from './layout-1280x720.js';
import { remainingCount, formatClock } from '../game-core.js';
import { toastOffset } from '../feedback/found-ring-overshoot.js';
import { MAX_TIDE } from '../tide/wrong-tap-floods-a-street.js';

export function drawButton(ctx, x, y, w, h, label, opts = {}) {
  ctx.fillStyle = opts.color || '#241436';
  ctx.strokeStyle = opts.border || 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = opts.text || '#ffffff';
  ctx.font = `bold ${opts.fontSize || 24}px system-ui, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  return { x, y, w, h };
}

export function drawTopHud(ctx, state, now) {
  ctx.textBaseline = 'middle';
  // consequence headline
  ctx.fillStyle = '#ff2d3f';
  ctx.font = '900 37px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('WRONG TAP = TIDE RISES', 16, 32);
  // pink LEFT block
  const left = remainingCount(state);
  ctx.fillStyle = '#ff2d78';
  ctx.beginPath(); ctx.roundRect(508, 7, 158, 50, 12); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 36px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${left} LEFT`, 587, 34);
  // clock
  const frozen = now < state.frozenUntil;
  ctx.fillStyle = state.timeLeft <= 15 && !state.over ? '#ff2d3f' : '#ffffff';
  ctx.font = '900 42px system-ui, sans-serif';
  ctx.fillText(frozen ? `${formatClock(state.timeLeft)}*` : formatClock(state.timeLeft), 736, 34);
  // progress line
  ctx.fillStyle = '#cfd8ff';
  ctx.font = 'bold 25px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    `SCENE ${state.sceneIndex + 1}/36 · FOUND ${state.found.length}/8 · STREAK x${Math.max(1, state.streak)}`,
    812, 34);
  // named-feedback toast bar
  const dy = toastOffset(now - state.toastAt);
  const colors = { found: '#0d7a3a', wrong: '#b30f2a', info: '#1c3f8f' };
  ctx.fillStyle = colors[state.toastKind] || colors.info;
  ctx.beginPath(); ctx.roundRect(16, 64 + dy, W - 32, 34, 9); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 25px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(state.toast, 30, 82 + dy);
}

export function drawBottomBar(ctx, state, addButton, ui) {
  // scale strip (the 12 TOOLS segment also opens the tool drawer)
  ctx.fillStyle = '#ffd76a';
  ctx.font = '900 27px system-ui, sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('36 SCENES · 288 DIFFERENCES · 12 TOOLS · 48 CURIOS', 16, 636);
  addButton({ x: 560, y: 618, w: 170, h: 36 }, 'tools');
  // tide pips + clue economy readout
  ctx.font = 'bold 23px system-ui, sans-serif';
  ctx.fillStyle = '#7dffb0';
  ctx.fillText(`SCORE ${state.score} · CLUES ${state.clues}`, 812, 636);
  ctx.fillStyle = '#cfd8ff';
  ctx.fillText(`TIDE ${state.tide}/${MAX_TIDE}`, 1078, 636);
  for (let i = 0; i < MAX_TIDE; i++) {
    ctx.fillStyle = i < state.tide ? '#1e90e8' : 'rgba(255,255,255,0.22)';
    ctx.beginPath(); ctx.arc(1176 + i * 17, 636, 7, 0, Math.PI * 2); ctx.fill();
  }
  // five word buttons; the other tools live in the drawer (T key or tab)
  const buttons = [
    ['HINT', 'hint', '#0d7a3a'],
    ['MAGNIFIER', 'magnifier', state.magnifierOn ? '#b45cff' : '#3d1663'],
    ['BANK CLUE', 'bank', '#8a5a1e'],
    ['PAUSE', 'pause', '#241436'],
    ['MAP', 'map', '#06394a'],
  ];
  let bx = 16;
  for (const [label, action, color] of buttons) {
    const w = label.length > 7 ? 200 : 138;
    const rect = drawButton(ctx, bx, 656, w, 52, label, { color, fontSize: 26 });
    addButton(rect, action);
    bx += w + 12;
  }
  // vertical TOOLS tab on the right edge opens the 12-tool drawer
  ctx.fillStyle = '#5e1030';
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(1240, 300, 40, 150, 10); ctx.fill(); ctx.stroke();
  ctx.save();
  ctx.translate(1261, 375);
  ctx.rotate(Math.PI / 2);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('12 TOOLS', 0, 0);
  ctx.restore();
  addButton({ x: 1240, y: 300, w: 40, h: 150 }, 'tools');
  void ui; void H;
}
