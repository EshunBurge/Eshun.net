// ticket.js — the collectible ticket. A serial number and eight stamps kept in localStorage;
// drag it, flip it, download it as a picture, print it, start again.
import { ticket, stamp, reset, onChange, count, data, reduced, flag } from './store.js';
import { sfx } from './sound.js';

const NS = 'http://www.w3.org/2000/svg';
const pad = (n) => String(n).padStart(2, '0');
let stamps = {};   // id → svg markup
let root, stage, live, tab, panel;

function stampMarkup(id, rot) {
  const el = stamps[id];
  return el ? `<span class="tk__stampwrap" style="--r:${rot}deg">${el}</span>` : '';
}
const rot = (i) => [-9, 6, -4, 10, -7, 5, -11, 8][i % 8];

function render(newId) {
  const d = data(), t = ticket(), n = count(), done = n >= d.stations.length && d.stations.length > 0;
  const slots = (cls) => d.stations.map((s, i) => `<span class="tk__slot${t.stamps[s.id] ? ' tk__slot--on' : ''}${newId === s.id ? ' tk__slot--new' : ''}" title="${s.name}${t.stamps[s.id] ? ' — ' + t.stamps[s.id] : ''}">${t.stamps[s.id] ? stampMarkup(s.id, rot(i)) : ''}</span>`).join('');
  stage.innerHTML = `<div class="tk__wrap" data-wrap><div class="tk${done ? ' tk--done' : ''}${stage.querySelector('.tk.is-flipped') ? ' is-flipped' : ''}" tabindex="0" role="button" aria-label="Your ticket. Press Enter to flip it over." data-card>
  <div class="tk__face tk__face--front">
    <div class="tk__top"><b>${done ? 'Platform 00 pass' : 'E Line ticket'}</b><span>ONE RIDER</span></div>
    <p class="tk__serial">No. ${t.serial}</p>
    <p class="tk__rider">${done ? 'All stations visited. Welcome back to the line.' : `${n} of ${d.stations.length} stations stamped`}</p>
    ${done ? '<span class="tk__done">All stations visited</span>' : ''}
    <div class="tk__stamps">${slots()}</div>
  </div>
  <div class="tk__face tk__face--back">
    <div class="tk__top"><b>Stations</b><span>${n}/${d.stations.length}</span></div>
    <div class="tk__grid">${d.stations.map((s) => `<p class="tk__cap">${pad(s.n)} ${s.name}<br>${t.stamps[s.id] || '—'}</p>`).join('')}</div>
    ${done ? '<p class="tk__plat">PLATFORM 00 · UNLOCKED</p>' : '<p class="tk__fine">Valid for one ride along the whole line.</p>'}
  </div></div></div>`;
  tab.querySelector('[data-ticket-count]').textContent = `${n}/${d.stations.length}`;
  root.classList.toggle('is-done', done);
  const hint = root.querySelector('[data-ticket-hint]');
  hint.innerHTML = done ? `Every station visited. <a href="${d.assets.replace(/eline\/$/, '')}platform-00/" data-plat style="color:#F5C842">Open Platform 00</a>.` : n === 0 ? 'Visit a station to get your first stamp.' : `${d.stations.length - n} to go. Visit every station to fill your ticket.`;
  bindCard();
}

function bindCard() {
  const card = stage.querySelector('[data-card]'), wrap = stage.querySelector('[data-wrap]');
  let sx = 0, sy = 0, moved = false, down = false;
  const flip = () => { card.classList.toggle('is-flipped'); sfx.flip(); };
  card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  card.addEventListener('pointerdown', (e) => { down = true; moved = false; sx = e.clientX; sy = e.clientY; card.setPointerCapture(e.pointerId); wrap.classList.add('is-drag'); });
  card.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
    wrap.style.setProperty('--dx', dx + 'px'); wrap.style.setProperty('--dy', dy + 'px'); wrap.style.setProperty('--rz', (dx / 14).toFixed(1) + 'deg');
  });
  const end = () => { if (!down) return; down = false; wrap.classList.remove('is-drag'); ['--dx', '--dy', '--rz'].forEach((p) => wrap.style.removeProperty(p)); if (!moved) flip(); };
  card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
}

