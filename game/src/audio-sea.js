// Procedural sea sounds for Salt and Starlight: gull, foghorn, crab claws,
// pantry creak and the lamp catching. WebAudio only, no files.

let ac = null;

function ensure() {
  if (!ac) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ac = new AC();
  }
  if (ac && ac.state === 'suspended') ac.resume();
  return ac;
}

function note(freq, delay, dur, type, gain, slideTo) {
  const ctx = ensure();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type || 'sine';
  const start = ctx.currentTime + (delay || 0);
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + dur);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(gain || 0.1, start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

export const sea = {
  snap() { note(1500, 0, 0.05, 'square', 0.05); note(1200, 0.09, 0.05, 'square', 0.05); },
  clank() { note(320, 0, 0.22, 'triangle', 0.09); note(214, 0.02, 0.3, 'sine', 0.07); },
  creak() { note(180, 0, 0.4, 'sawtooth', 0.03, 260); },
  paper() { note(900, 0, 0.08, 'triangle', 0.04, 1400); },
  glug() { note(300, 0, 0.16, 'sine', 0.09, 170); note(260, 0.2, 0.16, 'sine', 0.08, 150); },
  flame() { note(520, 0, 0.3, 'triangle', 0.07, 880); note(1040, 0.18, 0.4, 'sine', 0.05); },
  squawk() { note(1400, 0, 0.16, 'sawtooth', 0.045, 900); note(1250, 0.2, 0.18, 'sawtooth', 0.04, 820); },
  horn() { note(146, 0, 0.9, 'sawtooth', 0.07); note(147, 0, 0.9, 'triangle', 0.09); },
  chime() { note(659, 0.4, 0.7, 'sine', 0.08); note(880, 0.75, 0.9, 'sine', 0.08); note(1318, 1.15, 1.1, 'sine', 0.06); },
  click() { note(760, 0, 0.07, 'triangle', 0.08); },
};
