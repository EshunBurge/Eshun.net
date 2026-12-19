// src/templates/eline/chrome.js — the E Line's frame around every page: the transit header, the
// station banner under it, the map overlay, the collectible ticket, the train that carries you
// between pages and the phone's bottom bar. All of it is driven by src/data/stations.js.
import { html, raw } from '../lib.js';
import { stations, stationById, LINE } from '../../data/stations.js';
import { routeMarker, numberDisc, stampSvg } from './art.js';

const pad = (n) => String(n).padStart(2, '0');

export function stationOf(current) {
  return stationById[current] || null;
}

/** The transit header: line marker, the eight real page names with station numbers, map, sound. */
export function elineHeader(ctx, current, { documents = [] } = {}) {
  const here = stationOf(current);
  return html`<header class="hdr tone-dark" id="top">
  <div class="hdr__rail" aria-hidden="true"><span class="hdr__train"></span></div>
  <div class="hdr__in">
    <a class="hdr__brand" href="${ctx.url('/')}"><span class="hdr__marker" aria-hidden="true">${routeMarker({ size: 34 })}</span><span class="hdr__word"><b>Eshun Burge</b><small>${LINE.authority}</small></span></a>
    <nav class="hdr__nav" aria-label="Main">
      <ul class="hdr__list">${stations.map((s) => html`<li><a class="hdr__link${s.id === 'contact' ? ' hdr__link--contact' : ''}" data-st="${s.id}" style="--ac:${s.accent};--on:${s.onAccent}" href="${ctx.url(s.href)}"${s.id === current ? raw(' aria-current="page"') : ''}><span class="hdr__n" aria-hidden="true">${s.n}</span><span class="hdr__t">${s.page}</span></a></li>`)}</ul>
    </nav>
    <div class="hdr__tools">
      <button class="hdr__tool" type="button" data-map-open aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/></svg><span>Line map</span></button>
      <button class="hdr__tool hdr__tool--icon" type="button" data-sound aria-pressed="false" aria-label="Sound effects, off"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="snd-on" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="snd-off" d="M17 9l5 6M22 9l-5 6"/></svg></button>
    </div>
    <details class="mnu" data-menu>
      <summary class="mnu__btn"><span class="mnu__bars" aria-hidden="true"><i></i><i></i></span><span class="mnu__open">Menu</span><span class="mnu__shut">Close</span></summary>
      <div class="mnu__panel">
        <nav aria-label="Menu">
          <ul class="mnu__list">${stations.map((s) => html`<li><a class="mnu__link" style="--ac:${s.accent};--on:${s.onAccent}" href="${ctx.url(s.href)}"${s.id === current ? raw(' aria-current="page"') : ''}><span class="mnu__n" aria-hidden="true">${s.n}</span><span class="mnu__t">${s.page}<small>${s.name}</small></span>${s.id === current ? raw('<span class="mnu__here" aria-hidden="true">You are here</span>') : ''}</a></li>`)}</ul>
        </nav>
        <p class="mnu__foot">${documents.map((d) => html`<a class="btn" href="${ctx.asset(d.file)}">${d.label} (PDF)</a>`)}<button class="btn" type="button" data-map-open>Line map</button><button class="btn" type="button" data-express-mode aria-pressed="false">Express mode</button></p>
      </div>
    </details>
  </div>
</header>
${here && current !== 'home' ? banner(ctx, here) : ''}`;
}

/** The sign under the header: which station you are at, and the next stop each way. */
function banner(ctx, s) {
  const i = stations.indexOf(s);
  const prev = stations[i - 1], next = stations[i + 1];
  return html`<div class="stn" role="region" aria-label="You are at ${s.name}" style="--ac:${s.accent};--on:${s.onAccent}">
  <div class="stn__in">
    <span class="stn__disc" aria-hidden="true">${s.n}</span>
    <p class="stn__sign"><span class="stn__label">Station ${pad(s.n)} · ${s.page}</span><span class="stn__name">${s.name}</span></p>
    <p class="stn__next">
      ${prev ? html`<a href="${ctx.url(prev.href)}" rel="prev" data-st="${prev.id}"><span aria-hidden="true">‹</span> <span class="stn__dir">Previous stop</span> ${prev.page}</a>` : ''}
      ${next ? html`<a href="${ctx.url(next.href)}" rel="next" data-st="${next.id}"><span class="stn__dir">Next stop</span> ${next.page} <span aria-hidden="true">›</span></a>` : ''}
    </p>
  </div>
</div>`;
}

