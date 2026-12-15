// Fixed 1280x720 layout. The two pictures are 612x512 each: together they
// cover about 68% of the frame, so the spot-the-difference pair is the game,
// not a thumbnail inside a menu.
export const W = 1280;
export const H = 720;
export const PANEL_W = 612;
export const PANEL_H = 512;
export const PANEL_Y = 104;
export const LEFT_PANEL = { x: 16, y: PANEL_Y, w: PANEL_W, h: PANEL_H };
export const RIGHT_PANEL = { x: 652, y: PANEL_Y, w: PANEL_W, h: PANEL_H };

export function panelCoverage() {
  return (PANEL_W * PANEL_H * 2) / (W * H);
}

export function toPanelPoint(panel, px, py) {
  return { x: (px - panel.x) / panel.w, y: (py - panel.y) / panel.h };
}

export function fromPanelPoint(panel, nx, ny) {
  return { x: panel.x + nx * panel.w, y: panel.y + ny * panel.h };
}
