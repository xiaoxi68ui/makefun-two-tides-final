// Nine giant heroes, drawn procedurally on canvas like picture-book plates:
// warm cream/gold/coral bodies against the deep sky, shaded side, rim light,
// and one painted signature stripe across the middle (lift ~57) whose color
// is the lie: red on the truth side, teal on the lie side. No text labels.
// Each hero stands about half a picture wide and most of its height.
const INK = '#241038';
const CREAM = '#f8ecd4';
const CREAM_SHADE = '#d9b98c';
const CORAL = '#ff7a59';
const GOLD = '#f2b84b';

function bodyGradient(ctx, cx, half, u, light = CREAM, shade = CREAM_SHADE) {
  const g = ctx.createLinearGradient(cx - half * u, 0, cx + half * u, 0);
  g.addColorStop(0, light);
  g.addColorStop(0.55, light);
  g.addColorStop(0.82, shade);
  g.addColorStop(1, '#a87f5f');
  return g;
}

function stripeGradient(ctx, cx, half, u, color) {
  const g = ctx.createLinearGradient(cx - half * u, 0, cx + half * u, 0);
  g.addColorStop(0, color);
  g.addColorStop(0.7, color);
  g.addColorStop(1, 'rgba(20,8,40,0.55)');
  return g;
}

// Painted band clipped to the current path: fill, top highlight, bottom shade.
function paintStripe(ctx, cx, baseY, u, half, color, liftTop = 66, liftBottom = 48) {
  ctx.save();
  ctx.clip();
  ctx.fillStyle = stripeGradient(ctx, cx, half, u, color);
  ctx.fillRect(cx - half * u - 4, baseY - liftTop * u, half * 2 * u + 8, (liftTop - liftBottom) * u);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(cx - half * u - 4, baseY - liftTop * u, half * 2 * u + 8, 1.6 * u);
  ctx.fillStyle = 'rgba(20,8,40,0.35)';
  ctx.fillRect(cx - half * u - 4, baseY - (liftBottom + 2.2) * u, half * 2 * u + 8, 2.2 * u);
  ctx.restore();
}

function litWindow(ctx, x, y, w, h, color = '#ffd76a') {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, 2, x, y, w * 2.4);
  glow.addColorStop(0, 'rgba(255,205,100,0.5)');
  glow.addColorStop(1, 'rgba(255,205,100,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(x, y, w * 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.roundRect(x - w / 2 - 2.5, y - h / 2 - 2.5, w + 5, h + 5, 3); ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 2); ctx.fill();
  ctx.strokeStyle = 'rgba(36,16,56,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - h / 2); ctx.lineTo(x, y + h / 2);
  ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y);
  ctx.stroke();
  ctx.restore();
}

function outline(ctx, width = 3) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.stroke();
}

