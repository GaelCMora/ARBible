// Una Biblia abierta con el teatro de la app encima: la usan la página y los reels. Mismo motor y mismo texto que la app.
window.Vitrina = (() => {
  'use strict';
  const suave = p => p * p * (3 - 2 * p), rebote = p => { const c = 1.9; return 1 + (c + 1) * (p - 1) ** 3 + c * (p - 1) ** 2; }, caida = p => p * p * p, lineal = p => p, lin = c => new THREE.Color(c).convertSRGBToLinear();
  // ---------- texto ----------
  const V = [], L = new Map(); let CAPS = [], AUTO = [];
  async function leer(url) {
    const t = await (await fetch(url)).text(); let l = null, n = '';
    for (const r of t.split(/\r?\n/)) { if (r[0] === '#') { [l, n] = r.slice(1).split('|'); L.set(l, { nombre: n, caps: [] }); continue; } const m = r.match(/^(\d+):(\d+) (.+)$/); if (!m) continue; const c = +m[1], v = +m[2], k = CAPS[CAPS.length - 1]; if (k && k.libro === l && k.c === c) k.n++; else { CAPS.push({ g: V.length, n: 1, libro: l, nombre: n, c }); L.get(l).caps.push(CAPS[CAPS.length - 1]); } V.push({ g: V.length, libro: l, nombre: n, c, v, t: m[3] }); }
    for (const h of HISTORIAS) { h.g0 = buscar(...h.donde); h.n = h.n || buscar(...h.hasta) - h.g0 + 1; } AUTO = Director.huecos(CAPS, HISTORIAS);
  }
  const buscar = (l, c, v) => { const k = L.get(l) && L.get(l).caps.find(k => k.c === c); if (!k) return -1; for (let g = k.g; g < k.g + k.n; g++) if (V[g].v === v) return g; return -1; };
  const historiaDe = g => HISTORIAS.find(h => g >= h.g0 && g < h.g0 + h.n) || AUTO.find(h => g >= h.g0 && g < h.g0 + h.n);
  const durar = t => Math.max(4.6, 1.1 + t.length * .06);

  function crear(lienzo, { px = Math.min(devicePixelRatio || 1, 2), mesa = null } = {}) {
    const ren = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: !mesa, preserveDrawingBuffer: !!mesa }); ren.outputEncoding = THREE.sRGBEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.setPixelRatio(px);
    const mundo = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, .5, 120), cielo = new THREE.HemisphereLight(lin('#fff4e0'), lin('#6f8a80'), .62), sol = new THREE.DirectionalLight(lin('#ffe9c4'), .78); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 40 }); sol.shadow.bias = -.001; sol.shadow.normalBias = .05; mundo.add(cielo, sol, sol.target);
    // ----- el libro: paginas de verdad, con el texto que se lee -----
    const PW = 6.8, PH = 9.8, CW = 2400, CH = Math.round(CW * PH / (PW * 2)), papel = document.createElement('canvas'), marca = document.createElement('canvas'); papel.width = marca.width = CW; papel.height = marca.height = CH; const P = papel.getContext('2d'), M = marca.getContext('2d');
    const tP = new THREE.CanvasTexture(papel), tM = new THREE.CanvasTexture(marca); for (const t of [tP, tM]) { t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; }
    const curva = z => { const g = new THREE.PlaneGeometry(PW * 2, PH, 60, 1); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = Math.abs(p.getX(i)) / PW; p.setY(i, .36 + z - .34 * Math.exp(-x * 14) + .05 * Math.sin(Math.min(1, x * 1.5) * Math.PI) - .1 * Math.max(0, x - .82) / .18); } g.computeVertexNormals(); return g; };
    const hoja = new THREE.Mesh(curva(0), new THREE.MeshLambertMaterial({ map: tP })); hoja.receiveShadow = true; const luz = new THREE.Mesh(curva(.012), new THREE.MeshBasicMaterial({ map: tM, blending: THREE.MultiplyBlending, transparent: true, depthWrite: false })); luz.renderOrder = 1;
    const canto = new THREE.Mesh(new THREE.BoxGeometry(PW * 2 + .02, .5, PH + .02), new THREE.MeshLambertMaterial({ color: lin('#e6d9bd') })); canto.position.y = -.02; canto.castShadow = canto.receiveShadow = true; const pasta = new THREE.Mesh(new THREE.BoxGeometry(PW * 2 + .55, .16, PH + .5), new THREE.MeshLambertMaterial({ color: lin('#3a1c18') })); pasta.position.y = -.34; pasta.castShadow = true; mundo.add(hoja, luz, canto, pasta);
    if (mesa) { const s = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshLambertMaterial({ map: mesa })); s.rotation.x = -Math.PI / 2; s.position.y = -.43; s.receiveShadow = true; mundo.add(s); } else { const s = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: .34 })); s.rotation.x = -Math.PI / 2; s.position.y = -.43; s.receiveShadow = true; mundo.add(s); }
    let cajas = new Map(), desde = -1, hasta = -1;
    function componer(g) { // acomoda el texto en 4 columnas, como una Biblia
      if (g >= desde && g <= hasta) return; cajas = new Map(); const G = P.createLinearGradient(0, 0, CW, 0); for (const [k, c] of [[0, '#e9dfc8'], [.03, '#fbf5e6'], [.44, '#f7f0df'], [.497, '#c9bb9c'], [.503, '#c9bb9c'], [.56, '#f7f0df'], [.97, '#fbf5e6'], [1, '#e9dfc8']]) G.addColorStop(k, c); P.fillStyle = G; P.fillRect(0, 0, CW, CH);
      const f = 25, al = 29.5, top = 150, an = 478, X = [86, 616, 1306, 1836], fin = CH - 90; P.textBaseline = 'alphabetic'; desde = g; for (let n = 0; desde > 0 && n < 2350; ) n += V[--desde].t.length + 6; let q = desde, // el versiculo queda en la segunda columna
        col = 0, y = top, x = 0; P.fillStyle = '#2b2118'; P.font = `800 34px Alegreya, Georgia, serif`; const r = V[g]; P.textAlign = 'center'; P.fillText(`${r.nombre} ${r.c}`, CW * .25, 88); P.fillText(`${r.nombre} ${r.c}`, CW * .75, 88); P.textAlign = 'left'; P.strokeStyle = 'rgba(60,40,20,.35)'; P.lineWidth = 2; for (const c of [590, 1810]) { P.beginPath(); P.moveTo(c, top - 20); P.lineTo(c, fin); P.stroke(); }
      const salta = () => { x = 0; y += al; if (y > fin) { y = top; col++; } };
      while (q < V.length && col < 4) { const v = V[q], b = []; if (v.v === 1 && (x || y > top)) { salta(); if (col < 4) salta(); } if (col > 3) break; if (v.v === 1) { P.font = `800 64px Alegreya, Georgia, serif`; P.fillStyle = '#a2262c'; P.fillText(v.c, X[col] + x, y + 26); x += P.measureText(String(v.c)).width + 12; P.fillStyle = '#2b2118'; } else { P.font = `800 17px Alegreya, Georgia, serif`; P.fillStyle = '#a2262c'; const n = P.measureText(String(v.v)).width; if (x + n + 40 > an) salta(); if (col > 3) break; P.fillText(v.v, X[col] + x, y - 7); x += n + 5; P.fillStyle = '#2b2118'; }
        P.font = `500 ${f}px Alegreya, Georgia, serif`; for (const w of v.t.split(' ')) { const n = P.measureText(w).width; if (x + n > an) { salta(); if (v.v === 1 && b.length && y - (b[0][1] || y) < al * 1.4 && b[0][0] > X[col] + 20) x = b[0][0] - X[col]; } if (col > 3) break; P.fillText(w, X[col] + x, y); b.push([X[col] + x, y, n, f]); x += n + 7; } x += 5; if (col < 4) { cajas.set(q, b); hasta = q; } q++; }
      tP.needsUpdate = true; ultimo = '';
    }
    let ultimo = '';
    function iluminar(g, palabra) { // marcador: lo leido, la palabra que suena y lo que falta
      const k = g + '.' + palabra; if (k === ultimo) return; ultimo = k; M.fillStyle = '#ffffff'; M.fillRect(0, 0, CW, CH); const b = cajas.get(g); if (!b) { tM.needsUpdate = true; return; } b.forEach(([x, y, w, f], i) => { const s = b[i + 1], junto = s && s[1] === y && s[0] > x ? s[0] - x + 1 : w + 4; M.fillStyle = i < palabra ? '#ffd757' : i === palabra ? '#ff9a2e' : '#fff3c4'; M.fillRect(x - 3, y - f * .84, junto, f * 1.14); }); tM.needsUpdate = true;
    }
    function barrer(p) { // la app reconociendo la hoja: el marcador recorre todos los renglones
      const k = 'b' + p.toFixed(3); if (k === ultimo) return; ultimo = k; M.fillStyle = '#ffffff'; M.fillRect(0, 0, CW, CH); const T = [...cajas.values()].flat(), n = T.length * p; M.fillStyle = '#ffe28a'; for (let i = 0; i < n; i++) { const [x, y, w, f] = T[i]; M.fillRect(x - 3, y - f * .8, w + 9, f * 1.05); } tM.needsUpdate = true;
    }
    // ----- la obra -----
    const estado = { cierre: 1, inclina: .3, ancla: { x: 0, z: 0, e: 1 } }; let obra = null; const hechas = new Map();
    function armar(h) {
      if (hechas.has(h)) return hechas.get(h); const versos = [null, ...V.slice(h.g0, h.g0 + h.n)], dur = versos.map(v => v ? durar(v.t) : 0), grupo = new THREE.Group(), pistas = [], vaiven = []; if (h.auto && !h.escenas) Object.assign(h, Director.armar(versos));
      (h.puesta || Teatro.puesta(h))({ dur, versos, pista: (f, i, c = []) => { pistas.push({ f, i, c }); return c; }, suena() {}, vaiven, escenario: grupo, estado, alt: () => .36, sol, cielo, lin, suave, rebote, caida, lineal, mate: (c, e) => new THREE.MeshLambertMaterial({ color: lin(c), ...e }) });
      for (const p of pistas) p.c.sort((a, b) => a[0] - b[0] || a[1] - b[1]); grupo.position.z = 5 - PH / 2 + .35; if (estado.adorno) estado.adorno.visible = false; const o = { h, versos, dur, grupo, pistas, vaiven }; hechas.set(h, o); if (hechas.size > 5) { const [k, w] = hechas.entries().next().value; if (w !== obra) { hechas.delete(k); w.grupo.traverse(m => { if (m.skeleton) m.skeleton.dispose(); }); } } return o;
    }
    function poner(g) { const h = historiaDe(g), o = armar(h); if (obra !== o) { if (obra) mundo.remove(obra.grupo); obra = o; mundo.add(o.grupo); } componer(g); return o; }
    // palabra que suena en el segundo t del versiculo, igual que en la app
    function palabraEn(o, n, t) { const T = o.versos[n].t, k = Math.max(0, Math.min(1, (t / o.dur[n] - .02) / .9)) * T.length; let i = 0, w = 0; for (const p of T.split(' ')) { if (i + p.length >= k) break; i += p.length + 1; w++; } return w; }
    const mira = new THREE.Vector3();
    function pintar(g, t, hora, c, cierre = 1) { // c: { x, y, z, mx, my, mz, fov }
      const o = poner(g), n = g - o.h.g0 + 1; estado.cierre = cierre; cam.fov = c.fov || 34; cam.position.set(c.x, c.y, c.z); cam.lookAt(mira.set(c.mx || 0, c.my || 0, c.mz || 0)); cam.updateProjectionMatrix(); estado.inclina = Math.min(.68, Math.max(0, Math.atan2(c.y, Math.hypot(c.x, c.z)) * .52));
      for (const { f, i, c: K } of o.pistas) { let x = i; for (const [kv, kt, kd, a, cu = suave] of K) { if (kv > n || (kv === n && t < kt)) break; x = kv < n || t >= kt + kd ? a : x + (a - x) * cu((t - kt) / kd); } f(x); } Pintor.tiempo.value = hora; for (const f of o.vaiven) f(hora, 1); if (estado.adorno) estado.adorno.visible = false;
      if (c.barrido !== undefined) barrer(c.barrido); else iluminar(g, cierre > .3 || c.leyendo ? palabraEn(o, n, t) : -1); ren.render(mundo, cam);
    }
    const medir = (w, h) => { ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    return { pintar, medir, poner, armar, palabraEn, ren, cam, mundo, durar };
  }
  // frases cortas para mostrar como letra de cancion: [{ t, i }] con i = letra donde empieza
  function frases(T, max = 44) { const F = []; let i = 0; for (const p of T.match(/[^,.;:?!]+[,.;:?!]*\s*/g) || [T]) { const u = F[F.length - 1]; if (u && (u.t + p).length <= max) u.t += p; else F.push({ t: p, i }); i += p.length; } return F.flatMap(f => { if (f.t.length <= max * 1.5) return [f]; const m = f.t.lastIndexOf(' ', f.t.length / 2 + 6); return [{ t: f.t.slice(0, m + 1), i: f.i }, { t: f.t.slice(m + 1), i: f.i + m + 1 }]; }); }
  return { leer, buscar, historiaDe, crear, frases, durar, versos: V, libros: L };
})();
