// Motion: found rings pop in with an overshoot ease, the flood rises with a
// slow ease-out, toasts slide down. Cover screenshots freeze the clearest
// consequence frame.
export function easeOutBack(t) {
  const c = 1.70158;
  const u = t - 1;
  return 1 + (c + 1) * u * u * u + c * u * u;
}

export function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function ringScale(ageMs) {
  if (ageMs >= 420) return 1;
  return Math.max(0.2, easeOutBack(ageMs / 420));
}

export function toastOffset(ageMs) {
  if (ageMs >= 260) return 0;
  return (1 - easeOutCubic(ageMs / 260)) * -36;
}
