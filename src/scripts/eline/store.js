// store.js — everything the E Line remembers, in one place. Every read and write is guarded:
// private windows and blocked storage just mean the ticket forgets, never that a page breaks.
const KEY = 'eline.ticket';
const listeners = new Set();

function read() {
  try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; }
}
function write(t) {
  try { localStorage.setItem(KEY, JSON.stringify(t)); } catch { /* storage unavailable */ }
}
function serial() {
  const a = new Uint32Array(2);
  (crypto?.getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => (a[i] = Math.random() * 2 ** 32)));
  const n = (a[0].toString(36) + a[1].toString(36)).toUpperCase().replace(/[^A-Z0-9]/g, '');
  return `EL-${n.slice(0, 4)}-${n.slice(4, 8).padEnd(4, '0')}`;
}
let mem = null;
export function ticket() {
  if (mem) return mem;
  let t = read();
  if (!t || !t.serial || typeof t.stamps !== 'object') { t = { serial: serial(), created: new Date().toISOString(), stamps: {} }; write(t); }
  mem = t;
  return t;
}
export function stamp(id) {
  const t = ticket();
  if (t.stamps[id]) return false;
  t.stamps[id] = new Date().toISOString().slice(0, 10);
  write(t);
  listeners.forEach((fn) => fn(id));
  return true;
}
export function reset() { mem = null; try { localStorage.removeItem(KEY); } catch { /* ignore */ } ticket(); listeners.forEach((fn) => fn(null)); }
export const onChange = (fn) => listeners.add(fn);
export const count = () => Object.keys(ticket().stamps).length;
export const flag = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* ignore */ } return v; };
export const data = () => { try { return JSON.parse(document.querySelector('script[data-eline]').textContent); } catch { return { stations: [], current: null, assets: './' }; } };
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const express = () => document.documentElement.classList.contains('is-express');
