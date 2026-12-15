// Scene thumbnail tabs beside the cover buttons: eight miniature scenes
// prove the 36-scene catalogue at a glance and jump to unlocked scenes.
import { heroForScene } from '../scenes/36-scenes-9-heroes-4-skies.js';
import { skyForScene } from '../heroes/sky-palettes-4-times.js';
import { drawHero } from '../heroes/9-giant-heroes.js';

export function drawThumbnailStrip(ctx, state, save, addButton) {
  const start = Math.max(0, Math.min(28, state.sceneIndex - 3, Math.max(0, save.unlocked - 4)));
  const tw = 46;
  const th = 52;
  const y = 656;
  for (let i = 0; i < 8; i++) {
    const sceneIndex = start + i;
    const x = 868 + i * (tw + 4);
    const palette = skyForScene(sceneIndex);
    const grad = ctx.createLinearGradient(0, y, 0, y + th);
    grad.addColorStop(0, palette.top);
    grad.addColorStop(1, palette.low);
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.roundRect(x, y, tw, th, 7); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x, y, tw, th, 7); ctx.clip();
    drawHero(ctx, heroForScene(sceneIndex).id, x + tw / 2, y + th - 4, 40, palette);
    ctx.restore();
    const locked = sceneIndex + 1 > save.unlocked;
    if (locked) {
      ctx.fillStyle = 'rgba(5,2,16,0.62)';
      ctx.beginPath(); ctx.roundRect(x, y, tw, th, 7); ctx.fill();
    }
    ctx.strokeStyle = sceneIndex === state.sceneIndex ? '#ffd76a' : 'rgba(255,255,255,0.4)';
    ctx.lineWidth = sceneIndex === state.sceneIndex ? 3.5 : 1.5;
    ctx.beginPath(); ctx.roundRect(x, y, tw, th, 7); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(locked ? 'LOCK' : String(sceneIndex + 1), x + tw / 2, y + 11);
    if (!locked) addButton({ x, y, w: tw, h: th }, `scene:${sceneIndex}`);
  }
}
