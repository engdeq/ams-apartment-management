// UI sounds synthesized with the Web Audio API — no audio files needed.
let audioCtx = null;
let muted = false;
try { muted = localStorage.getItem('ams_muted') === '1'; } catch (e) {}

function getCtx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!audioCtx) audioCtx = new AC();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, dur, type = 'sine', vol = 0.08, slideTo) {
  const c = getCtx();
  if (!c) return;
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

const SOUNDS = {
  click: () => tone(900, 0, 0.06, 'sine', 0.035, 600),
  pop: () => tone(480, 0, 0.09, 'triangle', 0.05, 900),
  open: () => tone(320, 0, 0.18, 'sine', 0.05, 720),
  close: () => tone(700, 0, 0.14, 'sine', 0.04, 320),
  success: () => { tone(660, 0, 0.18, 'sine', 0.08); tone(880, 0.1, 0.22, 'sine', 0.08); tone(1320, 0.2, 0.4, 'sine', 0.06); },
  error: () => { tone(220, 0, 0.18, 'square', 0.04, 180); tone(150, 0.15, 0.3, 'square', 0.04, 110); },
  warning: () => { tone(520, 0, 0.14, 'triangle', 0.07); tone(520, 0.2, 0.14, 'triangle', 0.07); },
  delete: () => tone(420, 0, 0.28, 'sawtooth', 0.025, 80),
  expand: () => { tone(420, 0, 0.12, 'sine', 0.045, 760); tone(760, 0.06, 0.1, 'triangle', 0.025, 980); },
  collapse: () => tone(620, 0, 0.12, 'sine', 0.035, 330),
  lang: () => { tone(587, 0, 0.12, 'sine', 0.06); tone(880, 0.09, 0.12, 'sine', 0.06); tone(1175, 0.18, 0.25, 'triangle', 0.045); },
  login: () => { tone(523, 0, 0.15, 'sine', 0.07); tone(659, 0.08, 0.15, 'sine', 0.07); tone(784, 0.16, 0.15, 'sine', 0.07); tone(1046, 0.24, 0.45, 'sine', 0.06); },
};

export const sound = {
  play(name) {
    if (muted) return;
    try { SOUNDS[name] && SOUNDS[name](); } catch (e) {}
  },
  isMuted: () => muted,
  setMuted(v) {
    muted = v;
    try { localStorage.setItem('ams_muted', v ? '1' : '0'); } catch (e) {}
  },
};
