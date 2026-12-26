// Versiones nuevas y privacidad: que hace la app con tus datos (nada) y como se actualiza (solo si tu quieres).
(() => {
  'use strict';
  const $ = id => document.getElementById(id), N = window.Actualiza, memo = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sin memoria */ } } };
  // la primera vez se explica antes de pedir la camara
  window.antesDeEmpezar = new Promise(r => { if (memo.get('promesa') === '1') return r(); $('promesa').hidden = false; $('promesaRed').hidden = !N; $('promesaSi').onclick = () => { memo.set('promesa', '1'); $('promesa').hidden = true; r(); }; });
  if (!N) return; $('tuApp').hidden = false; $('cual').textContent = `Versión ${N.version()}`;
  const avisa = si => $('avisa').setAttribute('aria-pressed', si); avisa(N.avisa()); $('avisa').onclick = () => { const si = !N.avisa(); N.avisar(si); avisa(si); };
  const pon = (t, d = '', si = '') => { $('nuevo').hidden = false; $('nuevoT').textContent = t; $('nuevoD').textContent = d; $('nuevoSi').hidden = !si; $('nuevoSi').textContent = si; $('nuevoB').hidden = true; $('nuevoNo').textContent = si ? 'Después' : 'Cerrar'; };
  let aMano = false; $('busca').onclick = () => { aMano = true; $('indice').hidden = true; pon('Buscando en GitHub…'); N.buscar(true); }; $('nuevoSi').onclick = () => N.actualizar(); $('nuevoNo').onclick = () => { $('nuevo').hidden = true; if (hay) memo.set('luego', hay.version + '|' + Date.now()); };
  let hay = null; const ofrecer = () => pon(`Hay una versión nueva: ${hay.version}`, `${hay.novedades || ''} Se descarga de GitHub y pesa ${hay.mb} MB${hay.mb > 60 ? '; mejor con wifi' : ''}.`.trim(), 'Actualizar');
  window.actualiza = (tipo, d) => {
    if (tipo === 'hay') { const [v, t] = (memo.get('luego') || '').split('|'), espera = !aMano && v === d.version && Date.now() - t < 864e5; aMano = false; hay = d; if (!espera) ofrecer(); } else if (tipo === 'al-dia') pon('Ya tienes la versión más nueva'); else if (tipo === 'permiso') pon('Falta un permiso', 'Permite que AR Bible instale su propia actualización, regresa y toca Actualizar otra vez.', 'Actualizar');
    else if (tipo === 'baja') { pon(`Descargando… ${d.p}%`, 'Puedes seguir leyendo mientras termina.'); $('nuevoB').hidden = false; $('nuevoB').style.setProperty('--p', d.p + '%'); } else if (tipo === 'instalando') pon('Lista para instalar', 'Android te va a pedir que confirmes.'); else if (tipo === 'cancelada') hay && ofrecer(); else if (tipo === 'error') pon('No se pudo actualizar', d.que, hay ? 'Actualizar' : '');
  };
  // al abrir la app y cada vez que se regresa a ella; si dijiste Después, no insiste con esa version hasta el otro dia
  window.antesDeEmpezar.then(() => { setTimeout(() => N.buscar(false), 4000); document.addEventListener('visibilitychange', () => { if (!document.hidden && $('nuevo').hidden) setTimeout(() => N.buscar(false), 1500); }); });
})();
