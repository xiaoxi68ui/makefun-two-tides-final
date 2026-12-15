// Tool drawer: all 12 tools with live charges and one-line effects.
// Every row is a real button that triggers the tool.
import { TOOLS } from '../tools/12-tools-all-real.js';
import { drawButton } from './cover-hud-wrong-tap.js';

export function drawToolDrawer(ctx, state, addButton) {
  ctx.fillStyle = 'rgba(5,2,16,0.72)';
  ctx.fillRect(0, 0, 1280, 720);
  const x = 760;
  const w = 504;
  ctx.fillStyle = '#1c1033';
  ctx.strokeStyle = '#f2b84b';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, 24, w, 672, 18); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd76a';
  ctx.font = '900 40px system-ui, sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('12 TOOLS', x + 28, 62);
  ctx.fillStyle = '#cfd8ff';
  ctx.font = 'bold 21px system-ui, sans-serif';
  ctx.fillText(`Clues ${state.clues} · bank a clue for +5s`, x + 240, 64);
  let y = 96;
  for (const tool of TOOLS) {
    const charges = state.charges[tool.id];
    const active = (tool.id === 'magnifier' && state.magnifierOn) ||
      (tool.id === 'sandbag' && state.sandbagArmed) ||
      (tool.id === 'net' && state.netArmed) ||
      (tool.id === 'lantern' && state.lanternOn);
    const rect = drawButton(ctx, x + 24, y, 168, 40, tool.name, {
      color: active ? '#0d7a3a' : charges > 0 ? '#3d1663' : '#2a2a3a',
      fontSize: 21,
    });
    addButton(rect, `tool:${tool.id}`);
    ctx.fillStyle = charges > 0 ? '#ffffff' : '#8a8aa0';
    ctx.font = '20px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(tool.blurb, x + 208, y + 13);
    ctx.fillStyle = '#ffd76a';
    ctx.font = 'bold 19px system-ui, sans-serif';
    ctx.fillText(tool.id === 'magnifier' ? 'toggle' : `charges ${charges}`, x + 208, y + 35);
    y += 46;
  }
  const close = drawButton(ctx, x + 24, y + 2, 168, 42, 'CLOSE', { color: '#5e1030', fontSize: 22 });
  addButton(close, 'close');
}
