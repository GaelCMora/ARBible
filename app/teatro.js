// Teatro de papel: lee el guion corto de una historia (historias/*.js) y el texto biblico, y decide solo
// quien entra, quien habla, quien camina y cuando. Asi cada historia de la Biblia cabe en unas cuantas lineas.
//
//   referencia lugar | personajes | cosas | ambiente        una escena, desde ese versiculo
//   > referencia accion; accion                             un momento especial dentro de la escena
//   personaje: Nombre@x,z^alto<   (x: -4 izquierda, 4 derecha; z: 2 cerca, -2 lejos; < mira a la izquierda)
//   cosa~palabra: aparece cuando el versiculo dice esa palabra
(function (raiz) {
  'use strict';
  const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); // mismo largo que el original
  const DICE = /\b(dijo|dijeron|dijoles|dijole|dice|diceles|dicele|dicen|decia|decian|diciendo|respondio|respondiole|respondieron|responde|hablo|hablaron|clamo|clamaron|clamaba|clamaban|pregunto|preguntaron|exclamo|exclamaron|mando|llamo|ordeno)\b/g;
  const ANDA = /\b(fue|fueron|fuese|fueronse|vino|vinieron|viene|salio|salieron|subio|subieron|descendio|descendieron|corrio|corrieron|huyo|huyeron|llego|llegaron|llegose|volvio|volvieron|volviose|partio|partieron|partiose|entro|entraron|paso|pasaron|anduvo|andaba|andaban|iba|iban|venia|venian|siguio|siguieron|acerco|acercaron|levantose|levanto|sale|va|camino|caminaba)\b/;
  const ADORA = /\b(postro|postraron|postrose|inclino|inclinaron|inclinose|adoro|adoraron|arrodillo|arrodillado|rodillas|oro|oraba|oraban|humillo|rostro a tierra)\b/;
  const PREP = /\b(a|al|de|del|por|con|contra|sobre|para|ante|en|hacia|tras|delante|hijo|hija|casa|siervo)\s+((el|la|los|las|su|sus|mi|tu|este|aquel)\s+)?$/;
  const NARRA = /^(\S+\s+){0,6}\S*(ó|aron|ieron|eron|ía|ían|aba|aban|óse|ole|óle|ólos|óles)(?=[\s,.;:]|$)|^(\S+\s+){0,5}(fue|fueron|vino|hizo|puso|tuvo|era|eran|hubo|estaba|dio)(?=[\s,.;:]|$)/i;

  // 'Noé/patriarca; hijos/Sem/Cam=hombre*3' -> { nombre: { tipo, n, re } }
  function reparto(s) {
    const R = {};
    for (const p of s.split(';').map(x => x.trim()).filter(Boolean)) {
      const [quien, que] = p.split('='), A = quien.split('/').map(x => x.trim()), [tipo, n] = que.trim().split('*');
      R[A[0]] = { nombre: A[0], tipo, n: +n || 1, re: new RegExp('\\b(' + A.map(a => llano(a).replace(/_/g, ' ')).join('|') + ')\\b', 'g') };
    }
    if (!R.Dios) R.Dios = { nombre: 'Dios', re: /\b(dios|jehova)\b/g };
    return R;
  }
  const menciones = (t, R, quienes) => { const o = []; for (const q of quienes) { const re = R[q].re; re.lastIndex = 0; let m; while ((m = re.exec(t))) o.push({ i: m.index, z: m.index + m[0].length, q, prep: PREP.test(t.slice(Math.max(0, m.index - 24), m.index)) }); } return o.sort((a, b) => a.i - b.i || b.z - a.z); };

  // quien habla en el versiculo, desde que letra y a quien. 'antes' recuerda la platica del versiculo anterior
  function platica(texto, R, quienes, antes) {
    const t = llano(texto), M = menciones(t, R, Object.keys(R)).filter((x, i, L) => !L.some((y, j) => j !== i && y.i <= x.i && y.z >= x.z && y.z - y.i > x.z - x.i)), o = []; let m, tope = -1; DICE.lastIndex = 0;
    while ((m = DICE.exec(t))) {
      const i = m.index, z = i + m[0].length; if (i < tope) continue; if (/^(mando|llamo|ordeno)$/.test(m[0]) && !/[:]/.test(t.slice(z, z + 60))) continue;
      const corte = z + (t.slice(z).search(/[.:;?!]/) + 1 || t.length), ini = Math.max(...['.', ';', ':', '?', '!'].map(c => t.lastIndexOf(c, i))) + 1;
      const tras = M.filter(x => x.i >= z && x.i < Math.min(corte, z + 46)), ante = M.filter(x => x.z <= i && x.i >= ini);
      let quien = (tras.find(x => !x.prep && !/,/.test(t.slice(z, x.i))) || ante.filter(x => !x.prep).pop() || {}).q, a = (tras.find(x => x.prep && x.q !== quien) || ante.filter(x => x.prep && x.q !== quien && /\b(a|al)\s+(\w+\s+)?$/.test(t.slice(Math.max(0, x.i - 12), x.i))).pop() || {}).q;
      if (!quien && o.length && /^(dic|dec)/.test(m[0])) continue; // 'diciendo' dentro de lo que ya se esta diciendo
      if (!quien && a && antes.habla) quien = antes.habla !== a ? antes.habla : antes.a;
      if (!quien && antes.habla) quien = /^respon/.test(m[0]) || !/\b(mas|tambien|otra vez|volvio)\b/.test(t.slice(ini, corte)) ? antes.a || antes.habla : antes.habla;
      if (!quien) quien = (M.find(x => !x.prep && x.q !== 'Dios') || {}).q; if (!quien || quien === a) { a = undefined; if (!quien) continue; }
      if (!a) a = quien !== antes.habla ? antes.habla : antes.a; if (a === quien) a = undefined; if (!a) a = quienes.find(q => q !== quien);
      if (o.length && o[o.length - 1].quien === quien && i - o[o.length - 1].i < 90) { tope = corte; continue; }
      o.push({ i: Math.min(corte, z + 60), quien, a }); antes.habla = quien; antes.a = a; antes.abierta = true; tope = corte;
    }
    if (!o.length && antes.habla && antes.abierta) { if (NARRA.test(texto)) antes.abierta = false; else o.push({ i: 0, quien: antes.habla, a: antes.a, sigue: true }); }
    return { P: o, M: M.filter(x => quienes.includes(x.q)), t };
  }

  // guion -> escenas y momentos
  function guion(s) {
    const E = [];
    for (const l of s.split('\n').map(x => x.trim()).filter(Boolean)) {
      if (l[0] === '>') { const [, ref, resto] = l.match(/^>\s*(\S+)\s+(.*)$/); for (const a of resto.split(';').map(x => x.trim()).filter(Boolean)) E[E.length - 1].momentos.push([ref, a]); continue; }
      const [cab, gente = '', cosas = '', amb = ''] = l.split('|').map(x => x.trim()), [ref, lugar] = cab.split(/\s+/), lista = x => x.split(/,(?!-?[\d.])/).map(y => y.trim()).filter(Boolean);
      E.push({ ref, lugar: lugar || 'campo', gente: lista(gente).map(ficha), cosas: lista(cosas).map(ficha), amb: lista(amb).map(x => x.split('~')), momentos: [] });
    }
    return E;
  }
  function ficha(s) { // Nombre@x,z^y<~palabra
    const m = s.match(/^([^@^<>~]+)(?:@(-?[\d.]+),(-?[\d.]+))?(?:\^(-?[\d.]+))?([<>])?(?:~(.+))?$/); if (!m) throw new Error('No entiendo "' + s + '"');
    return { id: m[1].trim(), x: m[2] === undefined ? null : +m[2], z: m[3] === undefined ? null : +m[3], y: +m[4] || 0, mira: m[5] ? (m[5] === '<' ? -1 : 1) : 0, cuando: m[6] };
  }

  const T = raiz.Teatro = { llano, reparto, platica, guion, ficha };
  if (typeof module !== 'undefined') module.exports = T;
  if (!raiz.THREE || !raiz.Papel) return;

  // ================= decorados =================
  const { malla, geometria, resplandor, claro, oscuro, mezcla } = Pintor, { caja, circ } = Papel, { figura, COSAS } = Gente, PI = Math.PI, hechos = new Map();
  const una = (k, f) => { if (!hechos.has(k)) hechos.set(k, f()); return hechos.get(k); };
  const azar = s => () => (s = (s * 16807) % 2147483647) / 2147483647, f1 = v => v.toFixed(1);
  // cerro de papel con vegetacion dibujada encima. deco: matas, flores, piedras, surcos, nieve
  function loma(w, h, sem, [borde, cara, sombra], pico, deco = '') {
    return una(['loma', w, h, sem, cara, pico, deco].join(), () => {
      const r = azar(sem * 97 + 13), n = pico ? 6 : 4, P = []; for (let i = 0; i <= n; i++) P.push([w * 100 * i / n, 100 * h * (1 - (.3 + .7 * Math.sin(PI * (i + .15) / (n + .3))) * (pico ? .62 + .42 * r() : .82 + .2 * r()))]);
      const H = h * 100, q = azar(sem * 7 + 3), J = P.map(() => [q(), q()]), linea = (d, k) => { const Q = P.map(([x, y]) => [x, y * k + d]); let s = `M0 ${H} L${Q[0].map(f1).join(' ')}`; for (let i = 1; i < Q.length; i++) { const [x, y] = Q[i], [a, b] = Q[i - 1]; s += pico ? ` L${f1((a + x) / 2 + 6)} ${f1((b + y) / 2 - 9 + 18 * J[i][0])} L${f1(x)} ${f1(y)}` : ` C${f1((a + x) / 2)} ${f1(b)} ${f1((a + x) / 2)} ${f1(y)} ${f1(x)} ${f1(y)}`; } return s + ` L${w * 100} ${H} Z`; };
      const alto = x => { const k = Math.min(n - .001, x / (w * 100) * n), i = k | 0, f = k - i, e = f * f * (3 - 2 * f); return P[i][1] + (P[i + 1][1] - P[i][1]) * (pico ? f : e); }, C = [[linea(0, 1), borde], [linea(9, .97), cara], [linea(H * .42, .62), sombra]], sitio = () => { const x = (.06 + .88 * r()) * w * 100, y = alto(x); return [x, y + 14 + (H - y - 18) * r() * .8]; };
      if (pico) for (let i = 1; i < P.length - 1; i++) { const [x, y] = P[i]; C.push([`M${f1(x)} ${f1(y + 12)} L${f1(x + 14 + 20 * r())} ${f1(y + (H - y) * .5)} L${f1(x - 4)} ${f1(y + (H - y) * .78)}`, sombra, { t: 5, a: .5 }]); if (deco.includes('nieve')) C.push([`M${f1(x - 24)} ${f1(y + 26)} L${f1(x)} ${f1(y + 5)} L${f1(x + 24)} ${f1(y + 27)} L${f1(x + 9)} ${f1(y + 20)} L${f1(x - 2)} ${f1(y + 30)} L${f1(x - 11)} ${f1(y + 19)} Z`, '#fbf8f0', { liso: 1, a: .9 }]); }
      if (deco.includes('surcos')) for (let i = 1; i < 5; i++) C.push([linea(H * .1 * i + 12, .97 - i * .06).replace(/ L[\d.]+ [\d.]+ Z$/, '').replace(/^M0 [\d.]+ L/, 'M'), i % 2 ? sombra : borde, { t: 2.6, a: .45, dentro: 1 }]);
      if (deco.includes('matas')) for (let i = 0; i < w * 3; i++) { const [x, y] = sitio(), e = 5 + 7 * r(); C.push([circ(x, y, e * 1.3, e), mezcla(sombra, cara, r() * .7)], [circ(x + e * .9, y + e * .25, e, e * .75), mezcla(sombra, borde, .45 * r())]); }
      if (deco.includes('flores')) for (let i = 0; i < w * 5; i++) { const [x, y] = sitio(); C.push([circ(x, y, 3), ['#f6c945', '#e8606a', '#fff6e2', '#c98de0'][i % 4], { liso: 1 }], [`M${f1(x)} ${f1(y + 3)} L${f1(x)} ${f1(y + 9)}`, sombra, { t: 1.6 }]); }
      if (deco.includes('piedras')) for (let i = 0; i < w * 2; i++) { const [x, y] = sitio(), e = 5 + 8 * r(); C.push([`M${f1(x - e)} ${f1(y + e * .5)} L${f1(x - e * .5)} ${f1(y - e * .5)} L${f1(x + e * .5)} ${f1(y - e * .6)} L${f1(x + e)} ${f1(y + e * .5)} Z`, mezcla(borde, '#8d8069', .5)]); }
      return geometria(C, w * 50, H, .01, { viento: 0 });
    });
  }
  function ola(w, h, sem, [borde, cara]) { return una(['ola', w, h, sem, cara].join(), () => { const n = Math.round(w * 1.6), a = w * 100 / n, H = h * 100, f = d => { let s = `M0 ${H} L0 ${H * .4 + d}`; for (let i = 0; i < n; i++) s += ` C${a * (i + .3)} ${H * .4 + d} ${a * (i + .35)} ${d} ${a * (i + .62)} ${d} C${a * (i + .5)} ${H * .25 + d} ${a * (i + .75)} ${H * .4 + d} ${a * (i + 1)} ${H * .4 + d}`; return s + ` L${w * 100} ${H} Z`; }, C = [[f(0), borde], [f(7), cara]]; for (let i = 0; i < n; i++) C.push([`M${a * (i + .08)} ${H * .62} C${a * (i + .3)} ${H * .5} ${a * (i + .5)} ${H * .72} ${a * (i + .8)} ${H * .58}`, claro(cara, .55), { t: 3, a: .55 }], [circ(a * (i + .66), 11, 3.4), '#ffffff', { liso: 1, a: .8 }], [circ(a * (i + .78), 16, 2.3), '#ffffff', { liso: 1, a: .7 }]); return geometria(C, w * 50, H, .01); }); }
  const VERDE = [['#d6dd92', '#a3b558', '#7f9345'], ['#c3cd7c', '#83994a', '#5f7a3a']], ARENA = [['#f8dcae', '#e9b478', '#d39558'], ['#f3ca92', '#dc995a', '#bf7340']], ROCA = [['#e2d6bd', '#b0a289', '#8d7f67'], ['#d3c6ab', '#978a71', '#746850']], AZUL = [['#d6eeee', '#5fa9c2'], ['#bfe0e6', '#3f8aa8'], ['#a9d0dc', '#2c6c8c']], GRIS = [['#949eaa', '#65737f', '#4a5661'], ['#77828e', '#4c5864', '#37414c']], LEJOS = [['#c9d9d4', '#9dbab6', '#84a5a4'], ['#e8cfae', '#d4b592', '#bf9d7c'], ['#a9b4bd', '#8894a0', '#727e8a']];
  const pared = (k, capas) => una('pared' + k, () => geometria(capas(), 400, 280, .01));
  const cerros = (c, p, h = 1, d = '', l = 0) => [[loma(3.6, 2.9 * h, 41, LEJOS[l], 1, l ? '' : 'nieve'), -1.7, -3.4], [loma(3.9, 2.5 * h, 45, LEJOS[l], 1, l ? '' : 'nieve'), 2.0, -3.5], [loma(4.4, 2.1 * h, 3, c[1], p, d), -2.3, -2.5], [loma(4.6, 1.8 * h, 8, c[1], p, d), 2.3, -2.6], [loma(3.6, 1.25 * h, 5, c[0], p, d), -2.9, -1.9], [loma(3.4, 1.1 * h, 11, c[0], p, d), 3.0, -1.95]];
  const cosa = (t, x, z, e = 1, m = 1) => [figura(t).geo, x, z, e, m], nubes = (n = 2) => [[-2.9, 3.1, .8], [2.6, 3.4, .95], [.3, 3.8, .7], [-1.4, 4.0, .6]].slice(0, n).map(([x, y, e]) => ({ geo: figura('nube').geo, x, z: -3.3, e, y, nada: 1 })), aves = (n = 3) => Array.from({ length: n }, (_, i) => ({ ave: i, geo: una('avecita', () => geometria([['M0 10 C10 -4 20 -2 26 8 C32 -2 42 -4 52 10 C42 6 34 8 26 16 C18 8 10 6 0 10 Z', '#5b5148']], 26, 10, .0085, { borde: 2 })), x: 0, z: -3, e: .8 + i * .12, y: 3.1 + i * .35 }));
  const flor = (x, z, e = 1) => cosa('flores', x, z, e), mata = (x, z, e = 1) => cosa('mata', x, z, e);
  const LUGARES = {
    nada: () => [], campo: () => [...cerros(VERDE, 0, 1, 'matas flores'), cosa('arbol', -3.9, -1.3, 1.05), cosa('arbol', 4.0, -1.5, .9, -1), flor(-3.1, .3), flor(3.4, .2, .9), ...nubes(), ...aves()], camino: () => [...cerros(VERDE, 0, .9, 'matas'), cosa('palmera', 3.9, -1.3, .95), cosa('arbol', -4.0, -1.4, .9), mata(-3.2, .2), [una('senda', () => geometria([['M60 0 C40 30 110 50 70 90 C40 120 -10 130 -30 170 L70 170 C90 130 140 110 130 70 C124 40 84 30 86 0 Z', '#ecd2a0'], ['M74 8 C64 34 118 56 88 96 C60 126 30 136 20 166', '#c9a671', { t: 3, a: .6 }]], 50, 170, .009)), .2, -2.2], ...nubes(), ...aves()],
    desierto: () => [...cerros(ARENA, 0, 1, 'surcos piedras', 1), cosa('cactus', -3.9, -1.0, .9), [loma(1.1, .5, 21, ROCA[0], 1), -3.0, .1], [loma(.9, .4, 23, ROCA[0], 1), 3.6, .2], mata(4.0, -.9, .8), ...aves(2)], valle: () => [...cerros(GRIS, 1, .9, 'piedras', 2), [loma(1.2, .5, 21, ROCA[1], 1), 3.6, .1], cosa('arbolSeco', -3.9, -1.2)],
    monte: () => [[loma(3.6, 2.6, 41, LEJOS[0], 1, 'nieve'), -2.4, -3.4], [loma(5.2, 3.9, 4, ROCA[0], 1, 'piedras nieve'), .9, -2.8], [loma(3.6, 1.7, 9, ROCA[1], 1, 'matas'), -2.8, -2.2], [loma(3.0, 1.2, 15, ROCA[1], 1, 'matas'), 3.2, -1.95], cosa('arbol', -4.0, -1.2, .7), mata(3.7, .2), ...nubes(3), ...aves(2)], cueva: () => [[una('cueva', () => geometria([['M0 280 C10 120 120 10 400 0 C680 10 790 120 800 280 L640 280 C630 150 540 92 400 90 C260 92 170 150 160 280 Z', '#8d8069'], ['M40 280 C60 140 160 40 400 34 C640 40 740 140 760 280 L640 280 C630 150 540 92 400 90 C260 92 170 150 160 280 Z', '#a89a80'], ['M150 280 C150 130 260 80 400 80 C540 80 650 130 650 280 Z', '#2c2320'], ['M260 86 L272 130 L284 84 M400 80 L410 118 L422 80 M520 90 L530 128 L544 96', '#8d8069', { t: 12 }], ['M90 220 L130 190 M700 200 L660 170 M220 80 L250 60 M560 60 L600 90', '#6d6250', { t: 5, a: .6 }]], 400, 280, .0105)), 0, -2.0], [loma(1.2, .5, 21, ROCA[0], 1), -3.7, .1], mata(3.8, .1, .8)],
    ciudad: () => [[loma(4.0, 2.7, 43, LEJOS[1], 1), -1.8, -3.4], cosa('muro', 1.3, -2.3, 1.15), cosa('casa', -3.0, -2.1, 1.1), cosa('casa', -1.3, -2.6, .95, -1), cosa('palmera', -4.1, -1.3, .9), cosa('jarras', 3.9, .1, .5), ...nubes(), ...aves(2)], pueblo: () => [[loma(4.2, 2.6, 47, VERDE[1], 0, 'matas'), 1.0, -3.3], cosa('casa', -3.2, -2.0, 1.1), cosa('casa', 3.2, -2.0, 1.1, -1), cosa('casa', -1.1, -2.6, .95), cosa('casa', 1.2, -2.6, .9, -1), cosa('palmera', 4.2, -1.2, .95), cosa('jarras', -3.9, .1, .5), ...nubes(), ...aves(2)],
    campamento: () => [...cerros(ARENA, 0, .85, 'surcos', 1), cosa('tienda', -3.4, -1.2, 1.9), cosa('tienda', 3.4, -1.2, 1.9, -1), cosa('tienda', -1.5, -1.75, 1.6), cosa('tienda', 1.6, -1.75, 1.6, -1), cosa('fogata', 3.4, .3, .55), ...aves(2)], tienda: () => [...cerros(ARENA, 0, .75, 'surcos', 1), cosa('tienda', 2.6, -1.4, 2.6), cosa('palmera', -3.8, -1.4, 1), cosa('jarras', -3.4, .1, .5), ...nubes(1)],
    palacio: () => [[pared('palacio', () => [[caja(20, 20, 760, 260), '#8a3f5c'], ...Array.from({ length: 9 }, (_, i) => [`M${60 + i * 88} 60 L${76 + i * 88} 84 L${60 + i * 88} 108 L${44 + i * 88} 84 Z`, '#a85575', { liso: 1, a: .6 }]), [caja(0, 4, 800, 28), '#e8b84a'], ['M0 24 L800 24', '#b8862a', { t: 4 }], ['M320 280 L320 120 C320 60 480 60 480 120 L480 280 Z', '#4a1d36'], ['M334 280 L334 124 C334 78 466 78 466 124 L466 280', '#e8b84a', { t: 5 }], ...[40, 220, 540, 720].flatMap(x => [[caja(x, 32, 40, 248), '#f6e6c0'], [`M${x + 11} 50 L${x + 11} 262 M${x + 20} 50 L${x + 20} 262 M${x + 29} 50 L${x + 29} 262`, '#c9ae7c', { t: 2.4, a: .7 }], [caja(x - 8, 32, 56, 15), '#e8b84a'], [caja(x - 8, 264, 56, 16), '#e8b84a']]), ['M80 32 C90 130 130 170 214 180 L214 32 Z', '#c23a4c'], ['M720 32 C710 130 670 170 586 180 L586 32 Z', '#c23a4c'], ['M110 36 C120 110 150 146 206 160 M150 36 C156 90 176 120 208 134 M690 36 C680 110 650 146 594 160 M650 36 C644 90 624 120 592 134', '#8d2234', { t: 4, a: .6 }]]), 0, -2.3, 1.12], cosa('antorchaPared', -2.0, -1.9, .8), cosa('antorchaPared', 2.0, -1.9, .8)],
    templo: () => [[pared('templo', () => [[caja(30, 26, 740, 254), '#e6cf98'], ...Array.from({ length: 5 }, (_, i) => [`M40 ${70 + i * 44} L760 ${70 + i * 44}`, '#c4a566', { t: 2.4, a: .6 }]), [caja(0, 6, 800, 28), '#f8ecce'], ['M0 27 L800 27', '#d3a94a', { t: 5 }], [caja(262, 52, 276, 228), '#e8b84a'], ['M284 280 L284 74 L516 74 L516 280 Z', '#23528a'], ['M310 80 L306 278 M340 80 L338 278 M370 80 L370 278 M430 80 L430 278 M460 80 L462 278 M490 80 L494 278', '#163a66', { t: 5, a: .55 }], [caja(392, 76, 16, 204), '#b3242f'], ...[330, 470].map(x => [`M${x} 130 L${x + 12} 150 L${x} 170 L${x - 12} 150 Z`, '#e8b84a']), ...[40, 170, 590, 720].flatMap(x => [[caja(x, 34, 44, 246), '#fffaf0'], [`M${x + 12} 54 L${x + 12} 262 M${x + 22} 54 L${x + 22} 262 M${x + 32} 54 L${x + 32} 262`, '#d3c4a2', { t: 2.4, a: .8 }], [caja(x - 8, 34, 60, 14), '#e8b84a'], [caja(x - 8, 264, 60, 16), '#e8b84a']])]), 0, -2.4, 1.15], cosa('candelabro', -3.7, -.3, .75), cosa('candelabro', 3.7, -.3, .75)],
    casa: () => [[pared('casa', () => [[caja(40, 30, 720, 250), '#ecd2a6'], ...[[70, 60], [300, 70], [500, 220], [700, 170], [260, 240], [90, 230]].map(([x, y]) => [`M${x} ${y} C${x + 14} ${y - 5} ${x + 26} ${y + 5} ${x + 40} ${y}`, '#c9a671', { t: 3, a: .6 }]), [caja(20, 14, 760, 24), '#a9824f'], ...[80, 220, 360, 500, 640].map(x => [caja(x, 26, 22, 22), '#8a5f3e']), [caja(130, 90, 90, 80), '#8fc6da'], ['M132 150 C160 128 190 140 218 126 L218 168 L132 168 Z', '#9db55a', { liso: 1 }], [caja(122, 82, 106, 10), '#8a5f3e'], [caja(122, 168, 106, 10), '#8a5f3e'], [caja(172, 90, 6, 80), '#8a5f3e'], [caja(540, 110, 140, 10), '#8a5f3e'], [circ(570, 96, 13, 15), '#c96a3f'], [circ(608, 98, 10, 13), '#d98a54'], [circ(645, 95, 14, 16), '#b35a33'], ['M340 280 L340 130 C340 90 460 90 460 130 L460 280 Z', '#7a5236'], ['M366 122 L366 278 M400 104 L400 278 M434 122 L434 278', '#54361f', { t: 4, a: .7 }], [circ(446, 200, 5), '#e8b84a'], ['M560 180 L700 180 L692 250 L568 250 Z', '#a2402f'], ['M566 200 L696 200 M568 218 L694 218 M570 236 L692 236', '#f0cf7a', { t: 4 }]]), 0, -2.1, 1.1], cosa('jarras', -3.6, .1, .7), cosa('lamparita', 3.6, -.1, .8)],
    carcel: () => [[pared('carcel', () => [[caja(40, 20, 720, 260), '#6d6457'], ...Array.from({ length: 22 }, (_, i) => [caja(46 + (i % 6) * 118 + (i / 6 | 0) % 2 * 40, 30 + (i / 6 | 0) * 62, 112, 56), i % 3 ? '#92887a' : '#7d7466']), [caja(330, 54, 140, 100), '#1c2630'], ['M340 150 L400 60 L460 150 Z', '#2f4256', { liso: 1 }], ...[350, 380, 410, 440].map(x => [caja(x, 54, 9, 100), '#bcae95']), ['M120 90 C116 130 130 150 124 190 M640 80 C646 120 632 150 640 200', '#4a4238', { t: 6 }], ...[110, 134, 158, 178].map((y, i) => [circ(124, y + 10, 6, 8), '#4a4238', { t: 3 }])]), 0, -2.0, 1.1], [una('rejas', () => geometria([0, 26, 52, 78, 104].map(x => [caja(x, 0, 8, 230), '#5a5046']).concat([[caja(0, 0, 112, 10), '#5a5046'], [caja(0, 110, 112, 9), '#5a5046']]), 55, 230, .01)), 3.9, -.9]],
    huerto: () => [...cerros(VERDE, 0, .85, 'matas flores'), cosa('arbol', -3.8, -1.1, 1.15), cosa('arbolFruto', 3.7, -1.4, .9), cosa('arbol', -1.9, -1.9, .95, -1), cosa('arbol', 1.7, -2.0, 1), flor(-3.0, .3), flor(3.1, .35, 1.1), mata(4.1, .2), ...nubes(1), ...aves(3)], trigal: () => [...cerros(VERDE, 0, .8, 'surcos'), ...[-3.8, -2.6, -1.3, 1.3, 2.6, 3.8].map((x, i) => cosa('trigo', x, -1.5 - i % 2 * .35, 1.3)), cosa('arbol', 4.2, -2.0, .85), ...nubes(), ...aves(3)],
    establo: () => [...cerros(VERDE, 0, .7, 'matas').slice(0, 4), [pared('establo', () => [[caja(120, 70, 560, 210), '#7a5636'], ...[150, 210, 270, 330, 390, 450, 510, 570, 630].map(x => [`M${x} 84 L${x} 278`, '#543a24', { t: 5, a: .7 }]), ['M60 90 L400 0 L740 90 L740 114 L400 28 L60 114 Z', '#e0b04a'], ['M90 92 L400 12 L710 92 M120 100 L400 26 L680 100', '#a97c2a', { t: 3, a: .7 }], [caja(110, 90, 24, 190), '#93663f'], [caja(666, 90, 24, 190), '#93663f'], ['M150 280 C170 240 260 250 280 280 Z M520 280 C540 246 630 246 650 280 Z', '#e8bf5a']]), 0, -2.0, 1.1]],
    cielo: () => [cosaN('nube', -3.3, -2.0, 1.7), cosaN('nube', 3.2, -2.1, 1.8, -1), cosaN('nube', -1.1, -2.9, 2.1), cosaN('nube', 1.7, -3.0, 1.9), cosaN('nube', -4.0, .3, .8), cosaN('nube', 4.0, .3, .75, -1)]
  };
  const cosaN = (t, x, z, e, m) => cosa(t, x, z, e, m);
  const PINTA = { mar: [AZUL, 1], rio: [AZUL, .62], abismo: [[['#7d90a8', '#3a5070'], ['#66809a', '#283e5a'], ['#50667e', '#1a2c42']], 1.25], sangre: [[['#e09a8a', '#b83a4c'], ['#d07a80', '#9a3048'], ['#c0606c', '#7f2438']], .62] }, ORILLA = { mar: () => [[loma(4.4, 1.2, 31, LEJOS[0]), -2.3, -3.2], [loma(4.2, .95, 33, VERDE[0], 0, 'matas'), 2.4, -3.0], ...nubes(3), ...aves(3)], rio: () => [...cerros(VERDE, 0, .85, 'matas flores'), cosa('palmera', -4.0, -1.6, .95), cosa('juncos', 3.9, .2, .9), cosa('juncos', -3.7, .3, .75), ...nubes(1), ...aves(2)], sangre: () => [...cerros(ARENA, 0, .85, 'surcos', 1), cosa('palmera', 4.0, -1.6, .95), cosa('juncos', -3.8, .2, .9)], abismo: () => [] };
  T.LUGARES = LUGARES; T.PINTA = PINTA;

  // que hace el cuerpo segun lo que dice el texto (con acentos: 'oró' no es 'oro')
  const pal = s => new RegExp('(?<![a-záéíóúñü])(' + s + ')(?![a-záéíóúñü])', 'i');
  const GESTOS = [['llora', pal('llor[a-záéíóú]*|lament[a-záéíóú]*|gimi[a-záéíóú]*|endech[a-záéíóú]*|lágrimas|entristeci[a-záéíóú]*|triste|tristeza|gemid[oa]s?')], ['ora', pal('or[óaé]|oraron|oraba|oraban|orando|orad|orar|oración|oraciones|rogó|rogaron|ruego|rogaba|suplic[a-záéíóú]*|ayun[a-záéíóú]*|invoc[a-záéíóú]*')], ['baila', pal('danz[a-záéíóú]*|bail[a-záéíóú]*|salt[óa]|saltaba|saltando|saltaron')], ['alaba', pal('alab[a-záéíóú]*|cant[óae]|cantaron|cantad|cantaré|cantar|cántico|glorific[a-záéíóú]*|loor|gozo|gozaos|gozaron|regocij[a-záéíóú]*|alegr[a-záéíóú]*|júbilo|aleluya|hosanna|ensalz[a-záéíóú]*|exalt[a-záéíóú]*')], ['teme', pal('temi[óo]|temieron|temor|temores|tembl[a-záéíóú]*|espant[a-záéíóú]*|turb[óa]|turbaron|atemoriz[a-záéíóú]*|miedo|pavor|asombr[a-záéíóú]*')], ['golpea', pal('hiri[óe]|hirieron|herir|mat[óea]|mataron|matar|pele[óaé]|pelearon|pelear|azot[a-záéíóú]*|degoll[a-záéíóú]*|destru[a-záéíóú]*|quebr[a-záéíóú]*|cortó|combat[a-záéíóú]*|batalla')], ['abraza', pal('abraz[a-záéíóú]*|bes[óa]|besaron|besad|am[óa]|amaba|amado|amados|amor|amaos|amar[a-záéíóú]*')], ['come', pal('com[ií][óa]?|comieron|comían|comer|comed|coméis|comerá[sn]?|beb[a-záéíóú]*|cen[óa]|cenar')], ['escribe', pal('escrib[a-záéíóú]*|escrito|escrita')], ['bendice', pal('bendi[jg][a-záéíóú]*|bendic[a-záéíóú]*|bendito|ungi[a-záéíóú]*|san[óa]|sanaba|sanaré|perdon[a-záéíóú]*|gracia|paz')], ['lanza', pal('ech[óa]|echaron|echad|arroj[a-záéíóú]*|lanz[óa]|sembr[a-záéíóú]*')], ['da', pal('di[óo]|dieron|dar|dad|daré|diole|dioles|entreg[a-záéíóú]*|ofrec[a-záéíóú]*|present[óa]|traj[oe]|trajeron|traed')], ['toma', pal('tom[óa]|tomaron|tomando|tomad|recogi[a-záéíóú]*|cogi[a-záéíóú]*|llev[óa]|llevaron')], ['mira', pal('mir[óa]|miraba|mirando|mirad|vi[óo]|vieron|viendo|ver|ved|ojos|busc[a-záéíóú]*')], ['piensa', pal('pens[óa]|pensaba|pensamiento[s]?|consider[a-záéíóú]*|medit[a-záéíóú]*|maravill[a-záéíóú]*|sabidur[a-záéíóú]*|entend[a-záéíóú]*|sabio|corazón|acord[a-záéíóú]*')], ['avergonzado', pal('averg[a-záéíóú]*|vergüenza|call[óa]|callaron|enmudeci[a-záéíóú]*|confus[a-záéíóú]*|pecado|pecados|pecad[a-záéíóú]*')], ['senala', pal('mand[óa]|mandamiento[s]?|envi[óa]|enviaron|orden[óa]|he aquí|ley')], ['triunfa', pal('venci[a-záéíóú]*|victoria|poder|fuerza|fuerte|esforz[a-záéíóú]*|libr[óa]|salv[óa]|salvación')]];
  T.gestoDe = txt => { let m = null; for (const [g, re] of GESTOS) { const r = re.exec(txt); if (r && (!m || r.index < m[1] - 25)) m = [g, r.index]; } return m; };
  const CARGA = { bebe: 2, cantaro: 2, cesta: 2, arpa: 2, cordero: 2, libro: 2, red: 2 };

  // ================= puesta en escena =================
  T.puesta = h => ({ dur, versos, pista, suena, vaiven, escenario: fuera, estado, alt, sol, cielo, lin, suave, rebote, caida, lineal, usadas = new Set() }) => {
    const G = 1.6, escenario = new THREE.Group(); fuera.add(escenario);
    // el teatro se para en la orilla de arriba de la hoja; si te acercas a leer, baja contigo para no salirse de la vista
    pista(() => { const A = estado.ancla || { x: 0, z: 0, e: 1 }, e = G * A.e; escenario.scale.setScalar(e); escenario.position.set(A.x, alt(0) - .36 * e, -4.75 + A.z); }, 0);
    const R = h.R || reparto(h.quienes), E = h.escenas || guion(h.guion), S = .36, r = azar(7), avisos = h.avisos = [], fondoZ = z => z < -.5 ? -.55 + (z + .5) * .42 : z * .62; // de adelante (0.8) a atras (-1.9)
    const indice = ref => { if (typeof ref === 'number') return ref; const [c, v] = ref.split(':').map(Number), i = versos.findIndex(x => x && x.c === c && x.v === v); if (i < 0) avisos.push(`${h.id}: no esta ${ref}`); return Math.max(1, i); };
    const llanos = versos.map(v => v ? llano(v.t) : ''), cuando = (v, i) => dur[v] * (.02 + .9 * i / Math.max(1, versos[v].t.length));
    const enPalabra = (v, p, si = .3) => { if (p === undefined) return dur[v] * si; if (/^[\d.]+$/.test(p)) return dur[v] * +p; const i = llanos[v].search(new RegExp('\\b' + llano(p))); if (i < 0) avisos.push(`${h.id}: "${p}" no esta en ${versos[v].c}:${versos[v].v}`); return i < 0 ? dur[v] * si : cuando(v, i); };
    if (!estado.adorno) estado.adorno = new THREE.Group();

    // ----- ambiente -----
    const amb = { noche: 0, luz: 0, dios: 0 }, K = {}, canal = n => K[n] || (amb[n] = 0, K[n] = pista(a => { amb[n] = a; }, 0));
    for (const n of ['noche', 'tinieblas', 'tarde', 'luz', 'dios']) canal(n);
    const cA = lin('#fff0d2'), cN = lin('#8fb0f0'), cT = lin('#ff9d4d'), hA = lin('#fff8ea'), hN = lin('#8a9fd8');
    pista(() => { const n = Math.max(amb.noche, amb.tinieblas), t = amb.tarde, l = Math.max(amb.luz, amb.dios * .7); sol.position.set(-5 - 4 * t, 11 - 6 * t, 7 + t); sol.intensity = .72 - .3 * n + .16 * l; cielo.intensity = .78 - .16 * n + .12 * l - .12 * t; sol.color.copy(cA).lerp(cT, t * .75).lerp(cN, n * (1 - l * .6)); cielo.color.copy(hA).lerp(hN, n * (1 - l * .7)); estado.viento = 1; }, 0);
    const brillo = (y, z, k, canales, n) => { const m = malla(una('halo' + n, () => resplandor(n))), g = new THREE.Group(); m.castShadow = m.receiveShadow = false; g.add(m); g.position.set(0, S + y, z); escenario.add(g); pista(() => { const p = Math.max(...canales.map(c => amb[c])) * estado.cierre; g.visible = p > .02; g.scale.setScalar(Math.max(.01, p * k)); }, 0); vaiven.push(t => { m.rotation.z = t * .07; m.scale.setScalar(1 + Math.sin(t * 1.7) * .04); g.rotation.x = -estado.inclina; }); };
    brillo(3.3, -1.15, 1.5, ['dios'], 22); brillo(1.9, -1.7, 3.0, ['luz'], 28);
    const tiene = n => E.some(e => e.amb.some(a => a[0] === n) || e.momentos.some(m => m[1].includes('+' + n)));
    if (tiene('noche')) { // estrellas y luna colgadas detras
      const g = new THREE.Group(), e = una('estrellita', () => geometria([['M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z', '#ffe98a', { liso: 1 }]], 0, 0, .014, { brilla: true, grueso: 0, borde: 1 })); g.position.set(0, S, -1.75); escenario.add(g);
      const L = Array.from({ length: 22 }, (_, i) => { const m = malla(e); m.castShadow = false; m.position.set(-4.0 + 8 * (i + r()) / 22, 2.2 + r() * 1.7, r() * .2); m.userData.k = .5 + r() * .9; g.add(m); return m; }), luna = malla(figura('luna').geo); luna.castShadow = false; luna.position.set(2.9, 2.5, .1); g.add(luna);
      pista(() => { const p = amb.noche * estado.cierre; g.visible = p > .02; g.rotation.x = -estado.inclina; g.scale.set(1, Math.max(.01, p), 1); }, 0); vaiven.push(t => { if (g.visible) L.forEach((m, i) => { m.scale.setScalar(m.userData.k * (.75 + .4 * Math.sin(t * 2.4 + i * 1.7))); m.rotation.z = t * .2 + i; }); });
    }
    // motas de luz que flotan: polen de dia, luciernagas de noche
    if (!estado.sencillo) { const N = 16, g = una('mota', () => resplandor(0)), P = Array.from({ length: N }, () => { const m = malla(g); m.castShadow = m.receiveShadow = false; escenario.add(m); return [m, -3.8 + 7.6 * r(), .4 + r() * 2.2, -.8 + 1.6 * r(), r() * 6]; }); pista(() => { const on = estado.cierre > .5; for (const [m] of P) m.visible = on; }, 0); vaiven.push(t => { const n = Math.max(amb.noche, amb.luz * .8), k = .035 + .05 * n; for (const [m, x, y, z, f] of P) { m.position.set(x + Math.sin(t * .35 + f) * .5, S + y + Math.sin(t * .6 + f * 2) * .3, z); m.scale.setScalar(k * (.6 + .5 * Math.sin(t * (1.2 + n) + f * 3))); } }); }
    const CAE = { lluvia: ['#a9dcee', .022, .3, 6], granizo: ['#f3fafc', .07, .07, 7], nieve: ['#ffffff', .06, .06, .9], fuegocielo: ['#ff9a3a', .06, .2, 5], mana: ['#fff8e4', .06, .05, 1.3], ceniza: ['#8a8078', .05, .05, 1.0], langostas: ['#8a8a34', .11, .05, 2.2], petalos: ['#f3a5b0', .08, .06, .8] };
    for (const n in CAE) if (tiene(n)) {
      canal(n); const [c, w, l, v] = CAE[n], N = 100, m = new THREE.InstancedMesh(new THREE.BoxGeometry(w, l, .015), new THREE.MeshBasicMaterial({ color: lin(c) }), N), M = new THREE.Matrix4(), P = Array.from({ length: N }, () => [-4 + 8 * r(), r() * 4.4, -1.6 + 2.6 * r()]); m.frustumCulled = false; escenario.add(m);
      pista(() => { m.visible = amb[n] * estado.cierre > .03; m.count = Math.round(N * amb[n]); }, 0); vaiven.push(t => { if (m.visible) { P.forEach(([x, y, z], i) => { M.makeTranslation(v < 2.5 ? x + Math.sin(t * (n === 'langostas' ? 3 : 1.1) + i) * .3 : x, S + 4.2 - (y + t * v) % 4.2, z); m.setMatrixAt(i, M); }); m.instanceMatrix.needsUpdate = true; } });
    }

    // ----- decorados -----
    const dec = {}; let actual = null;
    const decorado = n => {
      if (dec[n]) return dec[n]; let p0 = 0; const k = pista(a => { p0 = a; }, 0), abre = pista(a => { abre.v = a; }, 0); abre.v = 0; dec[n] = { k, abre };
      const poner = (o, i) => { const [geo, x, z, e = 1, m = 1] = Array.isArray(o) ? o : [o.geo, o.x, o.z, o.e, 1], g = new THREE.Group(), q = malla(geo), alza = o.y || 0; q.scale.set(e * m, e, e); g.add(q); g.position.set(x * .93, S - .04, fondoZ(z)); escenario.add(g); usadas.add(geo);
        pista(() => { const p = Math.max(0, Math.min(1.12, p0 * (1 + i * .05) - i * .05)) * estado.cierre; g.visible = p > .01; g.rotation.x = -(1 - p) * PI / 2 - estado.inclina * p; }, 0);
        if (alza) { q.position.y = alza; q.castShadow = false; } if (o.nada) vaiven.push(t => { q.position.x = Math.sin(t * .13 + i * 2) * .5; }); if (o.ave !== undefined) vaiven.push(t => { const u = (t * .05 + o.ave * .37) % 1; q.position.set(-5 + 10 * u, alza + Math.sin(t * 1.1 + o.ave * 2) * .18, 0); q.scale.set(e, e * (.35 + .75 * Math.abs(Math.sin(t * 6 + o.ave * 2))), e); }); return g; };
      if (!PINTA[n]) { if (!LUGARES[n]) throw new Error('No existe el lugar ' + n); LUGARES[n]().filter(o => !estado.sencillo || o.ave === undefined).forEach(poner); return dec[n]; }
      ORILLA[n]().forEach(poner); const [C, alto] = PINTA[n]; // agua: hileras de olas, partidas en el doblez para poder abrirse
      [[-2.3, 1.15, 2], [-1.5, .9, 1], [-.7, .62, 0]].forEach(([z, a, c], i) => [-1, 1].forEach(s => { const g = poner([ola(4.8, a * alto, i, C[c]), s * 2.35, z], i); vaiven.push(t => { const o = abre.v; g.position.x = s * (2.2 + o * 2.5) + Math.sin(t * .9 + i * 1.4) * .16 * (1 - o); g.children[0].position.y = Math.sin(t * 1.3 + i * 2 + s) * .06 - .08; g.children[0].scale.y = 1 + o * 1.5 + Math.sin(t * 1.1 + i) * .05; }); }));
      return dec[n];
    };
    const cambiar = (v, t, n) => { if (n === actual) return; if (actual) decorado(actual).k.push([v, t, .5, 0]); decorado(n).k.push([v, t + (actual ? .45 : .1), 1, 1, rebote]); suena(v, t + .4, 'papel'); actual = n; };

    // ----- figuras -----
    const LLAMA = /^(fuego|zarza|horno|carro|fogata|candelabro|lamparas|lamparita|antorchaPared)$/, VUELA = /^(paloma|cuervo|langosta|aguila|abeja|mariposa)$/, FLOTA = /^(arca|barca|pezGrande)$/, ANIMAL = /^(oveja|ovejas|carnero|cordero|leon|oso|camello|burro|vaca|caballo\w*|cerdo|gallo|rana|perro|lobo|ciervo|zorro|cabra|bestia|dragon|elefante|hormiga|toro)$/, ALTO = { luna: 2.4, solP: 2.1, estrella: 2.5, rayo: 1.5, mano: 1.7 };
    class Figura {
      constructor(tipo, i, esc = 1, persona = false) {
        if (tipo === 'tienda') esc *= 1.7; const F = figura(tipo, i); esc *= F.cosa ? (F.alto > 2.4 ? 1 : 1.14) : 1.24; const g = new THREE.Group(), c = new THREE.Group(), k = new THREE.Group(), base = tipo.split('+')[0]; usadas.add(F.geo); usadas.add(F); this.cosa = F.cosa; if (!F.geo.boundingBox) F.geo.computeBoundingBox(); this.ancho = (F.geo.boundingBox.max.x - F.geo.boundingBox.min.x) * esc; this.esc = esc * (F.esc || 1); this.m = 1; this.n = 0; this.dentro = false; this.X = 0; this.Z = 0; this.G = {}; this.geo = F.geo;
        const M = F.cosa ? null : Muneco.cuerpo(F.geo), malla0 = M ? M.m : malla(F.geo); k.add(malla0); c.add(k); g.add(c); escenario.add(g); let x = 0, y = 0, cae = 0, crece = 1, pp = 0; const e = this.esc, fase = r() * 6, st = this.st = { anda: 0, paso: 0, habla: 0, dobla: 0, cae: 0, gestos: {}, lleva: F.lleva ? CARGA[F.lleva] || 1 : 0 };
        this.pop = pista(p => { p *= estado.cierre; pp = p; g.visible = p > .01; g.rotation.x = -(1 - p) * PI / 2 - estado.inclina * p; }, 0);
        this.kx = pista(a => { x = a; }, 0); this.kz = pista(a => { g.position.z = fondoZ(a); }, 0); this.ky = pista(a => { y = a; }, 0); this.kp = pista(p => { st.paso = p; }, 0); this.ka = pista(a => { st.anda = a; }, 0);
        this.vuelta = pista(m => { c.scale.x = Math.abs(m) < .06 ? .06 : m; }, 1); this.kd = pista(a => { st.dobla = a; }, 0); this.kc = pista(a => { cae = st.cae = a; }, 0); this.kt = pista(a => { crece = a; }, 1); this.voz = pista(a => { st.habla = a; }, 0);
        pista(() => { g.position.x = x * .93; g.position.y = S + .015 + y + Math.abs(cae) * .12; k.scale.set(e * crece * (1 + (1 - Math.min(1, pp)) * .25), e * crece * Math.min(1.06, .6 + pp * .4), e * crece); }, 0);
        const altoB = F.cosa ? .55 * F.alto : 1.36, ondas = F.cosa && !persona ? [] : [0, 1].map(() => { const m = malla(una('arquito', () => geometria([['M7.3 -6.8 C10 -3.6 10 3.6 7.3 6.8', '#fff0b8', { t: 1.6 }]], 0, 0, .1, { brilla: true, grueso: 0, borde: 0 }))); m.castShadow = m.visible = false; c.add(m); return m; });
        const llama = LLAMA.test(base), vuela = VUELA.test(base), flota = FLOTA.test(base), nube = /^nube/.test(base), animal = ANIMAL.test(base), claroS = /^(luna|solP|arcoiris|estrella|rayo|mano)$/.test(base), Q = malla0; if (claroS) Q.castShadow = false; const y0 = ALTO[base] || 0; Q.position.y = y0;
        vaiven.push(t => {
          if (!g.visible) return; const en = PINTA[ahoraL.v] && (flota || y > .3) ? Math.sin(t * 1.2) : 0;
          if (M) { Muneco.posar(M.h, t, fase, st); k.rotation.z = cae * PI / 2 * .96; k.position.y = en * .06; }
          else { k.rotation.z = cae * PI / 2 * .96 + (animal ? Math.sin(st.paso * PI) * .05 * st.anda : 0) + (flota ? Math.sin(t * .9 + fase) * .03 : 0) - st.dobla * .1; k.position.y = en * .07 + (animal ? Math.abs(Math.sin(st.paso * PI)) * .07 * st.anda : 0); const q = Math.sin(t * 1.6 + fase);
            if (animal) Q.scale.set(1 + q * .012, (1 - st.dobla * .3) * (1 - q * .018 + Math.max(0, Math.sin(t * .8 + fase * 3) - .8) * .22), 1); else if (llama) Q.scale.set(1 + Math.sin(t * 7 + fase) * .03, 1 + Math.sin(t * 9 + fase) * .045 + Math.sin(t * 14) * .02, 1); else if (vuela) { k.position.y = (base === 'abeja' || base === 'mariposa' ? 1.0 : 1.7) + Math.sin(t * 2.2 + fase) * .16; k.position.x = Math.sin(t * .8 + fase) * .25; Q.scale.set(1, .72 + .36 * Math.abs(Math.sin(t * (base === 'aguila' ? 2.4 : 7) + fase)), 1); } else if (/^(estrella|mano|corazon)$/.test(base)) Q.scale.setScalar(1 + Math.sin(t * 3) * .07); else if (nube) k.position.set(Math.sin(t * .5 + fase) * .2, 2.2, 0); else if (base === 'solP') Q.rotation.z = t * .1; }
          ondas.forEach((o, j) => { const q = (t * .9 + j * .5) % 1, v = st.habla; o.visible = v >= .05 && q < .85 && !st.cae; if (o.visible) { o.position.set((F.cosa ? .4 * F.alto : .2) * e, altoB * e * (1 - .3 * st.dobla), .12); o.scale.setScalar((.18 + q * .34) * v * e); } });
        });
      }
      gesto(v, t, d, n) { if (this.cosa || !Muneco.POSES[n]) return; const G = this.G[n] || (this.G[n] = pista(a => { this.st.gestos[n] = a; }, 0)); G.push([v, t, .4, 1], [v, t + Math.max(.5, d), .45, 0]); }
      en(v, t, x, z, mira, y = 0) { if (this.dentro) return this.va(v, t, x, z, mira, y); this.kx.push([v, t, 0, x]); this.kz.push([v, t, 0, z]); this.ky.push([v, t, 0, y]); this.kc.push([v, t, 0, 0]); this.kd.push([v, t, 0, 0]); this.kt.push([v, t, 0, 1]); this.vuelta.push([v, t, 0, mira]); this.pop.push([v, t, .75, 1, rebote]); this.dentro = true; this.caido = false; this.X = x; this.Z = z; this.Y = y; this.m = mira; suena(v, t, 'papel'); }
      sale(v, t, d = .45) { if (this.dentro) this.pop.push([v, t, d, 0]); this.dentro = false; }
      va(v, t, x, z, mira, y = this.Y || 0, d) { const l = Math.hypot(x - this.X, z - this.Z); if (y !== this.Y) { this.ky.push([v, t, 1, y]); this.Y = y; } if (l < .05) { if (mira) this.mira(v, t, mira); return; } const m = Math.abs(x - this.X) > .1 && !this.cosa ? Math.sign(x - this.X) : this.m; d = d || Math.min(3.2, Math.max(.9, l / 1.3)); this.mira(v, Math.max(0, t - .15), m); this.n += Math.max(2, Math.round(l / .42)); this.kx.push([v, t, d, x]); this.kz.push([v, t, d, z]); this.kp.push([v, t, d, this.n, lineal]); this.ka.push([v, t, .2, 1], [v, t + d - .1, .3, 0]); this.X = x; this.Z = z; if (mira) this.mira(v, t + d, mira); }
      mira(v, t, m) { if (m !== this.m) { this.vuelta.push([v, t, .25, m]); this.m = m; } }
    }
    const ahoraL = { v: '' };
    class Ente { // un personaje o un grupo que se mueve junto
      constructor(id, tipo, n, esc, persona) { this.id = id; this.n = n; this.F = Array.from({ length: n }, (_, i) => new Figura(tipo, i + (Ente.k = (Ente.k || 0) + 1), esc * (n > 1 ? .94 + .1 * r() : 1), persona)); this.x = 0; this.z = 0; }
      get dentro() { return this.F[0].dentro; }
      sitio(i, x, z) { const n = this.n, f = this.F[0]; return n === 1 ? [x, z] : [x + (i - (n - 1) / 2) * (f.cosa ? Math.min(1.35, f.ancho * .66) : Math.min(.8, 2.9 / n)), z + (i % 2 ? -.4 : .1) - (n > 4 ? (i % 3) * .2 : 0)]; }
      en(v, t, x, z, mira, y) { this.x = x; this.z = z; this.ida = 0; this.F.forEach((f, i) => f.en(v, t + i * .12, ...this.sitio(i, x, z), mira, y)); }
      va(v, t, x, z, mira, y, d) { this.x = x; this.z = z; this.F.forEach((f, i) => f.va(v, t + i * .1, ...this.sitio(i, x, z), mira, y, d)); }
      sale(v, t) { this.F.forEach((f, i) => f.sale(v, t + i * .06)); }
      mira(v, t, m) { this.F.forEach(f => f.mira(v, t, m)); }
      gesto(v, t, d, n) { this.F.forEach((f, i) => f.gesto(v, t + i * .13, d, n)); }
      habla(v, t, d, g = 'habla') { const f = this.F[(v + this.n) % this.n]; f.voz.push([v, t, .2, 1], [v, t + d, .3, 0]); f.gesto(v, t, d, g); }
      brinca(v, t, a = .12) { this.F.forEach((f, i) => f.dentro && !f.caido && f.ky.push([v, t + i * .07, .16, (f.Y || 0) + a], [v, t + .16 + i * .07, .18, f.Y || 0, caida])); }
      dobla(v, t, d) { this.F.forEach((f, i) => { f.kd.push([v, t + i * .1, .5, 1]); if (d) f.kd.push([v, t + d + i * .1, .5, 0]); }); }
      cae(v, t, a = 1) { this.F.forEach((f, i) => { f.kc.push([v, t + i * .15, .7, a, caida]); f.caido = true; f.kd.push([v, t + i * .15, .3, 0]); }); suena(v, t + .6, 'paso'); }
      levanta(v, t) { this.F.forEach((f, i) => { f.kc.push([v, t + i * .15, 1, 0, rebote]); f.kd.push([v, t + i * .15, .5, 0]); f.caido = false; }); }
      sube(v, t, alto, d) { this.F.forEach(f => { f.ky.push([v, t, d, alto]); f.Y = alto; }); }
      crece(v, t, k, d = 1.2) { this.F.forEach(f => f.kt.push([v, t, d, k])); }
    }
    const entes = {}, ente = id => { // cada personaje se arma una vez; las cosas pueden llevar *n y #otra
      if (entes[id]) return entes[id]; if (R[id] && R[id].tipo) return entes[id] = new Ente(id, R[id].tipo, R[id].n, 1, true);
      const [t, n] = id.split('#')[0].split('*'), [tipo, e] = t.split('%'); return entes[id] = new Ente(id, tipo, +n || 1, e ? e / 100 : 1);
    };

    // ----- escenas -----
    const ambiente = (v, t, n, si, d = 1.2) => { canal(n).push([v, t, d, si ? 1 : 0]); }, antes = { habla: null, a: null, abierta: false }; let ambA = new Set();
    E.forEach((e, k) => { e.v = indice(e.ref); });
    pista(n => { ahoraL.v = E[Math.round(n)].lugar; }, 0, E.map((e, k) => [e.v, 0, 0, k]));
    E.forEach((e, k) => {
      const fin = k + 1 < E.length ? E[k + 1].v - 1 : versos.length - 1, a = e.v; cambiar(a, k ? .05 : 0, e.lugar); e.fin = fin;
      const quedan = new Set([...e.gente, ...e.cosas].map(x => x.id)); for (const id in entes) if (entes[id].dentro && !quedan.has(id)) entes[id].sale(a, .05);
      // sitio de cada quien: de izquierda a derecha, en el orden del guion
      const peso = e.gente.map(g => { if (!R[g.id] || !R[g.id].tipo) throw new Error(`${h.id}: falta ${g.id} en el reparto`); return 1 + .5 * (R[g.id].n - 1); }), suma = peso.reduce((x, y) => x + y, 0); let va = 0;
      e.gente.forEach((g, i) => { const n = e.gente.length, ancho = Math.min(6.6, 1.7 + suma * 1.15); let x = -ancho / 2 + ancho * (va + peso[i] / 2) / suma; va += peso[i]; if (n === 1) x = -1.1; if (Math.abs(x) < .4 && R[g.id].n === 1) x = x < 0 ? -.55 : .55; g.X = g.x === null ? x : g.x; g.Z = g.z === null ? (i % 2 ? .25 : .7) : g.z; g.m = g.mira || (g.X <= 0 ? 1 : -1); });
      // quien se menciona despues entra cuando lo nombran; los demas, al empezar la escena
      const presentes = new Set();
      const entra = (g, v, t) => { ente(g.id).en(v, t, g.X, g.Z, g.m, g.y); presentes.add(g.id); };
      let turno = 0; for (const g of e.gente) { const E1 = ente(g.id); let v1 = 0, i1 = 0; if (!E1.dentro && !g.cuando) for (let v = a; v <= fin && !v1; v++) { R[g.id].re.lastIndex = 0; const m = R[g.id].re.exec(llanos[v]); if (m) { v1 = v; i1 = m.index; } }
        if (g.cuando) { for (let v = a; v <= fin && !v1; v++) { const i = llanos[v].search(new RegExp('\\b' + llano(g.cuando))); if (i >= 0) { v1 = v; i1 = i; } } if (!v1) avisos.push(`${h.id}: ${g.id}~${g.cuando} no aparece`); }
        g.v = v1 && (v1 > a || (g.cuando && !E1.dentro)) && turno > 0 ? v1 : a; g.t = g.v > a || (g.cuando && v1) ? Math.max(.1, cuando(g.v, i1) - .5) : .55 + turno * .3; turno++; if (g.v === a) entra(g, a, Math.min(g.t, dur[a] * .8)); }
      e.cosas.forEach((c, i) => {
        const O = ente(c.id), d = COSAS[c.id.split('#')[0].split('*')[0].split('%')[0]]; if (!d) throw new Error(`${h.id}: no existe la cosa ${c.id}`); let v = a, t = .4 + i * .25;
        if (c.cuando) { const q = new RegExp('\\b' + llano(c.cuando)); let w = a; while (w <= fin && !q.test(llanos[w])) w++; if (w <= fin) { v = w; t = Math.max(.1, cuando(w, llanos[w].search(q)) - .3); } else avisos.push(`${h.id}: ${c.id}~${c.cuando} no aparece en ${e.ref}`); }
        O.en(v, Math.min(t, dur[v] * .9), c.x === null ? d[1] : c.x, c.z === null ? d[2] : c.z, c.mira || 1, c.y);
      });
      const amb1 = new Set(); for (const [n, p] of e.amb) { amb1.add(n); if (p) { const q = new RegExp('\\b' + llano(p)); let w = a; while (w <= fin && !q.test(llanos[w])) w++; if (w > fin) { avisos.push(`${h.id}: ${n}~${p} no aparece`); w = a; } ambiente(w, cuando(w, Math.max(0, llanos[w].search(q))), n, 1); } else if (!ambA.has(n)) ambiente(a, .2, n, 1); } for (const n of ambA) if (!amb1.has(n)) ambiente(a, .1, n, 0); ambA = amb1;

      // momentos especiales escritos a mano
      const manual = new Map(), dicta = {}, entran = new Set(); for (const [ref, acc] of e.momentos) {
        const v = indice(ref), [cuerpo, p] = acc.split('~'), t = enPalabra(v, p); if (v < a || v > fin) avisos.push(`${h.id}: ${ref} queda fuera de su escena`);
        let m = cuerpo.trim().match(/^([+\-!])(\w+)$/); if (m) { if (m[1] === '!') { if (m[2] === 'rayo') { ente('rayo').en(v, t, 1.2, -1.6, 1); ente('rayo').sale(v, t + .5, .2); suena(v, t, 'derrumbe'); } else suena(v, t, m[2]); } else { ambiente(v, t, m[2], m[1] === '+'); if (m[1] === '+') ambA.add(m[2]); else ambA.delete(m[2]); } continue; }
        m = cuerpo.trim().match(/^(\S+)\s+(\w+)(?:\s+(.*))?$/); if (!m) throw new Error(`${h.id}: no entiendo "${acc}"`); const [, id, verbo, arg = ''] = m, q = arg.match(/@(-?[\d.]+),(-?[\d.]+)(?:\^(-?[\d.]+))?([<>])?/), num = parseFloat(arg);
        if (id === 'agua') { decorado(e.lugar).abre.push([v, t, 2.2, verbo === 'abre' ? 1 : 0]); suena(v, t, 'hoja'); continue; }
        if (verbo === 'habla') { dicta[v] = id; continue; }
        manual.set(id + v, 1); if (verbo === 'entra') entran.add(id + v); const g = e.gente.find(x => x.id === id), O = ente(id);
        (manual.lista = manual.lista || []).push([v, t, () => {
          const mira = q && q[4] ? (q[4] === '<' ? -1 : 1) : 0;
          if (verbo === 'entra') { const d = COSAS[id.split('#')[0].split('*')[0].split('%')[0]] || [0, 0, 0]; O.en(v, t, q ? +q[1] : g ? g.X : d[1], q ? +q[2] : g ? g.Z : d[2], mira || (g ? g.m : 1), q ? +q[3] || 0 : 0); presentes.add(id); }
          else if (verbo === 'sale') { O.sale(v, t); presentes.delete(id); } else if (verbo === 'va') { O.va(v, t, +q[1], +q[2], mira, q[3] === undefined ? undefined : +q[3]); if (g) { g.X = +q[1]; g.Z = +q[2]; g.fijo = true; } }
          else if (verbo === 'cae') O.cae(v, t, arg === '-' ? -1 : num || 1); else if (verbo === 'levanta') { O.levanta(v, t); O.gesto(v, t + .8, 2.5, 'alaba'); } else if (verbo === 'arrodilla') { O.dobla(v, t, num ? num : 0); O.gesto(v, t + .2, num || 60, 'ora'); } else if (verbo === 'sube') { O.sube(v, t, num || 1.2, 2.2); if (g) g.fijo = true; } else if (verbo === 'baja') O.sube(v, t, num || 0, 1.6);
          else if (verbo === 'crece') O.crece(v, t, num || 1.4); else if (verbo === 'salta') O.brinca(v, t, num || .3); else if (Muneco.POSES[verbo]) O.gesto(v, t, num || Math.max(1.5, dur[v] - t - .3), verbo); else if (verbo === 'mira') O.mira(v, t, arg.trim() === '<' ? -1 : 1); else throw new Error(`${h.id}: no conozco "${verbo}"`);
        }]);
      }
      const lista = manual.lista || [];

      // cada versiculo: quien habla, quien anda, quien se inclina
      for (let v = a; v <= fin; v++) {
        for (const g of e.gente) if (g.v === v && v > a && !presentes.has(g.id) && !entran.has(g.id + v)) entra(g, v, g.t);
        if (dicta[v] && antes.habla !== dicta[v]) { antes.a = antes.habla; antes.habla = dicta[v]; }
        const pl = platica(versos[v].t, R, e.gente.map(g => g.id), dicta[v] ? { ...antes } : antes), { M, t: tx } = pl; let P = pl.P; if (dicta[v]) { antes.abierta = true; P = [{ i: P.length && !P[0].sigue ? P[0].i : 0, quien: dicta[v], a: antes.a }]; }
        if (!P.length && e.habla) P = [{ i: 0, quien: e.habla, a: undefined, sigue: true }]; // en las cartas, salmos y leyes siempre hay alguien hablando
        const n = versos[v].t.length, hizo = new Set(); (h.habla = h.habla || {})[v] = P;
        lista.filter(x => x[0] === v).sort((x, y) => x[1] - y[1]).forEach(x => x[2]());
        P.forEach((p, i) => {
          const t = cuando(v, p.i) + .1, z = cuando(v, i + 1 < P.length ? P[i + 1].i - 20 : n), d = Math.max(.6, z - t);
          if (p.quien === 'Dios') { K.dios.push([v, Math.max(0, t - .4), .8, 1], [v, t + d, .8, 0]); for (const g of e.gente) if (presentes.has(g.id) && g.id === p.a) ente(g.id).mira(v, t, g.X <= 0 ? 1 : -1); hizo.add(p.a); return; }
          if (!presentes.has(p.quien)) return; const A = ente(p.quien), B = p.a && presentes.has(p.a) ? ente(p.a) : null; const tg = T.gestoDe(versos[v].t.slice(p.i)), G = tg && !['mira', 'toma', 'da', 'come', 'golpea', 'lanza'].includes(tg[0]) ? tg[0] : ['habla', 'senala', 'habla', 'bendice'][(v + i) % 4]; if (d > 4.5) { A.habla(v, t, d, 'habla'); A.gesto(v, t + d * .42, d * .4, G); } else A.habla(v, t, d, d > 2 ? G : 'habla'); hizo.add(p.quien);
          if (B) B.gesto(v, t + .3, d, 'escucha'); if (B && Math.abs(B.x - A.x) > .2) { A.mira(v, t, B.x > A.x ? 1 : -1); B.mira(v, t + .15, B.x > A.x ? -1 : 1); }
        });
        for (const m of M) {
          if (m.q === 'Dios' || hizo.has(m.q) || !presentes.has(m.q) || manual.has(m.q + v) || m.prep) continue; const g = e.gente.find(x => x.id === m.q), A = ente(m.q), t = Math.min(dur[v] * .85, cuando(v, m.i)); if (g.v === v && v > a) continue; hizo.add(m.q);
          const cerca = tx.slice(Math.max(0, m.i - 22), m.i) + ' ' + tx.slice(m.z, m.z + 42).split(/[.;:]/)[0];
          const cg = T.gestoDe(versos[v].t.slice(Math.max(0, m.i - 24), m.z + 56));
          if (ADORA.test(cerca)) { A.dobla(v, t, Math.max(1.6, dur[v] - t - .3)); A.gesto(v, t + .2, Math.max(1.4, dur[v] - t - .5), 'ora'); } else if (cg) A.gesto(v, t, Math.min(3.4, Math.max(1.4, dur[v] - t - .3)), cg[0]);
          if (ANDA.test(cerca) && !g.fijo && !g.y && !ADORA.test(cerca)) { A.ida = A.ida ? 0 : 1; const dx = A.ida ? (g.X > 0 ? -.45 : .45) : 0; A.va(v, t, g.X + dx, g.Z + (A.ida ? .45 : 0), g.m); } else if (!cg) A.brinca(v, t, .08);
        }
      }
    });
  };
  // registra una historia: T.historia('noe', 'El arca de Noé', 'GEN 6:9-9:17', pregunta, reparto, guion, { datos })
  T.grupo = '';
})(typeof window !== 'undefined' ? window : globalThis);
(function (raiz) {
  const L = raiz.HISTORIAS = raiz.HISTORIAS || [];
  // grupo(nombre, id): lo que sigue va en ese grupo despues de esa historia; sin id, en su lugar segun el orden de la Biblia
  let tras = null; raiz.grupo = (n, id) => { raiz.Teatro.grupo = n; tras = id || null; };
  const ORDEN = 'GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SOL ISA JER LAM EZE DAN HOS JOE AMO OBA JON MIC NAH HAB ZEP HAG ZEC MAL'.split(' '), sitio = h => { const b = ORDEN.indexOf(h.donde[0]); return b < 0 ? Infinity : b * 1e6 + h.donde[1] * 1e3 + h.donde[2]; };
  let david = null; // su archivo se carga antes que los demas: espera aqui hasta que toque su lugar
  const acomodar = h => {
    if (L.length === 1 && L[0].id === 'david') david = L.shift(); if (david && h.grupo === david.grupo && sitio(h) > sitio(david)) { L.push(david); david = null; }
    if (tras) { const i = L.findIndex(x => x.id === tras); if (i < 0) throw new Error('No existe ' + tras); L.splice(i + 1, 0, h); tras = h.id; return; }
    const G = L.map((x, i) => [x, i]).filter(([x]) => x.grupo === h.grupo); if (!G.length || G[G.length - 1][1] === L.length - 1) { L.push(h); return; }
    const d = G.find(([x]) => sitio(x) > sitio(h)); L.splice(d ? d[1] : G[G.length - 1][1] + 1, 0, h);
  };
  raiz.historia = (id, titulo, donde, pregunta, quienes, guion, mas = {}) => { // GEN 6:9-9:17
    const m = donde.match(/^(\w+) (\d+):(\d+)-(?:(\d+):)?(\d+)$/); if (!m) throw new Error('Mal lugar: ' + id + ' ' + donde);
    const h = { id, titulo, grupo: raiz.Teatro.grupo, donde: [m[1], +m[2], +m[3]], hasta: [m[1], +(m[4] || m[2]), +m[5]], rango: donde.slice(4).replace('-', '–'), pregunta, quienes, guion, ...mas }; if (raiz.Teatro.puesta) h.puesta = api => raiz.Teatro.puesta(h)(api); acomodar(h);
  };
})(typeof window !== 'undefined' ? window : globalThis);
