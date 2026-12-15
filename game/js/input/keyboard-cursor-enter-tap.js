// Keyboard play: arrow keys / WASD move a visible cursor over the right
// picture, Enter or Space taps. T opens the tool drawer, M the magnifier,
// B banks a clue, P pauses, Esc closes overlays.
export const KEY_ACTIONS = {
  ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down',
  a: 'left', d: 'right', w: 'up', s: 'down',
  Enter: 'tap', ' ': 'tap',
  t: 'tools', m: 'magnifier', b: 'bank', p: 'pause', Escape: 'close',
  h: 'hint',
};

export function moveCursor(cursor, action, step = 0.035) {
  const next = { ...cursor };
  if (action === 'left') next.x -= step;
  if (action === 'right') next.x += step;
  if (action === 'up') next.y -= step;
  if (action === 'down') next.y += step;
  next.x = Math.max(0.01, Math.min(0.99, next.x));
  next.y = Math.max(0.01, Math.min(0.99, next.y));
  return next;
}
