// Document viewer — the bar over a paper or booklet: which page you are on, and zoom.
// Every page is already on the page; this only adds the page counter and the zoom buttons.
export default function docviewer(root) {
  const scroll = root.querySelector('.docv__scroll');
  const pages = scroll ? [...scroll.children] : [];
  if (!scroll || !pages.length) return;
  const label = root.querySelector('[data-docv-page]');
  const zoomLabel = root.querySelector('[data-docv-zoom]');
  const tools = root.querySelector('[data-docv-tools]');
  const total = pages.length;
  const STEPS = [0.6, 0.8, 1, 1.25, 1.5, 2, 2.5];
  let step = 2;

  const base = () => {
    const cs = getComputedStyle(scroll);
    const inner = scroll.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const first = pages[0];
    const natural = parseFloat(getComputedStyle(first).maxWidth);
    return Math.min(Number.isFinite(natural) ? natural : 860, inner);
  };
  const apply = () => {
    const z = STEPS[step];
    root.style.setProperty('--docv-w', z === 1 ? '' : `${Math.round(base() * z)}px`);
    if (z === 1) root.style.removeProperty('--docv-w');
    root.classList.toggle('is-zoomed', z !== 1);
    if (zoomLabel) zoomLabel.textContent = `${Math.round(z * 100)}%`;
  };

  if (tools) {
    tools.hidden = false;
    root.querySelector('[data-docv-in]')?.addEventListener('click', () => { step = Math.min(STEPS.length - 1, step + 1); apply(); });
    root.querySelector('[data-docv-out]')?.addEventListener('click', () => { step = Math.max(0, step - 1); apply(); });
  }

  let raf = 0;
  const where = () => {
    raf = 0;
    const line = scroll.getBoundingClientRect().top + scroll.clientHeight * 0.35;
    let cur = 0;
    for (let i = 0; i < pages.length; i++) { if (pages[i].getBoundingClientRect().top <= line) cur = i; else break; }
    if (label) label.textContent = `Page ${cur + 1} of ${total}`;
  };
  scroll.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(where); }, { passive: true });
  window.addEventListener('resize', () => { if (step !== 2) apply(); });
  where();
}
