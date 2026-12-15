// Codex (48 curios), help, pause and result overlays. Each screen keeps one
// big title word and its own main color.
import { CURIOS } from '../state/48-curios-codex.js';
import { drawNav } from './nav-five-screens.js';

export function drawCodex(ctx, save, addButton) {
  const bg = ctx.createLinearGradient(0, 0, 0, 720);
  bg.addColorStop(0, '#1c0533'); bg.addColorStop(1, '#3d1663');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#ff9df0';
  ctx.font = '900 64px system-ui, sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('48 CURIOS', 36, 52);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillText(`${save.curios.length} collected · clear scenes, three-star the first twelve for the rare set`, 430, 54);
  CURIOS.forEach((name, i) => {
    const col = i % 6;
    const row = Math.floor(i / 6);
    const x = 36 + col * 204;
    const y = 96 + row * 66;
    const owned = save.curios.includes(i);
    ctx.fillStyle = owned ? 'rgba(255,157,240,0.22)' : 'rgba(255,255,255,0.06)';
    ctx.strokeStyle = owned ? '#ff9df0' : 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, 192, 56, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = owned ? '#ffffff' : '#8a8aa0';
    ctx.font = 'bold 21px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(owned ? name : '? ? ?', x + 96, y + 29);
  });
  drawNav(ctx, addButton, 'codex');
}
