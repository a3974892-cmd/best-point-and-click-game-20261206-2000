// Tiny synthesized sounds: no audio files, no network. One job: blips,
// clicks and chimes through WebAudio, created on the first user gesture.
let ctx = null;
let muted = false;

export function ensureAudio() {
  if (ctx) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  } catch {
    ctx = null;
  }
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}

function tone(freq, at, dur, type, vol) {
  if (!ctx || muted) return;
  try {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, ctx.currentTime + at);
    g.gain.linearRampToValueAtTime(vol || 0.12, ctx.currentTime + at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(ctx.currentTime + at);
    o.stop(ctx.currentTime + at + dur + 0.05);
  } catch {
    // Sound is decoration; it never breaks the game.
  }
}

export function playPickup() {
  ensureAudio();
  tone(660, 0, 0.12);
  tone(880, 0.08, 0.15);
}

export function playClick() {
  ensureAudio();
  tone(440, 0, 0.06, 'square', 0.05);
}

export function playOil() {
  ensureAudio();
  tone(220, 0, 0.2, 'triangle', 0.08);
  tone(180, 0.12, 0.25, 'triangle', 0.08);
}

export function playWind() {
  ensureAudio();
  for (let i = 0; i < 5; i += 1) tone(520 + i * 40, i * 0.07, 0.06, 'square', 0.06);
}

export function playChime() {
  ensureAudio();
  const notes = [523, 659, 784, 1047];
  for (let i = 0; i < notes.length; i += 1) tone(notes[i], i * 0.16, 0.7);
}

export function playPurr() {
  ensureAudio();
  tone(140, 0, 0.3, 'sawtooth', 0.04);
}
