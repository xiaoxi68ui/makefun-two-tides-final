// Magnifier lens overlay: redraws the right picture scaled inside a brass
// ring at the pointer. A real zoom of the live scene, not a static inset.
import { LENS_RADIUS, LENS_ZOOM } from '../tools/magnifier-lens-zoom.js';
import { drawPanel } from './panel-renderer.js';
import { RIGHT_PANEL } from './layout-1280x720.js';

export function drawMagnifier(ctx, state, cx, cy, now) {
  const panel = RIGHT_PANEL;
  const clampedX = Math.max(panel.x + 40, Math.min(panel.x + panel.w - 40, cx));
  const clampedY = Math.max(panel.y + 40, Math.min(panel.y + panel.h - 40, cy));
  ctx.save();
  ctx.beginPath();
  ctx.arc(clampedX, clampedY, LENS_RADIUS, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(clampedX, clampedY);
  ctx.scale(LENS_ZOOM, LENS_ZOOM);
  ctx.translate(-clampedX, -clampedY);
  drawPanel(ctx, panel, state, 'right', now);
  ctx.restore();
  // brass ring + handle
  ctx.strokeStyle = '#f2b84b';
  ctx.lineWidth = 12;
  ctx.beginPath(); ctx.arc(clampedX, clampedY, LENS_RADIUS, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(clampedX, clampedY, LENS_RADIUS - 8, 0, Math.PI * 2); ctx.stroke();
  const hx = clampedX + LENS_RADIUS * 0.72;
  const hy = clampedY + LENS_RADIUS * 0.72;
  ctx.strokeStyle = '#8a5a1e';
  ctx.lineWidth = 20;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(hx + 62, hy + 62);
  ctx.stroke();
  ctx.fillStyle = '#f2b84b';
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('2.2x', clampedX, clampedY + LENS_RADIUS - 24);
}
