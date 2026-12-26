// Pinta cada figura como cartulina recortada: degradado, sombra entre capas, filo de luz, grano y orilla clara.
// Se pinta una vez en un lienzo y se usa como textura; asi hay mas detalle y menos trabajo por cuadro.
window.Pintor = window.THREE && (() => {
  'use strict';
  let RES = 200; const tiempo = { value: 0 }; // pixeles por unidad de escena
  const hex = c => { const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const mezcla = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * k).toString(16).padStart(2, '0')).join(''); };
  const claro = (c, k) => mezcla(c, '#fff2cc', k), oscuro = (c, k) => mezcla(c, '#34193a', k);
  const numeros = d => (d.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);
  const caja = d => { const n = numeros(d); let a = 1e9, b = 1e9, c = -1e9, e = -1e9; for (let i = 0; i + 1 < n.length; i += 2) { a = Math.min(a, n[i]); c = Math.max(c, n[i]); b = Math.min(b, n[i + 1]); e = Math.max(e, n[i + 1]); } return [a, b, c, e]; };
  const union = L => L.reduce((u, b) => [Math.min(u[0], b[0]), Math.min(u[1], b[1]), Math.max(u[2], b[2]), Math.max(u[3], b[3])], [1e9, 1e9, -1e9, -1e9]);
  const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  let grano = null;
  const ponerGrano = () => { if (grano) return grano; grano = lienzo(160, 160); const x = grano.getContext('2d'), im = x.createImageData(160, 160); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() < .5 ? 0 : 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = Math.random() * 9; } x.putImageData(im, 0, 0); x.lineWidth = .7; for (let i = 0; i < 46; i++) { x.strokeStyle = i % 2 ? 'rgba(255,250,235,.13)' : 'rgba(70,40,20,.10)'; x.beginPath(); const a = Math.random() * 160, b = Math.random() * 160; x.moveTo(a, b); x.quadraticCurveTo(a + 8, b + Math.random() * 8 - 4, a + 18 * Math.random(), b + Math.random() * 12 - 6); x.stroke(); } return grano; };

  // capas: [trazo, color, profundidad u opciones]. opciones: t (linea de ese grueso), a (transparencia), liso (sin luz ni sombra), brilla
  function pintar(x, capas, s) { // x ya tiene su origen puesto; s = pixeles por unidad de dibujo
    const u = RES / 200;
    for (const [d, color, op] of capas) {
      const o = typeof op === 'object' && op ? op : {}, p = new Path2D(d); x.save(); x.lineJoin = x.lineCap = 'round'; x.globalAlpha = o.a || 1;
      if (o.t) { x.strokeStyle = color; x.lineWidth = o.t; if (o.dentro) x.globalCompositeOperation = 'source-atop'; x.stroke(p); x.restore(); continue; }
      if (o.liso) { x.fillStyle = color; if (o.dentro) x.globalCompositeOperation = 'source-atop'; x.fill(p); x.restore(); continue; }
      x.save(); x.globalCompositeOperation = 'source-atop'; x.shadowColor = 'rgba(36,16,14,.5)'; x.shadowBlur = 7 * u; x.shadowOffsetX = 9000 + 2.5 * u; x.shadowOffsetY = 5 * u; x.translate(-9000 / s, 0); x.fill(p); x.restore(); // sombra solo sobre lo que ya esta
      const [a, b, c, e] = caja(d), g = x.createLinearGradient(a, b, a + (c - a) * .35, e); g.addColorStop(0, claro(color, .2)); g.addColorStop(.45, color); g.addColorStop(1, oscuro(color, .2));
      x.fillStyle = g; x.fill(p); x.clip(p); x.lineWidth = 3.4 * u / s; x.save(); x.translate(1.1 * u / s, 1.3 * u / s); x.strokeStyle = 'rgba(255,248,226,.5)'; x.stroke(p); x.restore(); x.translate(-1.2 * u / s, -1.4 * u / s); x.strokeStyle = 'rgba(50,20,30,.2)'; x.stroke(p); x.restore();
    }
  }
  function terminar(c, borde = 4.2) { // grano y orilla de papel
    const x = c.getContext('2d'), r = borde * RES / 200; x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = x.createPattern(ponerGrano(), 'repeat'); x.fillRect(0, 0, c.width, c.height); x.restore(); if (!r) return c;
    const o = lienzo(c.width, c.height), y = o.getContext('2d'); for (let i = 0; i < 12; i++) y.drawImage(c, r * Math.cos(i * Math.PI / 6), r * Math.sin(i * Math.PI / 6)); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#fff6e2'; y.fillRect(0, 0, o.width, o.height); y.globalCompositeOperation = 'source-over'; y.drawImage(c, 0, 0); return o;
  }

  // ---------- texturas: se pintan por turnos para no trabar la imagen ----------
  const cola = []; let sincrono = false; const vivas = new Set();
  function textura(pinta) { const t = new THREE.Texture(); t.encoding = THREE.sRGBEncoding; t.premultiplyAlpha = true; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.lista = false; t.pinta = () => { if (t.lista) return; t.lista = true; t.image = pinta(); t.needsUpdate = true; vivas.add(t); }; return t; }
  const pedir = t => { if (t.lista || t.enCola) return; if (sincrono) return t.pinta(); t.enCola = true; cola.push(t); };
  function trabajar(ms = 7) { const z = performance.now() + ms; let n = 0; while (cola.length && (n++ < 1 || performance.now() < z)) { const t = cola.shift(); t.enCola = false; t.pinta(); } return cola.length; }

  // la textura viene premultiplicada: asi la orilla no se ensucia. El viento dobla la figura mas arriba que abajo
  const programa = viento => function (s) {
    s.uniforms.tiempo = tiempo; s.uniforms.viento = { value: viento };
    s.vertexShader = 'uniform float tiempo;uniform float viento;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n float hy=max(position.y,0.);transformed.x+=viento*(sin(tiempo*1.3+modelMatrix[3].x*1.7+hy*.7)+.45*sin(tiempo*2.9+modelMatrix[3].z*3.+position.x*1.3))*hy*hy*.05;');
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#ifdef USE_MAP\n vec4 tx=texture2D(map,vUv);if(tx.a<.02)discard;tx.rgb/=tx.a;tx=mapTexelToLinear(tx);diffuseColor*=vec4(tx.rgb*1.12,tx.a);\n#endif');
  };
  const progs = new Map(), prog = v => { if (!progs.has(v)) progs.set(v, programa(v)); return progs.get(v); };
  function materiales(pinta, { viento = 0, skinning = false, brilla = false, suave = false, orden = 0 } = {}) {
    const map = textura(pinta), M = brilla ? THREE.MeshBasicMaterial : THREE.MeshLambertMaterial, mat = new M({ map, vertexColors: true, transparent: true, alphaTest: suave ? .01 : .32, depthWrite: !suave, skinning });
    mat.onBeforeCompile = prog(viento); mat.customProgramCacheKey = () => 'papel' + (viento ? 1 : 0); const sombra = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: .5, skinning }); return { mat, sombra, map, orden };
  }
  function plano(p, x0, y0, x1, y1, u, z, nx, ny, hueso, gr = .05) { // agrega dos hojas: el canto atras y la pintada
    for (const [dz, c] of gr ? [[-gr, .56], [0, 1]] : [[0, 1]]) { const b = p.pos.length / 3; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const a = i / nx, q = j / ny, x = x0 + (x1 - x0) * a, y = y0 + (y1 - y0) * q; p.pos.push(x, y, z + dz); p.nor.push(0, 0, 1); p.col.push(c, c * (c < 1 ? .94 : 1), c * (c < 1 ? .86 : 1)); p.uv.push(u[0] + (u[2] - u[0]) * a, u[1] + (u[3] - u[1]) * q); if (hueso) { const [h, w] = hueso(x, y); p.hue.push(...h); p.pes.push(...w); } }
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = b + j * (nx + 1) + i, d = a + nx + 1; p.ind.push(a, a + 1, d + 1, a, d + 1, d); } }
  }
  const nueva = () => ({ pos: [], nor: [], col: [], uv: [], ind: [], hue: [], pes: [] });
  function cerrar(p) { const g = new THREE.BufferGeometry(); for (const [n, k, t] of [['position', 'pos', 3], ['normal', 'nor', 3], ['color', 'col', 3], ['uv', 'uv', 2]]) g.setAttribute(n, new THREE.Float32BufferAttribute(p[k], t)); if (p.hue.length) { g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(p.hue, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(p.pes, 4)); } g.setIndex(p.ind); return g; }

  // figura de una pieza, compatible con la forma anterior: capas en unidades de dibujo, (px, py) = punto de apoyo, k = escala
  function geometria(capas, px, py, k, op = {}) {
    if (typeof op !== 'object') op = {}; const [a, b, c, e] = union(capas.map(l => { const q = caja(l[0]), t = l[2] && l[2].t ? l[2].t / 2 : 0; return [q[0] - t, q[1] - t, q[2] + t, q[3] + t]; })), m = 7 / (RES * k), x0 = a - m, y0 = b - m, x1 = c + m, y1 = e + m, W = x1 - x0, H = y1 - y0, s = Math.min(RES * k, 1024 / Math.max(W, H));
    const z = Math.min(...capas.map(l => typeof l[2] === 'number' ? l[2] : 0)), p = nueva(); plano(p, (x0 - px) * k, (py - y1) * k, (x1 - px) * k, (py - y0) * k, [0, 0, 1, 1], z, op.viento ? 2 : 1, op.viento ? 7 : 1, null, op.grueso === undefined ? .05 : op.grueso);
    const g = cerrar(p); g.pintura = materiales(() => { const l = lienzo(W * s, H * s), x = l.getContext('2d', { willReadFrequently: true }); x.scale(s, s); x.translate(-x0, -y0); pintar(x, capas, s); return terminar(l, op.borde); }, op); return g;
  }
  function vestir(m, P) { m.material = P.mat; m.customDepthMaterial = P.sombra; m.onBeforeRender = () => pedir(P.map); m.castShadow = m.receiveShadow = true; return m; }
  const malla = (geo, mat) => { const m = new THREE.Mesh(geo, mat || undefined); m.castShadow = m.receiveShadow = true; return mat || !geo.pintura ? m : vestir(m, geo.pintura); };
  function soltar(P) { P.map.dispose(); vivas.delete(P.map); P.map.lista = false; P.map.image = undefined; P.map.version = 0; } // libera memoria; si hace falta se vuelve a pintar
  // luz suave: disco con rayos que se desvanecen
  const resplandor = (n, c1 = '#fff3c0', c2 = '#ffcf5a') => { const p = nueva(); plano(p, -1, -1, 1, 1, [0, 0, 1, 1], 0, 1, 1, null, 0); const g = cerrar(p); g.pintura = materiales(() => { const l = lienzo(320, 320), x = l.getContext('2d'); x.translate(160, 160); for (let i = 0; i < n; i++) { x.save(); x.rotate(i / n * Math.PI * 2); const G = x.createLinearGradient(0, 0, 158, 0), k = i % 2 ? .75 : 1; G.addColorStop(.12, 'rgba(255,222,120,.85)'); G.addColorStop(k, 'rgba(255,214,100,0)'); x.fillStyle = G; x.beginPath(); x.moveTo(0, 0); x.lineTo(158 * k, -11); x.lineTo(158 * k, 11); x.fill(); x.restore(); } const G = x.createRadialGradient(0, 0, 4, 0, 0, n ? 92 : 150); G.addColorStop(0, c1); G.addColorStop(.35, c2 + 'cc'); G.addColorStop(1, c2 + '00'); x.fillStyle = G; x.beginPath(); x.arc(0, 0, 158, 0, 7); x.fill(); return l; }, { brilla: true, suave: true }); return g; };
  // suelta de la memoria lo que ya no esta en escena; si vuelve a salir se pinta otra vez
  function liberar(quedan) { for (const t of [...vivas]) if (!quedan.has(t)) { t.dispose(); vivas.delete(t); t.lista = false; t.image = undefined; t.version = 0; } }
  return { resplandor, liberar, get RES() { return RES; }, set RES(v) { RES = v; }, tiempo, pintar, terminar, lienzo, caja, union, geometria, malla, vestir, materiales, plano, nueva, cerrar, pedir, trabajar, soltar, claro, oscuro, mezcla, vivas, set sincrono(v) { sincrono = v; }, get cola() { return cola.length; } };
})();
