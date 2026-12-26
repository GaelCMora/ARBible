// Figuras de papel recortado. Cada figura es una lista de capas [trazo, color, profundidad].
// Los trazos usan coordenadas de dibujo (y hacia abajo); 'papel' los convierte en cartulina con grosor.
window.Papel = window.THREE && (() => {
  const lin = c => new THREE.Color(c).convertSRGBToLinear();
  const blanco = lin('#fff6e4');

  const grano = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const x = c.getContext('2d'), im = x.createImageData(128, 128);
    for (let i = 0; i < im.data.length; i += 4) {
      const v = 238 + Math.random() * 17;
      im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.6, 1.6);
    return t;
  })();
  const material = () => new THREE.MeshLambertMaterial({ vertexColors: true, map: grano });
  const comun = material();

  const circ = (x, y, r, s = r) => {
    const a = r * .5523, b = s * .5523;
    return `M${x - r} ${y} C${x - r} ${y - b} ${x - a} ${y - s} ${x} ${y - s} C${x + a} ${y - s} ${x + r} ${y - b} ${x + r} ${y}` +
      ` C${x + r} ${y + b} ${x + a} ${y + s} ${x} ${y + s} C${x - a} ${y + s} ${x - r} ${y + b} ${x - r} ${y} Z`;
  };
  const caja = (x, y, w, h) => `M${x} ${y} L${x + w} ${y} L${x + w} ${y + h} L${x} ${y + h} Z`;

  function forma(d, px, py, k) {
    const s = new THREE.Shape(), n = d.match(/[MLCQZ]|-?\d*\.?\d+(?:e-?\d+)?/g);
    let i = 0, c = 'M';
    const X = () => (parseFloat(n[i++]) - px) * k, Y = () => (py - parseFloat(n[i++])) * k;
    while (i < n.length) {
      if (/[MLCQZ]/.test(n[i])) c = n[i++];
      if (c === 'M') { s.moveTo(X(), Y()); c = 'L'; }
      else if (c === 'L') s.lineTo(X(), Y());
      else if (c === 'Q') s.quadraticCurveTo(X(), Y(), X(), Y());
      else if (c === 'C') s.bezierCurveTo(X(), Y(), X(), Y(), X(), Y());
    }
    return s;
  }

  // Une todas las capas en una sola geometria con color por vertice y canto claro, como cartulina cortada.
  // (lo pinta pintor.js)
  const { geometria, malla } = Pintor;

  // ---------- soldados (100 x 170, pies en y=170, miran a la derecha) ----------
  const K = 1.7 / 170;
  const lanza = (x, z, asta = '#6b4a2f') => [
    [caja(x, -4, 4, 174), asta, z], [`M${x - 4} 0 Q${x - 5} -14 ${x + 2} -30 Q${x + 9} -14 ${x + 8} 0 Z`, '#9aa3a5', z + .01]];
  const piernas = (piel, sandalia) => [
    ['M36 112 L50 112 L49 160 L36 160 Z', piel, -.05], ['M52 112 L66 112 L66 160 L54 160 Z', piel, -.02],
    ['M33 157 L50 157 L56 165 L56 170 L33 170 Z', sandalia, -.045], ['M52 157 L67 157 L74 165 L74 170 L52 170 Z', sandalia, -.015]];
  const filisteo = tunica => geometria([
    ...lanza(80, -.06), ...piernas('#a8704a', '#4a2a1c'),
    ['M30 54 C40 46 62 46 70 54 L75 120 L64 114 L56 122 L47 114 L38 122 L26 118 Z', tunica, 0],
    [caja(29, 88, 43, 7), '#3f211a', .045], ['M31 56 L70 56 L71 76 L30 76 Z', '#c08a45', .04],
    ['M40 26 C40 16 64 16 65 28 L66 34 L70 39 L66 42 L65 50 C58 56 46 54 41 48 Z', '#b77c54', .02],
    ['M43 38 C48 46 56 42 66 43 L64 54 C56 60 46 56 42 48 Z', '#2b1a16', .05],
    ['M37 26 L31 2 L40 9 L43 -5 L50 6 L56 -6 L60 7 L70 0 L68 26 Z', '#f0dcc0', .045], [caja(36, 22, 33, 7), '#c08a45', .075],
    [circ(68, 86, 21), '#8a5a2c', .09], [circ(68, 86, 16), '#cf9a4e', .12], [circ(68, 86, 6), '#8a5a2c', .15]], 50, 170, K);
  const israelita = (tunica, manto, armado = true) => geometria([
    ...(armado ? lanza(80, -.06, '#7a5a3a') : []), ...piernas('#a5714c', '#5a3a26'),
    ['M30 54 C40 47 62 47 70 54 L76 128 L24 128 Z', tunica, 0], ['M30 54 C40 47 50 47 54 52 L42 128 L24 128 Z', manto, .04],
    [caja(28, 90, 45, 6), '#7a4a2a', .075],
    ['M41 26 C41 15 64 15 65 28 L66 34 L70 39 L66 42 L65 50 C58 56 46 54 42 48 Z', '#b98259', .02],
    ['M44 38 C49 46 56 42 66 43 L63 58 C55 63 46 57 43 48 Z', '#3b251b', .05],
    ['M37 30 C34 8 66 6 67 26 L50 25 L44 34 L42 58 L34 54 Z', manto, .055], [caja(39, 21, 28, 5), '#f3ead6', .09],
    ...(armado ? [['M56 66 C66 62 76 62 84 66 L84 96 C80 108 74 112 70 114 C66 112 58 106 56 96 Z', '#6d4a33', .09],
      ['M61 71 C68 68 73 68 79 71 L79 95 C76 103 73 106 70 107 C66 105 62 101 61 95 Z', '#a97c4d', .12]] : [['M58 60 C66 60 70 70 72 84 L82 96 L76 102 L62 88 Z', '#b98259', .09]])], 50, 170, K);
  const saul = geometria([
    ...lanza(84, -.06, '#7a5a3a'), ...piernas('#a5714c', '#5a3a26'),
    ['M24 52 C36 44 66 44 76 52 L86 160 L14 160 Z', '#24507d', 0], ['M40 48 L62 48 L64 160 L38 160 Z', '#f1e6cc', .04],
    [caja(30, 92, 42, 7), '#d8a845', .075], ['M24 52 C32 46 40 46 44 50 L30 160 L14 160 Z', '#183a5e', .075],
    ['M41 24 C41 14 65 14 66 28 L67 34 L71 39 L67 42 L66 50 C58 57 46 54 42 48 Z', '#b98259', .02],
    ['M43 34 C49 46 56 42 67 43 L63 66 C54 70 45 60 42 48 Z', '#54382a', .05],
    ['M37 26 L35 4 L44 13 L52 0 L60 13 L69 4 L68 26 Z', '#e3b34c', .06]], 50, 170, K);
  const escudero = geometria([
    ...piernas('#a8704a', '#4a2a1c'), ['M30 54 C40 46 62 46 70 54 L74 122 L26 122 Z', '#7d2430', 0],
    ['M40 26 C40 16 64 16 65 28 L66 34 L70 39 L66 42 L65 50 C58 56 46 54 41 48 Z', '#b77c54', .02],
    ['M37 30 C36 10 67 8 68 28 L60 27 L58 34 L44 34 L42 46 L37 44 Z', '#c08a45', .05],
    ['M48 44 C60 32 92 32 104 44 L106 150 C92 160 60 160 46 150 Z', '#7a4a22', .1],
    ['M53 49 C64 39 88 39 99 49 L101 145 C88 153 64 153 51 145 Z', '#cf9a4e', .14],
    ['M57 54 C66 46 86 46 95 54 L97 140 C86 147 66 147 55 140 Z', '#a02a33', .18],
    [circ(76, 97, 13), '#cf9a4e', .22], [circ(76, 97, 5), '#7a4a22', .26]], 50, 170, K);

  // ---------- paisaje ----------
  const tienda = (tela, franja, dentro) => geometria([
    [caja(48, -12, 4, 20), '#6b4a2f', -.02], ['M0 70 C24 48 40 20 50 0 C60 20 76 48 100 70 Z', tela, 0],
    ['M18 57 C32 42 42 22 50 6 C58 22 68 42 82 57 L76 62 C64 46 56 32 50 22 C44 32 36 46 24 62 Z', franja, .04],
    ['M50 30 C56 44 62 58 66 70 L36 70 C42 58 46 44 50 30 Z', dentro, .07]], 50, 70, .0125);
  const arbol = geometria([
    ['M44 170 C50 140 46 120 36 98 L44 94 C50 106 54 108 58 92 L66 96 C60 118 60 140 68 170 Z', '#5c3f2a', 0],
    [circ(28, 74, 28, 22), '#46603a', -.03], [circ(78, 70, 30, 24), '#46603a', -.03],
    [circ(52, 50, 36, 28), '#5d7a45', .05], [circ(30, 62, 20, 15), '#7a964f', .1], [circ(68, 46, 22, 16), '#7a964f', .1]], 52, 170, .0125);
  const bandera = (tela, signo) => {
    const g = new THREE.Group();
    g.add(malla(geometria([[caja(0, 0, 4, 150), '#6b4a2f', 0]], 2, 150, .011)));
    const t = malla(geometria([['M0 0 C20 -6 34 8 62 0 L50 20 L62 40 C34 48 20 34 0 40 Z', tela, 0], [signo, '#f3e4c4', .03]], 0, 0, .011));
    t.position.set(.02, 1.6, .02); g.add(t); g.userData.tela = t;
    return g;
  };
  // Monte: la silueta baja desde afuera del libro hacia el valle. s=-1 izquierda, s=1 derecha.
  function monte(s, ancho, alto, semilla, [borde, cara, sombra]) {
    const cresta = u => alto * Math.pow(1 - Math.pow(u, 2.3), .9) * (.93 + .07 * Math.sin(u * 8 + semilla)) + .02;
    const trazo = (f, dy) => {
      const p = [];
      for (let i = 0; i <= 26; i++) { const u = i / 26; p.push([s * (6.75 - u * ancho), Math.max(-.3, f * cresta(u) - dy)]); }
      return `M${s * 6.75} .35 ` + p.map(([x, y]) => `L${x.toFixed(3)} ${(-y).toFixed(3)}`).join(' ') + ` L${(s * (6.75 - ancho)).toFixed(3)} .35 Z`;
    };
    const m = malla(geometria([[trazo(1, 0), borde, -.05], [trazo(1, .09), cara, 0], [trazo(.62, .16), sombra, .05]], 0, 0, 1));
    m.userData.cresta = x => cresta((6.75 - Math.abs(x)) / ancho);
    return m;
  }

  // ---------- Goliat (200 x 300, pies en y=300, mira a la derecha). 1 unidad = 1 metro ----------
  function goliat() {
    const k = 2.9 / 290, g = new THREE.Group(), partes = {};
    const pieza = (nombre, capas, px, py, z = 0, padre = g, ox = 100, oy = 300) => {
      const pivote = new THREE.Group(), pieza3 = malla(geometria(capas, px, py, k)), mat = pieza3.material;
      mat.emissive = lin('#ffb02e'); mat.emissiveIntensity = 0;
      pivote.add(pieza3);
      pivote.position.set((px - ox) * k, (oy - py) * k, z);
      padre.add(pivote); partes[nombre] = pivote; pivote.userData.mat = mat;
      return pivote;
    };
    const bronce = '#c98d3f', claro = '#e7b566', oscuro = '#8c5a26', piel = '#a86f4a';
    pieza('capa', [['M68 82 C38 128 26 206 14 268 L36 258 L52 274 L70 258 L90 272 L108 176 L130 84 Z', '#7a1722', 0],
      ['M74 90 C52 140 44 200 38 252 L50 262 L62 250 C66 196 78 140 92 96 Z', '#a02a33', .03]], 98, 84, -.2);
    pieza('jabalina', [['M34 18 L40 14 L150 168 L144 172 Z', oscuro, 0], ['M40 26 L22 -14 L50 14 Z', claro, .02]], 98, 100, -.13);
    const pierna = (n, dx, z, tono) => {
      const p = pieza(n, [[`M${76 + dx} 164 L${108 + dx} 164 L${104 + dx} 232 L${101 + dx} 290 L${80 + dx} 290 L${80 + dx} 232 Z`, tono, 0],
        [`M${76 + dx} 286 L${103 + dx} 286 L${120 + dx} 294 L${120 + dx} 300 L${76 + dx} 300 Z`, '#3f241a', .03]], 92 + dx, 172, z);
      pieza('greba' + n, [[`M${77 + dx} 224 C${84 + dx} 214 ${98 + dx} 214 ${107 + dx} 224 L${103 + dx} 284 L${79 + dx} 284 Z`, bronce, 0],
        [`M${90 + dx} 222 L${97 + dx} 222 L${95 + dx} 280 L${89 + dx} 280 Z`, claro, .03]], 92 + dx, 230, .05, p, 92 + dx, 172);
    };
    pierna('atras', -8, -.08, '#8d5a3b'); pierna('delante', 22, 0, piel);
    pieza('falda', [['M64 150 L138 150 L145 198 L134 190 L126 204 L115 192 L104 206 L93 192 L82 204 L73 190 L58 198 Z', '#5e1a20', 0],
      ...[68, 82, 96, 110, 124].map(x => [`M${x} 158 L${x + 10} 158 L${x + 11} 186 L${x + 5} 193 L${x} 186 Z`, oscuro, .035])], 100, 156, .05);
    const escamas = [];
    for (let r = 0; r < 7; r++) for (let x = 65 + (r % 2) * 5; x < 131; x += 10) {
      const y = 82 + r * 10;
      escamas.push([`M${x} ${y} L${x + 9} ${y} L${x + 9} ${y + 6} Q${x + 4.5} ${y + 14} ${x} ${y + 6} Z`, (r + x) % 3 ? bronce : claro, .045 + (7 - r) * .004, .02]);
    }
    pieza('cota', [['M62 80 C78 68 126 68 140 80 L143 112 L138 160 L64 160 L59 112 Z', oscuro, 0], ...escamas,
      [caja(62, 152, 78, 10), '#3f241a', .08], [circ(101, 157, 8), claro, .1]], 100, 158, .09);
    const cabeza = pieza('cabeza', [['M88 32 C88 18 122 18 124 36 L126 44 L133 53 L126 57 L125 66 C118 78 100 78 92 70 L88 82 L84 82 Z', piel, 0],
      ['M92 48 C97 60 110 55 127 57 L124 78 C115 94 98 88 90 70 Z', '#231512', .035], ['M110 60 L125 59 L124 63 L111 64 Z', '#7a3a30', .06],
      [circ(104, 44, 4.8, 5.3), '#fffdf6', { liso: 1 }], [circ(119, 45, 4.1, 5.3), '#fffdf6', { liso: 1 }], [circ(105.2, 44.4, 3.0, 3.7), '#4a2a1a', { liso: 1 }], [circ(120.2, 45.4, 2.8, 3.7), '#4a2a1a', { liso: 1 }], [circ(106.0, 42.8, 1.1), '#ffffff', { liso: 1 }], [circ(121.0, 43.8, 1.1), '#ffffff', { liso: 1 }], ['M95 36 L110 41 M114 41 L127 37', '#231512', { t: 4.6 }], ['M109 60 C114 57 121 57 125 60', '#5a1f1a', { t: 3 }], ['M104 60 L107 56 L110 60 M118 59 L120 56 L123 59', '#fffdf6', { liso: 1 }]], 102, 76, .07);
    pieza('casco', [['M84 14 L70 -12 L82 -8 L84 -28 L96 -12 L106 -32 L114 -12 L128 -26 L127 -6 L140 -10 L130 14 Z', '#a02a33', -.03],
      ['M82 44 C78 4 132 0 132 38 L122 36 L120 40 L106 39 L104 62 L92 66 L88 50 Z', bronce, .06],
      ['M80 34 L133 32 L133 39 L80 41 Z', claro, .1], ['M88 24 C92 10 108 6 118 10 C108 14 100 20 98 30 L88 31 Z', claro, .09]], 102, 76, 0, cabeza, 102, 76);
    pieza('espada', [['M70 150 L78 146 L44 232 L36 228 Z', '#3f241a', 0], ['M64 138 L88 150 L85 157 L61 145 Z', claro, .03], ['M74 128 L82 131 L77 146 L69 143 Z', '#3f241a', .02]], 76, 148, .2);
    pieza('piedra', [[circ(128, 30, 5, 4.4), '#e8e2d4', .1]], 102, 76, .02, cabeza, 102, 76);
    const brazo = pieza('brazo', [['M122 82 C142 76 156 90 155 108 L152 130 L164 156 L152 166 L134 140 L126 108 Z', piel, 0],
      ['M118 78 C136 70 156 80 158 100 L130 106 Z', bronce, .04], ['M147 126 L156 122 L166 148 L154 156 Z', bronce, .04]], 134, 92, .17);
    pieza('lanza', [[caja(156, -40, 9, 338), '#6b4427', 0], ...[0, 60, 120, 210, 270].map(y => [caja(154, y, 13, 8), '#3f241a', .03]),
      ['M150 -36 L171 -36 L168 -58 C182 -76 172 -100 160.500 -118 C149 -100 139 -76 153 -58 Z', '#59646a', .01],
      ['M160.500 -112 C168 -98 172 -78 163 -60 L160.500 -60 Z', '#aeb9bd', .06], [circ(160, 161, 9, 8), piel, .06]], 160, 160, .05, brazo, 134, 92);
    return { grupo: g, partes };
  }

  // ---------- figura con piezas que giran (brazos, piernas, objetos en la mano) ----------
  function armar(k, ox, oy) {
    const g = new THREE.Group(), partes = {};
    const pieza = (nombre, capas, px, py, z = 0, padre = null) => {
      const pivote = new THREE.Group(), p = padre ? partes[padre] : null;
      pivote.add(malla(geometria(capas, px, py, k)));
      pivote.userData.en = [px, py];
      const [bx, by] = p ? p.userData.en : [ox, oy];
      pivote.position.set((px - bx) * k, (by - py) * k, z);
      (p || g).add(pivote); partes[nombre] = pivote;
      return pivote;
    };
    return { grupo: g, partes, pieza };
  }
  const CASCO = (dx, dy) => { // el casco de Goliat, como trofeo
    const m = (d) => d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_, x, y) => `${+x * .55 + dx} ${+y * .55 + dy}`);
    return [[m('M84 14 L70 -12 L82 -8 L84 -28 L96 -12 L106 -32 L114 -12 L128 -26 L127 -6 L140 -10 L130 14 Z'), '#a02a33', -.02],
      [m('M82 44 C78 4 132 0 132 38 L122 36 L120 40 L106 39 L104 62 L92 66 L88 50 Z'), '#c98d3f', .02], [m('M80 34 L133 32 L133 39 L80 41 Z'), '#e7b566', .06]];
  };
  const caraJoven = (piel, pelo) => [
    ['M41 26 C41 14 64 14 65 28 L66 34 L70 39 L66 42 L65 50 C58 57 48 55 43 49 L42 58 L56 60 L56 50 Z', piel, .02],
    ['M38 40 C30 8 66 2 70 24 C63 21 57 23 53 29 C48 30 47 37 46 46 L40 47 Z', pelo, .05], [circ(53, 33, 4.1, 4.6), '#fffdf6', { liso: 1 }], [circ(63, 33, 3.5, 4.6), '#fffdf6', { liso: 1 }], [circ(54.2, 33.4, 2.6, 3.2), '#4a2a1a', { liso: 1 }], [circ(64.2, 33.4, 2.4, 3.2), '#4a2a1a', { liso: 1 }], [circ(55.0, 31.8, 1.1), '#ffffff', { liso: 1 }], [circ(65.0, 31.8, 1.1), '#ffffff', { liso: 1 }], ['M48 27 C51 25 55 25 57 27 M60 27 C62 25 65 25 67 27', '#8a4020', { t: 2 }], ['M56 44 C59 46 63 46 65 43', '#8a3a30', { t: 1.8 }], [circ(49, 40, 3.4, 2.4), '#e07a5a', { liso: 1, a: .35 }]];

  // ---------- David: 100 x 170, mas bajo que los soldados ----------
  function david() {
    const a = armar(1.5 / 165, 50, 170), { pieza } = a, piel = '#c48a60', cuero = '#6d4a33';
    pieza('baston', [['M23 170 L23 32 C22 12 44 12 43 29 L38 30 C38 21 28 21 28 34 L28 170 Z', '#7a5a3a', 0]], 26, 100, -.12);
    pieza('carga', [[circ(20, 66, 19, 23), '#d9c39a', 0], ['M8 50 C14 40 28 40 32 50 L26 46 L20 52 L14 46 Z', '#b99a68', .03], [circ(30, 46, 9, 6), '#c98b45', .05], [circ(16, 42, 9, 6), '#d79c57', .06]], 26, 90, -.08);
    pieza('atras', [['M38 108 L52 108 L50 158 L39 158 Z', '#a8714b', 0], ['M36 156 L51 156 L57 165 L57 170 L36 170 Z', cuero, .01]], 45, 112, -.04);
    pieza('delante', [['M52 108 L66 108 L65 158 L54 158 Z', piel, 0], ['M52 156 L66 156 L73 165 L73 170 L52 170 Z', cuero, .01]], 59, 112, -.01);
    pieza('cuerpo', [['M32 56 C42 47 60 47 69 56 L76 124 L63 118 L51 126 L39 118 L25 124 Z', '#4fa6bd', 0],
      ['M32 56 C38 50 46 49 49 51 L45 88 L39 94 L28 98 Z', '#f2e6cd', .035], ['M58 50 C64 50 68 54 69 56 L72 90 L62 88 Z', '#f2e6cd', .035],
      [caja(28, 88, 45, 7), '#e0a13a', .06], ['M38 52 L43 50 L72 100 L67 103 Z', cuero, .08]], 50, 112, 0);
    pieza('bolsa', [['M60 98 C68 94 80 96 82 102 L80 120 C74 126 64 126 60 120 Z', '#8a5f3e', 0], ['M60 98 C68 94 80 96 82 102 L78 110 C72 112 66 112 61 109 Z', cuero, .03]], 70, 100, .09);
    pieza('cota', [['M27 54 C40 43 62 43 74 54 L82 134 L18 134 Z', '#8c5a26', 0], ...[62, 76, 90, 104, 118].map((y, i) => [`M${26 - i * 1.4} ${y} L${75 + i * 1.4} ${y} L${76 + i * 1.4} ${y + 8} L${25 - i * 1.4} ${y + 8} Z`, i % 2 ? '#c98d3f' : '#dba550', .03])], 50, 112, .1);
    pieza('cabeza', caraJoven(piel, '#b5562a'), 54, 56, .02);
    pieza('casco', [['M30 44 C24 -4 80 -6 78 38 L64 36 L62 46 L46 48 L44 60 L34 58 Z', '#c98d3f', 0], ['M29 36 L78 32 L79 40 L30 44 Z', '#e7b566', .03], ['M50 4 L56 -12 L62 3 Z', '#2f6690', .02]], 54, 50, .1);
    pieza('espadaSaul', [['M24 92 L30 88 L10 146 L5 144 Z', '#59646a', 0], ['M20 86 L36 92 L34 96 L18 90 Z', '#d8a845', .02]], 28, 92, .16);
    pieza('brazo', [['M54 58 C64 52 73 62 75 74 L86 92 L79 100 L63 83 L54 72 Z', piel, 0], ['M52 56 C64 50 73 58 74 70 L60 78 Z', '#5db8cf', .03], [circ(83, 97, 5.5), piel, .02]], 60, 62, .18);
    pieza('honda', [['M81 97 L84 97 L92 134 L89 135 Z', cuero, 0], ['M83 97 L85 97 L82 135 L79 134 Z', cuero, .01], [circ(86, 137, 8, 5), '#8a5f3e', .02]], 83, 97, .05, 'brazo');
    pieza('piedra', [[circ(86, 134, 4.5, 3.8), '#c7c0b0', .05]], 83, 97, .05, 'brazo');
    pieza('espadon', [['M78 92 L77 18 L83 2 L89 18 L88 92 Z', '#aeb9bd', 0], ['M82 90 L82 10 L84 10 L84 90 Z', '#7d888d', .03], [caja(70, 90, 26, 6), '#c98d3f', .04], [caja(80, 96, 6, 14), '#3f241a', .02]], 83, 100, .05, 'brazo');
    pieza('trofeo', CASCO(24, 104), 83, 97, .06, 'brazo');
    return a;
  }

  const barbado = (tunica, manto, barba, extra = []) => geometria([
    ...piernas('#a5714c', '#5a3a26'), ['M28 54 C40 46 62 46 72 54 L82 158 L18 158 Z', tunica, 0], ['M28 54 C36 47 46 47 50 51 L38 158 L18 158 Z', manto, .04],
    ['M64 50 C70 52 72 54 72 54 L82 158 L70 158 Z', manto, .04], [caja(28, 94, 46, 6), '#7a4a2a', .075],
    ['M41 26 C41 14 65 14 66 28 L67 34 L71 39 L67 42 L66 50 C58 57 46 54 42 48 Z', '#b98259', .02], [circ(61, 33, 1.7, 2.4), '#2a1712', .06], ...barba, ...extra], 50, 170, K);
  const isai = barbado('#e6d2a8', '#8a6a4c', [['M43 38 C49 45 56 42 67 43 L65 74 C56 86 44 70 42 48 Z', '#f4efe4', .05],
    ['M36 32 C32 4 70 4 69 27 L50 25 L44 34 L42 62 L32 58 Z', '#c9b083', .06], [caja(38, 20, 31, 5), '#7a4a2a', .09]], [['M80 170 L80 24 C80 10 94 12 93 24 L88 25 C88 19 85 19 85 26 L85 170 Z', '#6b4a2f', .1]]);
  const abner = barbado('#c9b48a', '#7a3b2e', [['M43 38 C49 46 56 42 67 43 L64 60 C55 65 46 58 43 48 Z', '#2b1a16', .05], ['M37 32 C33 2 71 2 70 28 L58 26 L56 36 L42 37 Z', '#c08a45', .06], ['M50 4 L38 -8 L54 -10 L66 -4 L60 5 Z', '#7a3b2e', .04]],
    [['M30 56 L70 56 L72 88 L29 88 Z', '#8c5a26', .05], ...[60, 70, 80].map(y => [caja(31, y, 39, 5), '#c08a45', .09])]);
  const princesa = geometria([['M30 60 C40 50 60 50 70 60 L66 92 L92 168 L8 168 L34 92 Z', '#d9688a', 0], ['M44 92 L56 92 L66 168 L34 168 Z', '#f4d8c8', .04], [caja(34, 88, 32, 6), '#e3b34c', .07],
    ['M36 40 C30 8 72 6 70 34 L72 78 L62 60 L40 60 L30 80 Z', '#3b251b', -.02], [circ(52, 38, 14, 16), '#c48a60', .03], ['M36 28 L35 10 L44 18 L52 6 L60 18 L69 10 L68 28 Z', '#e3b34c', .06]], 50, 170, K);
  const oveja = geometria([[caja(20, 44, 6, 18), '#4a3a32', -.03], [caja(54, 44, 6, 18), '#4a3a32', -.03], [circ(24, 32, 15), '#e9dfc8', 0], [circ(42, 27, 18), '#f7f0df', .02], [circ(58, 34, 14), '#e9dfc8', .01], [circ(40, 40, 18, 11), '#f2e8d2', .04],
    ['M64 18 C74 12 86 20 86 30 C86 38 76 42 68 38 Z', '#4a3a32', .06], [circ(68, 18, 8, 6), '#f7f0df', .09], [circ(78, 26, 1.6), '#fff', .1]], 45, 62, .0105);
  const leon = geometria([['M20 44 C2 40 0 16 12 6 L18 12 C10 22 14 36 28 38 Z', '#b77c38', -.02], [circ(13, 8, 8), '#7a3f1c', 0],
    ['M18 42 C30 28 82 28 102 38 L106 62 L100 90 L87 90 L85 66 L46 64 L42 90 L28 90 L25 64 Z', '#d29a4e', 0], ['M30 60 L46 62 L42 90 L34 90 Z', '#b77c38', .03],
    [circ(106, 36, 27, 28), '#7a3f1c', .05], [circ(108, 36, 21, 22), '#96542a', .08], [circ(113, 36, 16, 15), '#dba55a', .11], [circ(125, 42, 8, 7), '#f0d3a0', .14], [circ(131, 39, 3), '#33150c', .17], [circ(117, 32, 2), '#33150c', .15]], 70, 90, .0135);
  const oso = geometria([['M10 52 C18 20 72 16 102 34 L112 62 L106 102 L88 102 L85 76 L46 76 L42 102 L22 102 L20 74 Z', '#4d3326', 0], ['M22 74 L40 78 L38 102 L26 102 Z', '#3a251b', .03],
    [circ(100, 20, 8), '#3a251b', .03], [circ(112, 40, 21, 19), '#5d4030', .06], [circ(128, 46, 10, 8), '#8a6549', .1], [circ(136, 43, 3.5), '#1d100a', .13], [circ(117, 35, 2), '#1d100a', .1]], 70, 102, .0145);
  const casa = geometria([['M10 120 L10 38 L150 38 L150 120 Z', '#e3c79a', 0], ['M4 26 L156 26 L156 41 L4 41 Z', '#c9a671', .04], ['M112 120 L112 38 L150 38 L150 120 Z', '#d2b27f', .03],
    ['M56 120 L56 78 C56 62 86 62 86 78 L86 120 Z', '#5c3f2a', .05], [caja(24, 60, 16, 18), '#5c3f2a', .05], [caja(124, 60, 14, 16), '#5c3f2a', .07], ['M48 66 L94 66 L100 76 L42 76 Z', '#b8452f', .12],
    ...[0, 1, 2, 3, 4].map(i => [caja(150 + i * 9, 48 + i * 15, 10, 72 - i * 15), i % 2 ? '#c9a671' : '#d8b983', -.02])], 80, 120, .0205);
  const tiendaReal = geometria([[caja(147, -24, 6, 40), '#6b4a2f', -.02], ['M153 -22 L186 -14 L153 -4 Z', '#e3b34c', 0], ['M0 200 L34 66 L150 6 L266 66 L300 200 Z', '#2f6690', 0],
    ['M44 200 L66 60 L92 47 L84 200 Z', '#efe4cb', .03], ['M256 200 L234 60 L208 47 L216 200 Z', '#efe4cb', .03], ['M34 66 L150 6 L266 66 L262 82 L150 26 L38 82 Z', '#e3b34c', .06],
    ['M96 200 C108 140 126 92 150 70 C174 92 192 140 204 200 Z', '#16293d', .05], ['M96 200 C108 140 126 92 150 70 C132 110 128 160 122 200 Z', '#244f73', .09], ['M204 200 C192 140 174 92 150 70 C168 110 172 160 178 200 Z', '#244f73', .09]], 150, 200, .0165);
  const muralla = geometria([['M0 130 L0 60 L20 60 L20 50 L30 50 L30 60 L44 60 L44 50 L54 50 L54 60 L70 60 L70 24 L78 24 L78 14 L88 14 L88 24 L98 24 L98 14 L108 14 L108 24 L116 24 L116 60 L190 60 L190 34 L198 34 L198 24 L208 24 L208 34 L218 34 L218 24 L228 24 L228 34 L236 34 L236 60 L300 60 L300 130 Z', '#e0bd84', 0],
    ['M84 60 L96 40 L104 60 Z', '#a87a48', .03], ['M30 60 L30 34 L52 22 L66 34 L66 60 Z', '#cda56b', -.05], ['M130 60 L130 30 L158 16 L180 30 L180 60 Z', '#d6b079', -.05], ['M240 60 L240 40 L264 30 L284 40 L284 60 Z', '#cda56b', -.05],
    ['M138 130 L138 92 C138 74 170 74 170 92 L170 130 Z', '#6b4a2f', .04], ['M0 84 L300 84 L300 88 L0 88 Z', '#c49a5e', .03], [caja(86, 74, 8, 16), '#6b4a2f', .04], [caja(209, 74, 8, 16), '#6b4a2f', .04]], 150, 130, .021);

  // ---------- objetos ----------
  const pila = (filas, dibujo) => filas.flatMap((n, f) => Array.from({ length: n }, (_, i) => dibujo(50 + (i - (n - 1) / 2) * 21, 60 - f * 11, f * .02)));
  const panes = geometria(pila([4, 3, 2, 1], (x, y, z) => [[circ(x, y - 6, 11, 7), '#b9763a', z], [circ(x, y - 8, 8, 4), '#e0a660', z + .045]]).flat(), 50, 60, .013);
  const quesos = geometria(pila([4, 3, 2, 1], (x, y, z) => [[`M${x - 10} ${y - 9} L${x + 10} ${y - 9} L${x + 10} ${y} L${x - 10} ${y} Z`, '#e6c766', z], [circ(x, y - 9, 10, 3.5), '#fbeeb4', z + .045]]).flat(), 50, 60, .013);
  const saco = geometria([['M18 60 C4 40 16 18 34 14 L30 4 L58 4 L54 14 C74 18 84 40 70 60 Z', '#cdb487', 0], ['M31 12 L57 12 L55 18 L33 18 Z', '#7a4a2a', .04], ['M26 40 C36 34 54 34 62 40 L60 46 C50 42 38 42 28 46 Z', '#b89a66', .04]], 44, 60, .015);
  const monedas = geometria([[20, 5], [44, 8], [68, 4]].flatMap(([x, n]) => Array.from({ length: n }, (_, i) => [circ(x, 56 - i * 6, 12, 5), i % 2 ? '#e3b34c' : '#c98d3f', i * .006])).concat([[circ(84, 54, 9), '#f0c868', .08], [circ(84, 54, 5.500), '#c98d3f', .11]]), 50, 62, .013);
  const bultos = geometria([['M4 60 L8 30 C20 22 36 22 46 30 L50 60 Z', '#a9824f', 0], [caja(6, 42, 43, 5), '#5c3f2a', .03], ['M44 60 L46 38 L86 38 L88 60 Z', '#8a5f3e', .05], ['M44 38 L88 38 L88 46 L44 46 Z', '#6d4a33', .08], [circ(66, 28, 15, 11), '#cdb487', .02], ['M84 60 C82 46 92 38 100 44 C108 50 106 60 104 60 Z', '#b8452f', .03]], 52, 60, .016);
  const ave = geometria([['M0 12 C10 -4 20 -2 25 9 C31 -2 41 -4 50 12 C40 6 32 8 26 18 C19 8 10 6 0 12 Z', '#2c2430', 0]], 25, 10, .014);
  const rayos = geometria(Array.from({ length: 18 }, (_, i) => { const a = i / 18 * Math.PI * 2, r = i % 2 ? 2.5 : 3.1, w = .085, p = (R, q) => `${(R * Math.cos(q)).toFixed(3)} ${(R * Math.sin(q)).toFixed(3)}`; return [`M${p(.95, a - w)} L${p(r, a - w * .75)} L${p(r, a + w * .75)} L${p(.95, a + w)} Z`, i % 2 ? '#ffe9b0' : '#ffc95c', 0, .03]; }), 0, 0, 1);
  const armas = geometria([['M10 170 L74 -20 L79 -18 L16 172 Z', '#6b4427', 0], ['M70 -20 L84 -15 L88 -52 Z', '#8a969b', .02], ['M92 170 L34 6 L40 4 L98 168 Z', '#8c5a26', .03], ['M30 8 L44 3 L32 -20 Z', '#e7b566', .05],
    [circ(54, 104, 34), '#8a5a2c', .07], [circ(54, 104, 27), '#cf9a4e', .1], [circ(54, 104, 9), '#8a5a2c', .13], ['M100 60 L108 60 L106 158 L102 158 Z', '#aeb9bd', .02], [caja(93, 54, 22, 6), '#c98d3f', .04]], 54, 170, K);

  return { lin, malla, geometria, material, caja, circ, filisteo, israelita, saul, escudero, tienda, arbol, bandera, monte, goliat, grano,
    david, isai, abner, princesa, oveja, leon, oso, casa, tiendaReal, muralla, panes, quesos, saco, monedas, bultos, ave, rayos, armas };
})();
