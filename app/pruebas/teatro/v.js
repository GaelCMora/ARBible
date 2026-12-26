// node v.js "1SA 25:23" "JON 1:15-17" : muestra versiculos
globalThis.window = globalThis; const fs = require('fs'), p = require('path').join(__dirname, '../../web/'); globalThis.Lector = require(p + 'lector.js'); const B = require(p + 'biblia.js'); (B.cargar || Biblia.cargar)(fs.readFileSync(p + 'biblia.txt', 'utf8'));
for (const a of process.argv.slice(2)) { const [, l, c, v, z] = a.match(/(\w+) (\d+):(\d+)(?:-(\d+))?/), g = Biblia.buscar(l, +c, +v); for (let i = g; i <= g + (z ? z - v : 0); i++) { const x = Biblia.verso(i); console.log(l, x.c + ':' + x.v, x.t); } }
