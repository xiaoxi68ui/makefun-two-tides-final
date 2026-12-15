// WebAudio sound: soft bells for finds, a low wash for floods, a chime for
// the bell tool. No audio files, everything is synthesized. Created lazily
// after the first user gesture; silently absent where unsupported.
let ctx = null;

export function ensureAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch { return null; }
  return ctx;
}

function tone(freq, dur, type, gain, when = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function playFind(streak) {
  ensureAudio();
  const base = 660 + Math.min(streak, 8) * 60;
  tone(base, 0.35, 'sine', 0.18);
  tone(base * 1.5, 0.4, 'sine', 0.12, 0.07);
}

export function playWrong() {
  ensureAudio();
  tone(140, 0.5, 'triangle', 0.22);
  tone(98, 0.7, 'sine', 0.2, 0.05);
}

export function playBell() {
  ensureAudio();
  tone(1175, 0.8, 'sine', 0.16);
  tone(1760, 0.6, 'sine', 0.08, 0.02);
}

export function playBank() {
  ensureAudio();
  tone(880, 0.25, 'square', 0.06);
  tone(1320, 0.35, 'square', 0.06, 0.08);
}
