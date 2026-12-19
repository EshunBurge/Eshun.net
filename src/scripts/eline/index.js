// index.js — starts the E Line on every page.
import { initSound } from './sound.js';
import { initTicket } from './ticket.js';
import { initMap } from './map.js';
import { initTransit } from './transit.js';
import { initExpressMode, initHero, initFavicon, initCursor } from './extras.js';

export default function boot() {
  for (const fn of [initExpressMode, initSound, initTicket, initMap, initTransit, initHero, initFavicon, initCursor]) {
    try { fn(); } catch (e) { console.error(e); }
  }
}
