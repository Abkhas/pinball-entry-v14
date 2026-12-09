// audio.js — a small WebAudio voice per event, all synthesized, no files.
// Every scored event has a sound: popper thump, target clack, ramp whistle,
// jackpot fanfare, multiball roar, save chime, drain sigh, tilt buzz.
let actx = null;
function ctx() {
  if (!actx) {
    try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  }
  if (actx && actx.state === 'suspended') actx.resume();
  return actx;
}

function tone(freq, dur, type = 'sine', vol = 0.12, slideTo = null) {
  const c = ctx();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, c.currentTime);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, c.currentTime + dur);
  g.gain.setValueAtTime(vol, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start();
  o.stop(c.currentTime + dur);
}

function noise(dur, vol = 0.1) {
  const c = ctx();
  if (!c) return;
  const buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = c.createBufferSource();
  src.buffer = buf;
  const g = c.createGain();
  g.gain.setValueAtTime(vol, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
  src.connect(g);
  g.connect(c.destination);
  src.start();
}

export const sfx = {
  flipper() { tone(220, 0.06, 'square', 0.06); },
  pop() { tone(180, 0.12, 'sine', 0.16, 90); noise(0.05, 0.08); },
  target() { tone(660, 0.07, 'square', 0.1); tone(880, 0.07, 'square', 0.08); },
  bank() { tone(523, 0.1, 'triangle', 0.14); setTimeout(() => tone(784, 0.14, 'triangle', 0.14), 90); },
  rollover() { tone(440, 0.09, 'sine', 0.1, 660); },
  spinner() { tone(1200, 0.05, 'sine', 0.06, 900); },
  sling() { tone(300, 0.08, 'square', 0.1, 180); },
  ramp() { tone(392, 0.12, 'triangle', 0.12, 784); },
  jackpot() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.22, 'triangle', 0.16), i * 110)); noise(0.4, 0.06); },
  multiball() { tone(110, 0.5, 'sawtooth', 0.12, 440); noise(0.5, 0.1); },
  save() { tone(880, 0.15, 'sine', 0.12); setTimeout(() => tone(1175, 0.2, 'sine', 0.12), 120); },
  drain() { tone(220, 0.4, 'sine', 0.1, 110); },
  tilt() { tone(90, 0.3, 'sawtooth', 0.14); },
  nudge() { noise(0.08, 0.12); },
  gameover() { [392, 330, 262].forEach((f, i) => setTimeout(() => tone(f, 0.3, 'triangle', 0.12), i * 180)); },
  launch() { noise(0.25, 0.08); tone(160, 0.2, 'sine', 0.1, 480); },
};
