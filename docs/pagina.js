// La Biblia en vivo de la portada: pasea por varios versículos y muestra el que elijas.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MURO = [['EXO 14:22', 'mar', 'El mar se abre'], ['PSA 91:4', 'alas', 'Debajo de sus alas'], ['PRO 6:6', 'hormiga', 'Ve a la hormiga'], ['EPH 6:17', 'espada', 'La espada del Espíritu'], ['JON 2:2', 'jonas', 'Jonás dentro del pez'], ['LUK 2:7', 'pesebre', 'Nace Jesús'], ['DAN 6:22', 'leones', 'Daniel y los leones']];
  const partir = r => { const [, l, c, v] = r.match(/(\w+) (\d+):(\d+)/); return [l, +c, +v]; };
  try { await Promise.all([document.fonts.load('800 60px Alegreya'), document.fonts.load('500 30px Alegreya')]); await Vitrina.leer('app/biblia.txt'); } catch (e) { $('espera').textContent = 'No se pudo abrir la Biblia. Recarga la página.'; return; }
  const cita = g => { const v = Vitrina.versos[g]; return `${v.nombre} ${v.c}:${v.v}`; };
  for (const [r, img, t] of MURO) { const g = Vitrina.buscar(...partir(r)), b = document.createElement('button'), i = new Image(), s = document.createElement('span'), m = document.createElement('small'); i.loading = 'lazy'; i.src = `img/${img}.webp`; i.alt = ''; s.textContent = t; m.textContent = cita(g); s.append(m); b.append(i, s); b.onclick = () => { ir(g, true); $('vista').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'center' }); }; $('muro').append(b); }

  let E; try { E = Vitrina.crear($('teatro')); } catch (e) { $('espera').textContent = 'Tu navegador no puede mostrar la escena en vivo, pero la app sí funciona en tu celular.'; $('elige').hidden = true; return; }
  // selector de versículo
  const libro = $('libro'), cap = $('cap'), ver = $('ver'), op = (s, n) => { s.replaceChildren(...Array.from({ length: n }, (_, i) => new Option(i + 1, i + 1))); };
  for (const [id, l] of Vitrina.libros) libro.add(new Option(l.nombre, id)); const caps = () => Vitrina.libros.get(libro.value).caps; libro.onchange = () => { op(cap, caps().length); cap.onchange(); }; cap.onchange = () => op(ver, caps()[cap.value - 1].n);
  const marcar = g => { const v = Vitrina.versos[g]; libro.value = v.libro; libro.onchange(); cap.value = v.c; cap.onchange(); ver.value = v.v; };
  $('elige').onsubmit = e => { e.preventDefault(); const k = caps()[cap.value - 1]; ir(k.g + +ver.value - 1, true); };

  const PASEO = ['PSA 23:2', '1SA 17:49', 'LUK 2:7', 'EXO 14:22', 'PRO 6:6', 'JOH 3:16'].map(r => Vitrina.buscar(...partir(r))); let g = -1, t = 0, paso = 0, propio = false, F = [], fr = -1, abre = 0;
  function ir(n, mio) { g = n; t = 0; propio = mio; abre = mio || fr < 0 ? 0 : abre; fr = -1; E.poner(g); F = Vitrina.frases(Vitrina.versos[g].t, 46); marcar(g); }
  function letra(w) { let k = 0, c = 0; const T = Vitrina.versos[g].t.split(' '), ini = T.slice(0, w).join(' ').length + (w ? 1 : 0); F.forEach((f, i) => { if (f.i <= ini + 1) k = i; }); if (k !== fr) { fr = k; c = F[k].i; $('letra').replaceChildren(document.createElement('span')); const p = $('letra'), caja = document.createElement('div'); for (const x of F[k].t.trimEnd().split(' ')) { const s = document.createElement('span'); s.textContent = x; s.dataset.i = c; c += x.length + 1; caja.append(s, ' '); } p.replaceChildren(caja); } for (const s of $('letra').querySelectorAll('span')) { const i = +s.dataset.i; s.className = i + s.textContent.length < ini ? 'ya' : i <= ini ? 'ahora' : ''; } }
  let W = 0, H = 0; const medir = () => { const b = $('vista').getBoundingClientRect(); W = b.width; H = b.height; E.medir(W, H); }; addEventListener('resize', medir); medir(); let aLaVista = true; new IntersectionObserver(e => { aLaVista = e[0].isIntersecting; }).observe($('vista'));
  let mx = 0, antes = 0, hora = 2; addEventListener('pointermove', e => { mx = (e.clientX / innerWidth - .5) * 2; }, { passive: true }); let ax = 0;
  function camara() { const vertical = W / H < 1.05, d = vertical ? 15.4 / (W / H) + 8 : Math.max(27, 33 / Math.min(1.35, W / H) + 2), el = (vertical ? 46 : 42) * Math.PI / 180, az = (Math.sin(hora * .13) * 5 + ax * 5) * Math.PI / 180; return { x: d * Math.cos(el) * Math.sin(az), y: 1 + d * Math.sin(el), z: -1.6 + d * Math.cos(el) * Math.cos(az), mx: 0, my: vertical ? .6 : 1.2, mz: vertical ? -.6 : -1.4, fov: 34 }; }
  function ciclo(a) {
    requestAnimationFrame(ciclo); const dt = Math.min(.1, (a - antes) / 1000 || 0); antes = a; if (!aLaVista || document.hidden || g < 0) return; const v = Vitrina.versos[g], dur = Vitrina.durar(v.t); t += dt; hora += dt; ax += (mx - ax) * dt * 2; abre = Math.min(1, abre + dt / .9); const p = abre, c = 1 + 2.9 * (p - 1) ** 3 + 1.9 * (p - 1) ** 2; Pintor.trabajar(8);
    E.pintar(g, quieto ? dur * .8 : Math.min(t, dur * .97), quieto ? 2 : hora, camara(), Math.max(0, c)); const h = Vitrina.historiaDe(g); letra(E.palabraEn({ versos: { 1: v }, dur: { 1: dur } }, 1, quieto ? dur * .8 : t)); void h;
    if (t > dur + 1.6 && !quieto) { if (propio && g + 1 < Vitrina.versos.length && t < 9e9) ir(g + 1, true), abre = 1; else { paso = (paso + 1) % PASEO.length; ir(PASEO[paso], false); abre = 0; } }
  }
  const pedido = location.hash.match(/^#(\w+)-(\d+)-(\d+)$/), n = pedido ? Vitrina.buscar(pedido[1], +pedido[2], +pedido[3]) : -1; ir(n >= 0 ? n : PASEO[0], n >= 0); $('vista').classList.add('listo'); requestAnimationFrame(ciclo);
})();
