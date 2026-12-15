// Scene map: all 36 scenes, unlocked ones with their stars, locked ones
// dark. One big title word, teal identity.
import { allScenes } from '../scenes/36-scenes-9-heroes-4-skies.js';
import { skyForScene } from '../heroes/sky-palettes-4-times.js';
import { drawHero } from '../heroes/9-giant-heroes.js';
import { drawNav } from './nav-five-screens.js';

export function drawMap(ctx, state, save, addButton) {
  const bg = ctx.createLinearGradient(0, 0, 0, 720);
  bg.addColorStop(0, '#03222e'); bg.addColorStop(1, '#06394a');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#5fe3d0';
  ctx.font = '900 64px system-ui, sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('36 SCENES', 36, 52);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillText('9 heroes x 4 skies · 8 lies per scene · wrong taps flood streets', 420, 54);
  const cols = 9;
  const cw = 130;
  const ch = 128;
  const x0 = 36;
  const y0 = 96;
  for (const scene of allScenes()) {
    const col = scene.index % cols;
    const row = Math.floor(scene.index / cols);
    const x = x0 + col * (cw + 6);
    const y = y0 + row * (ch + 8);
    const palette = skyForScene(scene.index);
    const locked = scene.index + 1 > save.unlocked;
    const grad = ctx.createLinearGradient(0, y, 0, y + ch);
    grad.addColorStop(0, palette.top); grad.addColorStop(1, palette.low);
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 12); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 12); ctx.clip();
    drawHero(ctx, scene.hero.id, x + cw / 2, y + ch - 26, 84, palette);
    ctx.restore();
    if (locked) {
      ctx.fillStyle = 'rgba(5,2,16,0.68)';
      ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 12); ctx.fill();
    }
    ctx.strokeStyle = scene.index === state.sceneIndex ? '#ffd76a' : 'rgba(255,255,255,0.35)';
    ctx.lineWidth = scene.index === state.sceneIndex ? 4 : 2;
    ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 12); ctx.stroke();
    ctx.fillStyle = 'rgba(5,2,16,0.65)';
    ctx.beginPath(); ctx.roundRect(x + 6, y + 6, 38, 26, 8); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 19px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(scene.index + 1), x + 25, y + 20);
    ctx.font = 'bold 16px system-ui, sans-serif';
    ctx.fillText(locked ? 'LOCKED' : scene.hero.name.toUpperCase(), x + cw / 2, y + ch - 40);
    const stars = save.stars[scene.index] || 0;
    ctx.textAlign = 'center';
    ctx.font = '24px system-ui, sans-serif';
    ctx.fillStyle = '#ffd76a';
    ctx.fillText('★'.repeat(stars) + '☆'.repeat(3 - stars), x + cw / 2, y + ch - 16);
    if (!locked) addButton({ x, y, w: cw, h: ch }, `scene:${scene.index}`);
  }
  drawNav(ctx, addButton, 'map');
}
