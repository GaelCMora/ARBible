// Puesta en escena de 1 Samuel 17: que se levanta de la hoja en cada versiculo y como se mueve.
// Los tiempos son segundos dentro del versiculo; D(v, .5) es la mitad de la narracion de ese versiculo.
HISTORIAS.find(h => h.id === 'david').puesta = ({ dur, pista, suena, vaiven, escenario, estado, alt, sol, cielo, lin, suave, rebote, caida, lineal, mate }) => {
  const P = window.Papel, { malla, geometria, monte, tienda, bandera, caja, circ } = P;
  const D = (v, f) => dur[v] * f, PI = Math.PI;
  const azar = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const grupo = (x, z, ...h) => { const g = new THREE.Group(); g.position.set(x, 0, z); if (h.length) g.add(...h); escenario.add(g); return g; };

  // ---------- decorados: solo uno esta de pie ----------
  const TONOS = { valle: '#17504c', belen: '#6b3d2a', tienda: '#3a2850', recuerdo: '#1b2c50', ciudad: '#74471f' };
  const amb = {}, kAmb = {};
  for (const n in TONOS) { amb[n] = n === 'valle' ? 1 : 0; kAmb[n] = pista(p => { amb[n] = p; if (p > .5) estado.tono = TONOS[n]; }, amb[n]); }
  let actual = 'valle';
  const decorado = (v, t, n) => { if (n === actual) return; kAmb[actual].push([v, t, .6, 0]); kAmb[n].push([v, t + .55, .9, 1, rebote]); actual = n; suena(v, t + .6, 'papel'); };
  const parar = (g, n, ...claves) => { // se levanta desde la hoja como libro pop-up
    pista(p => { p *= estado.cierre * amb[n]; g.visible = p > .01; g.rotation.x = -(1 - p) * PI / 2 - estado.inclina * p; }, 0, claves);
    claves.forEach(([v, t, , a]) => a && suena(v, t, 'papel'));
  };

  // ---------- actores: entran, salen, caminan, voltean y hablan ----------
  const arquito = geometria([[(() => { const p = [], N = 10, a = .75; for (let i = 0; i <= N; i++) { const q = -a + 2 * a * i / N; p.push(`${i ? 'L' : 'M'}${Math.cos(q).toFixed(4)} ${Math.sin(q).toFixed(4)}`); } for (let i = N; i >= 0; i--) { const q = -a + 2 * a * i / N; p.push(`L${(.84 * Math.cos(q)).toFixed(4)} ${(.84 * Math.sin(q)).toFixed(4)}`); } return p.join(' ') + ' Z'; })(), '#fff3d2', 0, .025]], 0, 0, 1);
  class Actor {
    constructor(obj, { esc = 1, partes = null, boca = 1.38, pesado = false } = {}) {
      Object.assign(this, { esc, partes, pesado, ux: 0, uz: 0, n: 0 });
      const g = this.g = new THREE.Group(), c = this.c = new THREE.Group(), i = this.i = new THREE.Group();
      const M = obj.geometry && obj.geometry.muneco ? Muneco.cuerpo(Muneco.molde(obj.geometry.muneco)) : null, st = { anda: 0, paso: 0, habla: 0, dobla: 0, cae: 0, gestos: {}, lleva: 1 }; if (M) M.m.scale.setScalar(.985); // con huesos: camina y gesticula
      i.add(M ? M.m : obj); c.add(i); g.add(c); escenario.add(g); i.scale.setScalar(esc);
      let y = 0, x = 0, paso = 0, giro = 0, voz = 0;
      this.pop = pista(p => { p *= estado.cierre; g.visible = p > .01; g.rotation.x = -(1 - p) * PI / 2 - estado.inclina * p; }, 0);
      this.y = pista(a => { y = a; }, 0);
      this.x = pista(a => { x = a; g.position.x = a; }, 0);
      this.z = pista(a => { g.position.z = a; }, 0);
      this.vuelta = pista(m => { c.scale.x = Math.abs(m) < .06 ? .06 : m; }, 1);
      this.giro = pista(a => { giro = a; }, 0);
      this.paso = pista(p => {
        paso = Math.sin(p * PI); st.paso = p; st.anda = Math.min(1, Math.abs(paso) * 3);
        if (partes && partes.atras) { partes.atras.rotation.z = -paso * .38; partes.delante.rotation.z = paso * .38; }
        g.position.y = alt(x) - .04 + y + Math.abs(paso) * .05 * (partes ? 1 : 1.6);
        c.rotation.z = giro + paso * .03;
      }, 0);
      const ondas = [0, 1].map(() => { const m = malla(arquito); m.castShadow = false; m.visible = false; c.add(m); return m; });
      this.voz = pista(a => { voz = a; if (a < .05) ondas.forEach(o => { o.visible = false; }); }, 0);
      const fase = azar() * 3;
      vaiven.push(h => {
        if (!g.visible) return;
        if (M) { st.habla = voz; st.gestos.habla = voz; Muneco.posar(M.h, h, fase * 2, st); }
        c.rotation.z += Math.sin(h * 1.5 + fase) * .012 + voz * Math.sin(h * 8 + fase) * .022;
        if (voz >= .05) ondas.forEach((o, k) => { const q = (h * .9 + k * .5) % 1; o.visible = q < .85; o.position.set(.27 * esc, boca * esc, .1); o.scale.set(.12 + q * .42 * voz, .12 + q * .42 * voz, 1); });
      });
    }
    en(v, t, x, z, mira = 1) { this.x.push([v, t, 0, x]); this.z.push([v, t, 0, z]); this.vuelta.push([v, t, 0, mira]); this.giro.push([v, t, 0, 0]); this.y.push([v, t, 0, 0]); this.pop.push([v, t, .7, 1, rebote]); this.ux = x; this.uz = z; this.m = mira; suena(v, t, 'papel'); return this; }
    sale(v, t, d = .5) { this.pop.push([v, t, d, 0]); return this; }
    va(v, t, d, x, z, mira) {
      const pasos = Math.max(2, Math.round(Math.hypot(x - this.ux, z - this.uz) / (.5 * this.esc * (this.pesado ? 1.5 : 1))));
      const m = mira || (Math.abs(x - this.ux) > .1 ? Math.sign(x - this.ux) : this.m);
      if (m !== this.m) this.vuelta.push([v, Math.max(0, t - .2), .25, m]);
      this.n += pasos; this.m = m; this.ux = x; this.uz = z;
      this.x.push([v, t, d, x, lineal]); this.z.push([v, t, d, z, lineal]); this.paso.push([v, t, d, this.n, lineal]);
      if (this.pesado) for (let i = 1; i <= pasos; i++) suena(v, t + d * i / pasos, 'paso');
      return this;
    }
    mira(v, t, m) { if (m !== this.m) this.vuelta.push([v, t, .25, m]); this.m = m; return this; }
    gira(v, t, d, a, c = suave) { this.giro.push([v, t, d, a, c]); return this; } // positivo = hacia la izquierda
    salta(v, t, h = .22) { this.y.push([v, t, .18, h], [v, t + .18, .2, 0, caida]); return this; }
    habla(v, t, d, fuerza = 1) { this.voz.push([v, t, .2, fuerza], [v, t + d, .3, 0]); return this; }
  }
  const actor = (geo, o) => new Actor(malla(geo), o);
  const alternable = (parte, inicial) => { const k = pista(s => { parte.visible = s > .01; parte.scale.setScalar(Math.max(s, .01)); }, inicial); return k; };

  // ================= EL VALLE =================
  const barro = [['#e8b27a', '#c9713f', '#a9532f'], ['#eec08c', '#d58a52', '#bd6d3c'], ['#f3d2a4', '#e0a873', '#cf8f58']];
  const olivo = [['#b9bd78', '#7d8c47', '#5f7038'], ['#c7ca8e', '#98a35c', '#7d8b49'], ['#d8d9ab', '#b3ba7c', '#9ba567']];
  const montes = {};
  for (const [s, v, colores] of [[-1, 1, barro], [1, 2, olivo]]) montes[s] = [[-1.35, 3.7, 1.0], [-2.75, 3.9, 1.75], [-4.15, 4.3, 2.5]].map(([z, ancho, alto], i) => {
    const m = monte(s, ancho, alto, i * 2 + s, colores[i]), g = grupo(0, z, m);
    m.position.y = .2; parar(g, 'valle', [v, .5 + (2 - i) * .4, .9, 1, rebote]);
    return { g, m };
  });
  const sierra = grupo(0, -4.75, malla(geometria([
    ['M-6.6 .3 L-6.6 -1.6 C-5 -2.7 -4.2 -2.2 -3 -1.7 C-1.8 -1.1 -1 -.9 0 -1 C1.2 -1.1 2 -1.9 3.2 -2.2 C4.6 -2.5 5.6 -1.8 6.6 -1.5 L6.6 .3 Z', '#9fbcb0', 0],
    ['M-4 .3 L-4 -.6 C-2.6 -1.2 -1.4 -.3 0 -.45 C1.5 -.6 2.4 -1.2 4 -.7 L4 .3 Z', '#bcd0bd', .05]], 0, 0, 1)));
  parar(sierra, 'valle', [3, .2, 1, 1, rebote]);
  // sol de papel; en el v. 16 cruza el cielo una y otra vez: cuarenta dias
  const disco = grupo(.7, -4.9, malla(geometria([[circ(0, 0, 1.05), '#ffd58a', 0], [circ(0, 0, .86), '#ffbf52', .04]], 0, 0, 1)));
  let dias = 0; pista(q => { dias = q; }, 0, [[16, 1.6, D(16, 1) - 2, 8, lineal]]);
  pista(y => {
    const p = estado.cierre * amb.valle, q = dias % 1, gira = dias > 0 && dias < 8;
    disco.position.x = gira ? .3 - 3.4 * Math.cos(q * PI) : .7;
    disco.position.y = (gira ? .2 + 3.5 * Math.sin(q * PI) : y) * p - 2 * (1 - p); disco.visible = disco.position.y > -1.4;
  }, -2, [[3, .9, 1.8, 2.75], [10, .5, 4, 1.7], [11, .5, 4, .9], [19, 0, 1, 2.6], [24, 1, 4, 1.8], [40, 0, 1, 2.5], [44, 1, 4, 1.4], [45, 1, 3, 3], [55, 0, 1, 2.3]]);
  vaiven.push(() => { disco.rotation.x = -estado.inclina; });
  const arroyo = malla(geometria([['M-.2 -5 C-.42 -3.6 .12 -2.6 -.16 -1.2 C-.4 0 .1 1.2 -.12 2.6 C-.3 3.6 -.02 4.4 -.12 5 L.2 5 C.3 4.2 .02 3.6 .2 2.6 C.42 1.2 -.08 0 .16 -1.2 C.44 -2.6 -.1 -3.6 .12 -5 Z', '#4f9aa8', 0, .03],
    ['M-.05 -4.6 C-.24 -3.4 .2 -2.5 -.02 -1.2 C-.24 0 .2 1.2 .02 2.6 L.07 2.6 C.28 1.2 -.14 0 .06 -1.2 C.28 -2.5 -.14 -3.4 .02 -4.6 Z', '#a9d6d6', .03, .02]], 0, 0, 1));
  arroyo.rotation.x = -PI / 2; arroyo.position.y = alt(0) + .01; arroyo.scale.y = .9;
  const cauce = grupo(0, 0, arroyo);
  pista(p => { p *= estado.cierre * amb.valle; cauce.visible = p > .01; cauce.scale.z = Math.max(p, .01); cauce.position.z = -5 * (1 - p) - .3; }, 0, [[3, 1.6, 2, 1]]);
  const pon = (geo, n, x, z, esc, v, t, s = 1) => { const m = malla(geo); m.scale.set(esc * s, esc, esc); const g = grupo(x, z, m); g.position.y = alt(x) - .05; parar(g, n, [v, t, .8, 1, rebote]); return g; };
  pon(P.arbol, 'valle', 3.4, -.75, .85, 2, 2.2); pon(P.arbol, 'valle', 6.3, .1, .7, 2, 2.6, -1); pon(P.arbol, 'valle', -6.3, .15, .62, 2, 2.4);

  const enMonte = (s, capa, x, atras, objeto, hundir) => { // de pie justo detras de la silueta de un monte
    const { g, m } = montes[s][capa], c = new THREE.Group();
    c.add(objeto); c.position.set(x, 0, -atras); g.add(c); c.userData.base = m.position.y + m.userData.cresta(x) - hundir;
    return c;
  };
  const subir = (c, ...claves) => pista(p => { c.visible = p > .02; c.position.y = c.userData.base - (1 - p) * 1.9; }, 0, claves);
  const lonaF = tienda('#7d2430', '#e8b27a', '#33120f'), lonaI = tienda('#e9dfc8', '#2f6690', '#3a2c22');
  [[-1, lonaF, 1, 2.0], [1, lonaI, 2, 2.4]].forEach(([s, lona, v, t]) => [[5.7, 2], [4.5, 2], [5.9, 1]].forEach(([x, capa], i) => {
    const m = malla(lona); m.scale.setScalar(.95 - i * .08);
    const k = subir(enMonte(s, capa, s * x, .16, m, .12), [v, t + i * .2, .7, 1, rebote]);
    if (s < 0) { k.push([53, 1.6 + i * 1.1, .7, 0], [55, 0, .1, 1]); pista(a => { m.rotation.z = a; }, 0, [[53, 1.4 + i * 1.1, .7, .7], [55, 0, 0, 0]]); }
  }));
  [[-1, '#a8202c', circ(24, 20, 9), 1, 3.0], [1, '#2f6690', 'M24 9 L34 27 L14 27 Z', 2, 3.2]].forEach(([s, tela, signo, v, t]) => [[6.3, 2], [3.9, 1]].forEach(([x, capa], i) => {
    const b = bandera(tela, signo); b.scale.setScalar(.85);
    const k = subir(enMonte(s, capa, s * x, .1, b, .2), [v, t + i * .25, .7, 1, rebote]);
    if (s < 0) k.push([51, D(51, .74) + i * .4, .6, 0], [55, 0, .1, 1]);
    vaiven.push((h, viento) => { b.userData.tela.rotation.y = Math.sin(h * 3 + x) * .3 * viento; b.userData.tela.rotation.z = Math.sin(h * 4.3 + x) * .05 * viento; });
  }));

  // ejercitos sobre los montes
  const F = ['#a8202c', '#7d2430', '#b8452f'].map(P.filisteo), I = [['#efe4cb', '#2f6690'], ['#d9c7a0', '#3f7d86'], ['#e6d6b4', '#6c4f86']].map(a => P.israelita(...a));
  const ejercito = { '-1': [], 1: [] }, animo = { '-1': 0, 1: 0 }, kAnimo = {};
  for (const s of [-1, 1]) {
    kAnimo[s] = pista(a => { animo[s] = a; }, 0);
    for (const [capa, xs, hundir] of [[0, [3.95, 4.75, 5.55, 6.3], .62], [1, [3.75, 4.6, 5.35], .62], [2, [3.5, 5.1], .6]]) for (const x0 of xs) {
      const k = ejercito[s].length, m = malla((s < 0 ? F : I)[k % 3]), r = azar(), e = (.94 + azar() * .1) * (1 - capa * .06), gira = new THREE.Group();
      m.scale.set(-s * e, e, e); gira.add(m);
      const c = enMonte(s, capa, s * (x0 + (azar() - .5) * .16), .1 + azar() * .05, gira, hundir);
      let inc = 0;
      ejercito[s].push({ r, sube: subir(c, [s < 0 ? 1 : 2, 3 + k * .17, .55, 1, rebote]), giro: pista(a => { inc = a; }, 0) });
      vaiven.push(h => { gira.rotation.z = inc + Math.sin(h * 1.4 + r * 9) * .018; gira.position.y = animo[s] * Math.abs(Math.sin(h * 6 + r * 9)) * .16; });
    }
  }
  const tropa = (s, v, t, { sube, giro, d = .8, caos = .6 }) => ejercito[s].forEach(o => {
    if (sube !== undefined) o.sube.push([v, t + o.r * caos, d, sube]);
    if (giro !== undefined) o.giro.push([v, t + o.r * caos, d, giro]);
  });
  const vitor = (s, v, t, d, f = 1) => kAnimo[s].push([v, t, .3, f], [v, t + d, .4, 0]);
  const rey = new THREE.Group(); { const m = malla(P.saul); m.scale.set(-1.16, 1.16, 1.16); rey.add(m); }
  const kRey = subir(enMonte(1, 1, 5.95, .3, rey, .5), [2, 4.6, .8, 1, rebote]);
  const kReyGiro = pista(a => { rey.rotation.z = a; }, 0);

  // ================= PERSONAJES =================
  const gol = P.goliat(), G = new Actor(gol.grupo, { partes: gol.partes, pesado: true });
  const gp = gol.partes;
  let grito = 0;
  const kGrito = pista(a => { grito = a; }, 0), kBrazoG = pista(a => { gp.brazo.rotation.z = a; }, 0), kLanzaY = pista(y => { gp.lanza.position.y = -.68 + y; }, 0);
  const kLanza = alternable(gp.lanza, 1), kEspadaG = alternable(gp.espada, 1), kPiedraG = alternable(gp.piedra, 0);
  vaiven.push(h => { gp.cabeza.rotation.z = grito * (.1 + Math.sin(h * 9) * .03) + Math.sin(h * 1.1) * .012; gp.capa.rotation.z = Math.sin(h * 1.7) * .02 - grito * .05; });
  const brillo = (n, claves) => pista(a => { n.forEach(x => { gp[x].userData.mat.emissiveIntensity = a * .5; }); }, 0, claves);
  brillo(['casco'], [[5, 1.2, .5, 1], [5, 2.6, .9, 0]]); brillo(['cota'], [[5, 2.8, .5, 1], [5, 4.8, 1.2, 0]]);
  brillo(['grebaatras', 'grebadelante'], [[6, 1, .5, 1], [6, 2.8, .9, 0]]); brillo(['jabalina'], [[6, 3.2, .5, 1], [6, 5.2, 1.2, 0]]);
  // ondas del grito
  const arco = (() => {
    const p = [], N = 14, a = .8;
    for (let i = 0; i <= N; i++) { const q = -a + 2 * a * i / N; p.push(`${i ? 'L' : 'M'}${Math.cos(q).toFixed(4)} ${Math.sin(q).toFixed(4)}`); }
    for (let i = N; i >= 0; i--) { const q = -a + 2 * a * i / N, r = .9 - .03 * Math.cos(q * 2); p.push(`L${(r * Math.cos(q)).toFixed(4)} ${(r * Math.sin(q)).toFixed(4)}`); }
    return geometria([[p.join(' ') + ' Z', '#ffdf8a', 0, .03]], 0, 0, 1);
  })();
  const ondas = new THREE.Group(); ondas.position.set(.42, 2.32, .12); G.i.add(ondas);
  const kOndas = [0, 1, 2].map(() => { const m = malla(arco); m.castShadow = false; ondas.add(m); return pista(p => { m.visible = p > .01 && p < .99; m.scale.set(.3 + p * 2.1, .3 + p * 2.1, 1); }, 0); });
  const gritar = (v, t, d, f = 1) => { // Goliat grita desde t, durante d segundos
    kGrito.push([v, t, .3, f], [v, t + d, .6, 0]); suena(v, t, 'cuerno');
    for (let q = t + .1; q < t + d - .4; q += 2) kOndas.forEach((k, i) => k.push([v, q + i * .28, 0, 0], [v, q + i * .28 + .01, 1.3, 1, lineal]));
  };
  const tramos = [];
  for (let i = 0; i < 6; i++) tramos.push([caja(0, -(i + 1) * .4445, .3, .4445), i % 2 ? '#f6eedc' : '#b3262e', 0], [caja(.3, -(i + 1) * .4445 - .012, .12, .024), '#2a1d18', 0]);
  tramos.push([caja(0, -2.9, .3, .233), '#ffcf4d', 0], [caja(.3, -2.912, .12, .024), '#2a1d18', 0]);
  const regla = malla(geometria(tramos, 0, 0, 1)); regla.position.set(-1.6, 0, -.1); G.i.add(regla);
  pista(p => { regla.visible = p > .01; regla.scale.y = Math.max(p, .01); }, 0, [[4, 6, 1.4, 1], [5, 0, .5, 0]]);
  const E = actor(P.escudero);

  const dav = P.david(), DV = new Actor(dav.grupo, { partes: dav.partes, boca: 1.14, esc: 1 }), dp = dav.partes;
  const kP = {};
  for (const [n, a] of Object.entries({ baston: 1, carga: 0, bolsa: 1, cota: 0, casco: 0, espadaSaul: 0, honda: 0, piedra: 0, espadon: 0, trofeo: 0 })) kP[n] = alternable(dp[n], a);
  const pieza = (n, v, t, a, d = .35) => { kP[n].push([v, t, d, a, a ? rebote : suave]); if (d) suena(v, t, 'papel'); };
  const kBrazo = pista(a => { dp.brazo.rotation.z = a; }, 0), brazo = (v, t, d, a, c = suave) => kBrazo.push([v, t, d, a, c]);
  let honda = 0; const kHonda = pista(a => { honda = a; dp.honda.rotation.z = dp.piedra.rotation.z = a; }, 0);

  const SF = actor(P.saul, { esc: 1.16 }), AB = actor(P.abner), IS = actor(P.isai, { esc: .97 });
  const HER = [['#c77b4a', '#8d3b2f'], ['#d9c7a0', '#56704a'], ['#e6d6b4', '#3f6f8f']].map(c => actor(P.israelita(...c))); // Eliab, Abinadab, Sama
  const HIJOS = [0, 1, 2, 3].map(i => actor(P.israelita(...[['#d8b98a', '#6d5a3c'], ['#cfa27a', '#50708a'], ['#e2cfa6', '#8a5148'], ['#c9b48a', '#4f6d55']][i], false), { esc: .9 - i * .015 }));
  const SOL = I.concat(I[0]).map(g => actor(g)), HUYEN = F.concat(F[0]).map(g => actor(g));
  const LEON = actor(P.leon), OSO = actor(P.oso), CORDERO = actor(P.oveja, { esc: .8 });
  const cosa = (geo, esc = 1) => actor(geo, { esc });
  const SACO = cosa(P.saco), PANES = cosa(P.panes), QUESOS = cosa(P.quesos), BULTOS = cosa(P.bultos), MONEDAS = cosa(P.monedas), PRINCESA = cosa(P.princesa, .85), CASITA = cosa(P.casa, .5), ARMAS = cosa(P.armas, 1.25);

  // aves que rondan
  const aves = [0, 1, 2].map(i => { const m = malla(P.ave), g = new THREE.Group(); g.add(m); escenario.add(g); return { g, m, i }; });
  let vuelo = 0; pista(a => { vuelo = a; aves.forEach(o => { o.g.visible = a * estado.cierre > .02; }); }, 0, [[44, D(44, .35), 1, 1], [45, 0, .6, 0], [46, D(46, .4), 1, 1], [47, 0, .8, 0]]);
  vaiven.push(h => aves.forEach(({ g, m, i }) => { const q = h * .8 + i * 2.1; g.position.set(-.9 + Math.cos(q) * 2.3, 3.2 + i * .28 + (1 - vuelo) * 2, -.6 + Math.sin(q) * .9); m.scale.set(1.1, 1.1 * (.55 + .45 * Math.sin(h * 9 + i)), 1); }));
  // rayos de luz detras de David: "en el nombre de Jehova"
  const luz = malla(P.rayos); luz.castShadow = false; const gLuz = grupo(2.4, -.05, luz);
  pista(p => { p *= estado.cierre; gLuz.visible = p > .02; luz.scale.set(Math.max(p, .01), Math.max(p, .01), 1); }, 0, [[45, D(45, .4), 1.6, 1, rebote], [47, D(47, .3), 1.5, 1.35], [48, 0, .6, 0]]);
  gLuz.position.y = 1.25; vaiven.push(h => { luz.rotation.z = h * .07; gLuz.rotation.x = -estado.inclina; });

  // ================= DECORADOS DE OTROS LUGARES =================
  // Belen
  pon(P.casa, 'belen', 1.0, -3.0, 1, 12, .1); pon(P.arbol, 'belen', -4.6, -2.6, 1.0, 12, .1); pon(P.arbol, 'belen', 5.4, -2.2, .85, 12, .1, -1);
  const loma = grupo(0, -4.2, malla(geometria([['M-6.7 .3 L-6.7 -1.2 C-5 -2.3 -3 -2.1 -1 -1.5 C1.5 -.8 3.500 -1.9 6.7 -1.4 L6.7 .3 Z', '#d9a765', 0], ['M-6.7 .3 L-6.7 -.5 C-4 -1.3 -1 -.7 1.500 -.6 C3.500 -.5 5 -1 6.7 -.7 L6.7 .3 Z', '#a5a85e', .06]], 0, 0, 1)));
  parar(loma, 'belen', [12, 0, .5, 1]);
  const ovejas = [[-3.4, .7, 1, .9], [-2.5, 1.5, -1, 1], [-4.5, 1.4, 1, .85], [-3.5, 2.1, 1, .95]].map(([x, z, s, e]) => pon(P.oveja, 'belen', x, z, e, 12, .1, s));
  ovejas.forEach((o, i) => vaiven.push(h => { o.children[0].rotation.z = Math.sin(h * 1.2 + i * 2) * .04; o.children[0].position.y = Math.max(0, Math.sin(h * 1.7 + i * 1.6) - .9) * 1.2; }));
  // tienda de Saul
  pon(P.tiendaReal, 'tienda', .2, -2.5, 1, 31, 0);
  [-4.6, 4.9].forEach((x, i) => pon(lonaI, 'tienda', x, -2.9 + i * .2, 1.25, 31, 0));
  // el recuerdo de David: noche en el campo
  const cerro = grupo(0, -3.6, malla(geometria([['M-6.6 .3 L-6.6 -1.7 C-4 -3 -2 -1.2 0 -1.5 C2 -1.8 4 -2.8 6.6 -1.6 L6.6 .3 Z', '#34507a', 0], ['M-6.6 .3 L-6.6 -.7 C-3 -1.6 -1 -.5 1 -.6 C3 -.7 5 -1.4 6.6 -.8 L6.6 .3 Z', '#4a6b6a', .06]], 0, 0, 1)));
  parar(cerro, 'recuerdo', [34, 0, .1, 1]);
  const luna = grupo(3.4, -4.0, malla(geometria([['M0 -.75 C.42 -.75 .75 -.42 .75 0 C.75 .42 .42 .75 0 .75 C.3 .5 .4 .25 .4 0 C.4 -.25 .3 -.5 0 -.75 Z', '#fff0c4', 0]], 0, 0, 1)));
  pista(y => { const p = amb.recuerdo * estado.cierre; luna.visible = p > .05; luna.position.y = 3.3 * p; }, 0);
  pon(P.arbol, 'recuerdo', -5.4, -2.4, 1.05, 34, 0); [[2.9, 1.2, -1, 1], [3.8, .5, 1, .9], [4.6, 1.5, -1, .95]].forEach(([x, z, s, e]) => pon(P.oveja, 'recuerdo', x, z, e, 34, 0, s));
  // Jerusalen y la tienda de David
  pon(P.muralla, 'ciudad', -3.2, -2.7, 1.05, 54, 0); pon(lonaI, 'ciudad', 4.4, -1.4, 1.9, 54, 0); pon(P.arbol, 'ciudad', 1.0, -3, .8, 54, 0);

  // cinco piedras del arroyo
  const lisas = [[.62, 2.0], [.95, 2.35], [.55, 2.7], [1.0, 2.9], [.75, 3.2]].map(([x, z], i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(.13, 16, 10), mate(['#b9b3a4', '#a59d8d', '#c7c0b0', '#8f897c', '#b0a897'][i])); m.scale.set(1.2, .65, 1); m.castShadow = true; escenario.add(m);
    const t = D(40, .26) + i * .5;
    let ver = 0; pista(a => { ver = a; }, 0, [[40, .2 + i * .1, .3, 1], [40, t + .45, .05, 0]]);
    pista(q => { m.visible = ver * estado.cierre > .5; m.position.set(x + (1.35 - x) * q, alt(x) + .08 + Math.sin(q * PI) * .7 + q * .6, z + (2.0 - z) * q); }, 0, [[40, t, .45, 1]]);
    suena(40, t + .42, 'piedra'); return m;
  });

  // ================= LA HISTORIA =================
  // 1-3: los montes y el valle (los decorados se levantan solos)
  suena(1, 1.2, 'cuerno');
  // 4-7: Goliat
  G.en(4, 1.2, -3.2, -.6).va(4, 2.9, 2.6, -1.5, .35);
  kBrazoG.push([7, .9, .8, .16], [7, 1.9, .25, 0, caida]); kLanzaY.push([7, .9, .8, .3], [7, 1.9, .25, 0, caida]); suena(7, 2.15, 'paso');
  E.en(7, 3, -3.3, 1.15).va(7, 3.8, 3, .75, 1.15);
  // 8-11: el desafio
  G.va(8, .4, 1.5, -.55, .8); E.va(8, .4, 1.5, 1.35, 1.15); gritar(8, 3, D(8, 1) - 4);
  kBrazoG.push([8, 3, .5, -.12], [9, .2, .6, 0]);
  tropa(1, 8, 3, { giro: -.1, d: .3, caos: 1 }); tropa(1, 8, 4.6, { giro: 0 });
  tropa(-1, 9, D(9, .16), { sube: .84, giro: -.42, caos: .4 }); tropa(-1, 9, D(9, .42), { sube: 1, giro: 0, caos: .3 });
  tropa(1, 9, D(9, .62), { sube: .84, giro: .42, caos: .4 }); tropa(1, 9, D(9, .92), { sube: 1, giro: 0, caos: .1, d: .5 });
  gritar(10, 1.2, D(10, 1) - 2, 1.3); kBrazoG.push([10, 1.2, .5, -.62], [11, 0, 1.2, 0]); tropa(1, 10, 1.6, { giro: -.12, d: .3 });
  tropa(1, 11, 1.2, { sube: .78, giro: -.24, d: 1.2, caos: 1.2 }); kRey.push([11, 2.2, 1.6, .74]); kReyGiro.push([11, 2.2, 1.4, -.2]);

  // 12: Isai y sus ocho hijos
  G.sale(12, 0); E.sale(12, 0); decorado(12, 0, 'belen');
  IS.en(12, 1.3, .35, -.5);
  HIJOS.forEach((h, i) => h.en(12, D(12, .42) + i * .16, -1.2 - i * .85, -.75 - (i % 2) * .15, 1));
  HER.forEach((h, i) => h.en(12, D(12, .42) + .64 + i * .16, 1.9 + i * .9, -.6 + (i % 2) * .15, -1));
  DV.en(12, D(12, .68), -.9, .7).salta(12, D(12, .82));
  // 13: los tres mayores
  HIJOS.forEach(h => h.sale(13, .1)); DV.sale(13, .1);
  HER.forEach((h, i) => { h.va(13, .9 + i * .15, .9, 1.7 + i * 1.0, .5, 1); h.salta(13, D(13, [.5, .66, .84][i]), .4); suena(13, D(13, [.5, .66, .84][i]), 'papel'); });
  // 14: David, el menor; los mayores se van con Saul
  DV.en(14, .6, -1.0, .6).salta(14, 1.8);
  HER.forEach((h, i) => h.va(14, D(14, .5) + i * .2, 2.8, 5.0 + i * .7, .7).sale(14, D(14, .5) + 3.1 + i * .2)); IS.mira(14, .5, 1);
  // 15: David va y viene
  DV.va(15, .8, 2.2, 4.2, .5).va(15, 3.4, 2.6, -1.6, .9); IS.mira(15, 3.6, -1); DV.mira(15, 6.2, -1);
  // 16: cuarenta dias
  decorado(16, 0, 'valle'); DV.sale(16, 0); IS.sale(16, 0);
  tropa(1, 16, 0, { sube: .9, giro: -.08, d: .1, caos: 0 }); kRey.push([16, 0, .1, .9]); kReyGiro.push([16, 0, .1, 0]);
  G.en(16, .9, -2.7, .3).va(16, 1.7, 1.4, -.8, .6); gritar(16, 3.1, 1.3); G.va(16, 4.8, 1.3, -2.7, .3).va(16, 6.4, 1.3, -.8, .6); gritar(16, 7.8, 1.6);
  // 17-18: el encargo de Isai
  decorado(17, 0, 'belen'); G.sale(17, 0);
  IS.en(17, 1.2, 1.35, .1, -1).habla(17, 1.8, D(17, .72)); DV.en(17, 1.3, -.75, .4);
  SACO.en(17, D(17, .7), .05, 1.0); PANES.en(17, D(17, .86), .95, 1.35);
  QUESOS.en(18, .9, -.85, 1.6); IS.habla(18, .6, D(18, .8)); DV.salta(18, D(18, .5), .1).salta(18, D(18, .9), .1);
  // 19: el valle en guerra
  decorado(19, 0, 'valle'); [IS, DV, SACO, PANES, QUESOS].forEach(a => a.sale(19, 0));
  tropa(1, 19, .2, { sube: 1, giro: .1 }); tropa(-1, 19, .2, { giro: -.1 }); kRey.push([19, .2, .5, 1]); vitor(1, 19, 2, 3, .6); vitor(-1, 19, 2.4, 3, .6);
  // 20: de madrugada, con la carga, hasta el campamento
  decorado(20, 0, 'belen'); HIJOS[0].en(20, .9, -4.0, .3); DV.en(20, .9, -1.6, .6); pieza('carga', 20, 1.4, 1); DV.va(20, D(20, .2), D(20, .3), 4.8, .9).sale(20, D(20, .5)); IS.en(20, 1, 1.0, -.6);
  IS.sale(20, D(20, .5)); HIJOS[0].sale(20, D(20, .5)); decorado(20, D(20, .5), 'valle');
  DV.en(20, D(20, .64), 5.9, 2.6, -1); DV.va(20, D(20, .68), 2, 4.3, 2.0);
  vitor(1, 20, D(20, .7), D(20, .26)); suena(20, D(20, .7), 'cuerno');
  // 21: ejercito contra ejercito
  tropa(1, 21, .4, { giro: .2 }); tropa(-1, 21, .4, { giro: -.2 }); vitor(1, 21, 3, 2.6, .7); vitor(-1, 21, 3, 2.6, .7); suena(21, 1.4, 'cuerno');
  // 22: deja la carga y corre con sus hermanos
  HIJOS[1].en(22, .3, 5.6, 1.7, -1); BULTOS.en(22, .3, 4.9, 2.1); pieza('carga', 22, D(22, .22), 0); BULTOS.salta(22, D(22, .26));
  HER.forEach((h, i) => h.en(22, .4 + i * .15, 1.0 + i * .75, .25 - i * .28 + (i === 2 ? .2 : 0), 1));
  DV.va(22, D(22, .38), 1.5, 2.75, .95).habla(22, D(22, .66), 2); HER[0].habla(22, D(22, .86), 1);
  // 23: Goliat sale otra vez y David lo oye
  DV.habla(23, .4, 1.2); G.en(23, D(23, .3), -4.2, -.3).va(23, D(23, .38), 2, -2.2, .4); gritar(23, D(23, .66), 2.4);
  HER.forEach((h, i) => h.mira(23, D(23, .5) + i * .1, -1)); DV.salta(23, D(23, .9), .12); tropa(1, 23, 0, { giro: 0 }); tropa(-1, 23, 0, { giro: 0 });
  // 24: todos huyen
  gritar(24, .4, 2); HER.forEach((h, i) => h.va(24, 1.2 + i * .2, 1.8, 4.2 + i * .8, 1.2 - i * .2).gira(24, 3.4, .5, -.16));
  SOL.forEach((s, i) => s.en(24, .2 + i * .1, -.2 + i * .55, .9 + (i % 2) * .5, -1).va(24, 1.5 + i * .15, 2.4, 4.4 + i * .6, 2 + (i % 2) * .5).sale(24, 4.6 + i * .1));
  tropa(1, 24, 1.2, { sube: .74, giro: -.26, caos: 1 });
  HIJOS[1].sale(24, 0); BULTOS.sale(24, 0);
  // 25: lo que promete el rey
  G.va(25, .3, 1.8, -4.0, -.2).sale(25, 2.3); HER.forEach(h => h.sale(25, 0));
  SOL[0].en(25, .6, 1.2, .3, 1).habla(25, 1.4, D(25, .42)); SOL[1].en(25, .8, 3.9, .5, -1).habla(25, D(25, .5), D(25, .4)); tropa(1, 25, 1, { sube: 1, giro: 0 });
  MONEDAS.en(25, D(25, .56), -.95, 1.5); PRINCESA.en(25, D(25, .72), .2, 1.2); CASITA.en(25, D(25, .86), 1.35, 1.7);
  // 26: la pregunta de David
  [MONEDAS, PRINCESA, CASITA].forEach(a => a.sale(26, 0)); DV.habla(26, .8, D(26, .78)); G.en(26, D(26, .52), -2.7, .1);
  brazo(26, D(26, .55), .5, 1.25); brazo(27, 0, .5, 0);
  // 27: la misma respuesta
  G.sale(27, 0); SOL[0].habla(27, .6, 3); SOL[1].habla(27, 1.4, 3); [[MONEDAS, -.95, 1.5], [PRINCESA, .2, 1.2], [CASITA, 1.35, 1.7]].forEach(([a, x, z], i) => a.en(27, 1 + i * .45, x, z));
  // 28-29: Eliab se enoja
  [MONEDAS, PRINCESA, CASITA].forEach(a => a.sale(28, 0)); SOL[0].sale(28, 0); SOL[1].sale(28, 0);
  HER[0].en(28, .4, 5.0, .9, -1).va(28, .9, 1, 3.6, .95).habla(28, 2, D(28, .78), 1.7).gira(28, 2, .4, .13); DV.mira(28, 1.6, 1).gira(28, 2.4, .4, .1);
  HER[0].salta(28, D(28, .5), .12).salta(28, D(28, .86), .18);
  DV.gira(29, .1, .3, 0).habla(29, .8, 3.2); brazo(29, .8, .3, .9); brazo(29, 3.6, .5, 0); HER[0].gira(29, 0, .5, 0);
  // 30: pregunta a otros
  HER[0].mira(30, .3, 1); HER[0].va(30, .6, 1.4, 5.4, .7).sale(30, 2); [SOL[2], SOL[3]].forEach((s, i) => s.en(30, .3 + i * .2, .6 - i * .85, .6 - i * .25, 1));
  DV.va(30, .8, 1, 1.75, .95).habla(30, 1.9, 1.6); SOL[2].habla(30, 3.8, 2); SOL[3].habla(30, 4.4, 1.8);
  // 31: avisan a Saul, y David va ante el rey
  DV.sale(31, .2); SOL[3].sale(31, .2); SOL[2].va(31, .3, 2.4, 4.9, 1.1).habla(31, 2.8, 1.2).sale(31, D(31, .5)); kReyGiro.push([31, 2.6, .5, .16], [31, D(31, .5), .3, 0]);
  decorado(31, D(31, .5), 'tienda'); SF.en(31, D(31, .66), 1.4, -.1, -1); DV.en(31, D(31, .68), -4.2, .7).va(31, D(31, .74), 1.7, -1.1, .4);
  // 32-33
  DV.habla(32, .8, D(32, .75)); DV.va(32, D(32, .45), .6, -.75, .4); brazo(32, D(32, .5), .4, 1.1); brazo(33, 0, .4, 0);
  SF.habla(33, .7, D(33, .8)).gira(33, .8, .5, .06); G.en(33, D(33, .6), -3.4, -.5); DV.mira(33, D(33, .7), -1);
  // 34-36: el leon y el oso
  G.sale(34, 0); SF.sale(34, 0); SF.gira(34, 0, 0, 0); decorado(34, 0, 'recuerdo');
  DV.en(34, 1, 2.0, .5, -1); CORDERO.en(34, 1.2, .3, .9, -1);
  LEON.en(34, D(34, .38), -4.6, .5).va(34, D(34, .46), 1.1, -1.0, .8); OSO.en(34, D(34, .54), -4.9, -1.0).va(34, D(34, .62), 1.4, -3.0, -.7);
  CORDERO.va(34, D(34, .74), 1.1, -1.7, .95, -1); LEON.va(34, D(34, .74), 1.1, -2.7, .7);
  CORDERO.y.push([34, D(34, .7), .2, .5]); DV.salta(34, D(34, .78), .25); suena(34, D(34, .7), 'zumbido');
  DV.va(35, .4, 1.3, -.75, .7); brazo(35, 1.5, .3, 2.1); brazo(35, 1.95, .15, .3, caida); suena(35, 2.05, 'piedra'); LEON.gira(35, 2.1, .25, .2); LEON.gira(35, 2.6, .4, 0);
  CORDERO.y.push([35, 2.3, .3, 0, caida]); CORDERO.va(35, 2.8, 1.2, 1.2, 1.3);
  LEON.mira(35, D(35, .5), 1).gira(35, D(35, .56), .5, .5).va(35, D(35, .58), .5, -2.2, .7); brazo(35, D(35, .62), .3, 1.4); LEON.gira(35, D(35, .78), .6, -.12);
  brazo(35, D(35, .8), .25, 2.2); brazo(35, D(35, .86), .15, .2, caida); suena(35, D(35, .88), 'derrumbe'); LEON.sale(35, D(35, .88), .7);
  LEON.en(36, .5, -2.4, .7); LEON.sale(36, D(36, .17), .5); suena(36, D(36, .17), 'derrumbe'); OSO.va(36, .6, .6, -2.6, .1).sale(36, D(36, .27), .5); suena(36, D(36, .27), 'derrumbe');
  DV.mira(36, .2, -1); DV.habla(36, .8, D(36, .8)); G.en(36, D(36, .45), -2.5, .2); brazo(36, D(36, .5), .4, 1.2); brazo(37, 0, .3, 0); CORDERO.sale(37, 0);
  // 37: "Jehova me librara". Saul lo deja ir
  G.sale(37, 0); decorado(37, 0, 'tienda'); SF.en(37, .9, 1.3, -.1, -1); DV.en(37, .9, -.85, .4); DV.habla(37, 1.4, D(37, .52)); brazo(37, D(37, .3), .5, 1.9); brazo(37, D(37, .6), .5, 0); SF.habla(37, D(37, .74), 2.2);
  // 38-39: la armadura no es para el
  SF.va(38, .5, .8, .45, .05); pieza('baston', 38, .6, 0); pieza('casco', 38, D(38, .5), 1); pieza('cota', 38, D(38, .78), 1); DV.gira(38, D(38, .52), .2, .07).gira(38, D(38, .8), .3, .1);
  pieza('espadaSaul', 39, .7, 1); SF.va(39, .8, .7, 1.7, -.1, -1);
  DV.va(39, 1.9, 1.7, .15, .7).gira(39, 2, .3, -.16).gira(39, 2.5, .35, .17).gira(39, 3.0, .35, -.15).gira(39, 3.6, .4, .05).va(39, 4.2, 1.2, -.7, .5, 1);
  DV.habla(39, D(39, .54), D(39, .26)); ['espadaSaul', 'casco', 'cota'].forEach((n, i) => pieza(n, 39, D(39, .86) + i * .25, 0)); DV.gira(39, D(39, .86), .4, 0).salta(39, D(39, .95), .2);
  // 40: cinco piedras lisas
  SF.sale(40, 0); decorado(40, 0, 'valle'); pieza('baston', 40, .1, 1, 0); DV.en(40, .9, 2.6, 1.6, -1).va(40, 1.3, .9, 1.45, 2.0).gira(40, 2.2, .5, .3);
  DV.gira(40, D(40, .26) + 2.7, .4, 0); pieza('honda', 40, D(40, .72), 1); DV.va(40, D(40, .8), 1.6, .7, .9);
  tropa(1, 40, 0, { sube: 1, giro: 0, d: .1, caos: 0 });
  // 41-44: frente a frente
  DV.en(41, 0, 2.4, .5, -1); G.en(41, .9, -4.8, .2).va(41, 2, 2.6, -3.2, .45); E.en(41, .8, -3.4, 1.1).va(41, 2, 2.6, -1.9, 1.15);
  G.gira(42, 1, .8, -.07); kGrito.push([42, 1.4, .3, .4], [42, 2.8, .4, 0]); DV.gira(42, D(42, .5), .4, -.03).gira(43, 0, .3, 0); G.gira(43, 0, .3, 0);
  gritar(43, .8, D(43, .85)); kBrazoG.push([43, 1, .5, -.3], [43, D(43, .8), .6, 0]);
  gritar(44, .8, D(44, .7), 1.2); kBrazoG.push([44, 1, .4, -.62], [45, 0, .8, 0]);
  // 45-47: "en el nombre de Jehova de los ejercitos"
  DV.habla(45, .8, D(45, .85)); brazo(45, D(45, .42), .6, 2.3); G.gira(45, D(45, .6), .8, .05);
  DV.habla(46, .6, D(46, .85)); brazo(46, .3, .5, 1.3); brazo(46, D(46, .72), .6, 2.4); tropa(1, 46, D(46, .7), { sube: 1.06, giro: .06 });
  DV.habla(47, .6, D(47, .85)); tropa(-1, 47, D(47, .25), { giro: .2, sube: .9 }); tropa(1, 47, D(47, .25), { giro: -.1 }); tropa(1, 47, D(47, .65), { giro: .1 }); vitor(1, 47, D(47, .7), 2, .5); brazo(48, 0, .4, 0); G.gira(47, 0, .3, 0);
  // 48: David corre
  G.va(48, .9, 1.8, -2.7, .55); E.va(48, .9, 1.8, -1.5, 1.2); pieza('baston', 48, .5, 0); DV.va(48, 1.6, 1.9, .95, .6).gira(48, 1.7, .3, .12).gira(48, 3.4, .3, 0); suena(48, 1.2, 'cuerno');
  // 49: la honda
  const tira = D(49, .47), cae = tira + .85;
  brazo(49, .8, .5, -.5); DV.gira(49, .8, .4, -.05); pieza('piedra', 49, 2.1, 1, .2); brazo(49, 2.3, .6, 2.3); kHonda.push([49, 2.6, tira - 2.6, PI * 13, p => p * p]);
  for (let q = 3; q < tira; q += .55) suena(49, q, 'zumbido');
  brazo(49, tira, .15, 1.2, lineal); kP.piedra.push([49, tira, 0, 0]); DV.gira(49, tira, .15, .14).gira(49, tira + .6, .5, 0);
  const tiro = new THREE.Mesh(new THREE.SphereGeometry(.085, 12, 8), mate('#e8e2d4')); tiro.castShadow = true; escenario.add(tiro);
  pista(q => { tiro.visible = q > .001 && q < .999; tiro.position.set(.6 + (-2.36 - .6) * q, 2.1 + .62 * q + Math.sin(q * PI) * .12, .68 - .05 * q); }, 0, [[49, tira, .34, 1, lineal]]);
  suena(49, tira + .33, 'piedra'); kPiedraG.push([49, tira + .33, 0, 1], [55, 0, 0, 0]); kHonda.push([49, tira + .02, .5, PI * 14]); brazo(49, tira + 1.6, .6, 0);
  G.gira(49, tira + .34, .25, .1).gira(49, cae, .85, -PI / 2, caida); G.y.push([49, cae, .85, .42, caida]); kBrazoG.push([49, tira + .4, .4, .35], [49, cae, .8, .1]); kLanza.push([49, cae + .5, .3, 0]);
  suena(49, cae + .82, 'derrumbe'); E.gira(49, cae, .4, .15).va(49, cae + .8, 1.6, -4.6, 1.2).sale(49, cae + 2.4);
  tropa(-1, 49, cae + .9, { giro: .16 }); tropa(1, 49, cae + .9, { giro: .08 });
  // 50: vencio con una honda y una piedra
  brazo(50, 1, .5, 2.5); DV.salta(50, 1.6, .25).salta(50, D(50, .7), .2); vitor(1, 50, 1.2, D(50, 1) - 2); suena(50, 1, 'cuerno');
  // 51: la espada, y los filisteos huyen
  brazo(51, 0, .3, 0); pieza('honda', 51, .1, 0); DV.va(51, .4, 1.4, -1.3, 1.15); kEspadaG.push([51, D(51, .24), .2, 0]); pieza('espadon', 51, D(51, .24), 1); brazo(51, D(51, .26), .5, 1.0);
  brazo(51, D(51, .46), .16, -.5, caida); suena(51, D(51, .47), 'derrumbe'); G.sale(51, D(51, .47), .7);
  tropa(-1, 51, D(51, .64), { giro: .42, d: .5, caos: .8 }); tropa(-1, 51, D(51, .74), { sube: 0, d: .8, caos: 1.2 });
  // 52: la persecucion
  DV.sale(52, 0); vitor(1, 52, .4, D(52, .6)); suena(52, .6, 'cuerno'); tropa(1, 52, 1.2, { giro: .22, sube: .7 }); kRey.push([52, 1, .5, 1]);
  HUYEN.forEach((h, i) => h.en(52, .3 + i * .15, .2 - i * .7, .5 + (i % 3) * .75, -1).va(52, 1.4 + i * .1, 3.6, -5.6 - i * .2, .7 + (i % 3) * .7).gira(52, 1.4, .3, .16).sale(52, 5 + i * .15));
  [...SOL, ...HER].forEach((s, i) => s.en(52, .5 + i * .12, 3.2 + (i % 4) * .8, .2 + (i % 3) * .95, -1).va(52, 2 + i * .12, 4.4, -3.2 - (i % 4) * .5 + i * .3, .5 + (i % 3) * .85).gira(52, 2 + i * .12, .3, .14));
  // 53: el campamento abandonado
  [...SOL, ...HER].forEach((s, i) => { s.gira(53, 0, .3, 0); if (i > 3) s.sale(53, 0); });
  tropa(1, 53, 0, { sube: 1, giro: 0 }); BULTOS.en(53, 1.8, -4.6, 1.2); MONEDAS.en(53, 3, -3.3, 1.8); SACO.en(53, 4.2, -5.6, 1.9); SOL.forEach((s, i) => s.salta(53, 2.4 + i * .8, .2));
  // 54: Jerusalen y la tienda de David
  [...SOL, ...HER, BULTOS, MONEDAS, SACO].forEach(a => a.sale(54, 0)); decorado(54, 0, 'ciudad'); pieza('espadon', 54, 0, 0, 0); pieza('trofeo', 54, 0, 1, 0); brazo(54, 0, 0, .5);
  DV.en(54, 1, .6, .8, -1).va(54, 1.5, 2, -2.3, .4).va(54, D(54, .56), 1.7, 2.3, .8); ARMAS.en(54, D(54, .74), 3.4, .5);
  // 55-56: un momento antes, Saul y Abner miran
  decorado(55, 0, 'valle'); ARMAS.sale(55, 0); DV.sale(55, 0, .3); pieza('trofeo', 55, .5, 0, 0); pieza('honda', 55, .5, 1, 0); pieza('baston', 55, .5, 1, 0); brazo(55, .5, 0, 0);
  tropa(-1, 55, 0, { sube: 1, giro: 0, d: .1, caos: 0 }); kRey.push([55, 0, .1, 0]); kLanza.push([55, 0, 0, 1]); kEspadaG.push([55, 0, 0, 1]); kBrazoG.push([55, 0, 0, 0]);
  G.en(55, .9, -3.6, .2); DV.en(55, .95, 1.9, .5, -1).va(55, 1.8, 3, .3, .6); SF.en(55, 1, 3.7, 1.2, -1).habla(55, D(55, .42), D(55, .5)); AB.en(55, 1.1, 4.9, 1.1, -1);
  SF.mira(56, .2, 1); AB.habla(56, .7, D(56, .36)); SF.habla(56, D(56, .52), D(56, .38)); AB.salta(56, D(56, .95), .08);
  // 57-58: "hijo de tu siervo Isai, de Belen"
  decorado(57, 0, 'tienda'); G.sale(57, 0); DV.sale(57, 0, .3); AB.sale(57, 0, .3); SF.sale(57, 0, .3); pieza('honda', 57, .5, 0, 0); pieza('baston', 57, .5, 0, 0); pieza('trofeo', 57, .5, 1, 0); brazo(57, .5, 0, .5);
  SF.en(57, 1.1, 1.75, -.1, -1); AB.en(57, 1.2, -3.0, .1).va(57, 1.9, 1.8, .1, -.15); DV.en(57, 1.3, -4.2, .6).va(57, 1.9, 2, -1.0, .6);
  AB.va(58, .2, .9, 2.9, -.3, -1); SF.habla(58, .8, D(58, .4)); DV.habla(58, D(58, .54), D(58, .38)); IS.en(58, D(58, .72), -2.7, -.2); CASITA.en(58, D(58, .82), -3.9, -.7);

  // ---------- luz y viento ----------
  pista(a => { sol.position.set(-5 - 4 * a, 11 - 6.6 * a, 7 + 1.2 * a); sol.intensity = .78 + .1 * a; cielo.intensity = .62 - .24 * a; sol.color.copy(lin('#ffe9c4')).lerp(lin('#ff9d4d'), a * .75); }, 0,
    [[4, 0, 5, .3], [8, 0, 4, .5], [10, 0, 5, .8], [11, 0, 5, 1], [12, 0, 1, .1], [20, 0, .8, .7], [20, D(20, .5), 1, .1], [24, 0, 3, .5], [25, 0, 2, .15], [31, D(31, .5), 1, .35], [34, 0, 1, .6], [37, 0, 1, .3], [40, 0, 1, .15], [43, 0, 3, .5], [44, 0, 3, .85], [45, D(45, .3), 3, .1], [54, 0, 1, .5], [55, 0, 1, .2], [57, 0, 1, .3]]);
  pista(a => { estado.viento = a; }, 1, [[8, 3, 1, 1.6], [10, 1, .6, 2.6], [11, 3, 3, 1], [43, 0, 2, 2.4], [45, 0, 2, 1], [51, 3, 1, 2]]);

  // cinco piedras de adorno en la mesa
  estado.adorno = grupo(0, 0);
  [[8.6, 3.5, .36], [9.3, 4.1, .3], [8.7, 4.5, .27], [9.6, 3.2, .25], [9.9, 4.6, .32]].forEach(([x, z, r], i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), mate(['#b9b3a4', '#a59d8d', '#c7c0b0', '#8f897c', '#b0a897'][i]));
    m.scale.set(1.15, .62, .95); m.rotation.y = i; m.position.set(x, -1.12 + r * .55, z); m.castShadow = m.receiveShadow = true; estado.adorno.add(m);
  });
};
