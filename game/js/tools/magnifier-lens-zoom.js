// The magnifier is a real lens: the panel is redrawn scaled 2.2x inside a
// clipped circle that follows the pointer (or the keyboard cursor).
export const LENS_RADIUS = 118;
export const LENS_ZOOM = 2.2;

export function lensSourceRect(cx, cy, panel) {
  const half = LENS_RADIUS / LENS_ZOOM;
  return {
    sx: Math.max(panel.x, Math.min(panel.x + panel.w - half * 2, cx - half)),
    sy: Math.max(panel.y, Math.min(panel.y + panel.h - half * 2, cy - half)),
    size: half * 2,
  };
}
