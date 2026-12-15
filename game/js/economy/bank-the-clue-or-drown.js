// Clue economy: every find earns a clue. Spend it on a hint, or bank it for
// +5 seconds and +150 points. Bank the clue or drown the clock.
export const BANK_TIME_BONUS = 5;
export const BANK_SCORE_BONUS = 150;
export const HINT_CLUE_COST = 1;

export function bankClue(state) {
  if (state.clues <= 0) return { ok: false, message: 'No clue to bank. Find a difference first.' };
  state.clues -= 1;
  state.banked += 1;
  state.timeLeft += BANK_TIME_BONUS;
  state.score += BANK_SCORE_BONUS;
  return { ok: true, message: `Clue banked: +${BANK_TIME_BONUS}s and +${BANK_SCORE_BONUS} points` };
}

export function spendClueOnHint(state) {
  if (state.clues < HINT_CLUE_COST) {
    return { ok: false, message: 'A hint costs 1 clue. Find a difference to earn one.' };
  }
  state.clues -= HINT_CLUE_COST;
  state.spent += 1;
  return { ok: true, message: 'Clue spent on a hint' };
}
