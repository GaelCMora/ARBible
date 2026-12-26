// Entiende una pagina a partir del texto que leyo la camara, en cualquier Biblia y de cualquier tamaño:
// en que versiculo cae cada renglon y donde estan las orillas del libro. No usa medidas ni plantillas.
(function (raiz) {
  'use strict';
  const normal = s => s.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
  const mediana = a => { const b = [...a].sort((x, y) => x - y); return b[b.length >> 1]; };

  // texto de comparacion: un tramo seguido de la Biblia, palabra por palabra. g = numero del versiculo en toda la Biblia
  let ref = [], donde = new Map(), tramoUsado = '';
  function usar(versos) { // [[g, ['palabra', ...]], ...]
    const k = versos.length + ':' + versos[0][0]; if (k === tramoUsado) return; tramoUsado = k; ref = []; donde = new Map();
    for (const [g, P] of versos) P.forEach((n, k) => { if (!donde.has(n)) donde.set(n, []); donde.get(n).push(ref.length); ref.push({ n, g, k }); });
  }
  // parecido entre 0 y 1; tolera letras mal leidas y palabras cortadas por el guion del renglon
  const memo = new Map();
  function parecido(a, b, orilla) {
    if (a === b) return 1; const k = a + '|' + b + orilla; let r = memo.get(k); if (r !== undefined) return r;
    if (orilla && a.length > 1 && b.length > a.length && (orilla > 0 ? b.startsWith(a) : b.endsWith(a))) r = .85;
    else if (Math.abs(a.length - b.length) > 3) r = 0;
    else {
      let f = Array.from({ length: b.length + 1 }, (_, i) => i);
      for (let i = 1; i <= a.length; i++) { const g = [i]; for (let j = 1; j <= b.length; j++) g[j] = Math.min(g[j - 1] + 1, f[j] + 1, f[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); f = g; }
      r = 1 - f[b.length] / Math.max(a.length, b.length); if (r < .6) r = 0;
    }
    if (memo.size > 60000) memo.clear(); memo.set(k, r); return r;
  }

  // a que parte del texto corresponde un renglon
  // con 'tramo' solo se busca en esa parte del texto (se sabe por los renglones vecinos) y se acepta con menos pistas
  function ubicar(ps, tramo) {
    const n = ps.length, votos = new Map();
    ps.forEach((p, i) => { const d = donde.get(p.n); if (!d || d.length > 150) return; const w = Math.log(ref.length / d.length); for (const k of d) votos.set(k - i, (votos.get(k - i) || 0) + w); });
    const cand = [...votos.keys()].map(o => [o, (votos.get(o) || 0) + .7 * Math.max(votos.get(o - 1) || 0, votos.get(o + 1) || 0) + .4 * Math.max(votos.get(o - 2) || 0, votos.get(o + 2) || 0)]).sort((a, b) => b[1] - a[1]).slice(0, 3);
    let mejor = null;
    for (const [o] of tramo ? [[0]] : cand) {
      const a0 = tramo ? tramo[0] : Math.max(0, o - 4), a1 = tramo ? tramo[1] : Math.min(ref.length, o + n + 5), m = a1 - a0; if (m < 2) continue;
      const S = Array.from({ length: n + 1 }, () => new Float32Array(m + 1)), D = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1));
      for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
        const s = parecido(ps[i - 1].n, ref[a0 + j - 1].n, i === n ? 1 : i === 1 ? -1 : 0), x = S[i - 1][j - 1] + (s ? s : -.4), y = S[i - 1][j] - .25, z = S[i][j - 1] - .25;
        if (x >= y && x >= z) { S[i][j] = x; D[i][j] = s ? 1 : 4; } else if (y >= z) { S[i][j] = y; D[i][j] = 2; } else { S[i][j] = z; D[i][j] = 3; }
      }
      let j = 0; for (let k = 1; k <= m; k++) if (S[n][k] > S[n][j]) j = k;
      const nota = S[n][j] / n, pares = []; let i = n;
      while (i > 0 && j > 0) { const d = D[i][j]; if (d === 1) pares.unshift([i - 1, a0 + j - 1]); if (d === 1 || d === 4) { i--; j--; } else if (d === 2) i--; else j--; }
      if (pares.length && (!mejor || nota > mejor.nota)) mejor = { nota, pares, pos: a0 };
    }
    return mejor && mejor.pares.length >= Math.min(tramo ? 2 : 3, n) && mejor.nota > (tramo ? .16 : .38) ? mejor : null;
  }

  // recta x = a + b*y que siguen la mayoria de los puntos
  function recta(p) {
    if (p.length < 3) return null; const m = [];
    for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) if (Math.abs(p[i][1] - p[j][1]) > .004) m.push((p[i][0] - p[j][0]) / (p[i][1] - p[j][1]));
    if (!m.length) return null; const b = mediana(m); return [mediana(p.map(q => q[0] - b * q[1])), b];
  }
  function homografia(a, b) {
    const A = [], y = []; a.forEach(([x, z], i) => { const [u, v] = b[i]; A.push([x, z, 1, 0, 0, 0, -u * x, -u * z], [0, 0, 0, x, z, 1, -v * x, -v * z]); y.push(u, v); });
    for (let i = 0; i < 8; i++) { let m = i; for (let j = i + 1; j < 8; j++) if (Math.abs(A[j][i]) > Math.abs(A[m][i])) m = j; [A[i], A[m]] = [A[m], A[i]]; [y[i], y[m]] = [y[m], y[i]]; if (Math.abs(A[i][i]) < 1e-12) return null; for (let j = 0; j < 8; j++) if (j !== i) { const k = A[j][i] / A[i][i]; for (let l = i; l < 8; l++) A[j][l] -= k * A[i][l]; y[j] -= k * y[i]; } }
    return y.map((v, i) => v / A[i][i]).concat(1);
  }
  const ap = (H, x, y) => { const w = H[6] * x + H[7] * y + 1; return [(H[0] * x + H[1] * y + H[2]) / w, (H[3] * x + H[4] * y + H[5]) / w]; };

  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const largo2 = v => { const n = Math.hypot(...v) || 1; return v.map(x => x / n); };
  // punto donde se juntan (a lo lejos) varias rectas; pesa mas cada recta larga
  function fuga(rectas) {
    let v = null, w = rectas.map(r => r.w);
    for (let it = 0; it < 5; it++) {
      const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; rectas.forEach((r, k) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) A[i][j] += w[k] * r.l[i] * r.l[j]; });
      // menor vector propio, por iteracion inversa
      const t = (A[0][0] + A[1][1] + A[2][2]) * 1e-9; let x = v || [.3, .5, .8];
      for (let k = 0; k < 40; k++) { const M = A.map((f, i) => [f[0] + (i === 0) * t, f[1] + (i === 1) * t, f[2] + (i === 2) * t]), c1 = cruz(M[1], M[2]), c2 = cruz(M[2], M[0]), c3 = cruz(M[0], M[1]), d = M[0][0] * c1[0] + M[0][1] * c1[1] + M[0][2] * c1[2] || 1e-30; x = largo2([0, 1, 2].map(i => (c1[i] * x[0] + c2[i] * x[1] + c3[i] * x[2]) / d)); }
      v = x; const e = rectas.map(r => Math.abs(r.l[0] * v[0] + r.l[1] * v[1] + r.l[2] * v[2])), m = mediana(e) * 2.5 + 1e-9; w = rectas.map((r, k) => r.w * (e[k] < m ? 1 : (m / e[k]) ** 2));
    }
    return v;
  }
  function invertir(M) { const [a, b, c, d, e, f, g, h, i] = M, A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, D = a * A + b * B + c * C; return [A, c * h - b * i, b * f - c * e, B, a * i - c * g, c * d - a * f, C, b * g - a * h, a * e - b * d].map(v => v / D); }
  const ap3 = (M, x, y) => { const w = M[6] * x + M[7] * y + M[8]; return [(M[0] * x + M[1] * y + M[2]) / w, (M[3] * x + M[4] * y + M[5]) / w]; };

  // Donde esta el libro completo, aunque la camara solo vea una parte. Se apoya en como se acomodan los renglones:
  // los renglones son paralelos, las orillas de las columnas tambien, y el hueco mas ancho entre columnas es el doblez.
  function libro(L, W, H) {
    const cx = W / 2, cy = H / 2, z = Math.max(W, H) / 2, n = p => [(p[0] - cx) / z, (p[1] - cy) / z], R = L.map(l => ({ a: n(l.a), b: n(l.b), h: l.h / z, ca: l.a[0] < W * .018 || l.a[1] < H * .01, cb: l.b[0] > W * .982 || l.b[1] > H * .99 }));
    const la = mediana(R.map(l => Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]))), ancho = l => Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]), recta3 = (a, b) => { const l = cruz([a[0], a[1], 1], [b[0], b[1], 1]), m = Math.hypot(l[0], l[1]) || 1; return l.map(v => v / m); };
    const F1 = fuga(R.filter(l => ancho(l) > la * .6).map(l => ({ l: recta3(l.a, l.b), w: ancho(l) ** 2 }))), ang = mediana(R.map(l => Math.atan2(l.b[1] - l.a[1], l.b[0] - l.a[0]))), ux = Math.cos(ang), uy = Math.sin(ang), a1 = p => ux * p[0] + uy * p[1], a2 = p => -uy * p[0] + ux * p[1];
    // orillas de columna: renglones seguidos que empiezan (o terminan) parejos
    const bordes = [];
    for (const [k, corte] of [['a', 'ca'], ['b', 'cb']]) {
      const P = R.filter(l => !l[corte]).map(l => ({ p: l[k], h: l.h, s: null })).sort((p, q) => a2(p.p) - a2(q.p));
      for (let i = 0; i < P.length; i++) { let m = null; for (let j = i + 1; j < P.length; j++) { const dy = a2(P[j].p) - a2(P[i].p); if (dy > P[i].h * 9) break; if (dy < P[i].h) continue; const dx = Math.abs(a1(P[j].p) - a1(P[i].p)); if (dx < P[i].h * 1.1 + dy * .35 && (!m || dx + dy < m[0])) m = [dx + dy, j]; } if (m && !P[m[1]].e) { P[i].s = m[1]; P[m[1]].e = true; } }
      for (let i = 0; i < P.length; i++) if (!P[i].e) { const c = []; for (let j = i; j !== null; j = P[j].s) c.push(P[j].p); if (c.length < 6) continue; const r = recta(c.map(p => [a1(p), a2(p)])); if (!r) continue; const y0 = a2(c[0]), y1 = a2(c[c.length - 1]), pt = y => { const x = r[0] + r[1] * y; return [ux * x - uy * y, uy * x + ux * y]; }; bordes.push({ l: recta3(pt(y0), pt(y1)), w: (y1 - y0) ** 2 }); }
    }
    if (bordes.length < 2) return null;
    let F2 = fuga(bordes); const inf = cruz(F1, F2);
    const f1 = cruz(F2, [0, 0, 1]), f2 = cruz(F1, [0, 0, 1]), sg = inf[2] < 0 ? -1 : 1; if (Math.abs(inf[2]) < 1e-6) return null;
    const M = [...f1, ...f2, ...inf].map(v => v * sg); if (ap3(M, ux * .1, uy * .1)[0] < ap3(M, 0, 0)[0]) for (let i = 0; i < 3; i++) M[i] *= -1; if (ap3(M, -uy * .1, ux * .1)[1] < ap3(M, 0, 0)[1]) for (let i = 3; i < 6; i++) M[i] *= -1;
    const Q = R.map(l => { const a = ap3(M, ...l.a), b = ap3(M, ...l.b); return { a, b, ca: l.ca, cb: l.cb }; }).filter(l => l.b[0] > l.a[0] && isFinite(l.a[0] + l.b[1])); if (Q.length < 6) return null;
    // columnas: donde se amontona el texto a lo ancho
    const xs = Q.flatMap(l => [l.a[0], l.b[0]]).sort((a, b) => a - b), x0 = xs[Math.floor(xs.length * .01)], x1 = xs[Math.floor(xs.length * .99)], N = 500, oc = new Float32Array(N), bi = x => Math.max(0, Math.min(N - 1, Math.floor((x - x0) / (x1 - x0) * N)));
    for (const l of L) for (const w of l.ps) { const p = ap3(M, ...n(w.a))[0], q = ap3(M, ...n(w.b))[0]; for (let i = bi(p) + 1; i < bi(q); i++) oc[i]++; } // por palabras: ninguna cruza el margen entre columnas
    const tope = [...oc].sort((a, b) => b - a)[N >> 2], C = []; let ini = -1;
    for (let i = 0; i <= N; i++) { const hay = i < N && oc[i] > tope * .22; if (hay && ini < 0) ini = i; if (!hay && ini >= 0) { if (i - ini > N * .05) C.push([x0 + ini / N * (x1 - x0), x0 + i / N * (x1 - x0)]); ini = -1; } }
    if (!C.length) return null;
    for (const c of C) { // orillas finas de cada columna y si la camara la corto
      const D = Q.filter(l => (l.a[0] + l.b[0]) / 2 > c[0] && (l.a[0] + l.b[0]) / 2 < c[1]), as = D.map(l => l.a[0]).sort((a, b) => a - b), bs = D.map(l => l.b[0]).sort((a, b) => a - b);
      c.n = D.length; c.ca = D.filter(l => l.ca).length > D.length * .15; c.cb = D.filter(l => l.cb).length > D.length * .15; if (D.length > 4) { c[0] = as[Math.floor(as.length * .2)]; c[1] = bs[Math.floor(bs.length * .8)]; }
    }
    const huecos = C.slice(1).map((c, i) => c[0] - C[i][1]), cols = C.filter(c => !c.ca && !c.cb).map(c => c[1] - c[0]), wc = cols.length ? Math.max(...cols) : Math.max(...C.map(c => c[1] - c[0]));
    let k = -1; if (huecos.length) { const o = [...huecos].sort((a, b) => b - a); if (o[0] > wc * .12 && (o.length < 2 || o[0] > o[1] * 1.3)) k = huecos.indexOf(o[0]); }
    let izq, der, doblez = null;
    if (k >= 0) {
      const m = huecos[k] / 2, d = C[k][1] + m, iz = C.slice(0, k + 1), de = C.slice(k + 1), ti = iz[0].ca ? 0 : C[k][1] - iz[0][0], td = de[de.length - 1].cb ? 0 : de[de.length - 1][1] - C[k + 1][0];
      const ng = huecos.filter((_, i) => i !== k), t = Math.max(ti, td) || wc * 2 + (ng.length ? Math.min(...ng) : wc * .06); const w = m + t * 1.085; izq = d - w; der = d + w; doblez = d;
    } else { const m = (C[C.length - 1][1] - C[0][0]) * .06; izq = C[0][0] - m; der = C[C.length - 1][1] + m; }
    const ys = Q.map(l => (l.a[1] + l.b[1]) / 2).sort((a, b) => a - b), y0 = ys[Math.floor(ys.length * .012)], y1 = ys[Math.floor((ys.length - 1) * .988)], al = y1 - y0, arr = y0 - al * .085, aba = y1 + al * .055;
    const V = invertir(M), sal = (x, y) => { const p = ap3(V, x, y); return [p[0] * z + cx, p[1] * z + cy]; };
    return { esquinas: [sal(izq, arr), sal(der, arr), sal(der, aba), sal(izq, aba)], doblez: doblez !== null, columnas: C.length, cortado: C[0].ca || C[C.length - 1].cb, margenes: C.slice(1).map((c, i) => (c[0] + C[i][1]) / 2), ancho: p => ap3(M, ...n(p))[0] };
  }

  // el renglon de una hoja abierta es curvo: se ajusta una parabola a las palabras y se corta en tramos cortos
  function curva(l, i, j) {
    const P = l.ps, a = l.a, u = l.b[0] - a[0], v = l.b[1] - a[1], g = Math.hypot(u, v) || 1, ux = u / g, uy = v / g, xy = p => [(p[0] - a[0]) * ux + (p[1] - a[1]) * uy, -(p[0] - a[0]) * uy + (p[1] - a[1]) * ux];
    let c = [0, 0, 0];
    if (P.length > 3) { const Q = P.map(w => xy([(w.a[0] + w.b[0]) / 2, (w.a[1] + w.b[1]) / 2])), A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], B = [0, 0, 0]; let w = Q.map(() => 1); for (let it = 0; it < 3; it++) { A.forEach(f => f.fill(0)); B.fill(0); Q.forEach(([x, y], k) => { const f = [1, x / g, (x / g) ** 2]; for (let m = 0; m < 3; m++) { B[m] += w[k] * f[m] * y; for (let n = 0; n < 3; n++) A[m][n] += w[k] * f[m] * f[n]; } }); A[2][2] += .02 * Q.length; A[1][1] += 1e-6; c = tres(A.map(f => [...f]), [...B]); w = Q.map(([x, y]) => 1 / (1 + ((y - c[0] - c[1] * x / g - c[2] * (x / g) ** 2) / (l.h * .35)) ** 2)); } }
    const x0 = xy(P[i].a)[0], x1 = xy(P[j].b)[0], n = P.length > 3 ? Math.max(1, Math.min(7, Math.round((x1 - x0) / (l.h * 7)))) : 1, pt = k => { const x = x0 + (x1 - x0) * k / n, t = x / g, y = P.length > 3 ? c[0] + c[1] * t + c[2] * t * t : 0; return [a[0] + ux * x - uy * y, a[1] + uy * x + ux * y]; };
    return Array.from({ length: n }, (_, k) => [pt(k), pt(k + 1)]);
  }
  function tres(A, b) { for (let c = 0; c < 3; c++) for (let f = c + 1; f < 3; f++) { const q = A[f][c] / (A[c][c] || 1e-9); for (let k = c; k < 3; k++) A[f][k] -= q * A[c][k]; b[f] -= q * b[c]; } for (let c = 2; c >= 0; c--) { for (let k = c + 1; k < 3; k++) b[c] -= A[c][k] * b[k]; b[c] /= A[c][c] || 1e-9; } return b; }

  // lineas: [{ p: [[x, y], ...], h, }] con p = [{ t, a: [x, y] orilla izquierda, b: [x, y] orilla derecha, h: media altura }]
  // Lo que dice de verdad la hoja en cada versiculo (otra version de la Biblia cambia palabras). Solo vale si el
  // versiculo se leyo completo y limpio; si no, no se entrega y la app usa su propio texto.
  function propias(trozos, cols, ang, recto, W0, H0, numero, conoce, palabra) { // recto(p) = lugar a lo ancho con la hoja vista de frente
    const o = {}, G = new Map(), ux = Math.cos(ang), uy = Math.sin(ang), X = p => ux * p[0] + uy * p[1], Y = p => -uy * p[0] + ux * p[1], med = l => (Y(l.a) + Y(l.b)) / 2;
    for (const t of trozos.sort((a, b) => a.orden - b.orden)) { if (!G.has(t.g)) G.set(t.g, []); G.get(t.g).push(t); }
    const TODOS = cols.flat(), aire = mediana(TODOS.flatMap(l => l.ps.slice(1).map((w, i) => Math.hypot(w.a[0] - l.ps[i].b[0], w.a[1] - l.ps[i].b[1]) / l.h)).concat(.8)), salto = 2.1 * Math.max(.6, aire); // espacio de costumbre entre palabras
    const PASO = []; for (const c of cols) for (let i = 1; i < c.length; i++) { const d = med(c[i]) - med(c[i - 1]); if (d > c[i].h) PASO.push(d / c[i].h); } const renglon = PASO.length ? mediana(PASO) : 3;
    // cuanto le falta a un renglon para llegar a las orillas de su columna, en alturas de letra, segun sus vecinos
    for (const l of new Set(trozos.map(t => t.l).concat(TODOS))) { l.ra = recto(l.a); l.rb = recto(l.b); l.u = (l.rb - l.ra) / Math.max(1e-9, X(l.b) - X(l.a)) * l.h; }
    const alBorde = (p, h) => p[0] < h * 3 || p[0] > W0 - h * 3 || p[1] < h * 2 || p[1] > H0 - h * 2; // la camara pudo cortar la columna
    const orillas = l => {
      const V = TODOS.filter(m => m !== l && Math.abs(med(m) - med(l)) < l.h * renglon * 5.6 && Math.min(m.rb, l.rb) - Math.max(m.ra, l.ra) > .4 * Math.min(m.rb - m.ra, l.rb - l.ra)); if (V.length < 3) return null;
      // la hoja curva corre la orilla de un renglon a otro: se mide contra la recta que siguen los vecinos
      const y0 = med(l), k = V.length > 5 ? 1 : 0, lejos = 99, lado = (c, r, sg) => { if (alBorde(l[c], l.h)) return lejos; const f = V.length > 4 ? recta(V.map(m => [m[r], med(m) - y0])) : null, b = f ? Math.max(-.25, Math.min(.25, f[1] / l.u * l.h)) * l.u / l.h : 0; const D = V.map(m => [sg * (m[r] - b * (med(m) - y0)), m]).sort((p, q) => q[0] - p[0]); return alBorde(D[0][1][c], l.h) ? lejos : (D[k][0] - sg * l[r]) / l.u; };
      return [lado('a', 'ra', -1), lado('b', 'rb', 1)];
    };
    // palabras de cada versiculo, en orden de lectura; num = traia pegado un numero de versiculo
    const V = new Map(); for (const [g, D] of G) { const W = []; for (const { ps, l } of D) ps.forEach((w, i) => { const t0 = w.t.replace(/[*†‡§¶|_~^°ºª\[\]{}<>]/g, ''), m = t0.match(/^\W?(\d{1,3})(?!\d)[.)]?\s*/), t = (m ? t0.slice(m[0].length) : t0).replace(/\d+/g, ''), n = normal(t); if (!n && !m) return; W.push({ t, n, a: w.a, b: w.b, l, num: m ? +m[1] : 0, nota: /^[b-df-npq-tv-xz]$/.test(n) }); }); V.set(g, W); }
    const alinear = (W, P) => {
      const n = W.length, m = P.length, S = Array.from({ length: n + 1 }, () => new Float32Array(m + 1)), igual = (i, j) => { const q = parecido(W[i].n, P[j], 0); return q > .7 ? q : 0; }; for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) S[i][j] = Math.max(S[i - 1][j], S[i][j - 1], S[i - 1][j - 1] + igual(i - 1, j - 1));
      let i = n, j = m; const par = new Array(n).fill(-1); while (i && j) { const q = igual(i - 1, j - 1); if (q && Math.abs(S[i][j] - S[i - 1][j - 1] - q) < 1e-4) par[--i] = --j; else if (S[i - 1][j] >= S[i][j - 1]) i--; else j--; } return par;
    };
    const textoDe = g => ref.filter(r => r.g === g).map(r => r.n);
    // si el numero no se leyo, las primeras palabras del versiculo quedaron al final del anterior: se regresan despues del punto
    for (const [g, W] of V) {
      const S = V.get(g + 1); if (!S || !S.length || S[0].num === numero(g + 1)) continue; let k = W.findIndex((w, i) => i && w.num === numero(g + 1) && i > W.length - 9);
      if (k < 0) { const par = alinear(W, textoDe(g)); let q = W.length - 1; while (q > 0 && par[q] < 0) q--; for (let i = W.length - 2; i >= q && i > W.length - 8; i--) if (/[.;:?!]["”»)]*$/.test(W[i].t)) { k = i + 1; break; } }
      if (k > 0) S.unshift(...W.splice(k));
    }
    for (const [g, W1] of V) {
      const P = textoDe(g), W0 = W1.filter(w => w.n && !w.nota); let conNumero = !!W1.length && W1[0].num === numero(g); if (W0.length < 3 || !P.length || W1.some((w, i) => i && w.num && w.num !== numero(g))) continue;
      // palabras partidas por el guion del renglon
      const W = []; for (const w of W0) { const u = W[W.length - 1]; if (u && u.l !== w.l) { const g2 = /.[-‐‑¬]$/.test(u.t), t = u.t.replace(/[-‐‑¬]$/, '') + w.t; if (g2 || (conoce(normal(t)) && !(conoce(w.n) && conoce(u.n)))) { u.t = t; u.n = normal(t); u.fin = w; continue; } } W.push({ ...w }); }
      if (/.[-‐‑¬]$/.test(W[W.length - 1].t)) continue; let par = alinear(W, P), puestas = 0, falta = false; const R = [];
      // un hueco entre dos palabras: solo se llena si la app sabe que va ahi algo de ese mismo tamaño
      for (let k = 0; k < W.length && !falta; k++) {
        const w = W[k], u = W[k - 1]; if (u) {
          const p = u.fin || u, h = w.l.h, letra = Math.max(.6, Math.min(1.6, (X(w.l.b) - X(w.l.a)) / h / Math.max(8, w.l.ps.reduce((t, q) => t + q.t.length + 1, 0)))); let hueco = 0, corto = false; // corto = el renglon termina antes porque la palabra que sigue no cupo
          if (p.l === w.l || (Math.abs(Y(p.b) - Y(w.a)) < h && X(w.a) > X(p.a))) { hueco = (X(w.a) - X(p.b)) / h; if (hueco <= salto) hueco = 0; else hueco -= Math.max(.6, aire); }
          else { const O = orillas(p.l), Q = orillas(w.l), d = med(w.l) - med(p.l), fp = p.l.ps[p.l.ps.length - 1], iw = w.l.ps[0]; if (!O || !Q || d > h * renglon * 1.6) { falta = true; break; } const der = O[1] + (X(fp.b) - X(p.b)) / h, izq = Q[0] + (X(w.a) - X(iw.a)) / h; corto = izq <= salto; hueco = (der > salto ? der : 0) + (izq > salto && !w.num ? izq : 0); if (hueco > 40) { falta = true; break; } }
          if (hueco) { const a = par[k - 1], z = par[k], N = z - a - 1; if (a >= 0 && !N && corto && hueco <= (w.t.length + 1.5) * letra + 1) { R.push({ ...w, k }); continue; } if (a < 0 || z < 0 || N < 1 || N > 3) { falta = true; break; } const T = []; for (let q = a + 1; q < z; q++) T.push(palabra(g, q)); const mide = (T.join(' ').length + 1) * letra; if (Math.abs(mide - hueco) > 1.6 + mide * .25) { falta = true; break; } for (const t of T) { R.push({ t, n: normal(t), a: p.b, b: p.b, p: 1 }); puestas++; } }
        }
        R.push({ ...w, k });
      }
      if (falta || puestas > Math.max(1, W.length * .12)) continue; if (puestas) par = alinear(R, P);
      const n = R.length, m = P.length, bien = par.filter(x => x >= 0).length, p0 = par.find(x => x >= 0), p1 = Math.max(...par); if (p0 === undefined || n < m * .62 || n > m * 1.5 || bien < Math.max(3, n * .45)) continue;
      const S = V.get(g + 1), u = W[W.length - 1].fin || W[W.length - 1], s = S && S[0], junto = s && s.num === numero(g + 1) && (s.l === u.l ? X(s.a) - X(u.b) < u.l.h * salto * 1.6 : med(s.l) - med(u.l) > 0 && med(s.l) - med(u.l) < u.l.h * renglon * 1.5); // despues del final sigue el otro versiculo, sin renglones brincados
      const empieza = (p0 === 0 && par[0] === 0) || (conNumero && p0 <= 5), acaba = (p1 === m - 1 && par[n - 1] === p1) || (/[.;:,?!»”"]$/.test(R[n - 1].t) && m - 1 - p1 <= 6 && junto); if (!empieza || !acaba) continue;
      // letras mal leidas: si no existe en la Biblia y se parece mucho a la que va ahi, es esa
      let raras = 0; R.forEach((w, k) => { if (conoce(w.n)) return; const q = par[k] >= 0 ? palabra(g, par[k]) : ''; if (q) w.t = (w.t.match(/^[¿¡«“"(]*/) || [''])[0] + (/^[¿¡«“"(]*[A-ZÁÉÍÓÚÑ]/.test(w.t) ? q[0].toUpperCase() + q.slice(1) : q) + (w.t.match(/[,.;:?!»”")]*$/) || [''])[0]; else raras += w.n.length < 4 || /\p{L}[^\p{L}]+\p{L}/u.test(w.t) ? 99 : 1; });
      if (raras > n * .06) continue; const voz = []; let t = ''; R.forEach((w, k) => { t += (k ? ' ' : '') + w.t; if (!w.p) voz.push([k, w.a, w.b]); }); t = t.replace(/\s+([,.;:?!])/g, '$1');
      o[g] = { t: t[0].toUpperCase() + t.slice(1), nota: 1 - raras / n + .2 * bien / n - .5 * puestas / n, voz };
    }
    return o;
  }

  function analizar(lineas, W, H, numero, conoce = () => true, palabra = () => '') { // numero(g) = numero impreso de ese versiculo; conoce(palabra) = si existe en la Biblia; palabra(g, k) = la k de ese versiculo
    const L = lineas.map(l => ({ ps: l.map(w => ({ ...w, n: normal(w.t), num: (w.t.match(/^\W?(\d{1,2})(?!\d)/) || [])[1] })) })).filter(l => l.ps.length);
    // cortar en el margen los renglones que el lector junto de dos columnas
    { const G = L.filter(l => l.ps.length > 2).map(l => ({ ps: l.ps, a: l.ps[0].a, b: l.ps[l.ps.length - 1].b, h: mediana(l.ps.map(w => w.h)) })); let m = null; if (G.length > 9) { const g = mediana(G.map(l => Math.atan2(l.b[1] - l.a[1], l.b[0] - l.a[0]))); m = libro(G.filter(l => Math.abs(Math.atan2(l.b[1] - l.a[1], l.b[0] - l.a[0]) - g) < .35), W, H); }
      if (m) for (let q = L.length - 1; q >= 0; q--) { const P = L[q].ps, u = P.map(w => (m.ancho(w.a) + m.ancho(w.b)) / 2), c = []; let i0 = 0; for (let i = 1; i < P.length; i++) if (m.margenes.some(x => u[i - 1] < x && u[i] > x)) { c.push(P.slice(i0, i)); i0 = i; } if (i0) { c.push(P.slice(i0)); L.splice(q, 1, ...c.map(ps => ({ ps }))); } } }
    for (let q = 0; q < L.length; q++) {
      const l = L[q]; l.a = l.ps[0].a; l.b = l.ps[l.ps.length - 1].b; l.h = mediana(l.ps.map(w => w.h)); l.con = l.ps.map((w, i) => ({ n: w.n, i })).filter(w => w.n); l.r = l.con.length > 1 ? ubicar(l.con) : null; 
      if (!l.r) continue;
      // coincidencias sueltas de palabras comunes ("y", "de") no cuentan: solo el tramo donde de verdad casi todo coincide
      { const si = new Set(l.r.pares.map(p => p[0])); let s = 0, i0 = 0, m = [-1, 0, 0]; for (let i = 0; i < l.con.length; i++) { if (s <= 0) { s = 0; i0 = i; } s += si.has(i) ? 1 : -.75; if (s > m[0]) m = [s, i0, i]; } l.r.pares = l.r.pares.filter(p => p[0] >= m[1] && p[0] <= m[2]); if (l.r.pares.length < 2) { l.r = null; continue; } }
      // lo que quedo fuera por las orillas es de otra columna que el lector junto: se separa y se busca aparte
      const p = l.con[l.r.pares[0][0]].i, u = l.con[l.r.pares[l.r.pares.length - 1][0]].i, cola = l.ps.slice(u + 1), cabeza = l.ps.slice(0, p);
      const hueco = (x, y) => Math.hypot(y.a[0] - x.b[0], y.a[1] - x.b[1]) > l.h * 1.7, sobraA = cabeza.filter(w => w.n.length > 1).length > 2 || (cabeza.length > 1 && hueco(l.ps[p - 1], l.ps[p])), sobraZ = cola.filter(w => w.n.length > 1).length > 2 || (cola.length > 1 && hueco(l.ps[u], l.ps[u + 1]));
      if (sobraA) L.push({ ps: cabeza }); if (sobraZ) L.push({ ps: cola });
      if (sobraA || sobraZ) { const i0 = sobraA ? p : 0; l.ps = l.ps.slice(i0, sobraZ ? u + 1 : undefined); l.con = l.con.filter(w => w.i >= i0 && w.i < i0 + l.ps.length); const c0 = l.r.pares[0][0]; if (sobraA) l.r.pares = l.r.pares.map(([i, k]) => [i - c0, k]); l.con.forEach(w => { w.i -= i0; }); l.a = l.ps[0].a; l.b = l.ps[l.ps.length - 1].b; }
      l.ini = l.r.pares[0][1]; l.fin = l.r.pares[l.r.pares.length - 1][1];
    }
    let B = L.filter(l => l.r).sort((a, b) => a.ini - b.ini); if (B.length < 5) return null;
    // la pagina es un tramo seguido del texto: quedarse con el grupo mas grande
    const grupos = [[B[0]]]; for (let i = 1; i < B.length; i++) { const g = grupos[grupos.length - 1]; if (B[i].ini - g[g.length - 1].fin > 110) grupos.push([B[i]]); else g.push(B[i]); }
    B = grupos.sort((a, b) => b.reduce((s, l) => s + l.r.pares.length, 0) - a.reduce((s, l) => s + l.r.pares.length, 0))[0]; if (B.length < 5) return null;
    // un renglon suelto en la punta, separado del resto, suele ser una frase repetida en otro lado
    const suelto = (l, m, d) => d > 9 && l.r.pares.length < 7 && d > l.r.pares.length * 1.6;
    while (B.length > 6 && suelto(B[0], B[1], B[1].ini - B[0].fin)) B.shift(); while (B.length > 6 && suelto(B[B.length - 1], B[B.length - 2], B[B.length - 1].ini - B[B.length - 2].fin)) B.pop();
    // renglones dificiles: los de arriba y abajo en su misma columna dicen por donde va el texto
    { const g = mediana(B.map(l => Math.atan2(l.b[1] - l.a[1], l.b[0] - l.a[0]))), c = Math.cos(g), d = Math.sin(g), X = p => c * p[0] + d * p[1], Y = p => -d * p[0] + c * p[1], med = l => (Y(l.a) + Y(l.b)) / 2;
      const junto = (l, m) => { const i = Math.max(X(l.a), X(m.a)), f = Math.min(X(l.b), X(m.b)); return f - i > .5 * Math.min(X(l.b) - X(l.a), X(m.b) - X(m.a)); };
      for (let paso = 0; paso < 3; paso++) for (const l of L) {
        if (l.r || !l.con || l.con.length < 2) continue; let p = null, s = null; const y = med(l);
        for (const m of B) { if (m === l || !junto(l, m)) continue; const e = med(m) - y; if (e < 0 && e > -l.h * 18 && (!p || e > p[0])) p = [e, m]; if (e > 0 && e < l.h * 18 && (!s || e < s[0])) s = [e, m]; }
        if (!p || !s || s[1].ini <= p[1].fin || s[1].ini - p[1].fin > 45) continue; const de = p[1].fin + 1, a = s[1].ini, x = ubicar(l.con, [Math.max(0, de - 1), Math.min(ref.length, a + 1)]);
        if (x) l.r = x; else if (paso === 2) { const t = -p[0] / (s[0] - p[0]), n = l.con.length, k0 = Math.round(de + (a - de) * Math.max(0, t - .5 * n / Math.max(n, a - de))); l.r = { nota: 0, pares: l.con.map((_, i) => [i, Math.min(a - 1, k0 + i)]).filter(([, k]) => k >= de) }; if (!l.r.pares.length) { l.r = null; continue; } }
        if (l.r) { l.ini = l.r.pares[0][1]; l.fin = l.r.pares[l.r.pares.length - 1][1]; l.adivinado = !x; B.push(l); }
      }
      B.sort((a, b) => a.ini - b.ini); }
    // columnas: al seguir la lectura, cuando un renglon salta hacia arriba empezo otra
    const ang = mediana(B.map(l => Math.atan2(l.b[1] - l.a[1], l.b[0] - l.a[0]))), sx = -Math.sin(ang), sy = Math.cos(ang), alto = p => sx * p[0] + sy * p[1], hm = mediana(B.map(l => l.h));
    const cols = [[]]; for (const l of B) { const c = cols[cols.length - 1], u = c[c.length - 1]; if (u && alto(l.a) < alto(u.a) - hm * 7) cols.push([l]); else c.push(l); }
    const trozos = [], versos = {}, poner = (g, a, b, h) => { if (Math.hypot(b[0] - a[0], b[1] - a[1]) > h * .3) (versos[g] = versos[g] || []).push({ a, b, h }); };
    for (const l of B) { // partir el renglon donde cambia el versiculo
      const v = new Array(l.ps.length).fill(null); for (const [i, k] of l.r.pares) v[l.con[i].i] = k;
      let act = null, desde = 0; const pieza = (i, j) => { if (act && j >= i) trozos.push({ g: act.g, orden: l.ini + desde / 1000, ps: l.ps.slice(i, j + 1), l }); if (act && j >= i) for (const [a, b] of curva(l, i, j)) poner(act.g, a, b, l.h); };
      for (let i = 0; i < v.length; i++) {
        if (v[i] === null) continue; const r = ref[v[i]];
        if (!act) { act = r; continue; }
        if (r.g <= act.g) continue; // no se retrocede dentro de un renglon
        let k = i; while (k > desde + 1 && v[k - 1] === null && !(l.ps[k].num && +l.ps[k].num === numero(r.g))) k--; if (!(l.ps[k].num && +l.ps[k].num === numero(r.g))) { k = i; if (l.ps[i - 1].num && !l.ps[i - 1].n) k = i - 1; }
        pieza(desde, k - 1); desde = k; act = r;
      }
      pieza(desde, v.length - 1);
    }
    // renglones que no se pudieron leer pero quedan entre dos del mismo versiculo
    for (const c of cols) for (let i = 1; i < c.length; i++) {
      const p = c[i - 1], s = c[i], rp = ref[p.fin], rs = ref[s.ini]; if (rp.g !== rs.g) continue;
      for (const l of L) if (!l.r && alto(l.a) > alto(p.a) + p.h && alto(l.a) < alto(s.a) - s.h && Math.abs(l.a[0] - (p.a[0] + s.a[0]) / 2) < hm * 12) { trozos.push({ g: rp.g, orden: p.fin + .5 + alto(l.a) * 1e-5, ps: l.ps, l }); for (const [a, b] of curva(l, 0, l.ps.length - 1)) poner(rp.g, a, b, l.h); }
    }
    { const S = Object.values(versos).flat(), T = B.filter(l => l.ps.length > 2), f = T.length > 7 ? recta(T.map(l => [l.h, (l.a[1] + l.b[1]) / 2])) : null, m = mediana(B.map(l => l.h)); for (const x of S) x.h = f ? Math.max(m * .55, Math.min(m * 1.7, f[0] + f[1] * (x.a[1] + x.b[1]) / 2)) : m; }
    const n = Object.keys(versos).map(Number).sort((a, b) => a - b), buenas = L.filter(l => l.ps.length > 2 && Math.abs(Math.atan2(l.b[1] - l.a[1], l.b[0] - l.a[0]) - ang) < .35);
    const lib = libro(buenas, W, H); if (!lib) return null; const propio = propias(trozos, cols, ang, lib.ancho, W, H, numero, conoce, palabra);
    // cada palabra reconocida, con su lugar en el texto: sirve para volver a ubicar esta misma hoja
    const anclas = B.filter(l => !l.adivinado).flatMap(l => l.r.pares.map(([i, k]) => { const w = l.ps[l.con[i].i]; return [ref[k].g * 512 + ref[k].k, (w.a[0] + w.b[0]) / 2, (w.a[1] + w.b[1]) / 2]; }));
    const a = ref[B[0].ini], z = ref[B[B.length - 1].fin];
    // palabras que se pudieron ligar: [cual es dentro del versiculo, orilla izquierda, orilla derecha]
    const voz = {}; for (const l of B) if (!l.adivinado) for (const [i, k] of l.r.pares) { const w = l.ps[l.con[i].i], q = ref[k]; (voz[q.g] = voz[q.g] || []).push([q.k, w.a, w.b]); }
    let antes = 0; while (B[0].ini - antes > 0 && ref[B[0].ini - antes - 1].g === a.g) antes++; // la hoja puede empezar a medio versiculo
    return { versos, visibles: n, esquinas: lib.esquinas, doblez: lib.doblez, cortado: lib.cortado, columnas: lib.columnas, anclas, renglones: B.length, leidos: L.length, desde: a.g, hasta: z.g, partido: antes > 4, voz, propio };
  }
  raiz.Lector = { analizar, usar, normal, homografia, ap };
  if (typeof module !== 'undefined') module.exports = raiz.Lector;
})(typeof window !== 'undefined' ? window : globalThis);
