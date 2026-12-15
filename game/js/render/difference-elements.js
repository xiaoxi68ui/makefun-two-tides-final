// Drawing the twelve kinds of lie. Side 'left' shows the honest version,
// side 'right' shows the lie named in the toast. The stripe lie is painted
// onto the hero itself (see 9-giant-heroes.js), so it needs no overlay and
// carries no text label: red versus teal at full size is the tell.
const INK = '#241038';

function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}

function heart(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + r * 0.9);
  ctx.bezierCurveTo(x - r * 1.3, y, x - r * 0.7, y - r * 1.1, x, y - r * 0.35);
  ctx.bezierCurveTo(x + r * 0.7, y - r * 1.1, x + r * 1.3, y, x, y + r * 0.9);
  ctx.fill();
}

function glowHalo(ctx, x, y, r, rgba) {
  const glow = ctx.createRadialGradient(x, y, 4, x, y, r);
  glow.addColorStop(0, rgba);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function drawDifference(ctx, diff, panel, side, palette) {
  const x = panel.x + diff.x * panel.w;
  const y = panel.y + diff.y * panel.h;
  const right = side === 'right';
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  switch (diff.type) {
    case 'moon-color': {
      const color = right ? '#ff5a26' : palette.moon;
      glowHalo(ctx, x, y, 92, right ? 'rgba(255,90,38,0.55)' : 'rgba(255,215,106,0.48)');
      const disc = ctx.createRadialGradient(x - 16, y - 16, 8, x, y, 54);
      disc.addColorStop(0, right ? '#ff9a5c' : '#fff0b8');
      disc.addColorStop(0.65, color);
      disc.addColorStop(1, right ? '#d63d12' : '#e8b84b');
      ctx.fillStyle = disc;
      ctx.beginPath(); ctx.arc(x, y, 52, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.fillStyle = 'rgba(120,60,10,0.20)';
      for (const [dx, dy, r] of [[-17, -9, 10], [15, 13, 8], [5, -24, 6.5], [-4, 24, 6]]) {
        ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(x + dx, y + dy, r, Math.PI * 1.05, Math.PI * 1.7); ctx.stroke();
      }
      break;
    }
    case 'stripe-color':
      // Painted on the hero by drawHero; the found ring marks it here.
      break;
    case 'star-heart':
      glowHalo(ctx, x, y, 54, right ? 'rgba(255,93,143,0.5)' : 'rgba(255,215,106,0.5)');
      if (right) {
        heart(ctx, x, y, 32, '#ff5d8f');
        heart(ctx, x - 7, y - 9, 15, 'rgba(255,255,255,0.35)');
      } else {
        star(ctx, x, y, 35, '#ffd76a');
        star(ctx, x, y, 35, 'rgba(0,0,0,0)');
        ctx.strokeStyle = '#b97e1e'; ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const rad = i % 2 === 0 ? 35 : 35 * 0.45;
          const px = x + Math.cos(a) * rad;
          const py = y + Math.sin(a) * rad;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.stroke();
      }
      break;
    case 'flag-vanish': {
      // flagpole planted by the hero, gold finial; the pennant is the lie
      ctx.strokeStyle = '#e8d3ae'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(x, y + 40); ctx.lineTo(x, y - 42); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x + 2.6, y + 40); ctx.lineTo(x + 2.6, y - 42); ctx.stroke();
      ctx.fillStyle = '#f2b84b';
      ctx.beginPath(); ctx.arc(x, y - 46, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#3a2456';
      ctx.beginPath(); ctx.roundRect(x - 9, y + 38, 18, 8, 3); ctx.fill();
      if (!right) {
        ctx.fillStyle = '#ff5d7a';
        ctx.beginPath();
        ctx.moveTo(x, y - 40);
        ctx.quadraticCurveTo(x + 26, y - 36, x + 50, y - 26);
        ctx.quadraticCurveTo(x + 26, y - 20, x, y - 14);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.fillStyle = '#ffd76a';
        ctx.beginPath();
        ctx.moveTo(x, y - 40);
        ctx.quadraticCurveTo(x + 15, y - 37, x + 27, y - 31);
        ctx.quadraticCurveTo(x + 14, y - 26, x, y - 23);
        ctx.closePath(); ctx.fill();
      }
      break;
    }
    case 'window-dark': {
      // a house window with shutters and a flower box
      ctx.fillStyle = '#4a345e';
      ctx.beginPath(); ctx.roundRect(x - 34, y - 40, 68, 80, 5); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
      for (const dir of [-1, 1]) {
        ctx.fillStyle = '#2e7f86';
        ctx.fillRect(x + dir * 26 - (dir > 0 ? 0 : 11), y - 30, 11, 56);
        ctx.strokeStyle = 'rgba(10,4,28,0.7)'; ctx.lineWidth = 1.8;
        for (let i = 1; i < 5; i++) {
          ctx.beginPath();
          ctx.moveTo(x + dir * 26 - (dir > 0 ? 0 : 11), y - 30 + i * 11);
          ctx.lineTo(x + dir * 26 - (dir > 0 ? 0 : 11) + 11, y - 30 + i * 11);
          ctx.stroke();
        }
      }
      if (!right) glowHalo(ctx, x, y - 2, 58, 'rgba(255,205,100,0.55)');
      ctx.fillStyle = right ? '#1a2440' : '#ffd76a';
      ctx.beginPath(); ctx.roundRect(x - 17, y - 30, 34, 56, 4); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x, y - 30); ctx.lineTo(x, y + 26);
      ctx.moveTo(x - 17, y - 2); ctx.lineTo(x + 17, y - 2);
      ctx.stroke();
      if (!right) {
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.beginPath();
        ctx.moveTo(x - 12, y + 20); ctx.lineTo(x + 2, y - 24); ctx.lineTo(x + 9, y - 24);
        ctx.lineTo(x - 5, y + 20);
        ctx.closePath(); ctx.fill();
      }
      // flower box
      ctx.fillStyle = '#7a4a3a';
      ctx.fillRect(x - 24, y + 30, 48, 10);
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(x - 24, y + 30, 48, 10);
      for (const [dx, c] of [[-16, '#ff5d8f'], [-5, '#ffd76a'], [6, '#ff7a59'], [16, '#ff5d8f']]) {
        ctx.fillStyle = '#3f9e63';
        ctx.beginPath(); ctx.arc(x + dx, y + 29, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = c;
        ctx.beginPath(); ctx.arc(x + dx, y + 25, 4, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'orb-violet': {
      // harbor lamp: ornate post, collar, glass orb whose color is the lie
      const color = right ? '#b45cff' : '#17c3b2';
      glowHalo(ctx, x, y - 6, 56, right ? 'rgba(180,92,255,0.55)' : 'rgba(23,195,178,0.5)');
      ctx.strokeStyle = '#1c1033'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(x, y + 46); ctx.lineTo(x, y + 16); ctx.stroke();
      ctx.fillStyle = '#1c1033';
      ctx.beginPath(); ctx.roundRect(x - 13, y + 42, 26, 8, 3); ctx.fill();
      ctx.beginPath(); ctx.roundRect(x - 10, y + 14, 20, 7, 3); ctx.fill();
      const glass = ctx.createRadialGradient(x - 8, y - 14, 4, x, y - 6, 26);
      glass.addColorStop(0, '#ffffff');
      glass.addColorStop(0.35, color);
      glass.addColorStop(1, right ? '#6a24b8' : '#0b7a6e');
      ctx.fillStyle = glass;
      ctx.beginPath(); ctx.arc(x, y - 6, 23, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f2b84b'; ctx.lineWidth = 3.4; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.beginPath(); ctx.arc(x - 8, y - 15, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2b84b';
      ctx.beginPath(); ctx.arc(x, y - 32, 4.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'lantern-out': {
      // street lantern on a curved bracket
      ctx.strokeStyle = '#1c1033'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(x - 16, y + 48); ctx.lineTo(x - 16, y - 40); ctx.stroke();
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x - 16, y - 40);
      ctx.quadraticCurveTo(x - 14, y - 54, x + 4, y - 52);
      ctx.stroke();
      ctx.fillStyle = '#1c1033';
      ctx.beginPath(); ctx.roundRect(x - 27, y + 44, 22, 8, 3); ctx.fill();
      if (!right) glowHalo(ctx, x + 4, y - 30, 58, 'rgba(255,190,80,0.8)');
      ctx.strokeStyle = '#1c1033'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x + 4, y - 52); ctx.lineTo(x + 4, y - 44); ctx.stroke();
      ctx.fillStyle = right ? '#232a44' : '#ffbe50';
      ctx.beginPath(); ctx.roundRect(x - 12, y - 44, 32, 38, 8); ctx.fill();
      ctx.strokeStyle = '#f2b84b'; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.strokeStyle = 'rgba(36,16,56,0.85)'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x + 4, y - 44); ctx.lineTo(x + 4, y - 6);
      ctx.moveTo(x - 12, y - 25); ctx.lineTo(x + 20, y - 25);
      ctx.stroke();
      ctx.fillStyle = '#3a2456';
      ctx.beginPath();
      ctx.moveTo(x - 16, y - 42); ctx.lineTo(x + 4, y - 54); ctx.lineTo(x + 24, y - 42);
      ctx.closePath(); ctx.fill();
      break;
    }
    case 'medallion-gold': {
      // medallion on a chain, silver versus gold
      ctx.strokeStyle = '#cbb8e8'; ctx.lineWidth = 3;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(x - 26, y - 52); ctx.lineTo(x, y - 28);
      ctx.moveTo(x + 26, y - 52); ctx.lineTo(x, y - 28);
      ctx.stroke();
      ctx.setLineDash([]);
      const coin = ctx.createRadialGradient(x - 10, y - 10, 5, x, y, 34);
      if (right) {
        coin.addColorStop(0, '#ffe1a0'); coin.addColorStop(0.6, '#f2b84b'); coin.addColorStop(1, '#a86f24');
      } else {
        coin.addColorStop(0, '#e8eef8'); coin.addColorStop(0.6, '#aebdd6'); coin.addColorStop(1, '#6a7a99');
      }
      glowHalo(ctx, x, y, 50, right ? 'rgba(242,184,75,0.5)' : 'rgba(174,189,214,0.4)');
      ctx.fillStyle = coin;
      ctx.beginPath(); ctx.arc(x, y, 27, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.stroke();
      ctx.strokeStyle = right ? 'rgba(122,74,8,0.8)' : 'rgba(43,58,94,0.8)';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(x, y, 20.5, 0, Math.PI * 2); ctx.stroke();
      star(ctx, x, y, 14.5, right ? '#7a4a08' : '#2b3a5e');
      break;
    }
    case 'banner-crimson': {
      // swallowtail harbor banner on a pole
      ctx.strokeStyle = '#e8d3ae'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(x - 30, y - 48); ctx.lineTo(x - 30, y + 52); ctx.stroke();
      ctx.fillStyle = '#f2b84b';
      ctx.beginPath(); ctx.arc(x - 30, y - 53, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#3a2456';
      ctx.beginPath(); ctx.roundRect(x - 40, y + 48, 20, 8, 3); ctx.fill();
      const cloth = ctx.createLinearGradient(x - 30, 0, x + 48, 0);
      if (right) { cloth.addColorStop(0, '#e8304f'); cloth.addColorStop(1, '#a3122e'); }
      else { cloth.addColorStop(0, '#1fd6c2'); cloth.addColorStop(1, '#0b8a7c'); }
      ctx.fillStyle = cloth;
      ctx.beginPath();
      ctx.moveTo(x - 30, y - 46);
      ctx.quadraticCurveTo(x + 12, y - 40, x + 50, y - 30);
      ctx.lineTo(x + 34, y - 16);
      ctx.lineTo(x + 50, y - 2);
      ctx.quadraticCurveTo(x + 10, y + 4, x - 30, y + 2);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = 'rgba(255,248,230,0.95)';
      ctx.beginPath(); ctx.arc(x - 6, y - 21, 10, 0, Math.PI * 2); ctx.fill();
      star(ctx, x - 6, y - 21, 6.5, right ? '#a3122e' : '#0b8a7c');
      break;
    }
    case 'bell-silver': {
      // small hanging bell on a rope
      ctx.strokeStyle = '#cbb8e8'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(x, y - 52); ctx.lineTo(x, y - 30); ctx.stroke();
      const bellGrad = ctx.createLinearGradient(x - 28, 0, x + 28, 0);
      if (right) {
        bellGrad.addColorStop(0, '#8fa0ba'); bellGrad.addColorStop(0.45, '#eef3fb'); bellGrad.addColorStop(1, '#7a8aa6');
      } else {
        bellGrad.addColorStop(0, '#8a5a1e'); bellGrad.addColorStop(0.45, '#f2b84b'); bellGrad.addColorStop(1, '#7c4f16');
      }
      glowHalo(ctx, x, y, 48, right ? 'rgba(207,216,234,0.45)' : 'rgba(242,184,75,0.45)');
      ctx.fillStyle = bellGrad;
      ctx.beginPath();
      ctx.moveTo(x - 8, y - 30);
      ctx.quadraticCurveTo(x - 26, y - 10, x - 29, y + 20);
      ctx.quadraticCurveTo(x, y + 27, x + 29, y + 20);
      ctx.quadraticCurveTo(x + 26, y - 10, x + 8, y - 30);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = right ? '#6a7a99' : '#7c4f16';
      ctx.beginPath(); ctx.roundRect(x - 30, y + 18, 60, 7, 3); ctx.fill();
      ctx.beginPath(); ctx.arc(x, y + 34, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(x, y - 4, 17, Math.PI * 1.1, Math.PI * 1.65); ctx.stroke();
      break;
    }
    case 'kite-gone': {
      ctx.strokeStyle = 'rgba(244,236,216,0.8)'; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(x, y + 18);
      ctx.quadraticCurveTo(x - 20, y + 48, x - 8, y + 72);
      ctx.stroke();
      for (const [dx, dy] of [[-13, 44], [-8, 62]]) {
        ctx.fillStyle = '#ffd76a';
        ctx.beginPath();
        ctx.moveTo(x + dx, y + dy);
        ctx.lineTo(x + dx - 8, y + dy - 5);
        ctx.lineTo(x + dx - 8, y + dy + 5);
        ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + dx, y + dy);
        ctx.lineTo(x + dx + 8, y + dy - 5);
        ctx.lineTo(x + dx + 8, y + dy + 5);
        ctx.closePath(); ctx.fill();
      }
      if (!right) {
        glowHalo(ctx, x, y - 8, 46, 'rgba(255,93,122,0.4)');
        ctx.fillStyle = '#ff5d7a';
        ctx.beginPath();
        ctx.moveTo(x, y - 42); ctx.lineTo(x + 29, y - 6); ctx.lineTo(x, y + 18); ctx.lineTo(x - 29, y - 6);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffd76a';
        ctx.beginPath();
        ctx.moveTo(x, y - 42); ctx.lineTo(x + 29, y - 6); ctx.lineTo(x, y - 6);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#17c3b2';
        ctx.beginPath();
        ctx.moveTo(x, y + 18); ctx.lineTo(x - 29, y - 6); ctx.lineTo(x, y - 6);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x, y - 42); ctx.lineTo(x + 29, y - 6); ctx.lineTo(x, y + 18); ctx.lineTo(x - 29, y - 6);
        ctx.closePath(); ctx.stroke();
      }
      break;
    }
    case 'buoy-stripes': {
      ctx.strokeStyle = 'rgba(210,245,255,0.9)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y + 30, 30, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y + 38, 38, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      const buoyGrad = ctx.createLinearGradient(x - 22, 0, x + 22, 0);
      buoyGrad.addColorStop(0, '#ff6a5c'); buoyGrad.addColorStop(1, '#b81f2e');
      ctx.fillStyle = buoyGrad;
      ctx.beginPath();
      ctx.moveTo(x - 22, y + 28); ctx.lineTo(x - 11, y - 28);
      ctx.lineTo(x + 11, y - 28); ctx.lineTo(x + 22, y + 28);
      ctx.closePath(); ctx.fill();
      if (!right) {
        ctx.save();
        ctx.clip();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x - 24, y - 10, 48, 12);
        ctx.fillRect(x - 24, y + 12, 48, 11);
        ctx.restore();
      }
      ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(x - 22, y + 28); ctx.lineTo(x - 11, y - 28);
      ctx.lineTo(x + 11, y - 28); ctx.lineTo(x + 22, y + 28);
      ctx.closePath(); ctx.stroke();
      ctx.fillStyle = '#f2b84b';
      ctx.beginPath(); ctx.arc(x, y - 34, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      break;
    }
    default:
      break;
  }
  ctx.restore();
}
