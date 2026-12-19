// map.js — the fold-out map. The drawing is fetched the first time it opens (it lives in
// public/eline/map.svg), stations become links with hover tickets, and a little train rides the
// real SVG path to whichever station you point at. The plain list under it always works.
import { data, ticket, reduced, express } from './store.js';
import { go } from './transit.js';

let svg = null, loading = null, pathLen = 0, track, train, tip, art, stops = {};
let cur = 0, raf = 0;

async function load() {
  if (svg) return svg;
  if (!loading) loading = fetch(data().assets + 'map.svg').then((r) => r.text()).then((t) => { svg = t; return t; }).catch(() => null);
  return loading;
}

function lenAt(x, y) {
  // the length along the track nearest to a point, by sampling
  let best = 0, bd = 1e9;
  for (let l = 0; l <= pathLen; l += 4) { const p = track.getPointAtLength(l); const dd = (p.x - x) ** 2 + (p.y - y) ** 2; if (dd < bd) { bd = dd; best = l; } }
  return best;
}
function place(l) {
  const p = track.getPointAtLength(l), q = track.getPointAtLength(Math.min(pathLen, l + 2)), p0 = track.getPointAtLength(Math.max(0, l - 2));
  const a = Math.atan2(q.y - p0.y, q.x - p0.x) * 180 / Math.PI;
  train.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(1.25)`);
}
function ride(to) {
  cancelAnimationFrame(raf);
  if (reduced() || express()) { cur = to; place(cur); return; }
  const from = cur, dur = Math.min(1400, 350 + Math.abs(to - from) * 2.2), t0 = performance.now();
  const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; cur = from + (to - from) * e; place(cur); if (k < 1) raf = requestAnimationFrame(step); };
  raf = requestAnimationFrame(step);
}

function mount(markup) {
  const d = data(), t = ticket();
  art.innerHTML = markup;
  const s = art.querySelector('svg.mp'); if (!s) return;
  track = s.querySelector('.mp-track'); train = s.querySelector('.mp-train'); pathLen = track.getTotalLength();
  tip = document.createElement('div'); tip.className = 'mapov__tip'; tip.hidden = true; art.appendChild(tip);
  d.stations.forEach((st, i) => {
    const g = s.querySelector(`.mp-st[data-st="${st.id}"]`); if (!g) return;
    const [x, y] = g.getAttribute('transform').match(/-?[\d.]+/g).map(Number);
    stops[st.id] = lenAt(x, y);
    g.style.setProperty('--i', i); g.style.setProperty('--ac', st.accent);
    g.classList.toggle('is-visited', !!t.stamps[st.id]); g.classList.toggle('is-here', st.id === d.current);
    const show = () => {
      ride(stops[st.id]);
      const r = g.getBoundingClientRect(), ar = art.getBoundingClientRect();
      tip.innerHTML = `<b>${String(st.n).padStart(2, '0')} · ${st.name}</b>${st.page}${t.stamps[st.id] ? ' · stamped' : ''}<br>${st.blurb}`;
      tip.style.left = r.left + r.width / 2 - ar.left + 'px'; tip.style.top = r.top - ar.top + 'px'; tip.hidden = false;
    };
    g.addEventListener('mouseenter', show); g.addEventListener('focus', show);
    g.addEventListener('mouseleave', () => { tip.hidden = true; }); g.addEventListener('blur', () => { tip.hidden = true; });
    const visit = () => { closeMap(); go(st.href, st.id); };
    g.addEventListener('click', visit);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); visit(); } });
  });
  // "you are here" sits on the current station
  const you = s.querySelector('.mp-you'), here = d.stations.find((x) => x.id === d.current) || d.stations[0];
  you.setAttribute('transform', `translate(${here.map?.[0] ?? 0} ${here.map?.[1] ?? 0})`);
  const g = s.querySelector(`.mp-st[data-st="${here.id}"]`); if (g) { const [x, y] = g.getAttribute('transform').match(/-?[\d.]+/g).map(Number); you.setAttribute('transform', `translate(${x} ${y - 24})`); }
  cur = stops[here.id] ?? 0; place(cur);
}

let sheet, last;
export function openMap() {
  const m = document.querySelector('[data-map]'); if (!m) return;
  last = document.activeElement; m.hidden = false; document.documentElement.style.overflow = 'hidden';
  art = m.querySelector('[data-map-art]');
  if (!art.querySelector('svg')) load().then((t) => { if (t) mount(t); else art.innerHTML = ''; });
  else { tip && (tip.hidden = true); }
  m.querySelector('.mapov__close').focus();
}
export function closeMap() {
  const m = document.querySelector('[data-map]'); if (!m || m.hidden) return;
  m.hidden = true; document.documentElement.style.overflow = ''; (last && document.contains(last) ? last : document.querySelector('.hdr__brand'))?.focus?.();
}
export function initMap() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-map-open]')) { e.preventDefault(); document.querySelector('.mnu')?.removeAttribute('open'); openMap(); }
    else if (e.target.closest('[data-map-close]')) closeMap();
  });
  addEventListener('keydown', (e) => {
    const m = document.querySelector('[data-map]'); if (!m || m.hidden) return;
    if (e.key === 'Escape') closeMap();
    if (e.key === 'Tab') { // keep focus inside the map
      const f = [...m.querySelectorAll('a[href], button, [tabindex="0"]')].filter((el) => el.offsetParent !== null);
      if (!f.length) return; const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  // the first visit to a page preloads the drawing quietly
  if ('requestIdleCallback' in window) requestIdleCallback(() => { if (!express()) load(); }); 
}