/* ── download as a picture ── */
const loadImg = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
async function save() {
  const d = data(), t = ticket(), n = count(), done = n >= d.stations.length;
  const W = 1360, H = 800, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  try { await Promise.all([document.fonts.load('48px Anton'), document.fonts.load('600 24px "Plex Mono"')]); } catch { /* fall back */ }
  g.fillStyle = done ? '#F5C842' : '#F5EFD8'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#171714'; g.lineWidth = 8; g.strokeRect(14, 14, W - 28, H - 28);
  g.lineWidth = 2; g.strokeRect(30, 30, W - 60, H - 60);
  g.fillStyle = '#171714'; g.font = '84px Anton, Impact, sans-serif'; g.fillText(done ? 'PLATFORM 00 PASS' : 'E LINE TICKET', 70, 140);
  g.font = '600 30px "Plex Mono", monospace'; g.textAlign = 'right'; g.fillText('ONE RIDER', W - 70, 134); g.textAlign = 'left';
  g.fillRect(70, 166, W - 140, 8);
  g.font = '600 38px "Plex Mono", monospace'; g.fillText('No. ' + t.serial, 70, 240);
  g.font = '28px "Plex Mono", monospace'; g.fillText(done ? 'ALL STATIONS VISITED' : `${n} OF ${d.stations.length} STATIONS STAMPED`, 70, 290);
  const cell = 270;
  for (let i = 0; i < d.stations.length; i++) {
    const s = d.stations[i], x = 70 + (i % 4) * (cell + 40), y = 340 + Math.floor(i / 4) * 215;
    g.setLineDash([8, 8]); g.lineWidth = 3; g.strokeStyle = 'rgba(23,23,20,.4)'; g.beginPath(); g.arc(x + 85, y + 85, 80, 0, 7); g.stroke(); g.setLineDash([]);
    if (t.stamps[s.id] && stamps[s.id]) {
      const svg = stamps[s.id].replace('<svg ', `<svg xmlns="${NS}" `);
      try { const img = await loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)); g.save(); g.translate(x + 85, y + 85); g.rotate(rot(i) * Math.PI / 180); g.globalAlpha = .9; g.drawImage(img, -85, -85, 170, 170); g.restore(); } catch { /* skip */ }
    }
    g.fillStyle = '#171714'; g.font = '600 26px "Plex Mono", monospace'; g.fillText(`${pad(s.n)} ${s.name}`.slice(0, 20), x + 180, y + 78);
    g.font = '24px "Plex Mono", monospace'; g.fillText(t.stamps[s.id] || '—', x + 180, y + 112);
  }
  if (done) { g.save(); g.translate(W - 340, H - 110); g.rotate(-.12); g.strokeStyle = '#B01F1F'; g.fillStyle = '#B01F1F'; g.lineWidth = 6; g.strokeRect(-12, -52, 300, 70); g.font = '44px Anton, Impact'; g.fillText('ALL STATIONS VISITED', -2, -4); g.restore(); }
  c.toBlob((b) => { if (!b) return; const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `e-line-ticket-${t.serial}.png`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
}

function open() { panel.hidden = false; root.classList.add('is-open'); root.classList.add('is-open2'); tab.setAttribute('aria-expanded', 'true'); panel.querySelector('[data-card]')?.focus({ preventScroll: true }); }
function close() { panel.hidden = true; root.classList.remove('is-open', 'is-open2'); tab.setAttribute('aria-expanded', 'false'); }

export function initTicket() {
  root = document.querySelector('[data-ticket-root]'); if (!root) return;
  stage = root.querySelector('[data-ticket-stage]'); live = document.querySelector('[data-ticket-live]');
  tab = root.querySelector('[data-ticket-tab]'); panel = root.querySelector('.tkt__panel');
  document.querySelectorAll('[data-ticket-stamps] [data-stamp]').forEach(() => {});
  document.querySelector('template[data-ticket-stamps]')?.content.querySelectorAll('[data-stamp]').forEach((el) => { stamps[el.dataset.stamp] = el.innerHTML.trim(); });
  tab.addEventListener('click', () => (panel.hidden ? open() : close()));
  document.querySelector('[data-ticket-open2]')?.addEventListener('click', () => { root.style.display = 'block'; panel.hidden ? open() : close(); });
  root.querySelector('[data-ticket-close]').addEventListener('click', () => { close(); tab.focus(); });
  root.querySelector('[data-ticket-flip]').addEventListener('click', () => { stage.querySelector('[data-card]')?.classList.toggle('is-flipped'); sfx.flip(); });
  root.querySelector('[data-ticket-save]').addEventListener('click', save);
  root.querySelector('[data-ticket-print]').addEventListener('click', () => { document.body.classList.add('is-printing'); const un = () => { document.body.classList.remove('is-printing'); removeEventListener('afterprint', un); }; addEventListener('afterprint', un); print(); });
  root.querySelector('[data-ticket-reset]').addEventListener('click', () => { if (confirm('Start a new ticket? Your stamps will be cleared.')) { reset(); render(); live.textContent = 'Ticket reset.'; } });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { close(); tab.focus(); } });
  render();

  // stamp the station you are standing in
  const d = data();
  const here = d.stations.find((s) => s.id === d.current);
  if (here) {
    const delay = document.documentElement.classList.contains('is-intro') ? 3000 : 700;
    setTimeout(() => {
      if (stamp(here.id)) {
        const done = count() >= d.stations.length;
        render(here.id);
        live.textContent = `Stamped: ${here.name}. ${count()} of ${d.stations.length} stations.`;
        sfx.stamp(); sfx.chime();
        if (done) { sfx.fanfare(); live.textContent += ' All stations visited. Platform 00 unlocked.'; if (!reduced()) { open(); } }
      }
    }, delay);
  }
}
export { onChange };
