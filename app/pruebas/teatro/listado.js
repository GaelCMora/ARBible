// Escribe HISTORIAS.md con todas las historias de la app. node listado.js
const fs = require('fs'), p = require('path').join(__dirname, '../../'); globalThis.window = globalThis; globalThis.Lector = require(p + 'web/lector.js'); require(p + 'web/biblia.js'); require(p + 'web/teatro.js');
for (const f of ['david/guion', '1-ley', '2-reinos', '3-profetas', '4-jesus', '5-iglesia']) require(p + `web/historias/${f}.js`);
Biblia.cargar(fs.readFileSync(p + 'web/biblia.txt', 'utf8')); let g = '', n = 0, v = 0, o = [], nuevo = false;
for (const h of HISTORIAS) { const a = Biblia.buscar(...h.donde), x = Biblia.verso(a); if (h.donde[0] === 'LUK' && !nuevo) { nuevo = true; o.push('\n# Nuevo Testamento'); } if (h.grupo !== g) { g = h.grupo; o.push(`\n## ${g}\n`); } o.push(`${++n}. ${h.titulo} — ${x.nombre.replace('\u00a0', ' ')} ${h.rango}`); v += h.hasta ? Biblia.buscar(...h.hasta) - a + 1 : h.n; }
fs.writeFileSync(p + 'HISTORIAS.md', `# Historias de AR Bible\n\n${n} historias en AR, ${v.toLocaleString('es-MX')} versículos con escena. Los demás versículos también tienen escena: la app la arma sola a partir del texto.\n\n# Antiguo Testamento\n` + o.join('\n') + '\n'); console.log(n, v);
