// src/templates/eline/art.js — original SVG artwork for The E Line: the route marker, the eight
// station stamps, the train, and the painted ESHUN BURGE mural. Everything is vector paths
// authored here; nothing is a stock illustration or an icon font.
import { raw } from '../lib.js';
import { stations, TRACK } from '../../data/stations.js';

/* a small deterministic random generator, so every build paints the same wall */
export function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}
const f = (n) => Math.round(n * 10) / 10;

/* ── The route marker: a capital E in a bold circle ─────────────────────── */
const E_PATH = 'M33 27h36v10H45v8h20v9H45v8h24v10H33z';
export function routeMarker({ size = 40, fill = '#FF572B', ink = '#171714', letter = '#F2EBD9', cls = '' } = {}) {
  return raw(`<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="47" fill="${ink}"/><circle cx="50" cy="50" r="41" fill="${fill}"/><path d="${E_PATH}" fill="${letter}"/></svg>`);
}
/** A numbered station disc (the number in condensed type). */
export function numberDisc(n, accent, on = '#171714', size = 30) {
  return raw(`<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="19" fill="#171714"/><circle cx="20" cy="20" r="15.5" fill="${accent}"/><text x="20" y="26.5" text-anchor="middle" font-family="Anton, Archivo, sans-serif" font-size="19" fill="${on}">${n}</text></svg>`);
}
/** The favicon: the marker, with a little more weight for tiny sizes. */
export const faviconSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#171714"/><circle cx="50" cy="50" r="40" fill="#FF572B"/><path d="M31 25h40v13H46v7h21v11H46v7h25v13H31z" fill="#F2EBD9"/></svg>`;

