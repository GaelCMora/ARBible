// Revisa que TODOS los versiculos tengan escena y que tan especifica es. node cobertura.js [parte partes]
const fs = require('fs'), path = require('path'), web = path.join(__dirname, '../../web/'); globalThis.window = globalThis;
globalThis.Lector = require(web + 'lector.js'); require(web + 'biblia.js'); require(web + 'teatro.js'); require(web + 'director.js');
for (const f of ['david/guion', '1-ley', '2-reinos', '3-profetas', '4-jesus', '5-iglesia', '6-mas-antiguo', '7-mas-nuevo']) require(web + `historias/${f}.js`);
Biblia.cargar(fs.readFileSync(web + 'biblia.txt', 'utf8')); const [p, n] = process.argv.slice(2).map(Number);
for (const h of HISTORIAS) { h.g0 = Biblia.buscar(...h.donde); h.n = h.n || Biblia.buscar(...h.hasta) - h.g0 + 1; }
const caps = []; for (let g = 0; g < Biblia.total(); g++) { const v = Biblia.verso(g), u = caps[caps.length - 1]; if (u && u.libro === v.libro && u.c === v.c) u.n++; else caps.push({ g, n: 1, libro: v.libro, nombre: v.nombre, c: v.c }); }
const A = Director.huecos(caps, HISTORIAS); let tot = 0, conCosa = 0, conGente = 0, vacios = 0, solo = 0, fallas = 0, tipos = new Map(), cosas = new Map(), lug = new Map(), pobres = [], t0 = Date.now();
const cubre = new Uint8Array(Biblia.total()); for (const h of [...HISTORIAS, ...A]) for (let g = h.g0; g < h.g0 + h.n; g++) cubre[g]++;
A.forEach((h, i) => { if (n && i % n !== p) return; const V = [null, ...Array.from({ length: h.n }, (_, k) => Biblia.verso(h.g0 + k))]; let r; try { r = Director.armar(V); } catch (e) { fallas++; console.log('FALLA', h.titulo, e.message); return; }
  r.escenas.forEach((e, k) => { tot++; if (!e.gente.length && !e.cosas.length) vacios++; const propia = e.gente.some(g => g.cuando); if (e.cosas.length) conCosa++; if (propia) conGente++; if (!propia && !e.cosas.length) { solo++; if (pobres.length < 4000) pobres.push(`${V[k + 1].libro} ${V[k + 1].c}:${V[k + 1].v} ${V[k + 1].t.slice(0, 110)}`); } for (const g of e.gente) { const q = r.R[g.id].tipo; tipos.set(q, (tipos.get(q) || 0) + 1); } for (const c of e.cosas) cosas.set(c.id, (cosas.get(c.id) || 0) + 1); lug.set(e.lugar, (lug.get(e.lugar) || 0) + 1); }); });
const top = (M, k) => [...M].sort((a, b) => b[1] - a[1]).slice(0, k).map(([a, b]) => a + ' ' + b).join(', ');
console.log(`${Biblia.total()} versículos; sin escena: ${cubre.filter(x => !x).length}; repetidos: ${cubre.filter(x => x > 1).length}; tramos automáticos ${A.length}`);
console.log(`automáticos ${tot}: nombra gente ${(conGente / tot * 100).toFixed(0)}%, nombra cosas ${(conCosa / tot * 100).toFixed(0)}%, solo con el elenco de fondo ${(solo / tot * 100).toFixed(1)}%, vacíos ${vacios}, fallas ${fallas}, ${Date.now() - t0} ms`);
if (process.env.VER) { console.log(top(tipos, 30)); console.log(top(cosas, 60)); console.log(top(lug, 25)); const r = pobres.filter((_, i) => i % Math.ceil(pobres.length / 26) === 0); console.log(r.join('\n')); }
module.exports = { A, caps };
