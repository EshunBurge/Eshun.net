// sound.js — optional, off by default, a few short sounds made on the spot with Web Audio (no
// files). The speaker button in the header turns them on; the choice is remembered.
import { flag } from './store.js';
let ctx = null;
let on = flag('eline.sound') === '1';

function ac() {
  if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, { type = 'sine', gain = 0.06, at = 0, slide = 0 } = {}) {
  const c = ac(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur, { gain = 0.05, from = 200, to = 2400 } = {}) {
  const c = ac(); if (!c) return;
  const buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(); s.buffer = buf;
  const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.8;
  f.frequency.setValueAtTime(from, c.currentTime); f.frequency.exponentialRampToValueAtTime(to, c.currentTime + dur * 0.6); f.frequency.exponentialRampToValueAtTime(from, c.currentTime + dur);
  const g = c.createGain(); g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.exponentialRampToValueAtTime(gain, c.currentTime + dur * 0.4); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
  s.connect(f).connect(g).connect(c.destination); s.start();
}
export const sfx = {
  chime() { if (!on) return; tone(880, 0.5, { at: 0 }); tone(660, 0.7, { at: 0.18 }); },
  whoosh() { if (!on) return; noise(0.9, { gain: 0.07 }); tone(70, 0.9, { type: 'sawtooth', gain: 0.03, slide: 20 }); },
  stamp() { if (!on) return; tone(120, 0.12, { type: 'square', gain: 0.07, slide: -60 }); noise(0.1, { gain: 0.06, from: 800, to: 1800 }); },
  flip() { if (!on) return; tone(520, 0.08, { type: 'triangle', gain: 0.05 }); },
  fanfare() { if (!on) return; [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, { at: i * 0.14, gain: 0.06 })); },
};
export function initSound() {
  const btns = document.querySelectorAll('[data-sound]');
  const paint = () => btns.forEach((b) => { b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', `Sound effects, ${on ? 'on' : 'off'}`); });
  paint();
  btns.forEach((b) => b.addEventListener('click', () => { on = !on; flag('eline.sound', on ? '1' : '0'); paint(); if (on) { ac(); sfx.chime(); } }));
}
