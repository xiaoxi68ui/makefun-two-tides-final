// The one-sentence dilemma: every wrong tap floods a street.
// Six streets, six mistakes, then the town drowns.
export const MAX_TIDE = 6;
export const STREET_NAMES = [
  'Lantern Row', 'Saltmarket', 'Bell Alley',
  'Harbor Steps', 'Clock Square', 'The High Street',
];

export function tideLabel(tide) {
  if (tide <= 0) return 'The streets are dry';
  if (tide >= MAX_TIDE) return 'The town has drowned';
  return `${STREET_NAMES[tide - 1]} is underwater`;
}

export function floodFraction(tide) {
  return Math.min(1, Math.max(0, tide / MAX_TIDE));
}
