// The street at the foot of both pictures: a row of tall, warm-windowed
// harbor houses the giant hero stands in front of. Each tide level floods
// another named street; the water is translucent and sparkles so drowned
// windows still glow through it.
import { MAX_TIDE, STREET_NAMES } from '../tide/wrong-tap-floods-a-street.js';

const FACADES = ['#5e3a5e', '#6e4356', '#44557a', '#7a4a3a', '#3f5e63', '#63456e'];
const ROOFS = ['#2c1e44', '#3a2456', '#24304f', '#40243a'];

export function drawStreet(ctx, panel, palette, seedRand) {
  const baseY = panel.y + panel.h;
  const streetTop = panel.y + panel.h * 0.80;
  ctx.fillStyle = palette.street;
  ctx.fillRect(panel.x, streetTop, panel.w, panel.h * 0.20);
  // promenade edge catching the light
  ctx.fillStyle = 'rgba(255,190,120,0.35)';
  ctx.fillRect(panel.x, streetTop, panel.w, 3);
  const houseW = panel.w / 6;
  for (let i = 0; i < 6; i++) {
    const hx = panel.x + i * houseW;
    const hh = panel.h * (0.20 + seedRand() * 0.07);
    const top = baseY - hh;
    const facade = FACADES[Math.floor(seedRand() * FACADES.length)];
    const roof = ROOFS[Math.floor(seedRand() * ROOFS.length)];
    const grad = ctx.createLinearGradient(hx, 0, hx + houseW, 0);
    grad.addColorStop(0, facade);
    grad.addColorStop(1, 'rgba(10,4,28,0.55)');
    ctx.fillStyle = facade;
    ctx.fillRect(hx + 3, top, houseW - 6, hh);
    ctx.fillStyle = grad;
    ctx.fillRect(hx + 3, top, houseW - 6, hh);
    ctx.strokeStyle = 'rgba(10,4,28,0.8)';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(hx + 3, top, houseW - 6, hh);
    // pitched roof with chimney
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(hx - 2, top + 2);
    ctx.lineTo(hx + houseW / 2, top - 26 - seedRand() * 8);
    ctx.lineTo(hx + houseW + 2, top + 2);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    if (seedRand() > 0.4) {
      ctx.fillRect(hx + houseW * 0.66, top - 30, 11, 22);
      ctx.strokeRect(hx + houseW * 0.66, top - 30, 11, 22);
    }
    // warm windows in two columns, framed, some with striped awnings
    for (let wy = 0; wy < 3; wy++) {
      for (let wx = 0; wx < 2; wx++) {
        const winX = hx + 15 + wx * (houseW / 2.15);
        const winY = top + 16 + wy * 34;
        if (winY + 22 > baseY - 6) continue;
        const lit = seedRand() > 0.28;
        ctx.fillStyle = '#160b2e';
        ctx.fillRect(winX - 2.5, winY - 2.5, 19, 25);
        ctx.fillStyle = lit
          ? (seedRand() > 0.3 ? '#ffd76a' : '#9fe8ff')
          : '#232a44';
        ctx.fillRect(winX, winY, 14, 20);
        ctx.strokeStyle = 'rgba(22,11,46,0.9)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(winX + 7, winY); ctx.lineTo(winX + 7, winY + 20);
        ctx.moveTo(winX, winY + 10); ctx.lineTo(winX + 14, winY + 10);
        ctx.stroke();
        if (lit && seedRand() > 0.62) {
          // striped awning
          for (let sIdx = 0; sIdx < 4; sIdx++) {
            ctx.fillStyle = sIdx % 2 ? '#f8ecd4' : '#e2604a';
            ctx.beginPath();
            ctx.moveTo(winX - 3 + sIdx * 5.5, winY - 3);
            ctx.lineTo(winX + 2.5 + sIdx * 5.5, winY - 3);
            ctx.lineTo(winX + 4.5 + sIdx * 5.5, winY + 4);
            ctx.lineTo(winX - 1 + sIdx * 5.5, winY + 4);
            ctx.closePath(); ctx.fill();
          }
        }
      }
    }
    // door with a step of light
    const doorX = hx + houseW / 2 - 9;
    ctx.fillStyle = '#2c1a3e';
    ctx.beginPath();
    ctx.moveTo(doorX, baseY);
    ctx.lineTo(doorX, baseY - 30);
    ctx.quadraticCurveTo(doorX + 9, baseY - 38, doorX + 18, baseY - 30);
    ctx.lineTo(doorX + 18, baseY);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath(); ctx.arc(doorX + 13.5, baseY - 15, 2, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawFlood(ctx, panel, tideShown, now) {
  if (tideShown <= 0.02) return;
  const baseY = panel.y + panel.h;
  const depth = (tideShown / MAX_TIDE) * panel.h * 0.34;
  const topY = baseY - depth;
  const waveAt = (px) => Math.sin((px / 46) + now / 420) * 5
    + Math.sin((px / 23) - now / 300) * 2;
  const water = ctx.createLinearGradient(0, topY, 0, baseY);
  water.addColorStop(0, 'rgba(38,140,210,0.58)');
  water.addColorStop(1, 'rgba(10,60,130,0.78)');
  ctx.fillStyle = water;
  ctx.beginPath();
  ctx.moveTo(panel.x, baseY);
  ctx.lineTo(panel.x, topY);
  for (let px = 0; px <= panel.w; px += 16) {
    ctx.lineTo(panel.x + px, topY + waveAt(px));
  }
  ctx.lineTo(panel.x + panel.w, baseY);
  ctx.closePath(); ctx.fill();
  // warm window reflections shimmering down through the flood
  for (let i = 0; i < 26; i++) {
    const rx = panel.x + ((i * 83) % Math.floor(panel.w));
    const ry = topY + 12 + ((i * 37) % Math.max(18, Math.floor(depth - 16)));
    const wobble = Math.sin(now / 380 + i * 1.7) * 4;
    ctx.strokeStyle = i % 3 === 0
      ? 'rgba(255,205,110,0.65)' : 'rgba(170,230,255,0.55)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(rx + wobble, ry);
    ctx.lineTo(rx + wobble + 13 + (i % 4) * 5, ry);
    ctx.stroke();
  }
  // foam crest + bubbles
  ctx.strokeStyle = 'rgba(220,248,255,0.95)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let px = 0; px <= panel.w; px += 16) {
    if (px === 0) ctx.moveTo(panel.x + px, topY + waveAt(px));
    else ctx.lineTo(panel.x + px, topY + waveAt(px));
  }
  ctx.stroke();
  ctx.fillStyle = 'rgba(230,250,255,0.8)';
  for (let i = 0; i < 14; i++) {
    const fx = panel.x + ((i * 97 + 30) % Math.floor(panel.w));
    ctx.beginPath();
    ctx.arc(fx, topY + waveAt(fx - panel.x) + 7 + (i % 3) * 5, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  // name the drowned street on the water
  const level = Math.min(MAX_TIDE, Math.ceil(tideShown));
  if (level >= 1) {
    ctx.font = 'bold 19px system-ui, sans-serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(6,30,60,0.65)';
    ctx.fillText(`${STREET_NAMES[level - 1].toUpperCase()} FLOODED`, panel.x + 15, topY + 25);
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fillText(`${STREET_NAMES[level - 1].toUpperCase()} FLOODED`, panel.x + 14, topY + 24);
  }
}
