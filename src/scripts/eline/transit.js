// transit.js — the train that carries you between pages. A click on any internal link starts a
// short train pass (about 0.9 s, in the direction of travel along the line), then the browser
// goes to the page as usual. Nothing here replaces navigation: direct URLs, the back button and
// bookmarks are untouched, and Express Mode, reduced motion and ctrl/cmd-clicks skip it.
import { data, reduced, express } from './store.js';
import { sfx } from './sound.js';

let xit, trainBox, sign, trainReady = null;

function loadTrain() {
  if (!trainReady) trainReady = fetch(data().assets + 'train.svg').then((r) => r.text()).then((t) => { trainBox.innerHTML = t; }).catch(() => {});
  return trainReady;
}
const pathOf = (u) => u.pathname.replace(/index\.html$/, '');

export async function go(href, stationId) {
  const url = new URL(href, location.href);
  if (reduced() || express() || !xit) { location.href = url.href; return; }
  const d = data();
  const to = d.stations.findIndex((s) => s.id === stationId || pathOf(new URL(s.href, location.href)) === pathOf(url));
  const from = d.stations.findIndex((s) => s.id === d.current);
  const dest = d.stations[to];
  sign.textContent = dest ? `Next stop: ${dest.name}` : 'Next stop';
  if (dest) xit.style.setProperty('--ac', dest.accent), xit.style.setProperty('--on', ['#2854E8', '#24745C', '#E3392F', '#7B4DDB'].includes(dest.accent) ? '#fff' : '#171714');
  xit.classList.toggle('is-rev', to >= 0 && from >= 0 && to < from);
  const dur = 900; xit.style.setProperty('--dur', dur + 'ms');
  await Promise.race([loadTrain(), new Promise((r) => setTimeout(r, 400))]);
  xit.classList.add('is-on'); void xit.offsetWidth; xit.classList.add('is-go');
  sfx.whoosh();
  try { sessionStorage.setItem('eline.arrive', String(to >= 0 && from >= 0 && to < from ? -1 : 1)); } catch { /* ignore */ }
  setTimeout(() => { location.href = url.href; }, dur * 0.82);
}

export function initTransit() {
  xit = document.querySelector('[data-xit]'); if (!xit) return;
  trainBox = xit.querySelector('[data-xit-train]'); sign = xit.querySelector('[data-xit-sign]');
  // arrive: the page fades in from the dark we left
  try { if (sessionStorage.getItem('eline.arrive')) { sessionStorage.removeItem('eline.arrive'); document.documentElement.classList.add('xit-arriving'); setTimeout(() => document.documentElement.classList.remove('xit-arriving'), 700); } } catch { /* ignore */ }
  addEventListener('pageshow', (e) => { if (e.persisted) xit.classList.remove('is-on', 'is-go'); }); // back button after a ride
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]'); if (!a || a.target || a.hasAttribute('download') || a.hasAttribute('data-no-transit')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || /\.(pdf|png|jpe?g|webp|svg|zip|mp4)$/i.test(u.pathname)) return;
    if (pathOf(u) === pathOf(location) && (u.hash || u.search === location.search)) return;   // same page, or an #anchor on it
    if (!u.pathname.startsWith(new URL(data().stations[0].href, location.href).pathname)) return; // outside this site's base
    e.preventDefault(); go(u.href);
  });
}
