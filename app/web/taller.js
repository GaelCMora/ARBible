// Trabajo pesado fuera de la pantalla: convertir la foto a JPEG y entender la pagina con toda la Biblia.
importScripts('lector.js', 'biblia.js');
const lista = fetch('biblia.txt').then(r => r.text()).then(t => Biblia.cargar(t));
onmessage = async ({ data: d }) => {
  try {
    if (d.tipo === 'jpeg') {
      const c = new OffscreenCanvas(d.bmp.width, d.bmp.height); c.getContext('2d').drawImage(d.bmp, 0, 0); d.bmp.close();
      const r = new FileReaderSync().readAsDataURL(await c.convertToBlob({ type: 'image/jpeg', quality: .88 })); postMessage({ id: d.id, b64: r.slice(r.indexOf(',') + 1) }); return;
    }
    await lista;
    if (d.tipo === 'lugares') { postMessage({ id: d.id, lugares: d.lugares.map(([l, z]) => { const g = Biblia.buscar(...l); return { ...Biblia.verso(g), n: z ? Biblia.buscar(...z) - g + 1 : 0 }; }), total: Biblia.total() }); return; }
    if (d.tipo === 'capitulos') { const o = []; for (let g = 0; g < Biblia.total(); g++) { const v = Biblia.verso(g), u = o[o.length - 1]; if (u && u.libro === v.libro && u.c === v.c) u.n++; else o.push({ g, n: 1, libro: v.libro, nombre: v.nombre, c: v.c }); } postMessage({ id: d.id, caps: o }); return; }
    if (d.tipo === 'tramo') { postMessage({ id: d.id, versos: Array.from({ length: d.n }, (_, i) => Biblia.verso(d.g + i)) }); return; }
    if (d.tipo === 'verso') { postMessage({ id: d.id, verso: Biblia.verso(d.g) }); return; }
    postMessage({ id: d.id, r: Biblia.leer(d.lineas, d.W, d.H) });
  } catch (e) { postMessage({ id: d.id, error: String(e && e.message || e) }); }
};
