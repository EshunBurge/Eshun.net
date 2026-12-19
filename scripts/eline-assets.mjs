// Draws the E Line's big vector pieces (the map, the train) once, to public/eline/. The pages load
// them on demand, so they aren't repeated inside every HTML file.
import fs from 'node:fs/promises';
import { mapSvg, trainSvg } from '../src/templates/eline/art.js';
await fs.mkdir('public/eline', { recursive: true });
const xmlns = (s) => String(s).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
await fs.writeFile('public/eline/map.svg', xmlns(mapSvg()));
await fs.writeFile('public/eline/train.svg', xmlns(trainSvg({ cars: 4, gid: 'xt', cls: 'xit-train' })));
console.log('eline assets written');
