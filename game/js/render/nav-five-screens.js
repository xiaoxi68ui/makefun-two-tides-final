// Five-screen navigation bar shared by map, codex, ledger and help.
import { drawButton } from './cover-hud-wrong-tap.js';

export function drawNav(ctx, addButton, current) {
  const items = [['PLAY', 'play'], ['MAP', 'map'], ['CODEX', 'codex'], ['LEDGER', 'ledger'], ['HELP', 'help']];
  let x = 330;
  for (const [label, action] of items) {
    const rect = drawButton(ctx, x, 652, 124, 48, label, {
      color: current === action ? '#0d7a3a' : '#241436', fontSize: 23,
    });
    addButton(rect, `nav:${action}`);
    x += 136;
  }
}

