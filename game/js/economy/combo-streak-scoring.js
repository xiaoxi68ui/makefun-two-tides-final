// Streak scoring: consecutive finds without a wrong tap multiply points.
// A wrong tap breaks the streak back to zero.
export const BASE_POINTS = 100;

export function pointsForFind(streak) {
  return BASE_POINTS + Math.min(streak, 8) * 50;
}

export function starsForResult({ won, tide, timeLeft }) {
  if (!won) return 0;
  if (tide === 0 && timeLeft >= 25) return 3;
  if (tide <= 2) return 2;
  return 1;
}