/* ── The eight stamps. Each draws in a 100×100 box, in one ink colour. ──── */
const STAMPS = {
  train: '<rect x="22" y="30" width="56" height="34" rx="9"/><rect x="29" y="37" width="14" height="12" rx="3" class="cut"/><rect x="57" y="37" width="14" height="12" rx="3" class="cut"/><path d="M26 71h48M34 64v8M66 64v8" /><circle cx="36" cy="76" r="4"/><circle cx="64" cy="76" r="4"/><path d="M40 22h20" />',
  terminal: '<rect x="20" y="24" width="60" height="42" rx="5"/><path d="M30 38l9 7-9 7M45 53h14" class="line"/><path d="M38 66l-4 10h32l-4-10" /><path d="M30 80h40"/>',
  spray: '<rect x="38" y="38" width="24" height="42" rx="5"/><path d="M42 38v-8h16v8M46 30V22h8v8" /><path d="M38 52h24M38 62h24" class="line"/><circle cx="24" cy="26" r="2" class="dot"/><circle cx="18" cy="34" r="2" class="dot"/><circle cx="28" cy="38" r="2" class="dot"/><circle cx="20" cy="46" r="2" class="dot"/>',
  satellite: '<rect x="40" y="40" width="20" height="20" rx="3" transform="rotate(-35 50 50)"/><rect x="14" y="30" width="22" height="12" rx="2" transform="rotate(-35 25 36)"/><rect x="64" y="58" width="22" height="12" rx="2" transform="rotate(-35 75 64)"/><path d="M58 62q10 12 24 10M42 38q-10-12-24-10" class="line"/><circle cx="82" cy="22" r="3" class="dot"/>',
  camera: '<rect x="18" y="34" width="64" height="40" rx="6"/><path d="M34 34l5-9h22l5 9"/><circle cx="50" cy="54" r="14"/><circle cx="50" cy="54" r="6" class="line"/><circle cx="72" cy="42" r="2.5" class="dot"/>',
  monogram: '<circle cx="50" cy="50" r="30"/><path d="M33 36h18v6H39v5h10v5H39v5h12v6H33zM56 36h11a8 8 0 0 1 3 15 8 8 0 0 1-3 12H56zm7 6v5h3a2.5 2.5 0 0 0 0-5zm0 11v5h4a2.5 2.5 0 0 0 0-5z" class="fill"/>',
  junction: '<circle cx="50" cy="50" r="7"/><path d="M12 50h28M60 50h28M50 12v28M50 60v28M23 23l20 20M57 57l20 20M77 23L57 43M43 57L23 77" class="line"/>',
  envelope: '<rect x="18" y="28" width="64" height="44" rx="4"/><path d="M18 32l32 24 32-24" class="line"/><path d="M18 70l24-20M82 70L58 50" class="line"/>',
};
/** A rubber stamp: ring, double ring, the picture and the station name round the edge. */
export function stampSvg(id, { ink = '#3A2F8F', size = 100, label = '' } = {}) {
  const art = STAMPS[stations.find((s) => s.id === id)?.stamp] || STAMPS.train;
  return raw(`<svg class="stamp" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" focusable="false" style="--ink:${ink}">
<g fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<circle cx="50" cy="50" r="47"/><circle cx="50" cy="50" r="42" stroke-width="1"/>
<g transform="translate(50 50) scale(.62) translate(-50 -50)" stroke-width="3.6"><g>${art.replace(/class="line"/g, 'stroke-width="2.6"').replace(/class="dot"/g, `fill="${ink}" stroke="none"`).replace(/class="cut"/g, 'stroke-width="2.4"').replace(/class="fill"/g, `fill="${ink}" stroke="none"`)}</g></g>
</g>${label ? `<defs><path id="sp-${id}" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0"/></defs><text font-family="IBM Plex Mono, monospace" font-size="7.2" font-weight="600" letter-spacing="1.2" fill="${ink}"><textPath href="#sp-${id}" startOffset="2%">${label.toUpperCase()}</textPath></text>` : ''}</svg>`);
}
export const stampPath = (id) => STAMPS[stations.find((s) => s.id === id)?.stamp] || STAMPS.train;

/* ── The train ───────────────────────────────────────────────────────────
   Four brushed-steel cars, each 520 wide. Ribbed panels, double doors with rubber seals,
   rounded windows with fluorescent light, a destination display, an undercarriage with
   spinning wheels, and different graffiti on every car's lower panel. */
const GRAFFITI = [
  // 0: orange and cream bubble tag
  (x) => `<g transform="translate(${x} 0)"><path d="M30 112c14-18 30-18 40-4s26 8 34-8c8 12 22 14 36 2" fill="none" stroke="#171714" stroke-width="9" stroke-linecap="round"/><path d="M30 112c14-18 30-18 40-4s26 8 34-8c8 12 22 14 36 2" fill="none" stroke="#FF572B" stroke-width="5" stroke-linecap="round"/><path d="M200 100l8 14 14-8" fill="none" stroke="#2854E8" stroke-width="4" stroke-linecap="round"/><circle cx="260" cy="108" r="2.5" fill="#FF76AE"/><circle cx="268" cy="116" r="1.8" fill="#FF76AE"/></g>`,
  // 1: blue angular lettering
  (x) => `<g transform="translate(${x} 0)"><path d="M300 118l14-24 14 24M318 108h20M350 94v24h22M384 94h24l-24 24h24" fill="none" stroke="#171714" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M300 118l14-24 14 24M318 108h20M350 94v24h22M384 94h24l-24 24h24" fill="none" stroke="#2854E8" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M60 108q20-12 44 0" fill="none" stroke="#F5C842" stroke-width="5" stroke-linecap="round"/></g>`,
  // 2: pink marker signature
  (x) => `<g transform="translate(${x} 0)"><path d="M40 114c8-22 14-24 18-10 4 10 10-4 16-14 2 16 8 20 16 6 10 14 22 8 30-6" fill="none" stroke="#FF76AE" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M180 96c20 4 40 4 60-2M232 88l10 6-10 8" fill="none" stroke="#171714" stroke-width="3.5" stroke-linecap="round"/><path d="M300 100l6-14 6 14 14 1-11 9 4 14-13-8-13 8 4-14-11-9z" fill="#F5C842" stroke="#171714" stroke-width="2"/></g>`,
  // 3: green wildstyle with a flame
  (x) => `<g transform="translate(${x} 0)"><path d="M40 116c0-24 18-30 26-14s14 14 22-8c6 16 18 16 30 2" fill="none" stroke="#171714" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 116c0-24 18-30 26-14s14 14 22-8c6 16 18 16 30 2" fill="none" stroke="#24745C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M330 118c-12-6-14-20-4-30 0 8 6 10 8 8-2-10 6-16 10-20 0 12 14 16 10 30-2 8-10 12-24 12z" fill="#FF572B" stroke="#171714" stroke-width="2.5"/></g>`,
];
const WORDS = ['EB', 'E LINE', 'KEEP BUILDING', 'NEXT STOP'];

export function trainCar(i = 0, { x = 0, gid = 'g' } = {}) {
  const ribs = Array.from({ length: 52 }, (_, k) => `M${10 + k * 10} 70v46`).join('');
  const win = (wx) => `<g transform="translate(${wx} 28)"><rect width="56" height="44" rx="10" fill="#10110f"/><rect x="3" y="3" width="50" height="38" rx="8" fill="url(#${gid}-lit)"/><path d="M14 3v38M42 3v38" stroke="#cfc7a6" stroke-opacity=".55" stroke-width="2"/><path d="M3 30h50" stroke="#171714" stroke-opacity=".25" stroke-width="2"/><ellipse cx="${20 + (i * 7) % 20}" cy="26" rx="5" ry="8" fill="#171714" fill-opacity=".32"/></g>`;
  const door = (dx) => `<g transform="translate(${dx} 22)"><rect width="92" height="98" rx="4" fill="#9a9d99"/><rect x="3" y="3" width="40" height="92" rx="3" fill="url(#${gid}-steel)" stroke="#6c6f6b"/><rect x="49" y="3" width="40" height="92" rx="3" fill="url(#${gid}-steel)" stroke="#6c6f6b"/><rect x="43" y="3" width="6" height="92" fill="#171714"/><rect x="10" y="10" width="26" height="40" rx="8" fill="#10110f"/><rect x="13" y="13" width="20" height="34" rx="6" fill="url(#${gid}-lit)"/><rect x="56" y="10" width="26" height="40" rx="8" fill="#10110f"/><rect x="59" y="13" width="20" height="34" rx="6" fill="url(#${gid}-lit)"/><rect x="10" y="84" width="26" height="4" fill="#F5C842"/><rect x="56" y="84" width="26" height="4" fill="#F5C842"/></g>`;
  const wheel = (wx) => `<g transform="translate(${wx} 154)"><circle r="15" fill="#171714"/><circle r="11" fill="#6f726e"/><g class="elx-wheel"><path d="M-11 0h22M0-11v22M-8-8l16 16M-8 8l16-16" stroke="#2c2e2b" stroke-width="2.2"/></g><circle r="3" fill="#171714"/></g>`;
  return `<g transform="translate(${x} 0)">
<rect x="6" y="134" width="508" height="16" rx="4" fill="#1d1e1c"/><rect x="30" y="146" width="460" height="8" rx="3" fill="#2a2c29"/>
${wheel(76)}${wheel(132)}${wheel(388)}${wheel(444)}
<rect x="0" y="12" width="520" height="124" rx="16" fill="url(#${gid}-steel)"/>
<rect x="0" y="12" width="520" height="14" rx="7" fill="#c8cbc7"/>
<path d="${ribs}" stroke="#7c7f7b" stroke-opacity=".5" stroke-width="1.6" fill="none"/>
<rect x="0" y="66" width="520" height="3" fill="#6b6e6a"/><rect x="0" y="124" width="520" height="12" rx="3" fill="#5e615d"/>
${win(18)}${win(204)}${win(246)}${win(436)}
${door(108)}${door(322)}
<rect x="14" y="14" width="74" height="12" rx="2" fill="#0d0e0e"/><text x="51" y="24" text-anchor="middle" font-family="Plex Mono, monospace" font-size="9" font-weight="600" fill="#F5C842">E · ALL STATIONS</text>
<g transform="translate(470 18) scale(.34)"><circle cx="50" cy="50" r="47" fill="#171714"/><circle cx="50" cy="50" r="41" fill="#FF572B"/><path d="${E_PATH}" fill="#F2EBD9"/></g>
<text x="500" y="62" text-anchor="end" font-family="Plex Mono, monospace" font-size="8" fill="#171714" fill-opacity=".7">EB ${4200 + i * 2 + 1}</text>
<rect x="200" y="76" width="34" height="10" rx="1" fill="#F5C842"/><text x="217" y="84" text-anchor="middle" font-family="Archivo, sans-serif" font-size="6.5" font-weight="800" fill="#171714">DO NOT LEAN</text>
<path d="M30 66l60 0M300 74l24 0" stroke="#fff" stroke-opacity=".35" stroke-width="1.4"/>
<path d="M0 100q130-6 260 0t260 0" stroke="#171714" stroke-opacity=".08" stroke-width="10" fill="none"/>
<g clip-path="url(#${gid}-low)">${GRAFFITI[i % 4](0)}<text x="410" y="118" font-family="Anton, sans-serif" font-size="22" fill="#171714" fill-opacity=".85" letter-spacing="2">${WORDS[i % 4]}</text><text x="408" y="116" font-family="Anton, sans-serif" font-size="22" fill="#F2EBD9" letter-spacing="2">${WORDS[i % 4]}</text></g>
<path d="M8 40v-4M510 40v-4" stroke="#444" stroke-width="2"/>
</g>`;
}

export function trainDefs(gid = 'g') {
  return `<defs>
<linearGradient id="${gid}-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe1de"/><stop offset=".35" stop-color="#b4b7b3"/><stop offset=".62" stop-color="#9b9e9a"/><stop offset="1" stop-color="#7f827e"/></linearGradient>
<linearGradient id="${gid}-lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d2"/><stop offset="1" stop-color="#e8d9a0"/></linearGradient>
<clipPath id="${gid}-low"><rect x="0" y="82" width="520" height="42"/></clipPath></defs>`;
}

/** n cars side by side, coupled with a dark gap. */
export function trainSvg({ cars = 4, cls = '', gid = 'tg', label = 'A stainless-steel subway train' } = {}) {
  const w = cars * 528;
  return raw(`<svg class="${cls}" viewBox="0 0 ${w} 172" role="img" aria-label="${label}" focusable="false">${trainDefs(gid)}<rect x="0" y="132" width="${w}" height="10" fill="#171714"/>${Array.from({ length: cars }, (_, i) => trainCar(i, { x: i * 528, gid })).join('')}</svg>`);
}

/* ── The ESHUN BURGE mural ───────────────────────────────────────────────
   Letters are skeleton strokes on a 100-unit grid. Each is painted in layers (a dark offset
   shadow, a black outline, the coloured body, a cream highlight), and because every layer follows
   the same centre line they can be revealed together along the direction of the stroke. */
const L = {
  E: ['M80 16H26V86H80', 'M26 51H68'],
  S: ['M78 26C72 6 24 8 24 32C24 54 76 46 76 70C76 94 28 96 20 76'],
  H: ['M26 14V88', 'M76 14V88', 'M26 51H76'],
  U: ['M26 14V62C26 98 76 98 76 62V14'],
  N: ['M26 88V14L76 88V14'],
  B: ['M26 14V88', 'M26 14H56C84 14 82 50 54 50H26', 'M54 50C86 50 86 88 52 88H26'],
  R: ['M26 88V14H56C84 14 82 52 54 52H26', 'M52 52L80 88'],
  G: ['M80 28C72 6 22 8 22 50C22 94 76 96 80 62H54'],
};
const BODY = ['#FF572B', '#F2EBD9', '#FF572B', '#F2EBD9', '#FF572B'];
const BODY2 = ['#F2EBD9', '#FF572B', '#F2EBD9', '#FF572B', '#F2EBD9'];

export function mural({ layout = 'wide', id = 'mu', nested = null } = {}) {
  const rows = layout === 'wide'
    ? [{ word: 'ESHUN', x: 0, y: 0, step: 112, rot: -2.2, body: BODY }, { word: 'BURGE', x: 70, y: 124, step: 112, rot: 1.6, body: BODY2 }]
    : [{ word: 'ESHUN', x: 0, y: 0, step: 112, rot: -2, body: BODY }, { word: 'BURGE', x: 28, y: 124, step: 112, rot: 1.6, body: BODY2 }];
  const vb = layout === 'wide' ? '-20 -30 660 290' : '-20 -30 620 290';
  let delay = 0;
  let layers = '';
  rows.forEach((row, ri) => {
    let g = '';
    [...row.word].forEach((ch, ci) => {
      const gx = ci * row.step;
      L[ch].forEach((d, pi) => {
        const dl = f(delay + pi * 0.18);
        const st = `style="--d:${dl}s"`;
        const col = row.body[ci];
        const hi = col === '#FF572B' ? '#FFD2B5' : '#FFFFFF';
        g += `<g transform="translate(${gx} 0)">
<path class="mu-sh" pathLength="1" d="${d}" ${st} transform="translate(9 11)"/>
<path class="mu-ol" pathLength="1" d="${d}" ${st}/>
<path class="mu-bd" pathLength="1" d="${d}" ${st} stroke="${col}"/>
<path class="mu-hi" pathLength="1" d="${d}" ${st} stroke="${hi}" transform="translate(-5 -5)"/></g>`;
      });
      delay += 0.26;
    });
    layers += `<g transform="translate(${row.x} ${row.y}) rotate(${row.rot} 280 50)">${g}</g>`;
  });
  // drips beneath chosen strokes
  const drips = [[78, 112, 26], [184, 108, 40], [296, 112, 22], [410, 110, 34], [150, 232, 30], [262, 236, 44], [388, 240, 24], [498, 236, 36]]
    .map(([x, y, h], i) => `<path class="mu-dr" d="M${x} ${y}v${h}" style="--d:${f(2.1 + i * 0.12)}s;--h:${h}"/><circle class="mu-dr-dot" cx="${x}" cy="${y + h + 2}" r="3.4" style="--d:${f(2.3 + i * 0.12)}s"/>`)
    .join('');
  const extras = `
<path class="mu-line" pathLength="1" d="M-14 232C120 252 300 222 520 244S640 230 660 238" style="--d:1.9s"/>
<path class="mu-line mu-line--2" pathLength="1" d="M60 264C220 272 420 258 600 266" style="--d:2.1s"/>
<g class="mu-star" style="--d:2.2s"><path d="M590 20l9 22 24 2-18 16 6 23-21-13-21 13 6-23-18-16 24-2z" fill="#F5C842" stroke="#171714" stroke-width="4" stroke-linejoin="round"/></g>
<g class="mu-star" style="--d:2.35s"><path d="M-8 150l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="#FF76AE" stroke="#171714" stroke-width="3" stroke-linejoin="round"/></g>
<path class="mu-arrow" pathLength="1" d="M520 120C560 130 580 160 574 196M556 186l18 12 8-20" style="--d:2.2s"/>
<g class="mu-tag" style="--d:2.4s" transform="translate(470 196) rotate(-6)"><path d="M0 24C10-4 22-4 26 12 30 28 38 4 46-2 52 14 60 16 70 4" /><path d="M2 38C30 44 54 40 80 30" /></g>
<g class="mu-tag mu-tag--b" style="--d:2.5s" transform="translate(-8 -6) rotate(-4)"><path d="M0 0l8 18 8-18M24 0v18M24 8h10M44 0l-10 18"/></g>`;
  const head = nested ? `<svg class="mural mural--${layout}" x="${nested.x}" y="${nested.y}" width="${nested.w}" height="${nested.h}" viewBox="${vb}" overflow="visible">` : `<svg class="mural mural--${layout}" viewBox="${vb}" role="img" aria-label="ESHUN BURGE, painted as a graffiti mural" focusable="false">`;
  return raw(`${head}
<defs>
<filter id="${id}-rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03 .05" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter>
<filter id="${id}-spray" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 .34  0 0 0 0 .17  0 0 0 -2.2 1.35" result="dots"/><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/><feComposite in="dots" in2="b" operator="in"/></filter>
</defs>
<g class="mu-over" filter="url(#${id}-spray)" opacity=".55">${rows.map((r) => `<rect x="${r.x - 10}" y="${r.y - 10}" width="${layout === 'wide' ? 600 : 590}" height="130" rx="40" fill="#fff"/>`).join('')}</g>
<g filter="url(#${id}-rough)">${layers}${extras}${drips}</g>
</svg>`);
}

/* ── The map of the line ─────────────────────────────────────────────── */
export function mapSvg() {
  const rnd = rng(11);
  const pts = stations.map((s) => s.map);
  const stationsSvg = stations.map((s, i) => {
    const [x, y] = s.map;
    const [lx, ly] = s.label;
    const anchor = s.labelAnchor || (lx > 4 ? 'start' : (lx < -4 ? 'end' : 'middle'));
    return `<g class="mp-st" data-st="${s.id}" tabindex="0" role="link" aria-label="${String(s.n).padStart(2, '0')} ${s.name}, ${s.page}" transform="translate(${x} ${y})" style="--ac:${s.accent}">
<circle class="mp-ring" r="22"/><circle r="17" fill="#171714"/><circle class="mp-dot" r="12.5" fill="#F2EBD9" stroke="#171714" stroke-width="3"/><text y="6.5" text-anchor="middle" font-family="Anton, sans-serif" font-size="18" fill="#171714">${s.n}</text>
<g transform="translate(${lx} ${ly})"><text class="mp-name" text-anchor="${anchor}" font-family="Anton, Archivo, sans-serif" font-size="28" letter-spacing=".5" fill="#171714">${s.name.toUpperCase()}</text><text class="mp-page" y="${ly < 0 ? -32 : 20}" text-anchor="${anchor}" font-family="Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#4a4a44">${s.page.toUpperCase()}</text></g></g>`;
  }).join('');
  // little landmarks beside each station, drawn from the stamp art
  const marks = stations.map((s) => {
    const [x, y] = s.map;
    const dx = s.labelAnchor === 'end' ? 38 : -66;
    const dy = s.id === 'design' ? 36 : (s.id === 'contact' ? 34 : -64);
    return `<g transform="translate(${x + dx} ${y + dy}) scale(.34)" fill="none" stroke="#171714" stroke-opacity=".5" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${stampPath(s.id).replace(/class="[a-z]+"/g, '')}</g>`;
  }).join('');
  const fibres = Array.from({ length: 70 }, () => `<path d="M${f(rnd() * 1200)} ${f(rnd() * 760)}l${f(rnd() * 14 - 7)} ${f(rnd() * 8)}" stroke="#8c8472" stroke-opacity=".18" stroke-width=".8"/>`).join('');
  return raw(`<svg class="mp" viewBox="0 0 1200 760" role="group" aria-label="Map of the E Line, eight stations" focusable="false">
<defs>
<filter id="mp-paper"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .35  0 0 0 .13 0"/></filter>
<linearGradient id="mp-fold" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
</defs>
<rect width="1200" height="760" fill="#F2EBD9"/><rect width="1200" height="760" filter="url(#mp-paper)"/>${fibres}
<g stroke="#171714" stroke-opacity=".07" stroke-width="1">${Array.from({ length: 16 }, (_, k) => `<path d="M0 ${k * 50}H1200"/>`).join('')}${Array.from({ length: 24 }, (_, k) => `<path d="M${k * 50} 0V760"/>`).join('')}</g>
<g class="mp-river"><path d="M-10 220C200 260 260 140 460 170S760 260 940 220 1180 130 1220 150V250C1160 230 1000 320 820 300S520 220 360 260 100 340-10 300z" fill="#bfd0c9" opacity=".55"/><text x="150" y="272" font-family="Caveat, cursive" font-size="22" font-weight="700" fill="#4a6a60" transform="rotate(-8 150 272)">the old river</text></g>
${marks}
<path class="mp-track-under" d="${TRACK}" fill="none" stroke="#171714" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
<path class="mp-track" d="${TRACK}" fill="none" stroke="#FF572B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
<path class="mp-route" d="${TRACK}" fill="none" stroke="#F2EBD9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9999"/>
<g class="mp-arrows" fill="#F2EBD9"><path d="M170 640l-12-8v16z"/><path d="M570 330l-12-8v16z"/><path d="M850 600l-12-8v16z"/><path d="M1110 460l-8 12h16z" transform="rotate(180 1110 460)"/></g>
${stationsSvg}
<g class="mp-you" aria-hidden="true"><g class="mp-you-pin"><path d="M0 0c-14-18-24-28-24-42a24 24 0 0 1 48 0c0 14-10 24-24 42z" fill="#E3392F" stroke="#171714" stroke-width="3"/><circle cy="-42" r="9" fill="#F2EBD9"/></g><text class="mp-you-text" y="-78" text-anchor="middle" font-family="Anton, sans-serif" font-size="17" letter-spacing="1" fill="#E3392F" stroke="#F2EBD9" stroke-width="5" paint-order="stroke">YOU ARE HERE</text></g>
<g class="mp-train" aria-hidden="true"><rect x="-26" y="-9" width="52" height="18" rx="6" fill="#B4B7B3" stroke="#171714" stroke-width="2.5"/><rect x="-19" y="-5" width="10" height="7" rx="2" fill="#fff6d2"/><rect x="-5" y="-5" width="10" height="7" rx="2" fill="#fff6d2"/><rect x="9" y="-5" width="10" height="7" rx="2" fill="#fff6d2"/><rect x="-26" y="3" width="52" height="3" fill="#FF572B"/></g>
<g transform="translate(40 40)"><circle cx="30" cy="30" r="30" fill="#171714"/><circle cx="30" cy="30" r="25" fill="#FF572B"/><path d="M20 17h22v6H27v5h12v6H27v5h16v6H20z" fill="#F2EBD9"/><text x="72" y="26" font-family="Anton, sans-serif" font-size="30" fill="#171714" letter-spacing="1">THE E LINE</text><text x="72" y="46" font-family="Plex Mono, monospace" font-size="12" font-weight="600" fill="#4a4a44">E LINE TRANSIT · EST. 2026 · ALL STATIONS</text></g>
<g transform="translate(70 130)"><rect width="210" height="104" rx="4" fill="#F2EBD9" stroke="#171714" stroke-width="2"/><text x="14" y="26" font-family="Anton, sans-serif" font-size="17" fill="#171714" letter-spacing="1">LEGEND</text><path d="M14 44h46" stroke="#171714" stroke-width="12" stroke-linecap="round"/><path d="M14 44h46" stroke="#FF572B" stroke-width="7" stroke-linecap="round"/><text x="72" y="49" font-family="Plex Mono, monospace" font-size="12" fill="#171714">E Line · local</text><circle cx="37" cy="68" r="9" fill="#F2EBD9" stroke="#171714" stroke-width="3"/><text x="72" y="73" font-family="Plex Mono, monospace" font-size="12" fill="#171714">Station</text><circle cx="37" cy="90" r="7" fill="#E3392F"/><text x="72" y="95" font-family="Plex Mono, monospace" font-size="12" fill="#171714">You are here</text></g>
<g font-family="Caveat, cursive" font-weight="700" fill="#2854E8" font-size="24"><text transform="translate(400 600) rotate(-5)">best pastries at the 1st stop</text><text transform="translate(1000 700) rotate(3)">last train: never</text><text transform="translate(620 150) rotate(-4)">(mind the gap)</text></g>
<g transform="translate(940 690) rotate(-8)"><rect width="150" height="34" rx="3" fill="#FF76AE" stroke="#171714" stroke-width="2"/><text x="75" y="23" text-anchor="middle" font-family="Anton, sans-serif" font-size="19" fill="#171714" letter-spacing="1.5">KEEP BUILDING</text></g>
<rect x="598" width="4" height="760" fill="url(#mp-fold)"/><rect y="378" width="1200" height="4" fill="url(#mp-fold)" opacity=".6"/>
</svg>`);
}

/* ── Home: Central Station ───────────────────────────────────────────── */
/** The platform, painted in layers. `portrait` recomposes it for phones. */
export function stationScene({ portrait = false, id = 'cs' } = {}) {
  const rnd = rng(portrait ? 5 : 3);
  const W = portrait ? 800 : 1600;
  const H = portrait ? 1300 : 900;
  const wallH = portrait ? 800 : 600;
  const TW = portrait ? 80 : 90;
  const TH = portrait ? 40 : 45;
  // tiles: a few darker, a few cracked
  let tiles = '';
  const cols = Math.ceil(W / TW) + 1;
  const rowsN = Math.ceil(wallH / TH);
  for (let r = 0; r < rowsN; r++) for (let c = 0; c < cols; c++) {
    const v = rnd();
    if (v < 0.22) tiles += `<rect x="${c * TW + 1.5}" y="${r * TH + 1.5}" width="${TW - 3}" height="${TH - 3}" fill="${v < 0.08 ? '#cfcbbb' : '#dad7c8'}"/>`;
    if (v > 0.965) tiles += `<path d="M${c * TW + 10} ${r * TH + 4}l${f(rnd() * 20 - 4)} ${f(10 + rnd() * 12)}l${f(rnd() * 14 - 6)} ${f(8 + rnd() * 10)}" stroke="#555248" stroke-width="1.6" fill="none"/>`;
  }
  let grime = '';
  for (let i = 0; i < 14; i++) grime += `<ellipse cx="${f(rnd() * W)}" cy="${f(wallH - rnd() * 90)}" rx="${f(60 + rnd() * 140)}" ry="${f(14 + rnd() * 30)}" fill="#3b372c" opacity="${f(0.04 + rnd() * 0.06)}"/>`;
  const col = (x) => `<g transform="translate(${x} 0)"><rect x="-28" y="60" width="56" height="${wallH - 20}" fill="#2b2d2c"/><rect x="-28" y="60" width="12" height="${wallH - 20}" fill="#474a48"/><rect x="18" y="60" width="10" height="${wallH - 20}" fill="#1b1c1b"/><rect x="-34" y="${wallH - 30}" width="68" height="26" fill="#1f201f"/><g fill="#555"><circle cx="-20" cy="${wallH - 20}" r="2.4"/><circle cx="20" cy="${wallH - 20}" r="2.4"/></g><rect x="-34" y="70" width="68" height="14" fill="#1f201f"/>${Array.from({ length: 9 }, (_, k) => `<circle cx="${k % 2 ? -18 : 18}" cy="${130 + k * 52}" r="2.2" fill="#5b5e5c"/>`).join('')}</g>`;
  const light = (x, y, w, cls) => `<g class="${cls}" transform="translate(${x} ${y})"><path d="M${w * 0.05} 6l-${w * 0.18} ${portrait ? 360 : 300}h${w * 1.36}l-${w * 0.18}-${portrait ? 360 : 300}z" fill="url(#${id}-beam)" class="elx-beam"/><rect width="${w}" height="9" rx="3" fill="#e9f2ec"/><rect y="-3" width="${w}" height="4" fill="#1c1d1c"/><path d="M${w * 0.2} -3v-26M${w * 0.8} -3v-26" stroke="#222" stroke-width="2"/></g>`;
  const pipes = `<g><rect x="0" y="14" width="${W}" height="16" fill="#3d403e"/><rect x="0" y="14" width="${W}" height="5" fill="#5a5d5a"/><rect x="0" y="36" width="${W}" height="10" fill="#7b5a3a"/><rect x="0" y="36" width="${W}" height="3" fill="#a07a52"/><path d="M0 52C300 58 500 46 900 52S1400 58 ${W} 50" stroke="#171714" stroke-width="3" fill="none"/><path d="M0 60C260 66 520 58 800 62S1300 66 ${W} 60" stroke="#2a2a27" stroke-width="2" fill="none"/>${Array.from({ length: 12 }, (_, k) => `<rect x="${k * (W / 11) - 3}" y="12" width="6" height="40" fill="#222"/>`).join('')}</g>`;
  const poster = (x, y, w, h, bg, ink, t1, t2, rot = 0, torn = false) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect width="${w}" height="${h}" fill="${bg}" stroke="#171714" stroke-opacity=".5"/><text x="${w / 2}" y="${h * 0.36}" text-anchor="middle" font-family="Anton, sans-serif" font-size="${w * 0.2}" fill="${ink}">${t1}</text><text x="${w / 2}" y="${h * 0.56}" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="800" font-size="${w * 0.1}" fill="${ink}">${t2}</text><rect x="${w * 0.12}" y="${h * 0.66}" width="${w * 0.76}" height="${h * 0.14}" fill="${ink}" opacity=".85"/>${torn ? `<path d="M${w * 0.6} ${h}l${w * 0.12}-${h * 0.2}l${w * 0.1} ${h * 0.12}l${w * 0.18}-${h * 0.3}V${h}z" fill="#E4E1D5"/>` : ''}<rect x="${w * 0.4}" y="-6" width="${w * 0.2}" height="12" fill="#e8dcb0" opacity=".85" transform="rotate(-3)"/></g>`;
  const wallMap = `<g transform="translate(${portrait ? 520 : 1255} ${portrait ? 540 : 170}) scale(${portrait ? 1 : 0.76})"><rect width="${portrait ? 200 : 250}" height="${portrait ? 120 : 140}" fill="#F2EBD9" stroke="#171714" stroke-width="4"/><path d="M18 100H70L96 74V40L124 22H172L196 44V74" stroke="#171714" stroke-width="10" fill="none" stroke-linejoin="round" transform="scale(${portrait ? 0.85 : 1})"/><path d="M18 100H70L96 74V40L124 22H172L196 44V74" stroke="#FF572B" stroke-width="6" fill="none" stroke-linejoin="round" transform="scale(${portrait ? 0.85 : 1})"/><circle cx="${portrait ? 16 : 18}" cy="${portrait ? 85 : 100}" r="6" fill="#E3392F"/></g>`;
  const [mx0, my0, mw, mh] = portrait ? [40, 150, 720, 337] : [370, 110, 860, 378];
  const muralMarkup = mural({ layout: portrait ? 'tall' : 'wide', id: id + 'm', nested: { x: mx0, y: my0, w: mw, h: mh } }).toString();
  const bench = `<g transform="translate(${portrait ? 120 : 300} ${wallH + 20})"><rect width="160" height="10" fill="#6b4a2f"/><rect y="-34" width="160" height="8" fill="#6b4a2f"/><path d="M12 10v34M148 10v34M12-34v34M148-34v34" stroke="#222" stroke-width="5"/></g>`;
  const grate = `<g transform="translate(${portrait ? 600 : 1280} ${wallH - 90})"><rect width="110" height="56" fill="#1d1e1c" stroke="#5a5d5a" stroke-width="3"/>${Array.from({ length: 6 }, (_, k) => `<path d="M${6 + k * 17} 6v44" stroke="#5a5d5a" stroke-width="3"/>`).join('')}</g>`;
  const dots = Array.from({ length: Math.floor(W / 14) }, (_, k) => `<circle cx="${k * 14 + 7}" cy="0" r="2.4"/>`).join('');
  const platformY = wallH;
  const trackY = platformY + (portrait ? 120 : 110);
  const sleepers = Array.from({ length: Math.ceil(W / 36) }, (_, k) => `<rect x="${k * 36}" y="${trackY + 28}" width="20" height="${portrait ? 120 : 90}" fill="#2c2418"/>`).join('');
  const gravel = Array.from({ length: 160 }, () => `<circle cx="${f(rnd() * W)}" cy="${f(trackY + 20 + rnd() * (H - trackY - 10))}" r="${f(1 + rnd() * 2.2)}" fill="#6d6a60" opacity="${f(0.3 + rnd() * 0.5)}"/>`).join('');
  const stickers = [[-10, 300, '#FF76AE', 'EB'], [-6, 380, '#F5C842', '★'], [8, 460, '#2854E8', 'E']].map(([x, y, c, t]) => `<g transform="translate(${x} ${y}) rotate(${f(rnd() * 20 - 10)})"><circle r="16" fill="${c}" stroke="#171714" stroke-width="2.5"/><text y="6" text-anchor="middle" font-family="Anton, sans-serif" font-size="16" fill="#171714">${t}</text></g>`).join('');
  const scraps = Array.from({ length: portrait ? 4 : 7 }, (_, k) => `<path class="elx-scrap" style="--k:${k};--y:${f(platformY + 30 + rnd() * 50)}" d="M0 0l12-3 5 9-11 5z" fill="${['#F2EBD9', '#e6d9b0', '#FF76AE', '#fff'][k % 4]}" stroke="#171714" stroke-opacity=".3"/>`).join('');
  return raw(`<svg class="scene scene--${portrait ? 'p' : 'w'}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="${id}-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf5ee" stop-opacity=".32"/><stop offset="1" stop-color="#eaf5ee" stop-opacity="0"/></linearGradient>
<linearGradient id="${id}-dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D0E0E" stop-opacity=".78"/><stop offset=".3" stop-color="#0D0E0E" stop-opacity="0"/><stop offset=".85" stop-color="#0D0E0E" stop-opacity="0"/><stop offset="1" stop-color="#0D0E0E" stop-opacity=".5"/></linearGradient>
<radialGradient id="${id}-vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<pattern id="${id}-grout" width="${TW}" height="${TH}" patternUnits="userSpaceOnUse"><path d="M0 .75H${TW}M.75 0V${TH}" stroke="#2c2a22" stroke-width="1.6" fill="none" opacity=".7"/></pattern>
<pattern id="${id}-grout2" width="${TW}" height="${TH * 2}" patternUnits="userSpaceOnUse"><path d="M${TW / 2} ${TH}V${TH * 2}M${TW / 2} 0V0" stroke="#2c2a22" stroke-width="1.6"/></pattern>
<filter id="${id}-grain"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="9"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .22 0"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="#0D0E0E"/>
<rect width="${W}" height="${wallH}" fill="#E4E1D5"/>
${tiles}
<rect width="${W}" height="${wallH}" fill="url(#${id}-grout)"/>
<g stroke="#2c2a22" stroke-width="1.6" opacity=".7">${Array.from({ length: rowsN }, (_, r) => (r % 2 ? '' : `<path d="M0 ${r * TH}H${W}"/>`)).join('')}</g>
${grime}
<g class="sc-ghost" opacity=".16"><path d="M${W * 0.12} ${wallH * 0.5}c40-40 70-10 100-30" stroke="#2854E8" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M${W * 0.78} ${wallH * 0.62}c30-30 60 10 90-10" stroke="#FF76AE" stroke-width="14" fill="none" stroke-linecap="round"/></g>
${pipes}
${portrait ? poster(70, 540, 120, 150, '#F5C842', '#171714', 'GO', 'EXPLORE', -2) : poster(190, 190, 120, 168, '#F5C842', '#171714', 'GO', 'EXPLORE', -2)}
${portrait ? poster(230, 560, 120, 150, '#2854E8', '#F2EBD9', 'NEXT', 'STOP', 1.5, true) : poster(1290, 330, 110, 150, '#FF76AE', '#171714', 'DIG', 'DEEP', 2, true)}
${wallMap}
${col(portrait ? 14 : 110)}${col(portrait ? 786 : 1490)}
${stickers.replace(/^/, `<g transform="translate(${portrait ? 14 : 110} 0)">`) + '</g>'}
${muralMarkup}
<rect x="${mx0}" y="${my0}" width="${mw}" height="${mh}" fill="url(#${id}-grout)" opacity=".5" style="mix-blend-mode:multiply"/>
${bench}${grate}
${light(portrait ? 120 : 240, 74, 220, 'elx-lamp')}${light(portrait ? 470 : 760, 74, 220, 'elx-lamp elx-lamp--b')}${light(portrait ? 300 : 1260, 74, 220, 'elx-lamp elx-lamp--c')}
<rect y="${platformY}" width="${W}" height="${trackY - platformY + 22}" fill="#8b8d86"/>
<rect y="${platformY}" width="${W}" height="16" fill="#a7aaa6"/>
<g fill="#b4a54a" opacity=".5" transform="translate(0 ${platformY + 40})"><rect width="${W}" height="3"/></g>
<rect y="${trackY - 30}" width="${W}" height="30" fill="#F5C842"/>
<g fill="#171714" opacity=".6" transform="translate(0 ${trackY - 15})">${dots}</g>
<rect y="${trackY}" width="${W}" height="22" fill="#6e706a"/><rect y="${trackY}" width="${W}" height="5" fill="#9a9d97"/>
<rect y="${trackY + 22}" width="${W}" height="${H - trackY - 22}" fill="#26241c"/>
${sleepers}${gravel}
<rect y="${trackY + 44}" width="${W}" height="9" fill="#9a9d97"/><rect y="${trackY + 44}" width="${W}" height="3" fill="#d4d6d0"/>
<rect y="${trackY + (portrait ? 118 : 100)}" width="${W}" height="9" fill="#9a9d97"/><rect y="${trackY + (portrait ? 118 : 100)}" width="${W}" height="3" fill="#d4d6d0"/>
${scraps}
<rect width="${W}" height="${H}" fill="url(#${id}-dark)"/>
<rect width="${W}" height="${H}" fill="url(#${id}-vig)"/>
<rect class="sc-grain" width="${W}" height="${H}" filter="url(#${id}-grain)"/>
</svg>`);
}
