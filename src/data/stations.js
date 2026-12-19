// src/data/stations.js — the E Line, in one place. Every station: number, creative name, the real
// page it leads to, accent colours, where it sits on the map and which stamp it gives.
// Add or reorder a station here and the header, the map, the ticket and the transitions follow.

export const LINE = {
  name: 'THE E LINE',
  authority: 'E LINE TRANSIT',
  since: 2026,
};

// accent = fill colour, ink = the same colour darkened enough for text on paper (4.5:1+),
// onAccent = text that sits on the fill.
export const stations = [
  { id: 'home',     n: 1, name: 'Central Station',   page: 'Home',            href: '/',                   accent: '#FF572B', ink: '#B53A14', onAccent: '#171714', stamp: 'train',    map: [70, 640],   label: [14, 36],  blurb: 'Where the line starts' },
  { id: 'software', n: 2, name: 'Terminal District', page: 'Software Design', href: '/software-design/',   accent: '#2854E8', ink: '#2854E8', onAccent: '#ffffff', stamp: 'terminal', map: [370, 470],  label: [22, 4],   blurb: 'Apps, sites and software' },
  { id: 'design',   n: 3, name: 'Poster Alley',      page: 'Graphic Design',  href: '/graphic-design/',    accent: '#FF76AE', ink: '#B01F5E', onAccent: '#171714', stamp: 'spray',    map: [560, 330],  label: [0, -26],  blurb: 'Branding, posters and print' },
  { id: 'research', n: 4, name: 'Observatory',       page: 'Research',        href: '/science-projects/',  accent: '#24745C', ink: '#24745C', onAccent: '#ffffff', stamp: 'satellite',map: [770, 470],  label: [24, 4],   blurb: 'Studies, posters and papers' },
  { id: 'fun',      n: 5, name: 'The Underground',   page: 'Just for Fun',    href: '/just-for-fun/',      accent: '#F5C842', ink: '#7A5B00', onAccent: '#171714', stamp: 'camera',   map: [940, 600],  label: [-8, 34],  blurb: 'Photography and play' },
  { id: 'about',    n: 6, name: 'Burge Avenue',      page: 'About Me',        href: '/about/',             accent: '#E3392F', ink: '#B5231B', onAccent: '#ffffff', stamp: 'monogram', map: [1110, 420], label: [-18, 4],  blurb: 'Story, timeline and awards', labelAnchor: 'end' },
  { id: 'links',    n: 7, name: 'The Junction',      page: 'Links',           href: '/links/',             accent: '#7B4DDB', ink: '#5A2FC0', onAccent: '#ffffff', stamp: 'junction', map: [1030, 190], label: [-18, 4],  blurb: 'Transfers to everywhere else', labelAnchor: 'end' },
  { id: 'contact',  n: 8, name: 'End of the Line',   page: 'Contact',         href: '/contact/',           accent: '#FF572B', ink: '#B53A14', onAccent: '#171714', stamp: 'envelope', map: [860, 60],   label: [0, -22],  blurb: 'Let’s talk' },
];

export const stationById = Object.fromEntries(stations.map((s) => [s.id, s]));

// The track on the map: 45-degree bends only, drawn once, stations sit on it.
export const TRACK = 'M70 640 H270 L370 540 V470 V430 L470 330 H680 L770 420 V470 V520 L850 600 H1020 L1110 510 V420 V330 L1030 250 V190 V150 L940 60 H700';

// Which station a given page belongs to (a project page belongs to the kind of work it is).
export function stationFor(kind) {
  return stationById[kind] || stationById.home;
}