/** Everything that floats above the page. Placed once, at the end of <body>. */
export function elineOverlays(ctx, current) {
  const data = stations.map((s) => ({ id: s.id, n: s.n, name: s.name, page: s.page, href: ctx.url(s.href), accent: s.accent, blurb: s.blurb }));
  return html`
<div class="mapov" data-map role="dialog" aria-modal="true" aria-labelledby="map-title" hidden>
  <div class="mapov__bg" data-map-close></div>
  <div class="mapov__sheet">
    <div class="mapov__bar">
      <h2 class="mapov__title" id="map-title">The E Line <small>Eight stations. Pick a stop.</small></h2>
      <button class="mapov__close" type="button" data-map-close aria-label="Close the map">Close ✕</button>
    </div>
    <div class="mapov__art" data-map-art aria-hidden="false"><p class="mapov__wait">Unfolding the map…</p></div>
    <ol class="mapov__list">
      ${stations.map((s) => html`<li><a href="${ctx.url(s.href)}" style="--ac:${s.accent};--on:${s.onAccent}"${s.id === current ? raw(' aria-current="page"') : ''}><span class="mapov__n" aria-hidden="true">${s.n}</span><span><b>${s.name}</b> <em>${s.page}</em><small>${s.blurb}</small></span></a></li>`)}
    </ol>
    <p class="mapov__foot"><button class="btn" type="button" data-express-mode aria-pressed="false">Express mode: skip the trains</button></p>
  </div>
</div>

<aside class="tkt" data-ticket-root aria-label="Your E Line ticket">
  <button class="tkt__tab" type="button" data-ticket-tab aria-expanded="false" aria-controls="tkt-card"><span class="tkt__tabn" data-ticket-count>0/8</span><span class="tkt__tabt">Ticket</span></button>
  <div class="tkt__panel" id="tkt-card" hidden>
    <div class="tkt__stage" data-ticket-stage></div>
    <p class="tkt__hint" data-ticket-hint>Visit every station to fill your ticket.</p>
    <p class="tkt__acts">
      <button class="btn" type="button" data-ticket-flip>Flip</button>
      <button class="btn" type="button" data-ticket-save>Download</button>
      <button class="btn" type="button" data-ticket-print>Print</button>
      <button class="btn" type="button" data-ticket-reset>Reset</button>
      <button class="btn" type="button" data-ticket-close>Close</button>
    </p>
  </div>
</aside>
<div class="tkt__live" role="status" aria-live="polite" data-ticket-live></div>

<div class="xit" data-xit aria-hidden="true"><div class="xit__train" data-xit-train></div><p class="xit__sign" data-xit-sign></p></div>

<nav class="bbar tone-dark" aria-label="Line controls">
  <a class="bbar__a" data-bbar-prev href="${ctx.url(prevOf(current).href)}"><span class="bbar__ar" aria-hidden="true">‹</span><span class="bbar__t">${prevOf(current).page}</span></a>
  <button class="bbar__a" type="button" data-map-open><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/></svg><span class="bbar__t">Map</span></button>
  <button class="bbar__a" type="button" data-ticket-open2><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4z" transform="translate(0 -2)"/></svg><span class="bbar__t">Ticket</span></button>
  <a class="bbar__a" data-bbar-next href="${ctx.url(nextOf(current).href)}"><span class="bbar__ar" aria-hidden="true">›</span><span class="bbar__t">${nextOf(current).page}</span></a>
</nav>

<template data-ticket-stamps>${stations.map((s) => html`<div data-stamp="${s.id}">${stampSvg(s.id, { ink: '#2B2A8F', size: 100, label: s.name })}</div>`)}</template>
<script type="application/json" data-eline>${raw(JSON.stringify({ line: LINE.name, stations: data, current, assets: ctx.asset('eline/') }).replace(/</g, '\\u003c'))}</script>`;
}

function prevOf(current) {
  const i = stations.findIndex((s) => s.id === current);
  return stations[i <= 0 ? stations.length - 1 : i - 1];
}
function nextOf(current) {
  const i = stations.findIndex((s) => s.id === current);
  return stations[(i + 1) % stations.length];
}
