// One picture of the pair: layered picture-book scene (sky, clouds, ridges,
// town, sea, boats), the giant hero painted with its signature stripe, the
// eight lies (honest on the left, lying on the right), decoy reflections,
// flood, found rings and tool overlays. Everything except the lies and the
// stripe color is seeded identically on both sides.
import { skyForScene } from '../heroes/sky-palettes-4-times.js';
import { drawHero } from '../heroes/9-giant-heroes.js';
import { drawDifference } from './difference-elements.js';
import { drawStreet, drawFlood } from './flood-street-water.js';
import { ringScale } from '../feedback/found-ring-overshoot.js';
import { hashSeed, mulberry32 } from '../rng/seeded-deterministic.js';
import { remaining } from '../game-core.js';

function cloud(ctx, x, y, s, color, rim) {
  ctx.save();
  ctx.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 26], [-30, 6, 19], [30, 7, 20], [-13, -9, 18], [15, -8, 17]]) {
    ctx.beginPath();
    ctx.ellipse(x + dx * s, y + dy * s, r * s, r * 0.62 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = rim;
  ctx.lineWidth = 2.2;
  for (const [dx, dy, r] of [[-30, 6, 19], [0, 0, 26], [30, 7, 20]]) {
    ctx.beginPath();
    ctx.ellipse(x + dx * s, y + dy * s, r * s, r * 0.62 * s, 0, Math.PI * 0.18, Math.PI * 0.82);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,190,140,0.16)';
  ctx.beginPath();
  ctx.ellipse(x - 6 * s, y - 8 * s, 30 * s, 10 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function sailboat(ctx, x, y, s, sailColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // reflection streaks
  ctx.strokeStyle = 'rgba(190,235,255,0.5)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-20 + i * 5, 12 + i * 7);
    ctx.lineTo(20 - i * 5, 12 + i * 7);
    ctx.stroke();
  }
  // hull
  ctx.fillStyle = '#5e3c4a';
  ctx.beginPath();
  ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.lineTo(20, 11); ctx.lineTo(-20, 11);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#241038'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#f2b84b';
  ctx.fillRect(-30, -3, 60, 3.4);
  // mast + sails
  ctx.strokeStyle = '#e8d3ae'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -52); ctx.stroke();
  ctx.fillStyle = sailColor;
  ctx.beginPath();
  ctx.moveTo(2, -50);
  ctx.quadraticCurveTo(26, -28, 20, -4);
  ctx.lineTo(2, -4);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(248,236,212,0.92)';
  ctx.beginPath();
  ctx.moveTo(-2, -46);
  ctx.quadraticCurveTo(-20, -26, -15, -4);
  ctx.lineTo(-2, -4);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ff7a59';
  ctx.beginPath();
  ctx.moveTo(0, -52); ctx.lineTo(13, -49); ctx.lineTo(0, -45.5);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function harborLamp(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const glow = ctx.createRadialGradient(0, -46, 2, 0, -46, 34);
  glow.addColorStop(0, 'rgba(255,205,100,0.75)');
  glow.addColorStop(1, 'rgba(255,205,100,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(0, -46, 34, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#1c1033';
  ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -38); ctx.stroke();
  ctx.fillStyle = '#1c1033';
  ctx.fillRect(-7, -3, 14, 4);
  ctx.fillStyle = '#ffcf7a';
  ctx.beginPath(); ctx.arc(0, -46, 8.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#241038'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.fillStyle = '#241038';
  ctx.beginPath();
  ctx.moveTo(-10, -52); ctx.lineTo(0, -60); ctx.lineTo(10, -52);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawPanel(ctx, panel, state, side, now, opts = {}) {
  const palette = skyForScene(state.sceneIndex);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(panel.x, panel.y, panel.w, panel.h, 18);
  ctx.clip();
  // sky with a warm horizon glow behind the hero
  const sky = ctx.createLinearGradient(0, panel.y, 0, panel.y + panel.h);
  sky.addColorStop(0, palette.top);
  sky.addColorStop(0.5, palette.mid);
  sky.addColorStop(0.82, palette.low);
  sky.addColorStop(1, palette.low);
  ctx.fillStyle = sky;
  ctx.fillRect(panel.x, panel.y, panel.w, panel.h);
  const horizon = ctx.createRadialGradient(
    panel.x + panel.w / 2, panel.y + panel.h * 0.86, 30,
    panel.x + panel.w / 2, panel.y + panel.h * 0.86, panel.w * 0.72);
  horizon.addColorStop(0, 'rgba(255,170,90,0.38)');
  horizon.addColorStop(1, 'rgba(255,170,90,0)');
  ctx.fillStyle = horizon;
  ctx.fillRect(panel.x, panel.y, panel.w, panel.h);
  // stars (identical both sides: same seed), a few with sparkle crosses
  const rng = mulberry32(hashSeed(`scene-${state.sceneIndex}-stars`));
  for (let i = 0; i < 130; i++) {
    const sx = panel.x + rng() * panel.w;
    const sy = panel.y + rng() * panel.h * 0.66;
    const r = rng() * 1.9 + 0.6;
    ctx.globalAlpha = palette.starAlpha * (0.35 + rng() * 0.65);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
    if (r > 2.15) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sx - 7, sy); ctx.lineTo(sx + 7, sy);
      ctx.moveTo(sx, sy - 7); ctx.lineTo(sx, sy + 7);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  // clouds drifting in two depths
  const rngCloud = mulberry32(hashSeed(`scene-${state.sceneIndex}-clouds`));
  for (let i = 0; i < 6; i++) {
    const cxp = panel.x + (0.06 + rngCloud() * 0.88) * panel.w;
    const cyp = panel.y + (0.05 + rngCloud() * 0.34) * panel.h;
    const s = 0.65 + rngCloud() * 0.8;
    cloud(ctx, cxp, cyp, s, 'rgba(56,36,98,0.62)', 'rgba(255,170,120,0.42)');
  }
  // far ridge, then nearer town silhouette with lit windows
  const ridge = (seed, base, amp, color) => {
    const r = mulberry32(hashSeed(seed));
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(panel.x, panel.y + panel.h * base);
    let px = panel.x;
    while (px < panel.x + panel.w) {
      const step = 46 + r() * 70;
      ctx.lineTo(px + step / 2, panel.y + panel.h * (base - amp * (0.4 + r() * 0.9)));
      ctx.lineTo(px + step, panel.y + panel.h * base);
      px += step;
    }
    ctx.lineTo(panel.x + panel.w, panel.y + panel.h);
    ctx.lineTo(panel.x, panel.y + panel.h);
    ctx.closePath(); ctx.fill();
  };
  ridge(`scene-${state.sceneIndex}-ridge-far`, 0.80, 0.20, 'rgba(30,16,64,0.55)');
  const rngTown = mulberry32(hashSeed(`scene-${state.sceneIndex}-skyline`));
  ctx.fillStyle = 'rgba(16,8,40,0.78)';
  let bx = panel.x - 8;
  while (bx < panel.x + panel.w) {
    const bw = 36 + rngTown() * 52;
    const bh = 54 + rngTown() * 104;
    const by = panel.y + panel.h * 0.82 - bh;
    ctx.fillRect(bx, by, bw, bh);
    ctx.beginPath();
    ctx.moveTo(bx - 3, by);
    ctx.lineTo(bx + bw / 2, by - 13 - rngTown() * 12);
    ctx.lineTo(bx + bw + 3, by);
    ctx.closePath(); ctx.fill();
    if (rngTown() > 0.55) ctx.fillRect(bx + bw * 0.62, by - 22, 7, 16); // chimney
    for (let wy = 0; wy < 3; wy++) {
      for (let wx = 0; wx < 2; wx++) {
        if (rngTown() > 0.5) {
          ctx.fillStyle = rngTown() > 0.4 ? 'rgba(255,205,110,0.95)' : 'rgba(160,230,255,0.9)';
          ctx.fillRect(bx + 8 + wx * (bw / 2.2), by + 12 + wy * 26, 8, 11);
          ctx.fillStyle = 'rgba(16,8,40,0.78)';
        }
      }
    }
    bx += bw + 5;
  }
  // sea with moon glitter and sparkle
  const seaTop = panel.y + panel.h * 0.80;
  const sea = ctx.createLinearGradient(0, seaTop, 0, panel.y + panel.h);
  sea.addColorStop(0, palette.sea);
  sea.addColorStop(1, '#081a38');
  ctx.fillStyle = sea;
  ctx.fillRect(panel.x, seaTop, panel.w, panel.h * 0.20);
  const rngSea = mulberry32(hashSeed(`scene-${state.sceneIndex}-sea`));
  for (let i = 0; i < 70; i++) {
    const sx = panel.x + rngSea() * panel.w;
    const sy = seaTop + 6 + rngSea() * panel.h * 0.17;
    const len = 7 + rngSea() * 22;
    ctx.strokeStyle = rngSea() > 0.72
      ? 'rgba(255,214,140,0.75)' : 'rgba(160,225,255,0.55)';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + len, sy); ctx.stroke();
  }
  // glitter column under the moon
  for (let i = 0; i < 16; i++) {
    const gy = seaTop + 8 + i * 6.4;
    const gw = 16 + rngSea() * 44;
    ctx.strokeStyle = 'rgba(255,222,150,0.8)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(panel.x + panel.w * 0.83 - gw / 2 + (rngSea() - 0.5) * 16, gy);
    ctx.lineTo(panel.x + panel.w * 0.83 + gw / 2 + (rngSea() - 0.5) * 16, gy);
    ctx.stroke();
  }
  // buoys riding the harbor edges
  for (const [fx, fy] of [[0.045, 0.865], [0.965, 0.905]]) {
    const bx2 = panel.x + panel.w * fx;
    const by2 = panel.y + panel.h * fy;
    ctx.fillStyle = '#e23b3b';
    ctx.beginPath();
    ctx.moveTo(bx2 - 11, by2 + 12); ctx.lineTo(bx2 - 6, by2 - 14);
    ctx.lineTo(bx2 + 6, by2 - 14); ctx.lineTo(bx2 + 11, by2 + 12);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx2 - 8.5, by2 - 4, 17, 6);
    ctx.strokeStyle = 'rgba(210,245,255,0.85)';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(bx2, by2 + 15, 15, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
  }
  // street of warm houses, then the giant hero in front of it:
  // about half the picture wide and 86% of its height
  drawStreet(ctx, panel, palette, mulberry32(hashSeed(`scene-${state.sceneIndex}-street`)));
  sailboat(ctx, panel.x + panel.w * 0.105, panel.y + panel.h * 0.845, 0.95, '#f8ecd4');
  sailboat(ctx, panel.x + panel.w * 0.905, panel.y + panel.h * 0.86, 0.68, '#ffd9c9');
  drawHero(ctx, state.hero.id, panel.x + panel.w / 2, panel.y + panel.h * 0.99,
    panel.h * 0.86, palette, side === 'right' ? '#12b5a5' : '#e23b3b');
  harborLamp(ctx, panel.x + panel.w * 0.04, panel.y + panel.h * 0.99, 1.12);
  harborLamp(ctx, panel.x + panel.w * 0.96, panel.y + panel.h * 0.99, 1.12);
  // the lies
  for (const diff of state.differences) drawDifference(ctx, diff, panel, side, palette);
  // decoy reflections shimmering on the water
  for (const decoy of state.decoys) {
    const dx = panel.x + decoy.x * panel.w;
    const dy = panel.y + decoy.y * panel.h;
    ctx.save();
    if (state.lanternOn) {
      ctx.fillStyle = 'rgba(255,170,40,0.35)';
      ctx.beginPath(); ctx.arc(dx, dy, 34, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = state.lanternOn ? '#ffaa28' : 'rgba(170,230,255,0.75)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(dx, dy + i * 9 - 8, 26 - i * 6, 5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
  // flood over the street
  drawFlood(ctx, panel, state.tideShown, now);
  // chart overlay: quarter counts
  if (state.chartOn && side === 'right') {
    const left = remaining(state);
    const q = [0, 0, 0, 0];
    for (const d of left) q[(d.y >= 0.5 ? 2 : 0) + (d.x >= 0.5 ? 1 : 0)] += 1;
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.setLineDash([8, 8]); ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(panel.x + panel.w / 2, panel.y);
    ctx.lineTo(panel.x + panel.w / 2, panel.y + panel.h);
    ctx.moveTo(panel.x, panel.y + panel.h / 2);
    ctx.lineTo(panel.x + panel.w, panel.y + panel.h / 2);
    ctx.stroke(); ctx.setLineDash([]);
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.textAlign = 'center';
    const spots = [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]];
    spots.forEach(([qx, qy], i) => {
      ctx.fillText(String(q[i]), panel.x + qx * panel.w, panel.y + qy * panel.h);
    });
  }
  // hint ring (pulsing), bell mark, compass arrow
  const pulse = 1 + Math.sin(now / 180) * 0.12;
  const ringAt = (diff, color, radius, dashed) => {
    const rx = panel.x + diff.x * panel.w;
    const ry = panel.y + diff.y * panel.h;
    ctx.strokeStyle = color; ctx.lineWidth = 5;
    if (dashed) ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.arc(rx, ry, radius, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  };
  if (state.hintId) {
    const d = state.differences.find((x) => x.id === state.hintId);
    if (d) ringAt(d, '#ffd76a', 52 * pulse, true);
  }
  if (state.bellMarkId) {
    const d = state.differences.find((x) => x.id === state.bellMarkId);
    if (d) {
      ringAt(d, '#ff9df0', 46, false);
      ctx.font = 'bold 26px system-ui, sans-serif';
      ctx.fillStyle = '#ff9df0'; ctx.textAlign = 'center';
      ctx.fillText('DING', panel.x + d.x * panel.w, panel.y + d.y * panel.h - 58);
    }
  }
  if (state.compassId && side === 'right') {
    const d = state.differences.find((x) => x.id === state.compassId);
    if (d) {
      const cxp = panel.x + panel.w / 2;
      const cyp = panel.y + panel.h / 2;
      const tx = panel.x + d.x * panel.w;
      const ty = panel.y + d.y * panel.h;
      const ang = Math.atan2(ty - cyp, tx - cxp);
      ctx.strokeStyle = '#5fe3d0'; ctx.fillStyle = '#5fe3d0'; ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cxp, cyp);
      ctx.lineTo(cxp + Math.cos(ang) * 92, cyp + Math.sin(ang) * 92);
      ctx.stroke();
      ctx.beginPath();
      const hx = cxp + Math.cos(ang) * 112;
      const hy = cyp + Math.sin(ang) * 112;
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx - Math.cos(ang - 0.45) * 26, hy - Math.sin(ang - 0.45) * 26);
      ctx.lineTo(hx - Math.cos(ang + 0.45) * 26, hy - Math.sin(ang + 0.45) * 26);
      ctx.closePath(); ctx.fill();
    }
  }
  // found rings: thick green, numbered, overshoot pop-in
  state.found.forEach((id, i) => {
    const d = state.differences.find((x) => x.id === id);
    if (!d) return;
    const rx = panel.x + d.x * panel.w;
    const ry = panel.y + d.y * panel.h;
    const age = now - (state.foundAt[id] ?? now - 1000);
    const r = Math.max(34, d.r * panel.w * 0.72) * ringScale(age);
    ctx.strokeStyle = '#2ee66b'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(rx, ry, r, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#2ee66b';
    ctx.beginPath(); ctx.arc(rx + r * 0.72, ry - r * 0.72, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#06280f';
    ctx.font = 'bold 21px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), rx + r * 0.72, ry - r * 0.72 + 1);
  });
  // keyboard cursor
  if (opts.cursor && side === 'right') {
    const cxp = panel.x + opts.cursor.x * panel.w;
    const cyp = panel.y + opts.cursor.y * panel.h;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cxp, cyp, 22, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cxp - 32, cyp); ctx.lineTo(cxp - 12, cyp);
    ctx.moveTo(cxp + 12, cyp); ctx.lineTo(cxp + 32, cyp);
    ctx.moveTo(cxp, cyp - 32); ctx.lineTo(cxp, cyp - 12);
    ctx.moveTo(cxp, cyp + 12); ctx.lineTo(cxp, cyp + 32);
    ctx.stroke();
  }
  ctx.restore();
  // frame + side label
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(panel.x, panel.y, panel.w, panel.h, 18); ctx.stroke();
  ctx.fillStyle = side === 'left' ? 'rgba(23,195,178,0.92)' : 'rgba(255,45,85,0.92)';
  ctx.beginPath(); ctx.roundRect(panel.x + 14, panel.y + 14, side === 'left' ? 118 : 92, 36, 9); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 21px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(side === 'left' ? 'THE TRUTH' : 'THE LIE', panel.x + 14 + (side === 'left' ? 59 : 46), panel.y + 33);
}
