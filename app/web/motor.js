// AR Bible: camara -> leer la pagina -> reconocer que parte de la Biblia es -> leerla en voz alta, o contar su historia si tiene.
// lector.js y biblia.js entienden el texto (en taller.js), seguidor.js sigue la hoja, historias/ tiene cada obra.
(() => {
  'use strict';
  const $ = id => document.getElementById(id), html = document.documentElement;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const suave = p => p * p * (3 - 2 * p), rebote = p => { const c = 1.9; return 1 + (c + 1) * (p - 1) ** 3 + c * (p - 1) ** 2; }, caida = p => p * p * p, lineal = p => p;
  const pruebas = window.PRUEBAS || (() => {}); // solo para revisar

  // ---------- escena ----------
  const render = new THREE.WebGLRenderer({ canvas: $('escena'), antialias: true, powerPreference: 'high-performance' });
  render.outputEncoding = THREE.sRGBEncoding; render.autoClear = false;
  render.shadowMap.enabled = true; render.shadowMap.type = THREE.PCFShadowMap; render.shadowMap.autoUpdate = false;
  const { lin } = Papel, mundo = new THREE.Scene(), camara = new THREE.PerspectiveCamera(50, 1, .5, 90), raiz = new THREE.Group();
  const cielo = new THREE.HemisphereLight(lin('#fff4e0'), lin('#6f8a80'), .62), sol = new THREE.DirectionalLight(lin('#ffe9c4'), .78);
  sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 36 }); sol.shadow.bias = -.001; sol.shadow.normalBias = .05;
  mundo.add(cielo, raiz); raiz.add(sol, sol.target); raiz.visible = false;
  const mate = (c, extra) => new THREE.MeshLambertMaterial({ color: lin(c), ...extra });
  const cam = new Camara(render), hoja = new Hoja();

  // ---------- la hoja de verdad: solo recibe sombras, tapa lo que queda debajo y se ilumina ----------
  const PW = 6.8, ALTO = .36; let PH = 10, suelo = null, obra = null;
  const alt = () => ALTO; // superficie pareja: la curva real la pone la hoja de verdad
  function ponerSuelo(razon) {
    PH = PW * razon; if (suelo) { suelo.traverse(o => o.geometry && o.geometry.dispose()); raiz.remove(suelo); }
    suelo = new THREE.Group(); const g = new THREE.PlaneGeometry(PW * 2 + 5, PH + 3); g.rotateX(-Math.PI / 2); g.translate(0, ALTO, 0);
    const tapa = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ colorWrite: false })); tapa.position.y = -.03; tapa.renderOrder = -2;
    const sombra = new THREE.Mesh(g, new THREE.ShadowMaterial({ opacity: .4, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); sombra.receiveShadow = true; sombra.renderOrder = 1;
    suelo.add(tapa, sombra); raiz.add(suelo); if (obra) obra.grupo.position.z = 5 - PH / 2 + .35;
  }

  // renglones de esta pagina, en la imagen donde se leyeron. El resaltado se mueve con la hoja, no con la escena 3D: por eso cae exacto
  let pagina = null; const LEIDO = [1, .84, .34], AHORA = [1, .62, .08], POR_LEER = [1, .96, .76];
  // R = tramos del versiculo en orden de lectura; hasta = distancia ya leida; [p0, p1] = palabra que suena ahora
  function tirasDe(R, hasta, p0 = 0, p1 = 0) {
    const o = []; let s = 0;
    for (const { a, b, h, largo } of R) {
      const nx = -(b[1] - a[1]) / largo * h, ny = (b[0] - a[0]) / largo * h, p = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], q = d => Math.max(0, Math.min(1, (d - s) / largo));
      const tira = (t0, t1, c) => { if (t1 - t0 < .004) return; const u = p(t0), v = p(t1); o.push([[[u[0] - nx, u[1] - ny], [v[0] - nx, v[1] - ny], [v[0] + nx, v[1] + ny], [u[0] + nx, u[1] + ny]], c]); };
      const x = q(hasta), y = Math.max(x, q(p0)), z = Math.max(y, q(p1)); tira(0, x, LEIDO); tira(x, y, LEIDO); tira(y, z, AHORA); tira(z, 1, POR_LEER); s += largo;
    }
    return o;
  }
  const largoDe = R => R.reduce((t, x) => t + x.largo, 0);
  // hasta donde va la voz en la hoja: usa las palabras que se reconocieron y calcula las de en medio
  let luzEn = [-1, 0];
  function porDondeVa(dt) {
    const R = pagina.R[act] || [], D = decir(act), V = D.id === (pagina.T[act] ? pagina.T[act].id : 0) && pagina.V[act] || [], total = largoDe(R); if (vozFin || !R.length) return [total, 0, 0];
    const n = Math.max(1, D.k), k = Math.min(n, D.cual(avanceVoz() * D.t.length)); let a = [0, 0], b = [n, total], w = null; for (const x of V) { if (x[0] <= k) a = [x[0], x[1]]; if (x[0] === k) w = x; if (x[0] > k) { b = [x[0], x[1]]; break; } }
    const s = w ? w[1] : a[1] + (b[1] - a[1]) * Math.min(1, (k - a[0]) / Math.max(1, b[0] - a[0])), z = w ? w[2] : a[1] + (b[1] - a[1]) * Math.min(1, (k + 1 - a[0]) / Math.max(1, b[0] - a[0]));
    if (luzEn[0] !== act) luzEn = [act, s]; luzEn[1] += (s - luzEn[1]) * Math.min(1, dt * 14); if (s < luzEn[1]) luzEn[1] = s; return [luzEn[1], luzEn[1], Math.max(z, luzEn[1])];
  }

  // ---------- historias: cada una arma su escenario la primera vez que hace falta ----------
  const estado = { cierre: 0, viento: 1, temblor: 0, tono: '', inclina: 0 };
  const durar = (t, min) => Math.max(min, 1.1 + t.length * .06);
  let armando = null;
  // arma la obra de una historia; se puede ir preparando la que sigue mientras suena la de ahora
  const armadas = []; // de la mas vieja a la mas nueva; solo se guardan unas cuantas para no llenar la memoria
  async function armar(h) {
    if (h.obra) return h.obra; if (h.armando) return h.armando;
    return h.armando = (async () => {
      if (!h.versos) { const { versos } = await encargar({ tipo: 'tramo', g: h.g0, n: h.n }); h.versos = [null, ...versos]; for (const v of versos) info.set(v.g, v); }
      const grupo = new THREE.Group(), pistas = [], sonidos = [], vaiven = [], pista = (aplicar, inicial, claves = []) => { pistas.push({ aplicar, inicial, claves }); return claves; };
      h.dur = h.versos.map((v, i) => v ? durar(v.t, h.minimos && h.minimos[i] || 4.6) : 0); if (h.auto && !h.escenas) Object.assign(h, Director.armar(h.versos));
      const usadas = new Set(), puesta = h.puesta || Teatro.puesta(h);
      puesta({ dur: h.dur, versos: h.versos, pista, suena: (v, t, f) => sonidos.push([v, t, f]), vaiven, escenario: grupo, estado, alt, sol, cielo, lin, suave, rebote, caida, lineal, mate, usadas });
      for (const p of pistas) { const c = p.claves; c.sort((a, b) => a[0] - b[0] || a[1] - b[1]); p.ini = new Int32Array(h.n + 2); let k = 0; for (let v = 0; v <= h.n + 1; v++) { while (k < c.length && c[k][0] < v) k++; p.ini[v] = k; } }
      if (estado.adorno) estado.adorno.visible = false; let n = 0; grupo.traverse(m => { if (n < 40 && m.material && m.material.map && m.material.map.pinta) { n++; Pintor.pedir(m.material.map); } });
      h.obra = { h, grupo, pistas, sonidos, vaiven }; h.armando = null; armadas.push(h); limpiarObras(); return h.obra;
    })();
  }
  function limpiarObras() {
    while (armadas.length > 3) { const i = armadas.findIndex(h => !(obra && obra.h === h)), h = armadas.splice(i, 1)[0]; h.obra.grupo.traverse(m => { if (m.skeleton) m.skeleton.dispose(); if (m.isInstancedMesh) { m.geometry.dispose(); m.dispose(); } }); h.obra = null; }
    const quedan = new Set(); for (const h of armadas) h.obra.grupo.traverse(m => { if (m.material && m.material.map) quedan.add(m.material.map); }); Pintor.liberar(quedan);
  }
  async function montar(h) {
    if ((obra && obra.h === h) || armando === h) return; armando = h; const o = await armar(h); if (armando !== h) return; armando = null;
    if (obra) raiz.remove(obra.grupo); obra = o; raiz.add(obra.grupo); obra.grupo.position.z = 5 - PH / 2 + .35;
  }
  function evaluar(v, t) {
    for (const { aplicar, inicial, claves, ini } of obra.pistas) {
      let k = ini[v], x = k ? claves[k - 1][3] : inicial;
      for (; k < claves.length; k++) { const c = claves[k]; if (c[0] > v || t < c[1]) break; x = t >= c[1] + c[2] ? c[3] : x + (c[3] - x) * (c[4] || suave)((t - c[1]) / c[2]); }
      aplicar(x);
    }
  }
  // el teatro siempre a la vista: si la orilla de arriba de la hoja se sale de la pantalla, baja; si estas muy cerca, se hace chico
  const meta = { x: 0, z: 0, e: 1 }, rayo = new THREE.Vector3(); estado.ancla = { x: 0, z: 0, e: 1 };
  function enHoja(nx, ny) { rayo.set(nx, ny, .5).unproject(camara).sub(camara.position); if (rayo.y > -.02) return null; const k = (ALTO - camara.position.y) / rayo.y; return [camara.position.x + rayo.x * k, camara.position.z + rayo.z * k]; }
  function anclar(dt) {
    camara.updateMatrixWorld(); const echado = innerWidth > innerHeight, ny = echado ? .3 : .3, a = enHoja(-.94, ny), b = enHoja(.94, ny), c = enHoja(0, ny), A = estado.ancla;
    if (a && b && c) { const w = Math.hypot(b[0] - a[0], b[1] - a[1]), e = Math.max(.42, Math.min(1.12, w / (echado ? 17.5 : 13))), z = Math.max(0, Math.min(PH - 2.6, c[1] + PH / 2 - .6)), lim = Math.max(0, 6.8 - 6.2 * e), x = e > .97 ? 0 : Math.max(-lim, Math.min(lim, c[0])); if (Math.abs(z - meta.z) > .7 || Math.abs(x - meta.x) > .9 || Math.abs(e - meta.e) > .1) Object.assign(meta, { x, z, e }); }
    const k = 1 - Math.exp(-dt * 3.2); for (const q of ['x', 'z', 'e']) A[q] += (meta[q] - A[q]) * k;
    if (obra.h.id === 'david') { const e = Math.min(1, A.e * (echado ? 1.2 : 1)); obra.grupo.scale.setScalar(e); obra.grupo.position.set(A.x, ALTO * (1 - e), 5 - PH / 2 + .35 + Math.min(3, A.z * .7) - (1 - e) * 4); }
  }

  // ---------- de las 4 esquinas de la hoja a la posicion de la camara ----------
  let foco = 0; const ex = new THREE.Vector3(), ey = new THREE.Vector3(), ez = new THREE.Vector3(), tr = new THREE.Vector3(), mat = new THREE.Matrix4();
  const plano = c => Lector.homografia([[-PW, -PH / 2], [PW, -PH / 2], [PW, PH / 2], [-PW, PH / 2]], c.map(p => [p[0] - cam.W / 2, p[1] - cam.H / 2]));
  // No se sabe la lente del celular ni la proporcion de la Biblia, pero una depende de la otra: se elige la pareja mas creible.
  function medirLibro(c) {
    PH = 10; const h = plano(c), mayor = Math.max(cam.W, cam.H); let mejor = null;
    for (let g = .58; g <= 1.1; g += .01) { const f = g * mayor, r = 10 / PW * Math.hypot(h[1] / f, h[4] / f, h[7]) / Math.hypot(h[0] / f, h[3] / f, h[6]), e = ((g - .78) / .08) ** 2 + ((r - 1.47) / .1) ** 2; if (!mejor || e < mejor[0]) mejor = [e, f, r]; }
    foco = mejor[1]; pruebas(`lente ${(foco / mayor).toFixed(2)} proporcion ${mejor[2].toFixed(2)}`); ponerSuelo(Math.min(1.9, Math.max(1.1, mejor[2])));
  }
  function ponerCamara(c, cw, ch) {
    const h = plano(c); if (!h) return; ex.set(h[0] / foco, h[3] / foco, h[6]); ez.set(h[1] / foco, h[4] / foco, h[7]); tr.set(h[2] / foco, h[5] / foco, 1);
    const s = 2 / (ex.length() + ez.length()); tr.multiplyScalar(s); ex.normalize(); ez.normalize();
    const a = ex.clone().add(ez).normalize(), b = ex.clone().sub(ez).normalize(); ex.copy(a).add(b).normalize(); ez.copy(a).sub(b).normalize(); ey.crossVectors(ez, ex); tr.addScaledVector(ey, -ALTO);
    mat.set(ex.x, ey.x, ez.x, tr.x, -ex.y, -ey.y, -ez.y, -tr.y, -ex.z, -ey.z, -ez.z, -tr.z, 0, 0, 0, 1).invert(); mat.decompose(camara.position, camara.quaternion, camara.scale);
    const v = cam.vista(cw, ch); camara.fov = 2 * Math.atan(ch / 2 / (foco * v.e)) * 180 / Math.PI; camara.aspect = cw / ch; camara.updateProjectionMatrix();
    const d = camara.position, m = Math.atan2(d.y, Math.hypot(d.x, d.z)); estado.inclina += (Math.min(.68, Math.max(0, m * .52)) - estado.inclina) * .1; // las figuras se recuestan hacia quien mira
  }
  let medio = null;
  function suavizar(c, dt) { // quita el temblor de la mano quieta sin retrasarse al moverse
    if (!medio) return medio = c.map(p => [...p]);
    const mov = c.reduce((a, p, i) => a + Math.hypot(p[0] - medio[i][0], p[1] - medio[i][1]), 0) / 4, k = Math.min(1, Math.max(.25, mov * .55) * Math.min(2, dt * 30));
    medio.forEach((p, i) => { p[0] += (c[i][0] - p[0]) * k; p[1] += (c[i][1] - p[1]) * k; }); return medio;
  }

  // ---------- leer la pagina ----------
  const taller = new Worker('taller.js'), esperas = new Map(); let nId = 0;
  taller.onmessage = ({ data }) => { const f = esperas.get(data.id); esperas.delete(data.id); if (f) f(data); };
  const encargar = (m, pasa) => new Promise(r => { m.id = ++nId; esperas.set(m.id, r); taller.postMessage(m, pasa || []); });
  const lecturas = new Map(); window.lectorEvento = (id, r) => { const f = lecturas.get(id); lecturas.delete(id); if (f) f(r); };
  let leyendo = false, tLectura = 0, nada = 0, memoria = null, enfoque = 0, salta = false;
  async function leerPagina() {
    if (leyendo || !cam.gris || !window.LectorNativo) return; leyendo = true; tLectura = performance.now();
    try {
      const g = cam.gris, W = cam.W, H = cam.H, c = hoja.bases.length && !hoja.perdido ? hoja.esquinas().map(p => [...p]) : null, k = cam.vw / W, papel = cam.papel(g); let x = 0, y = 0, w = cam.vw, h = cam.vh;
      if (papel) { const X = papel.map(p => p[0]), Y = papel.map(p => p[1]), m = 14; x = Math.max(0, (Math.min(...X) - m) * k | 0); y = Math.max(0, (Math.min(...Y) - m) * k | 0); w = Math.min(cam.vw, (Math.max(...X) + m) * k | 0) - x; h = Math.min(cam.vh, (Math.max(...Y) + m) * k | 0) - y; }
      const bmp = await createImageBitmap(cam.video, x, y, w, h), { b64 } = await encargar({ tipo: 'jpeg', bmp }, [bmp]), id = ++nId;
      const crudo = await new Promise(r => { lecturas.set(id, r); LectorNativo.leer(b64, id); setTimeout(() => { if (lecturas.delete(id)) r('[]'); }, 6000); });
      const lineas = partir(JSON.parse(crudo).map(l => l.map(([t, ...p]) => ({ t, a: [((p[0] + p[6]) / 2 + x) / k, ((p[1] + p[7]) / 2 + y) / k], b: [((p[2] + p[4]) / 2 + x) / k, ((p[3] + p[5]) / 2 + y) / k], h: Math.hypot(p[0] - p[6], p[1] - p[7]) / 2 / k }))));
      const { r, error } = await encargar({ tipo: 'leer', lineas, W, H }); if (error) throw new Error(error); pruebas(`lectura ${lineas.length} renglones en ${(performance.now() - tLectura).toFixed(0)} ms: ${r.visibles ? citar(r.info[r.visibles[0]], r.info[r.visibles[r.visibles.length - 1]]) + ' con ' + r.renglones : 'no'}`);
      await alLeer(r, lineas, { g, W, H, papel, c });
    } catch (e) { pruebas('lectura fallo ' + e.message); }
    leyendo = false;
  }
  const partir = L => L.flatMap(l => { const o = []; let i = 0; for (let j = 1; j <= l.length; j++) if (j === l.length || Math.hypot(l[j].a[0] - l[j - 1].b[0], l[j].a[1] - l[j - 1].b[1]) > 4 * l[j].h) { o.push(l.slice(i, j)); i = j; } return o; }); // dos columnas leidas como un solo renglon
  async function alLeer(r, lineas, f) {
    if (f.W !== cam.W || f.H !== cam.H || !['buscar', 'hoja', 'historia', 'lista'].includes(modo)) return;
    const util = r.visibles && r.renglones >= 5;
    if (!util) {
      if (modo === 'historia' || modo === 'lista') return; nada++;
      if (cam.luz() < 42) pista_('Hace falta un poco más de luz'); else if (r.palabras < 25) { if (nada > 3) pista_('Acércate hasta que la letra se vea clara'); }
      else if (r.cerca && falta >= 0) orientar(r.cerca); else if (nada > 4) pista_('Que se vean completas las dos páginas');
      return;
    }
    const a = r.visibles[0], z = r.visibles[r.visibles.length - 1];
    // la hoja nueva puede empezar uno o dos versiculos despues si el primero no se alcanzo a leer
    if (modo === 'hoja' && falta < a && a - falta < 5) { for (const g in r.info) info.set(+g, r.info[g]); falta = a; }
    if (modo === 'hoja' && !(falta >= a && falta <= z)) { orientar(r.info[a], r.info[z]); $('aqui').hidden = false; return; }
    const andando = modo === 'historia' || modo === 'lista', vistas = memoria ? r.anclas.filter(x => memoria.has(x[0])).length / r.anclas.length : 0;
    if (andando && pagina && vistas > .3) { // la misma hoja
      if (hoja.perdido > 11) { if (r.renglones > 7) fijarPagina(r, f, true); } else if (f.c) completar(r, f);
      return;
    }
    if (andando && (r.renglones < 8 || vistas > .12)) return; // no esta claro: se vuelve a mirar en un momento
    const antes = pagina; if (!fijarPagina(r, f, false)) return; if (!andando) { encontrada(); return; }
    // cambiaste de hoja mientras escuchabas: seguir ahi, sin cortar el versiculo que ya casi termina
    pruebas(`cambio de hoja: ${citar(info.get(pagina.a), info.get(pagina.z))}`); if (modo === 'historia' && act >= a && act <= z) return;
    if (modo === 'historia' && jugando && a > act && a - act < 90) { if (act >= antes.z - 1 || avanceVoz() > .6) salta = true; else contar(pagina.desde); return; }
    callar(); jugando = false; falta = -1; encontrada();
  }
  // ubica la hoja en este cuadro. 'conocida': ya se habia visto; cada palabra recuerda su lugar en el libro y lo ubica aunque salga cortado
  let medida = '';
  function fijarPagina(r, f, conocida) {
    let esq = null; const a = r.visibles[0], z = r.visibles[r.visibles.length - 1];
    if (conocida) { const m = r.anclas.filter(a => memoria.has(a[0])).map(a => [...memoria.get(a[0]), a[1], a[2]]); if (m.length > 24) { const x = ajustarHoja(m); if (x && x.res.filter(e => e < f.W * .02).length > m.length * .6) esq = [[0, 0], [100, 0], [100, 100], [0, 100]].map(p => Lector.ap(x.H, ...p)); } }
    const recordada = !!esq; if (!esq) esq = r.esquinas; if (!hoja.fijar(f.g, f.W, f.H, esq)) return false;
    medio = null; if (!recordada) memoria = new Map(); if (!recordada || medida !== `${f.W}x${f.H}`) { medirLibro(esq); medida = `${f.W}x${f.H}`; }
    const aLibro = Lector.homografia(esq, [[0, 0], [100, 0], [100, 100], [0, 100]]); for (const [k, x, y] of r.anclas) if (!memoria.has(k)) memoria.set(k, Lector.ap(aLibro, x, y));
    const antes = recordada ? pagina : null; for (const g in r.info) info.set(+g, r.info[g]); if (r.siguiente) info.set(r.siguiente.g, r.siguiente);
    pagina = { a, z, desde: r.partido && a < z ? a + 1 : a, R: {}, V: {}, T: {}, base: esq.map(p => [...p]) }; sumar(r, null);
    if (antes) { const H = Lector.homografia(antes.base, pagina.base), e = Math.sqrt(Math.abs(H[0] * H[4] - H[1] * H[3])) || 1; pagina.a = Math.min(a, antes.a); pagina.z = Math.max(z, antes.z); pagina.desde = Math.min(pagina.desde, antes.desde); for (const v in antes.R) if (!pagina.R[v] || (antes.T[v] && !pagina.T[v])) { pagina.T[v] = antes.T[v]; pagina.R[v] = antes.R[v].map(x => tramoDe(Lector.ap(H, ...x.a), Lector.ap(H, ...x.b), x.h * e)); pagina.V[v] = antes.V[v]; } }
    enfoque = 0; pruebas(`libro ${esq.map(p => p.map(Math.round)).join(' ')} ${recordada ? 'de memoria' : r.cortado ? 'cortado' : 'completo'} doblez ${r.doblez}`); return true;
  }
  let serie = 0; const tramoDe = (a, b, h) => ({ a, b, h, largo: Math.hypot(b[0] - a[0], b[1] - a[1]) || 1 });
  // agrega a la pagina los versiculos de una lectura; H los lleva a la imagen base (null si es la misma)
  function sumar(r, H) {
    const e = H ? Math.sqrt(Math.abs(H[0] * H[4] - H[1] * H[3])) || 1 : 1, m = p => H ? Lector.ap(H, p[0], p[1]) : p, total = R => R.reduce((t, x) => t + x.largo, 0);
    for (const v in r.versos) {
      // M = las palabras impresas en esa hoja, si se leyeron completas. Una lectura nueva solo reemplaza a la vieja si es mejor
      const R = r.versos[v].map(x => tramoDe(m(x.a), m(x.b), x.h * 1.28 * e)), M = r.propio && r.propio[v], T = pagina.T[v], hay = pagina.R[v] ? total(pagina.R[v]) : 0, llega = total(R) > hay * .9;
      if (T ? !(M && M.nota > T.nota + .02 && llega) : !(M && llega) && hay && hay > total(R) * .93 && pagina.V[v].length >= (r.voz[v] || []).length) continue;
      // donde cae cada palabra a lo largo del subrayado
      const V = []; let u = 0; const sitio = p => { let b = null, s = 0; for (const x of R) { const dx = (x.b[0] - x.a[0]) / x.largo, dy = (x.b[1] - x.a[1]) / x.largo, t = (p[0] - x.a[0]) * dx + (p[1] - x.a[1]) * dy, d = Math.abs(-(p[0] - x.a[0]) * dy + (p[1] - x.a[1]) * dx) + Math.max(0, -t, t - x.largo) * 1.5; if (!b || d < b[0]) b = [d, s + Math.max(0, Math.min(x.largo, t))]; s += x.largo; } return b[1]; };
      for (const [k, a, b] of (M ? M.voz : r.voz[v] || []).sort((p, q) => p[0] - q[0])) { const s = sitio(m(a)), z = Math.max(s, sitio(m(b))); if (s >= u - 2 && (!V.length || k > V[V.length - 1][0])) { V.push([k, s, z]); u = z; } }
      pagina.R[v] = R; pagina.V[v] = V; pagina.T[v] = M ? { t: M.t, nota: M.nota, id: ++serie } : undefined;
    }
  }
  function completar(r, f) { // misma hoja, otra mirada: suma lo que faltaba
    const H = Lector.homografia(f.c, pagina.base); if (!H) return; for (const g in r.info) info.set(+g, r.info[g]); if (r.siguiente && r.siguiente.g > pagina.z) info.set(r.siguiente.g, r.siguiente);
    sumar(r, H); const L = Lector.homografia(f.c, [[0, 0], [100, 0], [100, 100], [0, 100]]); for (const [k, x, y] of r.anclas) if (!memoria.has(k)) memoria.set(k, Lector.ap(L, x, y));
    pagina.a = Math.min(pagina.a, r.visibles[0]); pagina.z = Math.max(pagina.z, r.visibles[r.visibles.length - 1]);
  }

  // ---------- que se dice en cada versiculo ----------
  // g = numero del versiculo en toda la Biblia. Si cae dentro de una historia se narra y se actua; si no, se lee tal cual.
  const info = new Map(), HIST = window.HISTORIAS || []; let act = -1, soloLeer = false; try { soloLeer = localStorage.getItem('solo-leer') === '1'; } catch (e) { /* sin memoria */ }
  encargar({ tipo: 'lugares', lugares: HIST.map(h => [h.donde, h.hasta]) }).then(({ lugares }) => { HIST.forEach((h, i) => { h.g0 = lugares[i].g; info.set(h.g0, lugares[i]); h.n = h.n || lugares[i].n; h.lugar = `${lugares[i].nombre} ${h.rango}`; }); return encargar({ tipo: 'capitulos' }); }).then(({ caps }) => { CAPS = caps; AUTO = Director.huecos(caps, HIST); dicho.clear(); fijo = null; pruebas(`biblia lista, ${AUTO.length} escenas mas`); });
  // las historias escritas a mano mandan; todo lo demas lo arma director.js, asi cualquier versiculo tiene escena
  let AUTO = [], CAPS = []; const autoDe = g => { let a = 0, b = AUTO.length - 1; while (a <= b) { const m = (a + b) >> 1, h = AUTO[m]; if (g < h.g0) b = m - 1; else if (g >= h.g0 + h.n) a = m + 1; else return h; } return null; };
  const historiaDe = g => soloLeer ? null : HIST.find(h => h.g0 !== undefined && g >= h.g0 && g < h.g0 + h.n) || autoDe(g), dicho = new Map();
  // la voz dice lo que esta impreso en tu hoja (miBiblia); si un versiculo no se alcanza a leer completo, usa la Reina-Valera 1909.
  // fijo = el versiculo que ya empezo a sonar: no cambia de palabras a la mitad
  let miBiblia = true, fijo = null; try { miBiblia = localStorage.getItem('mi-biblia') !== '0'; } catch (e) { /* sin memoria */ }
  function decir(g) { // { t: lo que se dice, d: dato, g: voz grave, dur, F: frases del subtitulo }
    if (fijo && g === act) return fijo; const h = historiaDe(g), M = miBiblia && pagina && pagina.T[g], k = (h ? 'h' : 'l') + g + (M ? ':' + M.id : ''); if (dicho.has(k)) return dicho.get(k);
    const l = h ? g - h.g0 + 1 : 0, b = { t: M ? M.t : info.get(g).t, id: M ? M.id : 0, d: h && h.datos && h.datos[l], g: h && h.graves && h.graves.includes(l) }, F = []; let i = 0;
    for (const p of b.t.match(/[^,.;:?!]+[,.;:?!]*\s*/g) || [b.t]) { const u = F[F.length - 1]; if (u && (u.t + p).length <= 62) u.t += p; else F.push({ t: p, i }); i += p.length; }
    const o = { ...b, h, l, dur: h ? durar(b.t, h.minimos && h.minimos[l] || 4.6) : durar(b.t, 1.6), F: F.flatMap(f => { if (f.t.length <= 78) return [f]; const m = f.t.lastIndexOf(' ', f.t.length / 2 + 8); return [{ t: f.t.slice(0, m), i: f.i }, { t: f.t.slice(m + 1), i: f.i + m + 1 }]; }) };
    // de letra a palabra: cual() dice que palabra suena en esa letra; k = cuantas tiene
    const E = []; let c = 0, w = -1; for (const p of b.t.split(' ')) { if (Lector.normal(p)) w++; E.push([c, Math.max(0, w)]); c += p.length + 1; } o.k = w + 1; o.cual = i => { let q = 0; for (const [x, y] of E) { if (x > i) break; q = y; } return q; };
    dicho.set(k, o); return o;
  }
  const cv = i => `${i.c}:${i.v}`;
  const citar = (a, z) => a.g === z.g ? `${a.nombre} ${cv(a)}` : a.nombre !== z.nombre ? `${a.nombre} ${cv(a)} – ${z.nombre} ${cv(z)}` : a.c !== z.c ? `${a.nombre} ${cv(a)} – ${cv(z)}` : `${a.nombre} ${cv(a)}–${z.v}`;

  // ---------- momentos ----------
  // buscar -> encontrada -> lista (toca un versiculo) o historia (contando) -> hoja (pasa la pagina) -> encontrada ... fin
  let modo = '', tModo = 0, t = 0, hora = 0, jugando = false, falta = -1, cierreA = 0;
  function pasar(m) { if (m === 'hoja' || m === 'buscar') cam.tamano(true).then(() => { mirado = null; }); modo = m; tModo = 0; html.dataset.modo = m; html.classList.toggle('perdida', false); pruebas('modo ' + m); }
  const pista_ = s => { for (const id of ['pista', 'pista2']) if ($(id).textContent !== s) $(id).textContent = s; };
  function buscar() { pasar('buscar'); nada = 0; falta = -1; act = -1; pagina = null; memoria = null; hoja.bases = []; raiz.visible = false; pista_('Abre tu Biblia en cualquier página'); }
  // te dice hacia donde esta el versiculo que sigue
  function orientar(a, z = a) {
    const f = info.get(falta); if (!f) return; const lejos = falta < a.g - 400 || falta > z.g + 400 || a.nombre !== f.nombre;
    pista_(lejos ? `Estás en ${a.nombre} ${a.c}. ${f.nombre} ${f.c} está más ${falta > a.g ? 'adelante' : 'atrás'}` : falta > z.g ? `Aquí llega hasta ${cv(z)}. Pasa la hoja para seguir en ${cv(f)}` : `Aquí empieza en ${cv(a)}. Regresa una hoja para ${cv(f)}`);
  }
  function encontrada() {
    if (navigator.vibrate) try { navigator.vibrate(25); } catch (e) { /* nada */ }
    const { a, z } = pagina; if (!(falta >= a && falta <= z)) falta = soloLeer ? -1 : pagina.desde; const h = falta >= 0 ? historiaDe(falta) : null;
    $('hallado').textContent = citar(info.get(a), info.get(z)); $('historiaAqui').textContent = h && !h.auto ? h.titulo : ''; if (h) montar(h); if (falta >= 0 && nativa && nativa.preparar) nativa.preparar(decir(falta).t); pasar('encontrada');
  }
  function enLista() { act = -1; jugando = false; $('lugar').textContent = citar(info.get(pagina.a), info.get(pagina.z)); $('leerDesde').textContent = `Leer desde ${cv(info.get(pagina.desde))}`; pasar('lista'); }
  function contar(g, seguir = true) { act = g; fijo = null; falta = -1; t = 0; const d = fijo = decir(g); if (d.h) montar(d.h); pasar('historia'); html.classList.toggle('lectura', !d.h); jugando = seguir; mostrar(); seguir ? hablar(g) : callar(); despertar(); if (nativa && nativa.preparar && info.has(g + 1)) setTimeout(() => { if (act === g) nativa.preparar(decir(g + 1).t); }, 400); const otra = historiaDe(g + 2) || historiaDe(g + 1); if (otra && otra !== d.h) setTimeout(() => { if (act >= g) armar(otra); }, 1800); }
  function siguiente() {
    const d = decir(act); if (d.h && d.l === d.h.n && d.h.pregunta) { jugando = false; callar(); letra = null; const p = document.createElement('p'), L = $('letra'); p.className = 'suena entera'; p.textContent = d.h.pregunta; L.style.transition = 'none'; L.replaceChildren(p); L.style.transform = `translateY(${(L.parentElement.clientHeight - p.offsetHeight) / 2}px)`; $('dato').textContent = 'Pregunta para pensar, no es texto bíblico'; pasar('fin'); return; }
    const s = salta && pagina && pagina.a > act ? pagina.a : act + 1; salta = false; ir(s);
  }
  async function ir(g) {
    if (g < 0) return; if (!info.has(g)) { const { verso } = await encargar({ tipo: 'verso', g }); if (!verso) { if (jugando) alternar(); return; } info.set(g, verso); }
    if (pagina && g >= pagina.a && g <= pagina.z && hoja.bases.length) { contar(g); return; }
    callar(); jugando = false; falta = g; nada = 0; const f = info.get(g); pasar('hoja'); $('aqui').hidden = true; $('pasaA').textContent = `${f.nombre} ${cv(f)}`;
    pista_(!pagina || g < pagina.a - 300 || g > pagina.z + 300 ? `Abre ${f.nombre} ${f.c}` : g < pagina.a ? 'Regresa una hoja de tu Biblia' : 'Pasa la hoja de tu Biblia');
  }
  // subtitulo por frases, al paso de la voz: menos texto en pantalla y mas Biblia a la vista
  const avanceVoz = () => act >= 0 ? Math.min(1, Math.max(t / (decir(act).dur * .93), vozDesde / decir(act).t.length)) : 0;
  // como letra de cancion: la frase que suena al centro, cada palabra se enciende con la voz; la anterior y la siguiente, tenues
  let fraseVista = '', letra = null;
  function componer() { // todas las frases del versiculo, mas el inicio del que sigue
    const D = decir(act), sig = info.get(act + 1), L = $('letra'); letra = { act, F: [], k: -1, w: -1 }; L.replaceChildren(); L.style.transition = 'none'; L.style.transform = 'none';
    for (const f of D.F) { const p = document.createElement('p'), W = []; let i = f.i; for (const w of f.t.trimEnd().split(' ')) { const s = document.createElement('span'); s.textContent = w; W.push([i, s]); p.append(s, ' '); i += w.length + 1; } L.append(p); letra.F.push({ p, W, i: f.i }); }
    if (sig) { const p = document.createElement('p'); p.textContent = sig.t.split(/(?<=[,.;:?!])\s/)[0].slice(0, 70); p.className = 'sigue'; L.append(p); }
  }
  function subtitular() {
    if (!letra || letra.act !== act) { componer(); fraseVista = ''; } const { t: T, d, h } = decir(act), n = vozFin ? T.length : avanceVoz() * T.length; let k = 0; letra.F.forEach((f, i) => { if (f.i <= n + 1) k = i; });
    const f = letra.F[k]; let w = 0; f.W.forEach(([i], j) => { if (i <= n + .5) w = j; }); if (k === letra.k && w === letra.w && fraseVista !== '') return;
    if (k !== letra.k) { letra.F.forEach((g, i) => { g.p.className = i === k ? 'suena' : i < k ? 'paso' : ''; }); const L = $('letra'), alto = L.parentElement.clientHeight, y = alto / 2 - f.p.offsetTop - f.p.offsetHeight / 2; if (letra.k >= 0) L.style.transition = ''; L.style.transform = `translateY(${y.toFixed(1)}px)`; $('dato').textContent = h && d && k === letra.F.length - 1 ? d : ''; }
    f.W.forEach(([, s], j) => { s.className = j < w ? 'ya' : j === w ? 'ahora' : ''; }); letra.k = k; letra.w = w; fraseVista = act + '.' + k;
  }
  addEventListener('resize', () => { if (letra) { letra.k = -1; fraseVista = ''; } });
  function mostrar() {
    $('numero').textContent = cv(info.get(act)); $('numero').dataset.version = !miBiblia ? '' : decir(act).id ? 'tu Biblia' : 'RV 1909'; fraseVista = ''; subtitular();
    $('jugar').setAttribute('aria-label', jugando ? 'Pausa' : 'Seguir'); html.classList.toggle('pausa', !jugando);
  }
  function alternar() {
    if (modo === 'fin') { salta = false; return ir(act + 1); } if (modo !== 'historia') return;
    jugando = !jugando; if (jugando) { if (!vozFin) hablar(act, vozDesde); } else callar(); mostrar(); despertar();
  }
  // indice: los versiculos de esta hoja y las historias
  function abrirIndice() {
    const L = $('lista'); L.replaceChildren(); $('deHoja').hidden = !pagina; let c = '';
    if (pagina) for (let g = pagina.a; g <= pagina.z; g++) { const i = info.get(g); if (!i) continue; if (i.nombre + i.c !== c) { c = i.nombre + i.c; const s = document.createElement('h3'); s.textContent = `${i.nombre} ${i.c}`; L.append(s); } const b = document.createElement('button'); b.textContent = i.v; b.setAttribute('aria-label', `${i.nombre} ${cv(i)}`); if (g === act) b.setAttribute('aria-current', 'step'); b.onclick = () => { $('indice').hidden = true; ir(g); }; L.append(b); }
    const S = $('historias'), aqui = historiaDe(act) || (pagina && HIST.find(h => h.g0 <= pagina.z && h.g0 + h.n > pagina.a)); let D = null; S.replaceChildren(); for (const h of HIST) {
      if (!D || D.dataset.g !== h.grupo) { D = document.createElement('details'); D.dataset.g = h.grupo; const s = document.createElement('summary'), u = document.createElement('span'); s.textContent = h.grupo; u.textContent = HIST.filter(x => x.grupo === h.grupo).length; s.append(u); D.append(s, document.createElement('div')); S.append(D); } if (h === aqui) D.open = true;
       const b = document.createElement('button'), n = document.createElement('b'), l = document.createElement('span'); n.textContent = h.titulo; l.textContent = h.lugar; b.append(n, l); b.disabled = h.g0 === undefined; b.onclick = () => { $('indice').hidden = true; ponerSoloLeer(false); ir(h.g0); }; D.lastChild.append(b); }
    if (!$('libros').childElementCount) { let D = null; for (const k of CAPS) { if (!D || D.dataset.l !== k.libro) { D = document.createElement('details'); D.dataset.l = k.libro; const s = document.createElement('summary'), u = document.createElement('span'), c = document.createElement('div'); s.textContent = k.nombre; c.className = 'caps'; u.textContent = CAPS.filter(x => x.libro === k.libro).length; s.append(u); D.append(s, c); D.ontoggle = e => { const c = e.target.lastChild; if (!c.childElementCount) for (const x of CAPS) if (x.libro === e.target.dataset.l) { const b = document.createElement('button'); b.textContent = x.c; b.setAttribute('aria-label', `${x.nombre} ${x.c}`); b.onclick = () => { $('indice').hidden = true; ir(x.g); }; c.append(b); } }; $('libros').append(D); } } }
    contarVoz(); $('indice').hidden = false; const x = L.querySelector('[aria-current]'); if (x) x.scrollIntoView({ block: 'center' });
  }
  // las 10 voces de la app
  let laVoz = 0; const contarVoz = () => { laVoz = nativa && nativa.cualVoz ? nativa.cualVoz() : -1; $('voces').hidden = laVoz < 0; $('vozN').textContent = `Voz ${laVoz + 1} de 10`; };
  function otraVoz(d) { laVoz = (laVoz + d + 10) % 10; nativa.elegirVoz(laVoz); contarVoz(); if (modo === 'historia' && jugando) alternar(); ficha++; nativa.hablar('Jehová es mi pastor; nada me faltará.', ficha, 1); }
  function ponerMiBiblia(si) { miBiblia = si; $('miBiblia').setAttribute('aria-pressed', si); try { localStorage.setItem('mi-biblia', si ? '1' : '0'); } catch (e) { /* sin memoria */ } if (act >= 0 && modo === 'historia') contar(act, jugando); }
  function ponerSoloLeer(si) { soloLeer = si; $('sinHistoria').setAttribute('aria-pressed', si); try { localStorage.setItem('solo-leer', si ? '1' : '0'); } catch (e) { /* sin memoria */ } if (act >= 0 && modo === 'historia') contar(act, jugando); }

  // ---------- voz y sonido ----------
  let AC = null, ruido = null, sonido = true;
  function abrirAudio() {
    if (AC) { AC.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    AC = new A(); ruido = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate);
    const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const f = AC.createBiquadFilter(), g = AC.createGain(), s = AC.createBufferSource(); // viento del valle
    s.buffer = ruido; s.loop = true; f.type = 'lowpass'; f.frequency.value = 320; g.gain.value = .02;
    s.connect(f).connect(g).connect(AC.destination); s.start(); AC.viento = g;
  }
  const golpe = (tipo, frec, q, vol, largo) => {
    const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(), h = AC.currentTime;
    s.buffer = ruido; f.type = tipo; f.frequency.setValueAtTime(frec, h); f.frequency.exponentialRampToValueAtTime(frec * .45, h + largo); f.Q.value = q;
    g.gain.setValueAtTime(.0001, h); g.gain.linearRampToValueAtTime(vol, h + .02); g.gain.exponentialRampToValueAtTime(.0001, h + largo);
    s.connect(f).connect(g).connect(AC.destination); s.start(h, Math.random()); s.stop(h + largo);
  };
  const EFECTOS = {
    papel: () => golpe('bandpass', 3200, .8, .09, .28),
    hoja: () => { golpe('bandpass', 1500, .6, .16, .9); golpe('highpass', 4200, .5, .05, .7); },
    piedra: () => golpe('bandpass', 1900, 5, .5, .12),
    derrumbe: () => { EFECTOS.paso(); golpe('lowpass', 420, .4, .5, .8); },
    zumbido: () => golpe('bandpass', 900, 3, .14, .34),
    paso: () => {
      const o = AC.createOscillator(), g = AC.createGain(), h = AC.currentTime;
      o.frequency.setValueAtTime(95, h); o.frequency.exponentialRampToValueAtTime(34, h + .3);
      g.gain.setValueAtTime(.5, h); g.gain.exponentialRampToValueAtTime(.0001, h + .4);
      o.connect(g).connect(AC.destination); o.start(h); o.stop(h + .4); golpe('lowpass', 500, .5, .12, .2);
    },
    cuerno: () => {
      const g = AC.createGain(), f = AC.createBiquadFilter(), h = AC.currentTime; f.type = 'lowpass'; f.frequency.value = 760;
      g.gain.setValueAtTime(.0001, h); g.gain.linearRampToValueAtTime(.055, h + .18); g.gain.setValueAtTime(.055, h + 1); g.gain.exponentialRampToValueAtTime(.0001, h + 1.9);
      for (const m of [146.8, 147.9, 220.2]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(m * .94, h); o.frequency.linearRampToValueAtTime(m, h + .22); o.connect(f); o.start(h); o.stop(h + 2); }
      f.connect(g).connect(AC.destination);
    }
  };
  const tocar = n => { if (n === 'derrumbe' && !quieto) estado.temblor = .16; if (n === 'paso' && !quieto) estado.temblor = .055; if (sonido && AC) EFECTOS[n](); };
  const sintesis = window.speechSynthesis, nativa = window.VozNativa; let ficha = 0, vozActiva = false, vozFin = false, vozDesde = 0, vozPide = 0, alEvento = null;
  window.vozEvento = (tipo, id, n) => { if (id === ficha && alEvento) alEvento(tipo, n); };
  function callar() { ficha++; vozActiva = false; alEvento = null; if (nativa) nativa.callar(); else if (sintesis) sintesis.cancel(); }
  function hablar(g, desde = 0) {
    const D = decir(g); callar(); vozFin = false; vozDesde = desde; vozPide = performance.now(); if (!sonido) return;
    const texto = D.t.slice(desde), mia = ficha, inicio = performance.now(), termino = () => { vozActiva = false; vozFin = (performance.now() - inicio) / 1000 > D.dur * (1 - desde / D.t.length) * .35; };
    alEvento = (tipo, n) => { if (tipo === 'inicio') vozActiva = true; else if (tipo === 'palabra') vozDesde = desde + n; else if (tipo === 'fin') termino(); else vozActiva = false; };
    if (nativa) { nativa.hablar(texto, mia, D.g ? .7 : 1); return; }
    if (!sintesis || !window.SpeechSynthesisUtterance) return;
    const u = new SpeechSynthesisUtterance(texto), voces = sintesis.getVoices(); u.voice = ['es-MX', 'es-US', 'es-419', 'es-ES', 'es'].map(l => voces.find(z => z.lang.replace('_', '-').startsWith(l))).find(Boolean) || null; u.lang = u.voice ? u.voice.lang : 'es-MX'; u.rate = 1.03; if (D.g) u.pitch = .7;
    u.onstart = () => vozEvento('inicio', mia); u.onend = () => vozEvento('fin', mia); u.onerror = () => vozEvento('error', mia); u.onboundary = e => vozEvento('palabra', mia, e.charIndex); sintesis.speak(u);
  }

  // ---------- pantalla ----------
  let dormir = 0; function despertar() { html.classList.remove('limpia'); clearTimeout(dormir); if (modo === 'historia' && jugando) dormir = setTimeout(() => html.classList.add('limpia'), 3500); }
  addEventListener('pointerdown', despertar);
  $('jugar').onclick = alternar; $('antes').onclick = () => ir(act - 1); $('despues').onclick = () => ir(act + 1); $('leerDesde').onclick = () => ir(pagina.desde); $('aqui').onclick = () => buscar(); $('verHistorias').onclick = $('masLista').onclick = abrirIndice; $('sinHistoria').onclick = () => ponerSoloLeer(!soloLeer); ponerSoloLeer(soloLeer); $('miBiblia').onclick = () => ponerMiBiblia(!miBiblia); ponerMiBiblia(miBiblia); $('vozA').onclick = () => otraVoz(-1); $('vozZ').onclick = () => otraVoz(1);
  // tocar un versiculo en la hoja para escucharlo (en pausa o cuando la pagina esta lista)
  let toque = null, visibleUI = true; addEventListener('pointerdown', () => { visibleUI = !html.classList.contains('limpia'); }, true); $('escena').addEventListener('pointerdown', e => { toque = [e.clientX, e.clientY, performance.now()]; });
  $('escena').addEventListener('pointerup', e => {
    if (!toque || Math.hypot(e.clientX - toque[0], e.clientY - toque[1]) > 14 || performance.now() - toque[2] > 600 || !pagina || hoja.perdido > 5 || !(modo === 'lista' || (modo === 'historia' && (!jugando || visibleUI)))) return;
    const v = cam.vista(innerWidth, innerHeight), H = Lector.homografia(medio || hoja.esquinas(), pagina.base), p = Lector.ap(H, (e.clientX - v.x) / v.e, (e.clientY - v.y) / v.e); let m = null;
    for (const g in pagina.R) for (const s of pagina.R[g]) { const dx = (s.b[0] - s.a[0]) / s.largo, dy = (s.b[1] - s.a[1]) / s.largo, a = (p[0] - s.a[0]) * dx + (p[1] - s.a[1]) * dy, b = Math.abs(-(p[0] - s.a[0]) * dy + (p[1] - s.a[1]) * dx), d = b + Math.max(0, -a, a - s.largo); if (d < s.h * 2.4 && (!m || d < m[0])) m = [d, +g]; }
    if (m) ir(m[1]);
  });
  $('voz').onclick = () => { sonido = !sonido; html.classList.toggle('mudo', !sonido); $('voz').setAttribute('aria-pressed', sonido); if (AC && AC.viento) AC.viento.gain.value = sonido ? .02 : 0; if (!sonido) callar(); else if (jugando && !vozFin) hablar(act, vozDesde); };
  $('numero').onclick = abrirIndice; $('cerrar').onclick = () => { $('indice').hidden = true; };
  $('indice').onclick = e => { if (e.target === $('indice')) $('indice').hidden = true; };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (!cam.flujo && modo) empezar(); return; } if (jugando) alternar(); if (AC) AC.suspend(); cam.cerrar(); });
  // calidad segun el celular: 0 = la mejor ... 3 = la mas ligera. Empieza segun su memoria y baja sola si va lento
  const NIVEL = [{ px: 2.2, sombra: 1024, res: 200 }, { px: 1.75, sombra: 1024, res: 170 }, { px: 1.3, sombra: 512, res: 140 }, { px: 1, sombra: 0, res: 110 }]; let nivel = 0;
  { const m = navigator.deviceMemory || 4, c = navigator.hardwareConcurrency || 4; nivel = m >= 8 && c >= 8 ? 0 : m >= 4 && c >= 6 ? 1 : 2; try { const g = localStorage.getItem('nivel'); if (g !== null) nivel = Math.max(nivel, Math.min(3, +g)); } catch (e) { /* sin memoria */ } }
  function calidad(n) { nivel = n; const q = NIVEL[n]; Pintor.RES = q.res; estado.sencillo = n > 1; render.shadowMap.enabled = q.sombra > 0; if (q.sombra && sol.shadow.mapSize.x !== q.sombra) { sol.shadow.mapSize.set(q.sombra, q.sombra); if (sol.shadow.map) { sol.shadow.map.dispose(); sol.shadow.map = null; } } medir(); }
  function medir() { render.setPixelRatio(Math.min(devicePixelRatio || 1, NIVEL[nivel].px)); render.setSize(innerWidth, innerHeight, false); } addEventListener('resize', medir); calidad(nivel);

  // ---------- ciclo: un cuadro de historia por cada cuadro de camara ----------
  let forma = [0, 0], vistoL = [1, () => 0], mirado = null, previo = 0, tPintado = 0, nPintados = 0, lento = false, lentos = 0; const cuenta = { n: 0, bien: 0, ms: 0, desde: 0 };
  function ciclo() {
    requestAnimationFrame(ciclo); if (!cam.flujo) return;
    const ahora = performance.now(), nuevo = cam.leer(); if (!nuevo && ahora - tPintado < 30) return; if (!cam.W) return;
    // la camara cambio de forma (al bajar la resolucion): las medidas viejas ya no sirven, se vuelve a ubicar la hoja con lo que recuerda
    if (cam.W !== forma[0] || cam.H !== forma[1]) { if (hoja.bases.length) { hoja.bases = []; hoja.perdido = 99; medio = null; pruebas(`camara de ${forma} a ${cam.W},${cam.H}`); } forma = [cam.W, cam.H]; }
    const dt = Math.min(.14, (ahora - previo) / 1000 || 0), cw = innerWidth, ch = innerHeight; previo = tPintado = ahora; hora += dt; tModo += dt;
    if (nuevo && hoja.bases.length) {
      const bien = hoja.seguir(cam.gris); cuenta.n++; cuenta.bien += bien; cuenta.ms += performance.now() - ahora;
      if (bien) ponerCamara(suavizar(hoja.esquinas(), dt), cw, ch); else if (hoja.perdido > 8) medio = null;
    }
    const cerca = hoja.bases.length > 0 && hoja.perdido < 9; html.classList.toggle('perdida', !cerca && (modo === 'historia' || modo === 'lista'));
    // aunque la hoja se siga bien, se vuelve a leer cada tanto: asi se nota si pasaste la pagina
    const andando = modo === 'historia' || modo === 'lista', dudosa = hoja.calidad < .5; if (andando && hoja.perdido === 0 && ahora - tLectura > (dudosa ? 700 : 3200)) leerPagina();
    if (ahora - tLectura > 250 && (modo === 'buscar' || (modo === 'hoja' && tModo > .8) || ((modo === 'historia' || modo === 'lista') && hoja.perdido > 14))) leerPagina();

    if (modo === 'encontrada' && tModo > 1.5) falta >= 0 ? contar(falta) : enLista();
    const D = modo === 'historia' || modo === 'fin' ? decir(act) : null; if (D && D.h && obra && obra.h === D.h) vistoL = [D.l, () => t];
    if (modo === 'historia') subtitular(); else if (modo === 'fin' && tModo > 9 && $('indice').hidden) alternar(); // tras la pregunta, la lectura sigue
    if (modo === 'historia' && jugando) {
      // la escena va al paso de la voz: si la voz tarda, espera; si va mas rapido, la alcanza
      const espera = sonido && !vozActiva && !vozFin && (nativa || sintesis) && ahora - vozPide < 6000 && t > .9, ritmo = vozActiva && vozDesde > 0 ? Math.max(.35, Math.min(2, 1 + (D.dur * (.02 + .9 * vozDesde / D.t.length) - t) * .7)) : 1;
      const antes = t; if (!espera) t += dt * ritmo; if (D.h && obra && obra.h === D.h) for (const [v, ts, n] of obra.sonidos) if (v === D.l && ts > antes && ts <= t) tocar(n);
      const fin = sonido && (vozActiva || vozFin) ? vozFin && t > D.dur * (D.h ? .72 : .3) : t > D.dur; if ((fin || t > D.dur * 2.2) && cerca) siguiente();
    }
    const quiere = D && D.h && obra && obra.h === D.h ? 1 : 0, paso = dt / (quieto ? .01 : quiere ? .9 : .5); cierreA += Math.max(-paso, Math.min(paso, quiere - cierreA)); estado.cierre = quiere ? rebote(Math.min(1, cierreA)) : suave(Math.max(0, cierreA));
    raiz.visible = cerca && !!obra && (quiere || cierreA > .01);
    if (raiz.visible) {
      anclar(dt); evaluar(vistoL[0], vistoL[1]()); Pintor.tiempo.value = hora; if (!quieto) for (const f of obra.vaiven) f(hora, estado.viento);
      estado.temblor *= Math.exp(-dt * 7); raiz.position.y = Math.sin(hora * 70) * estado.temblor * .8; if (estado.adorno) estado.adorno.visible = false;
      if (nPintados % (lento ? 4 : 2) === 0) render.shadowMap.needsUpdate = true;
    }
    Pintor.trabajar(nivel > 1 ? 5 : 8); render.clear(); cam.pintar(cw, ch);
    if (cerca && pagina && modo !== 'buscar') {
      const H = Lector.homografia(pagina.base, medio || hoja.esquinas()); let T = [];
      if (modo === 'encontrada') { const q = tModo / .9; Object.values(pagina.R).forEach((R, i, a) => { const x = Math.max(0, Math.min(1, q * 1.7 - i / a.length * .7)); if (x > 0) T.push(...tirasDe(R, largoDe(R) * x).filter(t => t[1] === LEIDO)); }); }
      else if (modo === 'historia') { T = tirasDe(pagina.R[act] || [], ...porDondeVa(dt)); }
      cam.iluminar(T, H, cw, ch);
      if (cam.W && ahora - enfoque > 4000) { enfoque = ahora; const c = hoja.esquinas(), x = c.reduce((t, p) => t + Math.min(cam.W, Math.max(0, p[0])), 0) / 4 / cam.W, y = c.reduce((t, p) => t + Math.min(cam.H, Math.max(0, p[1])), 0) / 4 / cam.H; if (!mirado || Math.hypot(x - mirado[0], y - mirado[1]) > .12) { mirado = [x, y]; cam.enfocar(x, y); } }
    }
    if (raiz.visible) { render.clearDepth(); render.render(mundo, camara); } nPintados++;
    if (ahora - cuenta.desde > 6000 && cuenta.desde && modo === 'historia' && jugando && !document.hidden) { const fps = nPintados / ((ahora - cuenta.desde) / 1000); if (fps < 21 && fps > 2) { if (++lentos >= 1 && (nivel < 3 || !lento)) { lentos = 0; if (nivel < 3) calidad(nivel + 1); if (nivel >= 2 && !lento) { lento = true; cam.tamano(false).then(() => { mirado = null; }); } pruebas(`va lento (${fps.toFixed(0)}/s): calidad ${nivel}`); try { localStorage.setItem('nivel', Math.max(0, nivel - 1)); } catch (e) { /* sin memoria */ } } } else lentos = 0; }
    if (ahora - cuenta.desde > 6000) { if (cuenta.desde) pruebas(`cuadros ${(nPintados / 6).toFixed(0)}/s, sigue ${cuenta.bien}/${cuenta.n}, ${(cuenta.ms / Math.max(1, cuenta.n)).toFixed(1)} ms, calidad ${hoja.calidad.toFixed(2)}, vistas ${hoja.bases.length}`); Object.assign(cuenta, { n: 0, bien: 0, ms: 0, desde: ahora }); nPintados = 0; }
  }

  async function empezar() {
    html.classList.remove('sinCamara');
    try { pruebas('camara ' + await cam.abrir()); } catch (e) { pruebas('camara no: ' + e.name); html.classList.add('sinCamara'); $('motivo').textContent = e.name === 'NotAllowedError' ? 'AR Bible necesita la cámara para ver tu Biblia. La imagen no sale de tu teléfono.' : 'No se pudo abrir la cámara. Cierra otras apps que la estén usando.'; return; }
    try { abrirAudio(); } catch (e) { /* sin sonido */ }
    if (!modo || modo === 'buscar') buscar(); else if (AC) AC.resume();
  }
  $('permitir').onclick = empezar;
  // girar la pantalla: automatica, vertical u horizontal
  let giro = 0; try { giro = +localStorage.getItem('giro') || 0; } catch (e) { /* sin memoria */ }
  function girar(n) { giro = n; if (nativa && nativa.girar) nativa.girar(n); try { localStorage.setItem('giro', n); } catch (e) { /* sin memoria */ } for (const b of $('giros').children) b.setAttribute('aria-pressed', +b.dataset.n === n); }
  for (const b of $('giros').children) b.onclick = () => girar(+b.dataset.n); $('girar').onclick = () => girar(innerWidth > innerHeight ? 1 : 2); if (nativa && nativa.girar) girar(giro); else { $('girar').hidden = $('orienta').hidden = true; }
  window.App = { armar, historiaDe, calidad, nivel: () => nivel, hoja, cam, estado, raiz, camara, render, ir, modo: () => modo, pagina: () => pagina, act: () => act, decir, info, tiempo: x => { t = x; }, alternar };
  ponerSuelo(1.47); ciclo(); (window.antesDeEmpezar || Promise.resolve()).then(empezar);
})();
