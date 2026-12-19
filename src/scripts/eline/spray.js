// spray.js — Platform 00's wall: soft spray strokes that drip a little when you linger.
export default function spray(cv) {
  const g = cv.getContext('2d'); let col = '#FF572B', down = false, lx = 0, ly = 0;
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  const dot = (x, y) => { for (let i = 0; i < 26; i++) { const a = Math.random() * 6.283, d = Math.random() ** 2 * 22; g.globalAlpha = .55; g.fillStyle = col; g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, Math.random() * 2.2 + .4, 0, 6.283); g.fill(); } };
  cv.addEventListener('pointerdown', (e) => { down = true; cv.setPointerCapture(e.pointerId); [lx, ly] = pos(e); dot(lx, ly); });
  cv.addEventListener('pointermove', (e) => { if (!down) return; const [x, y] = pos(e), n = Math.max(1, Math.hypot(x - lx, y - ly) / 6); for (let i = 0; i < n; i++) dot(lx + (x - lx) * i / n, ly + (y - ly) * i / n); lx = x; ly = y; });
  const up = () => { if (down && Math.random() < .5) { g.globalAlpha = .7; g.fillStyle = col; g.fillRect(lx - 1.5, ly, 3, 10 + Math.random() * 28); } down = false; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  document.querySelectorAll('[data-paint]').forEach((b) => b.addEventListener('click', () => { col = b.dataset.paint; document.querySelectorAll('[data-paint]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }));
  document.querySelector('[data-spray-clear]')?.addEventListener('click', () => g.clearRect(0, 0, cv.width, cv.height));
}
