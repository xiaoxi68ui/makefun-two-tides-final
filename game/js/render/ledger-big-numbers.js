// Ledger: the audit page. Big gold numbers for stars, curios, tools and
// scenes, plus per-tool usage bars proving all 12 tools really fire.
import { TOOLS } from '../tools/12-tools-all-real.js';
import { totalStars } from '../state/stars-and-unlocks.js';
import { drawNav } from './nav-five-screens.js';

export function drawLedger(ctx, state, save, addButton) {
  const bg = ctx.createLinearGradient(0, 0, 0, 720);
  bg.addColorStop(0, '#241203'); bg.addColorStop(1, '#3d2408');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#f2b84b';
  ctx.font = '900 72px system-ui, sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('LEDGER', 36, 58);
  ctx.fillStyle = '#ffe1a0';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillText('Every tide, clue and tool, accounted for', 400, 60);
  const toolsUsedTotal = Object.values(save.toolsUsed).reduce((a, b) => a + b, 0);
  const cards = [
    [`${totalStars(save)}`, 'STARS / 108', '#ffd76a'],
    [`${save.curios.length}/48`, 'CURIOS', '#ff9df0'],
    ['12', 'TOOLS', '#5fe3d0'],
    [`${save.scenesWon}`, 'SCENES WON', '#7dffb0'],
    [`${toolsUsedTotal}`, 'TOOL USES', '#9db8ff'],
  ];
  cards.forEach(([big, label, color], i) => {
    const x = 36 + i * 248;
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.strokeStyle = color; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(x, 108, 232, 150, 16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = '900 74px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(big, x + 116, 172);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 25px system-ui, sans-serif';
    ctx.fillText(label, x + 116, 228);
  });
  // per-tool usage bars, two columns of six
  ctx.textAlign = 'left';
  TOOLS.forEach((tool, i) => {
    const col = Math.floor(i / 6);
    const row = i % 6;
    const x = 36 + col * 624;
    const y = 292 + row * 56;
    const used = save.toolsUsed[tool.id] || 0;
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 23px system-ui, sans-serif';
    ctx.fillText(tool.name, x, y + 14);
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.beginPath(); ctx.roundRect(x + 190, y, 330, 28, 8); ctx.fill();
    ctx.fillStyle = '#f2b84b';
    const w = Math.min(330, used * 26);
    if (w > 0) { ctx.beginPath(); ctx.roundRect(x + 190, y, Math.max(28, w), 28, 8); ctx.fill(); }
    ctx.fillStyle = '#ffe1a0';
    ctx.font = 'bold 23px system-ui, sans-serif';
    ctx.fillText(`x${used}`, x + 534, y + 15);
  });
  ctx.fillStyle = '#cfd8ff';
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.fillText(
    `This scene: score ${state.score} · clues ${state.clues} · banked ${state.banked} · best streak x${Math.max(1, state.bestStreak)}`,
    36, 632);
  drawNav(ctx, addButton, 'ledger');
}
