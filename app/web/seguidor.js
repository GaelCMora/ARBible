// Sigue una hoja impresa en el video: compara cada cuadro con la primera foto de esa misma hoja.
// Siempre se mide contra la primera foto (no contra el cuadro anterior), por eso no se va corriendo con el tiempo.
// Todo en grises y en chico; sin dependencias. Las matrices H van de la primera foto al cuadro actual.
(function (raizGlobal) {
  'use strict';
  const NIVELES = 4, R = 4, N = (2 * R + 1) ** 2;
  const ap = (H, x, y) => { const w = H[6] * x + H[7] * y + 1; return [(H[0] * x + H[1] * y + H[2]) / w, (H[3] * x + H[4] * y + H[5]) / w]; };

  function piramide(g, w, h) {
    const p = [{ g, w, h }];
    for (let n = 1; n < NIVELES; n++) {
      const a = p[n - 1], W = a.w >> 1, H = a.h >> 1, o = new Float32Array(W * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = 2 * y * a.w + 2 * x; o[y * W + x] = (a.g[i] + a.g[i + 1] + a.g[i + a.w] + a.g[i + a.w + 1]) / 4; }
      p.push({ g: o, w: W, h: H });
    }
    return p;
  }
  function muestra(im, x, y) {
    if (x < 0 || y < 0 || x >= im.w - 1 || y >= im.h - 1) return -1;
    const i = x | 0, j = y | 0, a = x - i, b = y - j, k = j * im.w + i, g = im.g;
    return (g[k] * (1 - a) + g[k + 1] * a) * (1 - b) + (g[k + im.w] * (1 - a) + g[k + im.w + 1] * a) * b;
  }
  function resolver(A, b, n) { // eliminacion con pivote
    for (let c = 0; c < n; c++) {
      let m = c; for (let f = c + 1; f < n; f++) if (Math.abs(A[f][c]) > Math.abs(A[m][c])) m = f;
      if (Math.abs(A[m][c]) < 1e-12) return null;
      [A[c], A[m]] = [A[m], A[c]]; [b[c], b[m]] = [b[m], b[c]];
      for (let f = c + 1; f < n; f++) { const q = A[f][c] / A[c][c]; if (q) { for (let k = c; k < n; k++) A[f][k] -= q * A[c][k]; b[f] -= q * b[c]; } }
    }
    for (let c = n - 1; c >= 0; c--) { for (let k = c + 1; k < n; k++) b[c] -= A[c][k] * b[k]; b[c] /= A[c][c]; }
    return b;
  }
  const por = (A, B) => { const o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o.push(A[3 * i] * B[j] + A[3 * i + 1] * B[3 + j] + A[3 * i + 2] * B[6 + j]); return o.map(v => v / o[8]); };

  // homografia (8) o afin (6) que lleva a[] a b[], ignorando los puntos que no cuadran
  function ajustar(m, afin, tol) {
    const n = afin ? 6 : 8; if (m.length < n) return null;
    let cx = 0, cy = 0; for (const p of m) { cx += p[0]; cy += p[1]; } cx /= m.length; cy /= m.length;
    let e = 0; for (const p of m) e += Math.hypot(p[0] - cx, p[1] - cy); e = e / m.length || 1;
    const M = [1 / e, 0, -cx / e, 0, 1 / e, -cy / e, 0, 0, 1], I = [e, 0, cx, 0, e, cy, 0, 0, 1];
    let w = m.map(() => 1), H = null, res = [];
    for (let it = 0; it < 6; it++) {
      const A = Array.from({ length: n }, () => new Float64Array(n)), b = new Float64Array(n);
      m.forEach((p, i) => {
        if (!w[i]) return;
        const x = (p[0] - cx) / e, y = (p[1] - cy) / e, u = (p[2] - cx) / e, v = (p[3] - cy) / e;
        for (const [f, r] of [[[x, y, 1, 0, 0, 0, -u * x, -u * y], u], [[0, 0, 0, x, y, 1, -v * x, -v * y], v]])
          for (let j = 0; j < n; j++) { b[j] += w[i] * f[j] * r; for (let k = 0; k < n; k++) A[j][k] += w[i] * f[j] * f[k]; }
      });
      for (let j = 0; j < n; j++) A[j][j] += 1e-9;
      const s = resolver(A.map(f => Array.from(f)), Array.from(b), n); if (!s) return null;
      H = por(I, por([s[0], s[1], s[2], s[3], s[4], s[5], n > 6 ? s[6] : 0, n > 6 ? s[7] : 0, 1], M));
      res = m.map(p => { const q = ap(H, p[0], p[1]); return Math.hypot(q[0] - p[2], q[1] - p[3]); });
      const med = [...res].sort((a, b2) => a - b2)[res.length >> 1], c = Math.max(tol, 3 * med);
      w = res.map(r => r < c ? (1 - (r / c) ** 2) ** 2 : 0);
    }
    return { H, res };
  }

  class Seguidor {
    constructor() { this.listo = false; this.H = null; this.calidad = 0; }

    // g = Float32Array de grises de w x h; esquinas = [arriba izq, arriba der, abajo der, abajo izq] del libro
    fijar(g, w, h, esquinas) {
      this.w = w; this.h = h; this.K = piramide(g, w, h); this.q = esquinas; this.puntos = [];
      const cen = esquinas.reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4], [0, 0]);
      const poli = esquinas.map(p => [cen[0] + (p[0] - cen[0]) * 1.04, cen[1] + (p[1] - cen[1]) * 1.04]);
      const dentro = (x, y) => poli.every((p, i) => { const s = poli[(i + 1) % 4]; return (s[0] - p[0]) * (y - p[1]) - (s[1] - p[1]) * (x - p[0]) >= 0; });
      const xs = poli.map(p => p[0]), ys = poli.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      for (let n = 0; n < NIVELES; n++) {
        const im = this.K[n], f = 2 ** n, lista = [], cel = [14, 13, 10, 7][n], sx = (x1 - x0) / cel, sy = (y1 - y0) / cel;
        for (let i = 0; i < cel; i++) for (let j = 0; j < cel; j++) { // el mejor punto de cada casilla, para cubrir toda la hoja
          let mejor = null;
          const X0 = (x0 + i * sx) / f, Y0 = (y0 + j * sy) / f, px = Math.max(1, sx / f / 6), py = Math.max(1, sy / f / 6);
          for (let x = X0; x < X0 + sx / f; x += px) for (let y = Y0; y < Y0 + sy / f; y += py) {
            const X = Math.round(x), Y = Math.round(y);
            if (X < R + 1 || Y < R + 1 || X >= im.w - R - 2 || Y >= im.h - R - 2 || !dentro(X * f, Y * f)) continue;
            let a = 0, b = 0, c = 0;
            for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const k = (Y + dy) * im.w + X + dx, gx = im.g[k + 1] - im.g[k - 1], gy = im.g[k + im.w] - im.g[k - im.w]; a += gx * gx; b += gx * gy; c += gy * gy; }
            const l = (a + c) / 2 - Math.sqrt(((a - c) / 2) ** 2 + b * b);
            if (!mejor || l > mejor[0]) mejor = [l, X, Y];
          }
          if (mejor && mejor[0] > 60) { const p = this.plantilla(im, mejor[1], mejor[2]); if (p) lista.push(p); }
        }
        this.puntos.push(lista);
      }
      // miniatura del libro con algo de mesa alrededor, para volver a encontrarlo
      const im = this.K[NIVELES - 1], f = 2 ** (NIVELES - 1); this.mini = [];
      for (let j = 0; j < 13; j++) for (let i = 0; i < 15; i++) {
        const u = -.1 + 1.2 * i / 14, v = -.1 + 1.2 * j / 12, q = esquinas;
        const x = ((q[0][0] * (1 - u) + q[1][0] * u) * (1 - v) + (q[3][0] * (1 - u) + q[2][0] * u) * v) / f, y = ((q[0][1] * (1 - u) + q[1][1] * u) * (1 - v) + (q[3][1] * (1 - u) + q[2][1] * u) * v) / f, t = muestra(im, x, y);
        if (t >= 0) this.mini.push([x - cen[0] / f, y - cen[1] / f, t]);
      }
      const m = this.mini.reduce((a, p) => a + p[2], 0) / this.mini.length; let s = 0; for (const p of this.mini) { p[2] -= m; s += p[2] ** 2; } this.miniN = Math.sqrt(s); this.cen = cen;
      this.H = [1, 0, 0, 0, 1, 0, 0, 0, 1]; this.listo = this.puntos[0].length > 20; this.calidad = 1;
      return this.listo;
    }
    plantilla(im, X, Y) {
      const T = new Float32Array(N), gx = new Float32Array(N), gy = new Float32Array(N); let m = 0, mx = 0, my = 0, k = 0;
      for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++, k++) {
        const i = (Y + dy) * im.w + X + dx; T[k] = im.g[i]; gx[k] = (im.g[i + 1] - im.g[i - 1]) / 2; gy[k] = (im.g[i + im.w] - im.g[i - im.w]) / 2; m += T[k]; mx += gx[k]; my += gy[k];
      }
      m /= N; mx /= N; my /= N; let s = 0, a = 0, b = 0, c = 0;
      for (k = 0; k < N; k++) { T[k] -= m; gx[k] -= mx; gy[k] -= my; s += T[k] * T[k]; a += gx[k] * gx[k]; b += gx[k] * gy[k]; c += gy[k] * gy[k]; }
      const det = a * c - b * b; if (det < 1 || s < 50) return null;
      return { x: X, y: Y, T, gx, gy, s: Math.sqrt(s), i: [c / det, -b / det, a / det] };
    }
    // mueve cada puntito hasta que se parezca a la foto; regresa parejas [x, y, x', y', parecido]
    buscar(im, H, lista) {
      const I = new Float32Array(N), out = []; let visibles = 0;
      for (const p of lista) {
        let dx = 0, dy = 0, ncc = -1, fuera = false;
        const w = H[6] * p.x + H[7] * p.y + 1, c0 = ap(H, p.x, p.y);
        const a = (H[0] - H[6] * c0[0]) / w, b = (H[1] - H[7] * c0[0]) / w, c = (H[3] - H[6] * c0[1]) / w, d = (H[4] - H[7] * c0[1]) / w;
        for (let it = 0; it < 9; it++) {
          const X = c0[0] + a * dx + b * dy, Y = c0[1] + c * dx + d * dy; let m = 0, k = 0;
          for (let v = -R; v <= R && !fuera; v++) for (let u = -R; u <= R; u++, k++) { const g = muestra(im, X + a * u + b * v, Y + c * u + d * v); if (g < 0) { fuera = true; break; } I[k] = g; m += g; }
          if (fuera) break;
          m /= N; let s = 0, t = 0; for (k = 0; k < N; k++) { I[k] -= m; s += I[k] * I[k]; t += I[k] * p.T[k]; }
          s = Math.sqrt(s) || 1; ncc = t / (s * p.s); const g = p.s / s; let ex = 0, ey = 0;
          for (k = 0; k < N; k++) { const e = I[k] * g - p.T[k]; ex += p.gx[k] * e; ey += p.gy[k] * e; }
          const mx = p.i[0] * ex + p.i[1] * ey, my = p.i[1] * ex + p.i[2] * ey; dx -= Math.max(-2, Math.min(2, mx)); dy -= Math.max(-2, Math.min(2, my));
          if (Math.abs(mx) + Math.abs(my) < .03) break;
        }
        if (fuera) continue;
        visibles++;
        if (ncc > .62 && Math.hypot(dx, dy) < 7) out.push([p.x, p.y, c0[0] + a * dx + b * dy, c0[1] + c * dx + d * dy, ncc]);
      }
      return { out, visibles };
    }
    afinar(P, H, desde, repetir) {
      if (repetir) for (let i = 0; i < 3; i++) { // acercarse por pasos en la imagen mas chica
        const f = 8, L = [H[0], H[1], H[2] / f, H[3], H[4], H[5] / f, H[6] * f, H[7] * f, 1], { out } = this.buscar(P[3], L, this.puntos[3]); if (out.length < 6) break;
        const a = ajustar(out.map(p => [...ap(L, p[0], p[1]), p[2], p[3]]), true, 1.2); if (!a) break; const q = por(a.H, L); H = [q[0], q[1], q[2] * f, q[3], q[4], q[5] * f, q[6] / f, q[7] / f, 1];
      }
      let cal = 0;
      for (let n = desde; n >= 0; n--) {
        const f = 2 ** n, L = [H[0], H[1], H[2] / f, H[3], H[4], H[5] / f, H[6] * f, H[7] * f, 1], { out, visibles } = this.buscar(P[n], L, this.puntos[n]);
        const min = n > 1 ? 7 : 14; if (visibles < min || out.length < min) { if (n > 1) continue; return null; }
        let r;
        if (n > 1) { // de lejos solo corregimos con un ajuste simple, sobre lo que ya sabiamos
          const m = out.map(p => [...ap(L, p[0], p[1]), p[2], p[3]]); r = ajustar(m, true, .8); if (!r) continue; r.H = por(r.H, L);
        } else r = ajustar(out, false, .8);
        if (!r) return null;
        const q = r.H; H = [q[0], q[1], q[2] * f, q[3], q[4], q[5] * f, q[6] / f, q[7] / f, 1];
        cal = r.res.filter(e => e < 1.8).length / visibles;
        if (n === 0 && visibles < 24) return null;
      }
      return { H, cal };
    }
    sano(H) { // la hoja debe seguir siendo un cuadrilatero de tamaño razonable y sin voltearse
      const c = this.q.map(p => ap(H, p[0], p[1])), area = q => q.reduce((a, p, i) => { const s = q[(i + 1) % 4]; return a + p[0] * s[1] - s[0] * p[1]; }, 0) / 2, r = area(c) / area(this.q);
      return r > .12 && r < 9 && c.every((p, i) => { const s = c[(i + 1) % 4], t = c[(i + 2) % 4]; return (s[0] - p[0]) * (t[1] - s[1]) - (s[1] - p[1]) * (t[0] - s[0]) > 0; });
    }
    // busca el libro en todo el cuadro, en miniatura, con varios giros y tamaños
    encontrar(P, giros = [-48, -40, -32, -24, -16, -8, 0, 8, 16, 24, 32, 40, 48]) {
      const im = P[NIVELES - 1], f = 2 ** (NIVELES - 1), mejores = [];
      for (const gr of giros) for (const e of [.6, .72, .85, 1, 1.17, 1.36, 1.6]) {
        const C = Math.cos(gr * Math.PI / 180) * e, S = Math.sin(gr * Math.PI / 180) * e, pts = this.mini.map(p => [C * p[0] - S * p[1], S * p[0] + C * p[1], p[2]]);
        let top = null;
        for (let y = 1; y < im.h; y += 3) for (let x = 1; x < im.w; x += 3) {
          let n = 0, si = 0, sii = 0, sit = 0;
          for (let k = 0; k < pts.length; k += 2) { const X = Math.round(x + pts[k][0]), Y = Math.round(y + pts[k][1]); if (X < 0 || Y < 0 || X >= im.w || Y >= im.h) continue; const v = im.g[Y * im.w + X]; n++; si += v; sii += v * v; sit += v * pts[k][2]; }
          if (n < pts.length * .3) continue;
          const d = sii - si * si / n; if (d < 30 * n) continue;
          const s = sit / Math.sqrt(d) * Math.sqrt(Math.min(1, n / (pts.length * .4))); if (!top || s > top[0]) top = [s, x, y];
        }
        if (top) { const cx = this.cen[0], cy = this.cen[1]; mejores.push([top[0], [C, -S, top[1] * f - C * cx + S * cy, S, C, top[2] * f - S * cx - C * cy, 0, 0, 1]]); }
      }
      return mejores.sort((a, b) => b[0] - a[0]).slice(0, 14).map(m => m[1]);
    }
    esquinas() { return this.q.map(p => ap(this.H, p[0], p[1])); }
  }
  // Recuerda la misma hoja desde varias distancias y angulos: asi aguanta acercarse, alejarse y volver a encontrarla.
  class Hoja {
    constructor() { this.bases = []; this.i = 0; this.perdido = 0; this.calidad = 0; this.c = null; this.turno = 0; }
    fijar(g, w, h, q) {
      const s = new Seguidor(); if (!s.fijar(g, w, h, q)) return false;
      this.bases = [s]; this.i = 0; this.perdido = 0; this.w = w; this.h = h; this.c = q.map(p => [...p]); this.calidad = 1; return true;
    }
    seguir(g) {
      if (!this.bases.length) return false;
      const P = piramide(g, this.w, this.h), prueba = (s, H, n, r) => { const x = s.afinar(P, H, n, r); return x && x.cal > .3 && s.sano(x.H) ? x : null; };
      let s = this.bases[this.i], r = prueba(s, s.H, 2) || prueba(s, s.H, 3, true);
      if (!r) {
        this.perdido++;
        if (this.perdido % 4 === 2) { // buscarla en todo el cuadro, por turnos, para no trabar la imagen
          const k = this.turno++ % this.bases.length, b = this.bases[k], giros = this.turno % 3 ? [-16, -8, 0, 8, 16] : [-48, -36, -24, 24, 36, 48];
          for (const H of b.encontrar(P, giros).slice(0, 6)) { let q = b.afinar(P, H, 3, true); if (q) q = prueba(b, q.H, 2); if (q && (!r || q.cal > r.cal)) { r = q; s = b; this.i = k; } if (r && r.cal > .55) break; }
        }
        if (!r) { this.calidad = 0; return false; }
      }
      this.perdido = 0; s.H = r.H; this.calidad = r.cal; this.c = s.q.map(p => ap(r.H, p[0], p[1]));
      if (r.cal > .5) this.elegir(g, s);
      return true;
    }
    elegir(g, s) { // usar la vista guardada mas parecida a la actual; si ninguna se parece, guardar esta
      const forma = q => { const a = q.reduce((t, p, i) => { const u = q[(i + 1) % 4]; return t + p[0] * u[1] - u[0] * p[1]; }, 0) / 2; return [Math.log(Math.max(1, a)) / 2, Math.atan2(q[2][1] - q[3][1], q[2][0] - q[3][0]), (Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) / Math.hypot(q[2][0] - q[3][0], q[2][1] - q[3][1]))]; };
      const f = forma(this.c), dif = b => { const o = forma(b.q); return Math.abs(f[0] - o[0]) / .3 + Math.abs(f[1] - o[1]) / .4 + Math.abs(f[2] - o[2]) / .22; };
      const d = this.bases.map(dif), k = d.indexOf(Math.min(...d));
      if (d[k] < .75) { if (k !== this.i && d[k] < dif(s) - .25) { this.i = k; this.bases[k].H = cuatro(this.bases[k].q, this.c); } return; }
      if (this.bases.length < 7 && this.calidad > .6) { const n = new Seguidor(); if (n.fijar(g, this.w, this.h, this.c.map(p => [...p]))) { this.bases.push(n); this.i = this.bases.length - 1; } }
    }
    esquinas() { return this.c; }
  }
  function cuatro(a, b) { // homografia exacta con cuatro esquinas
    const A = [], y = []; a.forEach(([x, z], i) => { const [u, v] = b[i]; A.push([x, z, 1, 0, 0, 0, -u * x, -u * z], [0, 0, 0, x, z, 1, -v * x, -v * z]); y.push(u, v); });
    return [...resolver(A, y, 8), 1];
  }
  raizGlobal.Seguidor = Seguidor; raizGlobal.Hoja = Hoja; raizGlobal.ajustarHoja = m => ajustar(m, false, 1.5);
  if (typeof module !== 'undefined') module.exports = { Seguidor, Hoja, ap, ajustarHoja: m => ajustar(m, false, 1.5) };
})(typeof window !== 'undefined' ? window : globalThis);
