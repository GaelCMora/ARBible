// La portada es un viaje: la Biblia se queda fija y cada escena avanza con el dedo. Mismo motor que la app.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, tope = (a, b, v) => Math.max(a, Math.min(b, v)), paso = (a, b, v) => { const p = tope(0, 1, (v - a) / (b - a)); return p * p * (3 - 2 * p); };
  const barra = $('barra'), viaje = $('viaje'); addEventListener('scroll', () => barra.classList.toggle('abajo', scrollY > viaje.offsetHeight - 120), { passive: true });
  const MURO = [['EXO 14:22', 'mar', 'El mar se abre'], ['PSA 91:4', 'alas', 'Debajo de sus alas'], ['PRO 6:6', 'hormiga', 'Ve a la hormiga'], ['EPH 6:17', 'espada', 'La espada del Espíritu'], ['JON 2:2', 'jonas', 'Jonás dentro del pez'], ['LUK 2:7', 'pesebre', 'Nace Jesús'], ['DAN 6:22', 'leones', 'Daniel y los leones']];
  const partir = r => { const [, l, c, v] = r.match(/(\w+) (\d+):(\d+)/); return [l, +c, +v]; }, busca = r => Vitrina.buscar(...partir(r));
  let VOZ = {}; fetch('voz/voz.json').then(r => r.json()).then(d => { VOZ = d; }).catch(() => document.querySelectorAll('.oir').forEach(b => { b.hidden = true; }));
  try { await Promise.all([document.fonts.load('800 60px Alegreya'), document.fonts.load('500 30px Alegreya')]); await Vitrina.leer('app/biblia.txt'); } catch (e) { $('espera').textContent = 'No se pudo abrir la Biblia. Recarga la página.'; return; }
  const V = Vitrina.versos, cita = g => `${V[g].nombre} ${V[g].c}:${V[g].v}`, irA = () => $('prueba').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' });
  for (const [r, img, t] of MURO) { const g = busca(r), b = document.createElement('button'), i = new Image(), s = document.createElement('span'), m = document.createElement('small'); i.loading = 'lazy'; i.src = `img/${img}.webp`; i.alt = ''; s.textContent = t; m.textContent = cita(g); s.append(m); b.append(i, s); b.onclick = () => { elegir(g); irA(); }; $('muro').append(b); }
  let E; try { E = Vitrina.crear($('teatro'), { px: Math.min(devicePixelRatio || 1, innerWidth < 800 ? 1.6 : 2) }); } catch (e) { $('espera').textContent = 'Tu navegador no puede mostrar la escena en vivo, pero la app sí funciona en tu celular.'; $('elige').hidden = true; return; }

  // ----- elegir versículo -----
  const libro = $('libro'), cap = $('cap'), ver = $('ver'), op = (s, n) => s.replaceChildren(...Array.from({ length: n }, (_, i) => new Option(i + 1, i + 1))); for (const [id, l] of Vitrina.libros) libro.add(new Option(l.nombre, id)); const caps = () => Vitrina.libros.get(libro.value).caps; libro.onchange = () => { op(cap, caps().length); cap.onchange(); }; cap.onchange = () => op(ver, caps()[cap.value - 1].n);
  let elegido = busca('LUK 2:7'), tE = 0; function elegir(g) { elegido = g; tE = 0; callar(); libro.value = V[g].libro; libro.onchange(); cap.value = V[g].c; cap.onchange(); ver.value = V[g].v; }
  $('elige').onsubmit = e => { e.preventDefault(); elegir(caps()[cap.value - 1].g + +ver.value - 1); }; for (const [r, t] of [['LUK 2:7', 'Navidad'], ['PSA 91:4', 'Salmo 91'], ['JOH 3:16', 'Juan 3:16'], ['PRO 6:6', 'La hormiga'], ['EPH 6:17', 'La armadura'], ['JON 2:2', 'Jonás']]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = () => elegir(busca(r)); $('sugiere').append(b); }

  // ----- la voz de la app -----
  const son = new Audio(); son.preload = 'none'; let suena = null; function callar() { if (!suena) return; son.pause(); suena.b.setAttribute('aria-pressed', 'false'); suena.b.querySelector('span').textContent = 'Escuchar'; suena = null; } son.onended = callar;
  for (const b of document.querySelectorAll('.oir')) b.onclick = () => { if (suena && suena.b === b) return callar(); callar(); const r = b.dataset.ref; if (!VOZ[r]) return; suena = { b, r, g: busca(r) }; b.setAttribute('aria-pressed', 'true'); b.querySelector('span').textContent = 'Pausar'; son.src = `voz/${r.replace(/[ :]/g, '-')}.mp3`; son.play().catch(callar); };
  function letraEn(r, a) { const P = VOZ[r].palabras, T = V[busca(r)].t; for (let i = P.length - 1; i >= 0; i--) if (a >= P[i][0]) { const z = P[i + 1] || [VOZ[r].dur, T.length]; return P[i][1] + (z[1] - P[i][1]) * tope(0, 1, (a - P[i][0]) / Math.max(.05, z[0] - P[i][0])) * .98; } return 0; }

  // ----- capítulos: cada uno dice qué versículo, en qué momento y desde dónde se ve -----
  const PASEO = ['PSA 23:2', 'LUK 2:7', 'DAN 6:22', 'CRE'].map(r => r === 'CRE' ? busca('GEN 1:29') : busca(r)); let nP = 0, tP = 0; const dur = g => Vitrina.durar(V[g].t);
  const varios = (R, p) => { const D = R.map(r => dur(busca(r))), T = D.reduce((a, b) => a + b, 0); let t = p * T; for (let i = 0; i < R.length; i++) { if (t <= D[i] || i === R.length - 1) return { g: busca(R[i]), t: Math.min(t, D[i] * .98) }; t -= D[i]; } };
  const CAPS = {
    inicio: { cielo: [23, 80, 76], cam: [31, 40, -7, 1, 8.8], en: (p, dt) => { tP += dt; if (tP > dur(PASEO[nP]) + 1.2) { tP = 0; nP = (nP + 1) % PASEO.length; } const g = PASEO[nP]; return { g, t: quieto ? dur(g) * .8 : Math.min(tP, dur(g) * .97), cierre: Math.min(1, tP / .8), letra: 0 }; } },
    buscar: { cielo: [28, 74, 82], cam: [31, 56, 5, -1, 3.6], en: p => ({ g: busca('PSA 23:1'), t: 0, cierre: 0, barrido: paso(.12, .72, p), letra: 0, cita: p > .6 ? 'Encontrada: Salmos 23' : 'Buscando la página…' }) },
    leer: { cielo: [37, 101, 92], cam: [28, 42, -6, 1, 5], en: p => ({ g: busca('PSA 23:2'), t: dur(busca('PSA 23:2')) * paso(.16, .95, p) * .97 + Math.min(1, p * 9), cierre: paso(0, .13, p), letra: 1 }) },
    mar: { cielo: [21, 42, 74], cam: [32, 37, 6, -1.75, 4.6], en: p => ({ ...varios(['EXO 14:21', 'EXO 14:22'], tope(0, 1, p * 1.04)), cierre: 1, letra: 1 }) },
    goliat: { cielo: [122, 59, 34], cam: [28, 38, -5, 1, 4.6], en: p => ({ ...varios(['1SA 17:48', '1SA 17:49'], tope(0, 1, p * 1.04)), cierre: 1, letra: 1 }) },
    elegir: { cielo: [23, 80, 76], cam: [28, 40, 5, -1, 9], en: (p, dt) => { tE += dt; if (tE > dur(elegido) + 3) tE = 0; return { g: elegido, t: quieto ? dur(elegido) * .8 : Math.min(tE, dur(elegido) * .97), cierre: Math.min(1, tE / .8), letra: 1 }; } }
  };
  const L = [...document.querySelectorAll('.cap')].map(e => ({ e, c: CAPS[e.dataset.cap] }));
  let W = 0, H = 0; const medir = () => { W = innerWidth; H = $('vista').clientHeight; E.medir(W, H); }; addEventListener('resize', medir); medir();
  let cam = null, cielo = [23, 80, 76], hora = 2, antes = 0, claveL = '', F = [], fr = -1, mx = 0; addEventListener('pointermove', e => { mx = (e.clientX / innerWidth - .5) * 2; }, { passive: true });
  function mostrarLetra(g, c, si, pie) { const k = si ? g : -1; $('cancion').style.opacity = si || pie ? 1 : 0; $('cita').textContent = pie || (si ? cita(g) : ''); if (k !== claveL) { claveL = k; fr = -1; F = si ? Vitrina.frases(V[g].t, innerWidth < 700 ? 34 : 44) : []; if (!si) $('letra').replaceChildren(); } if (!si) return; let q = 0; F.forEach((f, i) => { if (f.i <= c + 1) q = i; }); if (q !== fr) { fr = q; let i = F[q].i; const d = document.createElement('div'); for (const w of F[q].t.trimEnd().split(' ')) { const s = document.createElement('span'); s.textContent = w; s.dataset.i = i; i += w.length + 1; d.append(s, ' '); } $('letra').replaceChildren(d); } for (const s of $('letra').querySelectorAll('span')) { const i = +s.dataset.i; s.className = i + s.textContent.length <= c ? 'ya' : i <= c + .5 ? 'ahora' : ''; } }
  function camara([d, el, az, lado, baja], dt) { // en pantallas anchas la Biblia se hace a un lado del texto; en el celular va al centro
    const ancha = W / H > 1.15, dd = ancha ? d * tope(.92, 1.25, 1.6 / (W / H)) : 9 + 15.2 / (W / H) * (Math.min(d, 30) / 29), meta = { d: dd, el: ancha ? el : el + 3, az, dx: ancha ? lado * dd * .115 * Math.min(1.5, W / H - .5) : 0, my: ancha ? 1.5 : baja, mz: ancha ? -1.6 : -.4 }; if (!cam) cam = { ...meta }; const k = quieto ? 1 : 1 - Math.exp(-dt * 3.4); for (const q in meta) cam[q] += (meta[q] - cam[q]) * k;
    const e = cam.el * Math.PI / 180, a = (cam.az + (quieto ? 0 : Math.sin(hora * .16) * 2.5 + mx * 3)) * Math.PI / 180; return { x: cam.d * Math.cos(e) * Math.sin(a) - cam.dx, y: cam.my + cam.d * Math.sin(e), z: cam.mz + cam.d * Math.cos(e) * Math.cos(a), mx: -cam.dx, my: cam.my, mz: cam.mz, fov: 34 };
  }
  let ult = null, cruce = 1;
  function ciclo(ahora) {
    requestAnimationFrame(ciclo); const dt = Math.min(.1, (ahora - antes) / 1000 || 0); antes = ahora; const R = viaje.getBoundingClientRect(); if (R.bottom < 0 || document.hidden) return; hora += dt;
    // capítulo a la altura del centro de la pantalla
    let i = 0, p = 0; for (let k = 0; k < L.length; k++) { const r = L[k].e.getBoundingClientRect(); if (r.top <= H * .55) { i = k; p = tope(0, 1, (H * .55 - r.top) / Math.max(1, r.height - (k === L.length - 1 ? H * .45 : 0))); } }
    const C = L[i].c; let e = C.en(p, dt), c = null; if (suena) { if (L[i].e !== suena.b.closest('.cap')) callar(); else { const a = son.currentTime; c = letraEn(suena.r, a); e = { g: suena.g, t: Math.max(Math.min(1.4, .2 + a * 1.5), dur(suena.g) * (.02 + .9 * c / V[suena.g].t.length)), cierre: 1, letra: 1 }; } }
    if (ult !== null && ult !== e.g && Vitrina.historiaDe(ult) !== Vitrina.historiaDe(e.g)) cruce = 0; ult = e.g; cruce = Math.min(1, cruce + dt / .7); const k = Math.min(e.cierre, cruce), reb = k >= 1 ? 1 : 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
    for (let q = 0; q < 3; q++) cielo[q] += (C.cielo[q] - cielo[q]) * (1 - Math.exp(-dt * 3)); document.documentElement.style.setProperty('--cielo', `rgb(${cielo.map(Math.round)})`);
    const K = camara(C.cam, dt); if (e.barrido !== undefined) K.barrido = e.barrido; Pintor.trabajar(9); E.pintar(e.g, e.t, quieto ? 2 : hora, K, Math.max(0, reb)); mostrarLetra(e.g, c === null ? tope(0, 1, (e.t / dur(e.g) - .02) / .9) * V[e.g].t.length : c, e.letra, e.cita);
  }
  elegir(elegido); const h = location.hash.match(/^#(\w+)-(\d+)-(\d+)$/), n = h ? Vitrina.buscar(h[1], +h[2], +h[3]) : -1; if (n >= 0) { elegir(n); irA(); }
  $('vista').classList.add('listo'); requestAnimationFrame(ciclo);
  for (const r of ['EXO 14:21', '1SA 17:48', 'PSA 23:1']) setTimeout(() => E.armar(Vitrina.historiaDe(busca(r))), 1500); // se van preparando para que no se trabe al bajar
})();
