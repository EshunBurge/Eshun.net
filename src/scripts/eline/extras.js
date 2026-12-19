// extras.js — Express Mode, the home intro, the parked train, the animated favicon and the cursor.
import { data, flag, reduced, express } from './store.js';

export function initExpressMode() {
  const btns = document.querySelectorAll('[data-express-mode]');
  const paint = () => btns.forEach((b) => b.setAttribute('aria-pressed', String(express())));
  paint();
  btns.forEach((b) => b.addEventListener('click', () => {
    const on = !express();
    document.documentElement.classList.toggle('is-express', on); document.documentElement.classList.remove('is-intro');
    flag('eline.express', on ? '1' : null); paint();
  }));
}

export function initHero() {
  const lane = document.querySelector('[data-hero-train]'); if (!lane) return;
  fetch(data().assets + 'train.svg').then((r) => r.text()).then((t) => { lane.innerHTML = t; }).catch(() => {});
  const h = document.documentElement;
  if (!h.classList.contains('is-intro')) return;
  let done = false;
  const end = () => { if (done) return; done = true; h.classList.remove('is-intro'); flag('eline.seen', '1'); };
  document.querySelector('[data-intro-skip]')?.addEventListener('click', end);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') end(); });
  setTimeout(end, 3300);
}

export function initFavicon() {
  const link = document.querySelector('link[data-favicon]'); if (!link || reduced()) return;
  const ac = getComputedStyle(document.documentElement).getPropertyValue('--ac').trim() || '#FF572B';
  const frame = (on) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#171714"/><circle cx="50" cy="50" r="40" fill="${ac}"/><path d="M31 25h40v13H46v7h21v11H46v7h25v13H31z" fill="#F2EBD9"/><circle cx="86" cy="14" r="${on ? 10 : 5}" fill="${on ? '#F5C842' : '#6e6e66'}"/></svg>`);
  let on = false;
  setInterval(() => { if (document.hidden) return; on = !on; link.href = frame(on); }, 900);
}

export function initCursor() {
  if (!matchMedia('(pointer: fine)').matches || reduced()) return;
  const c = document.createElement('div'); c.className = 'ecur'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
  let x = 0, y = 0, tx = 0, ty = 0, run = false;
  const tick = () => { x += (tx - x) * .25; y += (ty - y) * .25; c.style.transform = `translate(${x}px,${y}px)`; if (Math.abs(tx - x) + Math.abs(ty - y) > .5) requestAnimationFrame(tick); else run = false; };
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; tx = e.clientX; ty = e.clientY; c.classList.add('is-on'); c.classList.toggle('is-hot', !!e.target.closest('a, button, summary, [role="link"], [tabindex="0"]')); if (!run) { run = true; requestAnimationFrame(tick); } });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
}