// Rocky island plinth with foam, shared by the shore heroes.
function rockBase(ctx, cx, baseY, u, half) {
  const rocks = [
    [-half, 0, -half * 0.55, -9, -half * 0.2, -4, half * 0.25, -10, half * 0.62, -5, half, 0],
  ];
  ctx.save();
  for (const r of rocks) {
    ctx.beginPath();
    ctx.moveTo(cx + r[0] * u, baseY + 2 * u);
    for (let i = 2; i < r.length; i += 2) ctx.lineTo(cx + r[i] * u, baseY + r[i + 1] * u);
    ctx.lineTo(cx + half * u, baseY + 2 * u);
    ctx.closePath();
    const g = ctx.createLinearGradient(cx - half * u, 0, cx + half * u, 0);
    g.addColorStop(0, '#5b4a72');
    g.addColorStop(0.6, '#46355e');
    g.addColorStop(1, '#2c1e44');
    ctx.fillStyle = g;
    ctx.fill();
    outline(ctx, 2.5);
  }
  // facet highlights
  ctx.strokeStyle = 'rgba(220,200,255,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - half * 0.55 * u, baseY - 9 * u);
  ctx.lineTo(cx - half * 0.35 * u, baseY - 1 * u);
  ctx.moveTo(cx + half * 0.25 * u, baseY - 10 * u);
  ctx.lineTo(cx + half * 0.45 * u, baseY - 1 * u);
  ctx.stroke();
  // foam scallops at the waterline
  ctx.strokeStyle = 'rgba(210,245,255,0.9)';
  ctx.lineWidth = 2.6;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.arc(cx + i * half * 0.27 * u, baseY + 2.6 * u, half * 0.14 * u, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawHero(ctx, heroId, cx, baseY, height, palette, stripe = '#e23b3b') {
  const u = height / 100; // unit
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (heroId === 'lighthouse') {
    rockBase(ctx, cx, baseY, u, 40);
    // tapered tower, cream with a shaded right face
    const tower = () => {
      ctx.beginPath();
      ctx.moveTo(cx - 33 * u, baseY);
      ctx.lineTo(cx - 19 * u, baseY - 78 * u);
      ctx.lineTo(cx + 19 * u, baseY - 78 * u);
      ctx.lineTo(cx + 33 * u, baseY);
      ctx.closePath();
    };
    tower();
    ctx.fillStyle = bodyGradient(ctx, cx, 33, u);
    ctx.fill();
    // painted bands: coral low, signature stripe across the middle
    ctx.save(); tower(); ctx.clip();
    ctx.fillStyle = CORAL;
    ctx.fillRect(cx - 34 * u, baseY - 34 * u, 68 * u, 10 * u);
    ctx.fillStyle = 'rgba(20,8,40,0.28)';
    ctx.fillRect(cx - 34 * u, baseY - 26.4 * u, 68 * u, 2.4 * u);
    ctx.restore();
    tower(); paintStripe(ctx, cx, baseY, u, 33, stripe);
    tower(); outline(ctx, 3.2);
    // stone courses
    ctx.strokeStyle = 'rgba(120,84,50,0.5)';
    ctx.lineWidth = 1.6;
    for (const lift of [8, 40, 70]) {
      const half = 33 - (lift / 78) * 14;
      ctx.beginPath();
      ctx.moveTo(cx - half * u, baseY - lift * u);
      ctx.lineTo(cx + half * u, baseY - lift * u);
      ctx.stroke();
    }
    // door + windows
    ctx.fillStyle = '#4a2c50';
    ctx.beginPath();
    ctx.moveTo(cx - 5.5 * u, baseY);
    ctx.lineTo(cx - 5.5 * u, baseY - 13 * u);
    ctx.quadraticCurveTo(cx, baseY - 18 * u, cx + 5.5 * u, baseY - 13 * u);
    ctx.lineTo(cx + 5.5 * u, baseY);
    ctx.closePath(); ctx.fill(); outline(ctx, 2.4);
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(cx + 3.4 * u, baseY - 7 * u, 1.3 * u, 0, Math.PI * 2); ctx.fill();
    litWindow(ctx, cx, baseY - 18 * u, 6.5 * u, 9 * u);
    litWindow(ctx, cx + 2 * u, baseY - 72 * u, 5.5 * u, 7.5 * u, '#9fe8ff');
    // gallery deck + railing
    ctx.fillStyle = '#3a2456';
    ctx.beginPath(); ctx.roundRect(cx - 26 * u, baseY - 82 * u, 52 * u, 4.5 * u, 2 * u); ctx.fill();
    outline(ctx, 2.4);
    ctx.strokeStyle = '#f4d9a0';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - 24 * u, baseY - 88 * u);
    ctx.lineTo(cx + 24 * u, baseY - 88 * u);
    ctx.stroke();
    for (let i = -6; i <= 6; i++) {
      ctx.beginPath();
      ctx.moveTo(cx + i * 4 * u, baseY - 88 * u);
      ctx.lineTo(cx + i * 4 * u, baseY - 82 * u);
      ctx.stroke();
    }
    // light beams sweeping both ways, warm core fading out
    for (const dir of [-1, 1]) {
      const beam = ctx.createLinearGradient(cx, 0, cx + dir * 78 * u, 0);
      beam.addColorStop(0, 'rgba(255,224,140,0.72)');
      beam.addColorStop(1, 'rgba(255,224,140,0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(cx, baseY - 92 * u);
      ctx.lineTo(cx + dir * 78 * u, baseY - 104 * u);
      ctx.lineTo(cx + dir * 78 * u, baseY - 78 * u);
      ctx.closePath(); ctx.fill();
    }
    // lamp room: glass, mullions, bright core
    const lampGlow = ctx.createRadialGradient(cx, baseY - 92 * u, 2, cx, baseY - 92 * u, 26 * u);
    lampGlow.addColorStop(0, 'rgba(255,230,150,0.95)');
    lampGlow.addColorStop(0.35, 'rgba(255,205,100,0.45)');
    lampGlow.addColorStop(1, 'rgba(255,205,100,0)');
    ctx.fillStyle = lampGlow;
    ctx.beginPath(); ctx.arc(cx, baseY - 92 * u, 26 * u, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe9a3';
    ctx.beginPath(); ctx.roundRect(cx - 11 * u, baseY - 98 * u, 22 * u, 13 * u, 3 * u); ctx.fill();
    outline(ctx, 2.6);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    for (const dx of [-5.5, 0, 5.5]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx * u, baseY - 98 * u);
      ctx.lineTo(cx + dx * u, baseY - 85 * u);
      ctx.stroke();
    }
    ctx.fillStyle = '#fffbe8';
    ctx.beginPath(); ctx.arc(cx, baseY - 91.5 * u, 4.6 * u, 0, Math.PI * 2); ctx.fill();
    // coral roof + finial
    ctx.fillStyle = '#d84a3a';
    ctx.beginPath();
    ctx.moveTo(cx - 16 * u, baseY - 98 * u);
    ctx.quadraticCurveTo(cx, baseY - 112 * u, cx + 16 * u, baseY - 98 * u);
    ctx.closePath(); ctx.fill(); outline(ctx, 2.6);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx, baseY - 106 * u); ctx.lineTo(cx, baseY - 111 * u); ctx.stroke();
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(cx, baseY - 112 * u, 2.2 * u, 0, Math.PI * 2); ctx.fill();
  } else if (heroId === 'moon-bell') {
    rockBase(ctx, cx, baseY, u, 42);
    // stone arch: two posts + curved lintel, plum stone with cream trim
    const stone = ctx.createLinearGradient(cx - 34 * u, 0, cx + 34 * u, 0);
    stone.addColorStop(0, '#6b548c');
    stone.addColorStop(0.55, '#513d70');
    stone.addColorStop(1, '#352452');
    ctx.fillStyle = stone;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.roundRect(cx + dir * 27 * u - 7 * u, baseY - 84 * u, 14 * u, 84 * u, 3 * u);
      ctx.fill(); outline(ctx, 2.8);
      // post capital + base
      ctx.fillStyle = '#7d639f';
      ctx.fillRect(cx + dir * 27 * u - 9 * u, baseY - 86 * u, 18 * u, 5 * u);
      ctx.fillRect(cx + dir * 27 * u - 9 * u, baseY - 7 * u, 18 * u, 7 * u);
      ctx.fillStyle = stone;
      litWindow(ctx, cx + dir * 27 * u, baseY - 26 * u, 6 * u, 9 * u);
      litWindow(ctx, cx + dir * 27 * u, baseY - 52 * u, 5.5 * u, 8 * u, '#9fe8ff');
    }
    ctx.beginPath();
    ctx.arc(cx, baseY - 84 * u, 34 * u, Math.PI, 0);
    ctx.lineTo(cx + 20 * u, baseY - 84 * u);
    ctx.arc(cx, baseY - 84 * u, 20 * u, 0, Math.PI, true);
    ctx.closePath();
    ctx.fillStyle = stone; ctx.fill(); outline(ctx, 2.8);
    // arch trim dots
    ctx.fillStyle = GOLD;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI - (i / 8) * Math.PI;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * 27 * u, baseY - 84 * u - Math.sin(a) * 27 * u, 1.7 * u, 0, Math.PI * 2);
      ctx.fill();
    }
    // crescent finial (true cut-out, no painted-over disc)
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath();
    ctx.arc(cx, baseY - 104 * u, 8 * u, 0, Math.PI * 2);
    ctx.arc(cx + 3.6 * u, baseY - 106 * u, 6.6 * u, 0, Math.PI * 2, true);
    ctx.fill('evenodd');
    // hanging chains
    ctx.strokeStyle = '#cbb8e8'; ctx.lineWidth = 2.2;
    ctx.setLineDash([4, 3.5]);
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + dir * 7 * u, baseY - 96 * u);
      ctx.lineTo(cx + dir * 4 * u, baseY - 80 * u);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    // the great bell, gold with the signature stripe painted across it
    const bell = () => {
      ctx.beginPath();
      ctx.moveTo(cx - 7 * u, baseY - 80 * u);
      ctx.quadraticCurveTo(cx - 20 * u, baseY - 72 * u, cx - 23 * u, baseY - 44 * u);
      ctx.quadraticCurveTo(cx, baseY - 38 * u, cx + 23 * u, baseY - 44 * u);
      ctx.quadraticCurveTo(cx + 20 * u, baseY - 72 * u, cx + 7 * u, baseY - 80 * u);
      ctx.closePath();
    };
    bell();
    const bellGrad = ctx.createLinearGradient(cx - 23 * u, 0, cx + 23 * u, 0);
    bellGrad.addColorStop(0, '#a86f24');
    bellGrad.addColorStop(0.38, '#f6c65c');
    bellGrad.addColorStop(0.62, '#e8a83e');
    bellGrad.addColorStop(1, '#7c4f16');
    ctx.fillStyle = bellGrad; ctx.fill();
    bell(); paintStripe(ctx, cx, baseY, u, 23, stripe, 64, 50);
    bell(); outline(ctx, 3);
    // bell crown, rim, clapper, engraved arcs
    ctx.fillStyle = '#7c4f16';
    ctx.beginPath(); ctx.roundRect(cx - 24.5 * u, baseY - 46 * u, 49 * u, 5.5 * u, 2.5 * u); ctx.fill();
    outline(ctx, 2.2);
    ctx.strokeStyle = 'rgba(124,79,22,0.7)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(cx, baseY - 58 * u, 15 * u, 0.25, Math.PI - 0.25); ctx.stroke();
    ctx.strokeStyle = '#5e3c10'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx, baseY - 44 * u); ctx.lineTo(cx, baseY - 37 * u); ctx.stroke();
    ctx.fillStyle = '#5e3c10';
    ctx.beginPath(); ctx.arc(cx, baseY - 34.5 * u, 3.4 * u, 0, Math.PI * 2); ctx.fill();
    outline(ctx, 2);
    ctx.fillStyle = 'rgba(255,225,160,0.8)';
    ctx.beginPath(); ctx.arc(cx - 1.2 * u, baseY - 35.8 * u, 1.1 * u, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(cx, baseY - 82 * u, 3.4 * u, 0, Math.PI * 2); ctx.fill();
    // steps between the posts
    ctx.fillStyle = '#46355e';
    ctx.fillRect(cx - 20 * u, baseY - 4 * u, 40 * u, 4 * u);
    ctx.fillRect(cx - 15 * u, baseY - 8 * u, 30 * u, 4 * u);
  } else if (heroId === 'clock-tower') {
    rockBase(ctx, cx, baseY, u, 34);
    const tower = () => {
      ctx.beginPath();
      ctx.moveTo(cx - 24 * u, baseY);
      ctx.lineTo(cx - 21 * u, baseY - 84 * u);
      ctx.lineTo(cx + 21 * u, baseY - 84 * u);
      ctx.lineTo(cx + 24 * u, baseY);
      ctx.closePath();
    };
    tower();
    ctx.fillStyle = bodyGradient(ctx, cx, 24, u, '#f3e2c2', '#c8a678');
    ctx.fill();
    tower(); paintStripe(ctx, cx, baseY, u, 24, stripe);
    tower(); outline(ctx, 3.2);
    // clock face
    const cy = baseY - 72 * u;
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(cx, cy, 14.5 * u, 0, Math.PI * 2); ctx.fill(); outline(ctx, 2.6);
    ctx.fillStyle = '#fff8e6';
    ctx.beginPath(); ctx.arc(cx, cy, 12 * u, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = INK;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * 9.6 * u, cy + Math.sin(a) * 9.6 * u, (i % 3 === 0 ? 1.5 : 0.9) * u, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - 8.5 * u);
    ctx.moveTo(cx, cy); ctx.lineTo(cx + 6.5 * u, cy + 3.5 * u);
    ctx.stroke();
    ctx.fillStyle = '#d84a3a';
    ctx.beginPath(); ctx.arc(cx, cy, 1.8 * u, 0, Math.PI * 2); ctx.fill();
    // roof + weathervane
    ctx.fillStyle = '#2e7f86';
    ctx.beginPath();
    ctx.moveTo(cx - 27 * u, baseY - 84 * u);
    ctx.quadraticCurveTo(cx, baseY - 108 * u, cx + 27 * u, baseY - 84 * u);
    ctx.closePath(); ctx.fill(); outline(ctx, 2.8);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx, baseY - 100 * u); ctx.lineTo(cx, baseY - 110 * u); ctx.stroke();
    ctx.fillStyle = GOLD;
    ctx.beginPath();
    ctx.moveTo(cx, baseY - 110 * u);
    ctx.lineTo(cx + 7 * u, baseY - 107.5 * u);
    ctx.lineTo(cx, baseY - 105 * u);
    ctx.closePath(); ctx.fill();
    litWindow(ctx, cx, baseY - 38 * u, 8 * u, 13 * u);
    litWindow(ctx, cx, baseY - 16 * u, 8 * u, 12 * u, '#9fe8ff');
    // corner turrets
    for (const dir of [-1, 1]) {
      ctx.fillStyle = '#e8d3ae';
      ctx.fillRect(cx + dir * 24 * u - 4.5 * u, baseY - 62 * u, 9 * u, 62 * u);
      outline(ctx, 2.2);
      ctx.fillStyle = '#d84a3a';
      ctx.beginPath();
      ctx.moveTo(cx + dir * 24 * u - 7 * u, baseY - 62 * u);
      ctx.lineTo(cx + dir * 24 * u, baseY - 74 * u);
      ctx.lineTo(cx + dir * 24 * u + 7 * u, baseY - 62 * u);
      ctx.closePath(); ctx.fill(); outline(ctx, 2.2);
    }
  } else if (heroId === 'windmill') {
    rockBase(ctx, cx, baseY, u, 36);
    const tower = () => {
      ctx.beginPath();
      ctx.moveTo(cx - 27 * u, baseY);
      ctx.lineTo(cx - 16 * u, baseY - 70 * u);
      ctx.lineTo(cx + 16 * u, baseY - 70 * u);
      ctx.lineTo(cx + 27 * u, baseY);
      ctx.closePath();
    };
    tower();
    ctx.fillStyle = bodyGradient(ctx, cx, 27, u);
    ctx.fill();
    tower(); paintStripe(ctx, cx, baseY, u, 27, stripe);
    tower(); outline(ctx, 3.2);
    // cap
    ctx.fillStyle = '#8a4a3a';
    ctx.beginPath();
    ctx.moveTo(cx - 20 * u, baseY - 70 * u);
    ctx.quadraticCurveTo(cx, baseY - 92 * u, cx + 20 * u, baseY - 70 * u);
    ctx.closePath(); ctx.fill(); outline(ctx, 2.8);
    // sails with lattice + cream cloth
    const hubY = baseY - 76 * u;
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + (i * Math.PI) / 2 + 0.18;
      const ex = cx + Math.cos(a) * 40 * u;
      const ey = hubY + Math.sin(a) * 40 * u;
      const px = -Math.sin(a), py = Math.cos(a);
      ctx.fillStyle = 'rgba(248,236,212,0.96)';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 10 * u, hubY + Math.sin(a) * 10 * u);
      ctx.lineTo(ex, ey);
      ctx.lineTo(ex + px * 13 * u, ey + py * 13 * u);
      ctx.lineTo(cx + Math.cos(a) * 10 * u + px * 13 * u, hubY + Math.sin(a) * 10 * u + py * 13 * u);
      ctx.closePath(); ctx.fill(); outline(ctx, 2.2);
      ctx.strokeStyle = 'rgba(138,90,50,0.6)';
      ctx.lineWidth = 1.6;
      for (const t of [0.4, 0.65, 0.88]) {
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 40 * t * u, hubY + Math.sin(a) * 40 * t * u);
        ctx.lineTo(cx + Math.cos(a) * 40 * t * u + px * 13 * u, hubY + Math.sin(a) * 40 * t * u + py * 13 * u);
        ctx.stroke();
      }
      ctx.strokeStyle = '#6e4514'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(cx, hubY); ctx.lineTo(ex, ey); ctx.stroke();
    }
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(cx, hubY, 5 * u, 0, Math.PI * 2); ctx.fill(); outline(ctx, 2.4);
    // balcony + door + windows
    ctx.fillStyle = '#5e3c10';
    ctx.fillRect(cx - 24 * u, baseY - 44 * u, 48 * u, 3 * u);
    litWindow(ctx, cx, baseY - 32 * u, 7.5 * u, 11 * u);
    ctx.fillStyle = '#4a2c50';
    ctx.beginPath();
    ctx.moveTo(cx - 5 * u, baseY);
    ctx.lineTo(cx - 5 * u, baseY - 12 * u);
    ctx.quadraticCurveTo(cx, baseY - 16.5 * u, cx + 5 * u, baseY - 12 * u);
    ctx.lineTo(cx + 5 * u, baseY);
    ctx.closePath(); ctx.fill(); outline(ctx, 2.4);
  } else if (heroId === 'ferris-wheel') {
    const cy = baseY - 62 * u;
    const R = 36 * u;
    // support legs
    ctx.strokeStyle = '#513d70'; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx - 28 * u, baseY); ctx.lineTo(cx, cy);
    ctx.moveTo(cx + 28 * u, baseY); ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.strokeStyle = '#7d639f'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - 19 * u, baseY - 34 * u); ctx.lineTo(cx + 19 * u, baseY - 34 * u);
    ctx.stroke();
    // rim + spokes + bulbs
    ctx.strokeStyle = '#f4d9a0'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.82, 0, Math.PI * 2); ctx.stroke();
    const cabinColors = ['#ff5d7a', '#ffd76a', '#17c3b2', '#9db8ff'];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      const ex = cx + Math.cos(a) * R;
      const ey = cy + Math.sin(a) * R;
      ctx.strokeStyle = 'rgba(244,217,160,0.85)';
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
      // cabin hanging below its rim point
      ctx.fillStyle = cabinColors[i % 4];
      ctx.beginPath();
      ctx.roundRect(ex - 7 * u, ey + 1 * u, 14 * u, 11 * u, 3 * u);
      ctx.fill(); outline(ctx, 2.2);
      ctx.fillStyle = 'rgba(255,248,230,0.92)';
      ctx.fillRect(ex - 4.5 * u, ey + 3.6 * u, 9 * u, 4.6 * u);
      ctx.fillStyle = '#3a2456';
      ctx.beginPath();
      ctx.moveTo(ex - 8.5 * u, ey + 1.5 * u);
      ctx.lineTo(ex, ey - 4.5 * u);
      ctx.lineTo(ex + 8.5 * u, ey + 1.5 * u);
      ctx.closePath(); ctx.fill();
    }
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      ctx.fillStyle = i % 2 ? '#ffd76a' : '#ff9db0';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 1.9 * u, 0, Math.PI * 2);
      ctx.fill();
    }
    // signature stripe: a painted fair banner across the hub
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - 31 * u, baseY - 66 * u);
    ctx.quadraticCurveTo(cx, baseY - 60 * u, cx + 31 * u, baseY - 66 * u);
    ctx.lineTo(cx + 31 * u, baseY - 52 * u);
    ctx.quadraticCurveTo(cx, baseY - 58 * u, cx - 31 * u, baseY - 52 * u);
    ctx.closePath();
    ctx.fillStyle = stripeGradient(ctx, cx, 31, u, stripe);
    ctx.fill(); outline(ctx, 2.8);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(cx + i * 11 * u, baseY - 59 * u + Math.abs(i) * 0.9 * u, 2.1 * u, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(cx, cy, 5.5 * u, 0, Math.PI * 2); ctx.fill(); outline(ctx, 2.4);
    // ticket booth
    ctx.fillStyle = '#6b548c';
    ctx.fillRect(cx - 13 * u, baseY - 16 * u, 26 * u, 16 * u);
    outline(ctx, 2.4);
    ctx.fillStyle = CORAL;
    ctx.beginPath();
    ctx.moveTo(cx - 16 * u, baseY - 16 * u);
    ctx.lineTo(cx, baseY - 24 * u);
    ctx.lineTo(cx + 16 * u, baseY - 16 * u);
    ctx.closePath(); ctx.fill(); outline(ctx, 2.2);
    litWindow(ctx, cx, baseY - 8 * u, 9 * u, 8 * u);
  } else if (heroId === 'pagoda') {
    rockBase(ctx, cx, baseY, u, 40);
    const tiers = [
      { half: 21, lift: 0, roof: 34 },
      { half: 18, lift: 24, roof: 30 },
      { half: 15, lift: 48, roof: 26 },
      { half: 12, lift: 70, roof: 21 },
    ];
    tiers.forEach((tier, i) => {
      const body = () => {
        ctx.beginPath();
        ctx.rect(cx - tier.half * u, baseY - (tier.lift + 17) * u, tier.half * 2 * u, 17 * u);
      };
      body();
      ctx.fillStyle = bodyGradient(ctx, cx, tier.half, u, i % 2 ? '#f3e2c2' : CREAM);
      ctx.fill();
      if (i === 2) { body(); paintStripe(ctx, cx, baseY, u, tier.half, stripe, 65, 50); }
      body(); outline(ctx, 2.6);
      litWindow(ctx, cx, baseY - (tier.lift + 8.5) * u, 7 * u, 10 * u);
      // sweeping roof with upturned eaves
      const ry = baseY - (tier.lift + 17) * u;
      ctx.fillStyle = i % 2 ? '#2e7f86' : '#245a72';
      ctx.beginPath();
      ctx.moveTo(cx - tier.roof * u, ry + 2.5 * u);
      ctx.quadraticCurveTo(cx - tier.roof * 0.4 * u, ry - 9 * u, cx, ry - 10 * u);
      ctx.quadraticCurveTo(cx + tier.roof * 0.4 * u, ry - 9 * u, cx + tier.roof * u, ry + 2.5 * u);
      ctx.quadraticCurveTo(cx + tier.roof * 0.55 * u, ry - 1.5 * u, cx, ry - 3.5 * u);
      ctx.quadraticCurveTo(cx - tier.roof * 0.55 * u, ry - 1.5 * u, cx - tier.roof * u, ry + 2.5 * u);
      ctx.closePath(); ctx.fill(); outline(ctx, 2.6);
      // hanging lanterns at the eave tips
      for (const dir of [-1, 1]) {
        const lx = cx + dir * (tier.roof - 2) * u;
        ctx.strokeStyle = '#cbb8e8'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(lx, ry + 2 * u); ctx.lineTo(lx, ry + 6 * u); ctx.stroke();
        ctx.fillStyle = '#ffbe50';
        ctx.beginPath(); ctx.ellipse(lx, ry + 9 * u, 2.6 * u, 3.4 * u, 0, 0, Math.PI * 2); ctx.fill();
        outline(ctx, 1.8);
      }
    });
    ctx.strokeStyle = GOLD; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx, baseY - 96 * u); ctx.lineTo(cx, baseY - 106 * u); ctx.stroke();
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(cx, baseY - 108 * u, 3 * u, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a2c50';
    ctx.beginPath();
    ctx.moveTo(cx - 5.5 * u, baseY);
    ctx.lineTo(cx - 5.5 * u, baseY - 12 * u);
    ctx.quadraticCurveTo(cx, baseY - 16.5 * u, cx + 5.5 * u, baseY - 12 * u);
    ctx.lineTo(cx + 5.5 * u, baseY);
    ctx.closePath(); ctx.fill(); outline(ctx, 2.4);
  } else if (heroId === 'whale') {
    const wy = baseY - 56 * u;
    // spout
    ctx.strokeStyle = 'rgba(191,233,255,0.95)';
    ctx.lineWidth = 3;
    for (const dx of [-10, 0, 10]) {
      ctx.beginPath();
      ctx.moveTo(cx + 8 * u, wy - 24 * u);
      ctx.quadraticCurveTo(cx + (8 + dx) * u, wy - 46 * u, cx + (8 + dx * 2.1) * u, wy - 52 * u);
      ctx.stroke();
      ctx.fillStyle = '#dff4ff';
      ctx.beginPath();
      ctx.arc(cx + (8 + dx * 2.1) * u, wy - 53 * u, 2.4 * u, 0, Math.PI * 2);
      ctx.fill();
    }
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(cx - 40 * u, wy + 2 * u);
      ctx.quadraticCurveTo(cx - 34 * u, wy - 26 * u, cx + 4 * u, wy - 25 * u);
      ctx.quadraticCurveTo(cx + 38 * u, wy - 24 * u, cx + 43 * u, wy - 2 * u);
      ctx.quadraticCurveTo(cx + 34 * u, wy + 20 * u, cx - 4 * u, wy + 21 * u);
      ctx.quadraticCurveTo(cx - 34 * u, wy + 20 * u, cx - 40 * u, wy + 2 * u);
      ctx.closePath();
    };
    body();
    const grad = ctx.createLinearGradient(0, wy - 26 * u, 0, wy + 21 * u);
    grad.addColorStop(0, '#4a93c4');
    grad.addColorStop(0.55, '#2e6ea8');
    grad.addColorStop(1, '#173f68');
    ctx.fillStyle = grad; ctx.fill();
    // signature stripe along the flank
    ctx.save(); body(); ctx.clip();
    ctx.fillStyle = stripeGradient(ctx, cx, 43, u, stripe);
    ctx.beginPath();
    ctx.moveTo(cx - 44 * u, wy - 9 * u);
    ctx.quadraticCurveTo(cx, wy - 16 * u, cx + 46 * u, wy - 8 * u);
    ctx.lineTo(cx + 46 * u, wy + 5 * u);
    ctx.quadraticCurveTo(cx, wy - 2 * u, cx - 44 * u, wy + 6 * u);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillRect(cx - 44 * u, wy - 13 * u, 90 * u, 1.6 * u);
    ctx.restore();
    body(); outline(ctx, 3);
    // tail fluke
    ctx.fillStyle = '#2e6ea8';
    ctx.beginPath();
    ctx.moveTo(cx - 38 * u, wy);
    ctx.quadraticCurveTo(cx - 54 * u, wy - 20 * u, cx - 58 * u, wy - 32 * u);
    ctx.quadraticCurveTo(cx - 44 * u, wy - 30 * u, cx - 36 * u, wy - 16 * u);
    ctx.quadraticCurveTo(cx - 30 * u, wy - 24 * u, cx - 30 * u, wy - 6 * u);
    ctx.closePath(); ctx.fill(); outline(ctx, 2.6);
    // belly lines, fin, eye, smile, barnacles
    ctx.strokeStyle = 'rgba(200,235,255,0.75)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(cx + 16 * u, wy + 4 * u, (15 - i * 4.5) * u, 0.35, 1.45);
      ctx.stroke();
    }
    ctx.fillStyle = '#245a8c';
    ctx.beginPath();
    ctx.moveTo(cx - 2 * u, wy + 14 * u);
    ctx.quadraticCurveTo(cx + 8 * u, wy + 26 * u, cx + 16 * u, wy + 27 * u);
    ctx.quadraticCurveTo(cx + 8 * u, wy + 17 * u, cx + 4 * u, wy + 12 * u);
    ctx.closePath(); ctx.fill(); outline(ctx, 2.2);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(cx + 30 * u, wy - 12 * u, 3.4 * u, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(cx + 31 * u, wy - 12 * u, 1.8 * u, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(13,40,70,0.8)';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx + 28 * u, wy + 2 * u, 9 * u, 0.5, 1.6); ctx.stroke();
    ctx.fillStyle = 'rgba(230,240,250,0.85)';
    for (const [dx, dy] of [[-24, -18], [-18, -21], [18, -20]]) {
      ctx.beginPath(); ctx.arc(cx + dx * u, wy + dy * u, 1.8 * u, 0, Math.PI * 2); ctx.fill();
    }
    // wave crest the whale rides
    ctx.strokeStyle = 'rgba(170,230,255,0.95)';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    for (let i = -5; i <= 5; i++) {
      const wx = cx + i * 9 * u;
      const wyy = baseY - 26 * u + Math.abs(i) * 1.6 * u;
      if (i === -5) ctx.moveTo(wx, wyy);
      else ctx.quadraticCurveTo(wx - 4.5 * u, wyy - 5 * u, wx, wyy);
    }
    ctx.stroke();
  } else if (heroId === 'spire') {
    rockBase(ctx, cx, baseY, u, 36);
    const tower = () => {
      ctx.beginPath();
      ctx.moveTo(cx - 26 * u, baseY);
      ctx.lineTo(cx - 12 * u, baseY - 62 * u);
      ctx.lineTo(cx, baseY - 104 * u);
      ctx.lineTo(cx + 12 * u, baseY - 62 * u);
      ctx.lineTo(cx + 26 * u, baseY);
      ctx.closePath();
    };
    tower();
    ctx.fillStyle = bodyGradient(ctx, cx, 26, u, '#e9dcf2', '#a58fc0');
    ctx.fill();
    tower(); paintStripe(ctx, cx, baseY, u, 26, stripe);
    tower(); outline(ctx, 3.2);
    // buttresses + pinnacles
    for (const dir of [-1, 1]) {
      ctx.fillStyle = '#7d639f';
      ctx.beginPath();
      ctx.moveTo(cx + dir * 26 * u, baseY);
      ctx.lineTo(cx + dir * 19 * u, baseY - 40 * u);
      ctx.lineTo(cx + dir * 13 * u, baseY - 40 * u);
      ctx.lineTo(cx + dir * 16 * u, baseY);
      ctx.closePath(); ctx.fill(); outline(ctx, 2.4);
      ctx.fillStyle = '#d84a3a';
      ctx.beginPath();
      ctx.moveTo(cx + dir * 21 * u, baseY - 40 * u);
      ctx.lineTo(cx + dir * 16 * u, baseY - 54 * u);
      ctx.lineTo(cx + dir * 11 * u, baseY - 40 * u);
      ctx.closePath(); ctx.fill(); outline(ctx, 2.2);
    }
    for (const lift of [20, 40, 76]) litWindow(ctx, cx, baseY - lift * u, 6.5 * u, 11 * u);
    // rose window
    ctx.fillStyle = '#ff9db0';
    ctx.beginPath(); ctx.arc(cx, baseY - 88 * u, 5.5 * u, 0, Math.PI * 2); ctx.fill();
    outline(ctx, 2.2);
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(cx, baseY - 107 * u, 3.2 * u, 0, Math.PI * 2); ctx.fill();
    outline(ctx, 2);
  } else { // ship
    // rigging behind the sails
    ctx.strokeStyle = 'rgba(244,236,216,0.55)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - 22 * u, baseY - 92 * u); ctx.lineTo(cx - 42 * u, baseY - 22 * u);
    ctx.moveTo(cx + 4 * u, baseY - 98 * u); ctx.lineTo(cx + 42 * u, baseY - 22 * u);
    ctx.moveTo(cx + 28 * u, baseY - 88 * u); ctx.lineTo(cx + 44 * u, baseY - 22 * u);
    ctx.stroke();
    // masts
    ctx.strokeStyle = '#6e4514'; ctx.lineWidth = 3.6;
    for (const [mx, top] of [[-22, 92], [4, 98], [28, 88]]) {
      ctx.beginPath();
      ctx.moveTo(cx + mx * u, baseY - 20 * u);
      ctx.lineTo(cx + mx * u, baseY - top * u);
      ctx.stroke();
    }
    // bellied sails; the main sail carries the signature stripe
    const sails = [
      { mx: -22, top: 90, bottom: 52, belly: 20 },
      { mx: 4, top: 96, bottom: 44, belly: 24 },
      { mx: 28, top: 86, bottom: 56, belly: 17 },
    ];
    sails.forEach((sail, i) => {
      const shape = () => {
        ctx.beginPath();
        ctx.moveTo(cx + sail.mx * u, baseY - sail.top * u);
        ctx.quadraticCurveTo(
          cx + (sail.mx + sail.belly + 6) * u, baseY - ((sail.top + sail.bottom) / 2) * u,
          cx + (sail.mx + sail.belly) * u, baseY - sail.bottom * u);
        ctx.lineTo(cx + sail.mx * u, baseY - sail.bottom * u);
        ctx.closePath();
      };
      shape();
      ctx.fillStyle = bodyGradient(ctx, cx + sail.mx * u, sail.belly, u, '#fdf6e3', '#dcc49a');
      ctx.fill();
      if (i === 1) { shape(); paintStripe(ctx, cx, baseY, u, 46, stripe, 66, 50); }
      shape(); outline(ctx, 2.6);
      // smaller fore-sail on the other side of each mast
      ctx.beginPath();
      ctx.moveTo(cx + sail.mx * u, baseY - sail.top * u);
      ctx.quadraticCurveTo(
        cx + (sail.mx - sail.belly * 0.7) * u, baseY - ((sail.top + sail.bottom) / 2) * u,
        cx + (sail.mx - sail.belly * 0.55) * u, baseY - sail.bottom * u);
      ctx.lineTo(cx + sail.mx * u, baseY - sail.bottom * u);
      ctx.closePath();
      ctx.fillStyle = 'rgba(240,226,196,0.92)';
      ctx.fill(); outline(ctx, 2.2);
    });
    // pennants
    for (const [mx, top] of [[-22, 92], [4, 98], [28, 88]]) {
      ctx.fillStyle = CORAL;
      ctx.beginPath();
      ctx.moveTo(cx + mx * u, baseY - top * u);
      ctx.lineTo(cx + (mx + 11) * u, baseY - (top - 2.5) * u);
      ctx.lineTo(cx + mx * u, baseY - (top - 5) * u);
      ctx.closePath(); ctx.fill();
    }
    // hull with gold trim + portholes
    ctx.beginPath();
    ctx.moveTo(cx - 44 * u, baseY - 24 * u);
    ctx.lineTo(cx + 44 * u, baseY - 24 * u);
    ctx.quadraticCurveTo(cx + 40 * u, baseY - 6 * u, cx + 30 * u, baseY - 1 * u);
    ctx.lineTo(cx - 28 * u, baseY - 1 * u);
    ctx.quadraticCurveTo(cx - 40 * u, baseY - 8 * u, cx - 44 * u, baseY - 24 * u);
    ctx.closePath();
    const hull = ctx.createLinearGradient(0, baseY - 24 * u, 0, baseY);
    hull.addColorStop(0, '#7a4a3a');
    hull.addColorStop(1, '#4a2a30');
    ctx.fillStyle = hull; ctx.fill(); outline(ctx, 3);
    ctx.fillStyle = GOLD;
    ctx.fillRect(cx - 44 * u, baseY - 26.5 * u, 88 * u, 3.4 * u);
    for (let i = -3; i <= 3; i++) litWindow(ctx, cx + i * 11.5 * u, baseY - 13 * u, 5.5 * u, 5.5 * u);
    // bow lantern + foam
    ctx.fillStyle = '#ffbe50';
    ctx.beginPath(); ctx.arc(cx + 43 * u, baseY - 30 * u, 3.4 * u, 0, Math.PI * 2); ctx.fill();
    outline(ctx, 2);
    ctx.strokeStyle = 'rgba(210,245,255,0.9)';
    ctx.lineWidth = 2.6;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(cx + i * 12 * u, baseY + 2.4 * u, 6 * u, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    }
  }
  ctx.restore();
}
