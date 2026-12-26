// Toda la Biblia: averigua en que pagina esta abierta y entrega el texto de cada versiculo.
// Los versiculos se numeran de corrido (g = 0 ... 31101); asi una pagina puede cruzar de capitulo o de libro.
(function (raiz) {
  'use strict';
  const L = raiz.Lector, libros = [], T = [], C = [], V = [], B = [], K = []; // texto, capitulo, versiculo, libro y capitulo corrido de cada g
  const caps = []; let indice = null, palabras = null, vocablos = null;
  const cache = new Map(), normal = w => { let n = cache.get(w); if (n === undefined) { n = L.normal(w); cache.set(w, n); } return n; };
  const huella = new Map(), marca = n => { let h = huella.get(n); if (h === undefined) { h = 7; for (let i = 0; i < n.length; i++) h = Math.imul(h, 31) + n.charCodeAt(i) | 0; huella.set(n, h); } return h; };
  const par = (a, b) => (Math.imul(marca(a), 16777619) ^ marca(b)) >>> 0;

  function cargar(texto) {
    let antes = '';
    for (const l of texto.split(/\r?\n/)) {
      if (l[0] === '#') { const [id, nombre] = l.slice(1).split('|'); libros.push({ id, nombre: nombre.replace(/^(\d) /, '$1\u00a0') }); continue; }
      if (/^\d+:\d+\s*$/.test(l)) continue; // versiculos que esta version cuenta en otro capitulo
      const e = l.indexOf(' '), [c, v] = l.slice(0, e).split(':'), k = libros.length + ':' + c; if (k !== antes) { caps.push(T.length); antes = k; }
      T.push(l.slice(e + 1)); C.push(+c); V.push(+v); B.push(libros.length - 1); K.push(caps.length - 1);
    }
    palabras = T.map(t => t.split(' ').map(normal).filter(Boolean));
    vocablos = new Set(palabras.flat());
    // indice de parejas de palabras seguidas -> capitulo
    let n = 0; for (const p of palabras) n += p.length; const A = new Float64Array(n); n = 0; let u = '', uk = -1;
    palabras.forEach((P, g) => { for (const p of P) { if (uk === K[g] && u.length + p.length > 6) A[n++] = par(u, p) * 2048 + K[g]; u = p; uk = K[g]; } });
    indice = A.subarray(0, n).sort();
  }
  function capitulosCon(h) { // busqueda binaria; capitulos distintos donde aparece la pareja
    let a = 0, b = indice.length; const q = h * 2048; while (a < b) { const m = (a + b) >> 1; if (indice[m] < q) a = m + 1; else b = m; }
    const o = []; for (; a < indice.length && indice[a] < q + 2048 && o.length < 41; a++) { const k = indice[a] - q; if (o[o.length - 1] !== k) o.push(k); } return o;
  }
  // [[palabra normal, ...], ...] -> capitulo mas probable, contando tambien a sus vecinos
  function ubicar(lineas) {
    const P = new Float32Array(caps.length), vistas = new Set();
    for (const l of lineas) for (let i = 1; i < l.length; i++) { if (l[i].length + l[i - 1].length <= 6) continue; const h = par(l[i - 1], l[i]); if (vistas.has(h)) continue; vistas.add(h); const k = capitulosCon(h); if (k.length && k.length < 41) for (const c of k) P[c] += 1 / k.length; }
    const S = P.map((p, i) => { let s = p; for (let d = 1; d < 5; d++) s += (1 - d * .2) * ((P[i - d] || 0) + (P[i + d] || 0)); return s; }); let m = 0; S.forEach((s, i) => { if (s > S[m]) m = i; }); let otro = 0; S.forEach((s, i) => { if (Math.abs(i - m) > 8 && s > otro) otro = s; });
    return S[m] > 1.8 && S[m] > otro * 1.35 ? { k: m, fuerza: S[m] / (otro + .5) } : null;
  }
  const ref = g => ({ g, libro: libros[B[g]].id, nombre: libros[B[g]].nombre, c: C[g], v: V[g] });
  const verso = g => g >= 0 && g < T.length ? { ...ref(g), t: T[g] } : null;
  const buscar = (id, c, v) => { const b = libros.findIndex(l => l.id === id); for (let g = 0; g < T.length; g++) if (B[g] === b && C[g] === c && V[g] === v) return g; return -1; };

  // lee una pagina: que versiculos tiene, donde estan y donde queda el libro
  function leer(lineas, W, H) {
    const norm = lineas.map(l => l.map(w => L.normal(w.t)).filter(Boolean)).filter(l => l.length > 1), pal = norm.reduce((a, l) => a + l.length, 0);
    if (pal < 25) return { palabras: pal };
    const u = ubicar(norm); if (!u) return { palabras: pal };
    let a = caps[u.k], z = (caps[u.k + 1] || T.length) - 1; for (let n = 0; a > 0 && n < 2600; a--) n += palabras[a - 1].length; for (let n = 0; z < T.length - 1 && n < 2600; z++) n += palabras[z + 1].length;
    const tramo = []; for (let g = a; g <= z; g++) tramo.push([g, palabras[g]]); L.usar(tramo);
    const r = L.analizar(lineas, W, H, g => V[g], n => vocablos.has(n), (g, k) => (T[g].split(' ').filter(w => normal(w))[k] || '').replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '')); if (!r || !r.visibles.length) return { palabras: pal, cerca: ref(caps[u.k]) };
    r.palabras = pal; r.info = {}; for (let g = r.visibles[0]; g <= r.visibles[r.visibles.length - 1]; g++) r.info[g] = verso(g);
    r.siguiente = verso(r.visibles[r.visibles.length - 1] + 1); return r;
  }
  raiz.Biblia = { cargar, leer, ubicar, verso, buscar, total: () => T.length };
  if (typeof module !== 'undefined') module.exports = raiz.Biblia;
})(typeof window !== 'undefined' ? window : globalThis);
