// Arma las historias sin pantalla y avisa lo que no cuadra con el texto. node revisar.js [parte partes]
const fs = require('fs'), path = require('path'), vm = require('vm'), web = path.join(__dirname, '../../web');
const x2d = { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {}, fillRect() {}, drawImage() {} };
Object.assign(globalThis, { window: globalThis, self: globalThis, document: { createElement: () => ({ getContext: () => x2d, width: 1, height: 1 }), createElementNS: () => ({}) } });
const cargar = f => vm.runInThisContext(fs.readFileSync(path.join(web, f), 'utf8'), f);
['three.min.js', 'pintor.js', 'figuras.js', 'muneco.js', 'gente.js', 'teatro.js', 'director.js', 'historias/david/guion.js', 'historias/david/puesta.js', 'historias/1-ley.js', 'historias/2-reinos.js', 'historias/3-profetas.js', 'historias/4-jesus.js', 'historias/5-iglesia.js', 'historias/6-mas-antiguo.js', 'historias/7-mas-nuevo.js', 'lector.js', 'biblia.js'].forEach(cargar);
Biblia.cargar(fs.readFileSync(path.join(web, 'biblia.txt'), 'utf8'));
const [p, n] = process.argv.slice(2).map(Number), suave = x => x, tramos = []; let malas = 0, avisos = 0, versos = 0, tmax = [0, ''];
const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
HISTORIAS.forEach((h, k) => {
  const a = Biblia.buscar(...h.donde), z = h.hasta ? Biblia.buscar(...h.hasta) : a + h.n - 1; if (a < 0 || z < a) { console.log('MAL LUGAR', h.id, h.donde, h.hasta); malas++; return; } tramos.push([a, z, h.id]); if (n && k % n !== p) return;
  h.g0 = a; h.n = z - a + 1; h.versos = [null, ...Array.from({ length: h.n }, (_, i) => Biblia.verso(a + i))]; versos += h.n;
  const dur = h.versos.map(v => v ? Math.max(5.2, 1.1 + v.t.length * .06) : 0), pistas = [], estado = { cierre: 1, inclina: .3 }, t0 = Date.now();
  try {
    if (h.quienes) { const T = llano(h.versos.slice(1).map(v => v.t).join(' ')), R = Teatro.reparto(h.quienes); for (const q in R) { R[q].re.lastIndex = 0; if (q !== 'Dios' && !R[q].re.test(T)) { console.log('no se nombra', h.id, q); avisos++; } if (R[q].tipo && !h.guion.includes(q)) { console.log('no se usa', h.id, q); avisos++; } } }
    h.puesta({ dur, versos: h.versos, pista: (f, i, c = []) => { pistas.push({ f, i, c }); return c; }, suena() {}, vaiven: [], escenario: new THREE.Group(), estado, alt: () => .36, sol: new THREE.DirectionalLight(), cielo: new THREE.HemisphereLight(), lin: Papel.lin, suave, rebote: suave, caida: suave, lineal: suave, mate: () => new THREE.MeshBasicMaterial() });
    let claves = 0; for (const { c, i, f } of pistas) { claves += c.length; f(i); for (const [v, t, d, a] of c) if (![v, t, d, a].every(Number.isFinite)) throw new Error('clave rara ' + [v, t, d, a]); }
    const ms = Date.now() - t0; if (ms > tmax[0]) tmax = [ms, h.id, pistas.length, claves];
    for (const m of h.avisos || []) { console.log(m); avisos++; }
    if (process.env.HABLA && h.habla && (process.env.HABLA === '1' || process.env.HABLA.split(',').includes(h.id))) for (const v in h.habla) if (h.habla[v].length) console.log(h.id, h.versos[v].c + ':' + h.versos[v].v, h.habla[v].map(p => `[${p.quien}→${p.a || '-'}${p.sigue ? ' sigue' : ''}]`).join(' '), h.versos[v].t.slice(0, 95));
  } catch (e) { malas++; console.log('FALLA', h.id, e.message, (e.stack.split('\n')[1] || '').trim()); }
});
// y una muestra de las escenas automaticas: todas las que toquen a esta parte, de 6 en 6 (TODAS=1 para todas)
{ const caps = []; for (let g = 0; g < Biblia.total(); g++) { const v = Biblia.verso(g), u = caps[caps.length - 1]; if (u && u.libro === v.libro && u.c === v.c) u.n++; else caps.push({ g, n: 1, libro: v.libro, nombre: v.nombre, c: v.c }); }
  const H2 = HISTORIAS.map(h => { const a = Biblia.buscar(...h.donde); return { g0: a, n: (h.hasta ? Biblia.buscar(...h.hasta) : a + h.n - 1) - a + 1 }; }); let hechasA = 0, malasA = 0, tm = 0, fig = 0;
  Director.huecos(caps, H2).forEach((h, k) => { if (n && k % n !== p) return; if (!process.env.TODAS && (k / (n || 1) | 0) % 6) return; h.versos = [null, ...Array.from({ length: h.n }, (_, i) => Biblia.verso(h.g0 + i))]; const t0 = Date.now(), pistas = [], estado = { cierre: 1, inclina: .3 }, dur = h.versos.map(v => v ? Math.max(4.6, 1.1 + v.t.length * .06) : 0);
    try { Object.assign(h, Director.armar(h.versos)); Teatro.puesta(h)({ dur, versos: h.versos, pista: (f, i, c = []) => { pistas.push({ f, i, c }); return c; }, suena() {}, vaiven: [], escenario: new THREE.Group(), estado, alt: () => .36, sol: new THREE.DirectionalLight(), cielo: new THREE.HemisphereLight(), lin: Papel.lin, suave, rebote: suave, caida: suave, lineal: suave, mate: () => new THREE.MeshBasicMaterial() }); for (const { c, i, f } of pistas) { f(i); for (const [v, t, d, a] of c) if (![v, t, d, a].every(Number.isFinite)) throw new Error('clave rara ' + [v, t, d, a]); } hechasA++; fig += pistas.length; } catch (e) { malasA++; if (malasA < 6) console.log('FALLA AUTO', h.titulo, e.message, (e.stack.split('\n')[1] || '').trim()); } tm = Math.max(tm, Date.now() - t0); });
  console.log(`automáticas ${hechasA} bien, ${malasA} fallas, ${(fig / Math.max(1, hechasA)).toFixed(0)} pistas en promedio, la más lenta ${tm} ms`); }
tramos.sort((x, y) => x[0] - y[0]).forEach((t, i) => { if (i && t[0] <= tramos[i - 1][1]) { console.log('se enciman', tramos[i - 1][2], t[2]); malas++; } });
console.log(`${HISTORIAS.length} historias, ${versos} versículos, ${malas} fallas, ${avisos} avisos, la más pesada ${tmax.join(' ')}`);
