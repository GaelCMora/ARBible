// Camara: pinta el video de fondo con la tarjeta grafica y entrega una copia chica en grises para seguir la hoja.
window.Camara = class {
  constructor(render) {
    this.r = render; this.video = document.getElementById('video'); this.ultimo = -1; this.W = this.H = 0; this.gris = null;
    this.tex = new THREE.Texture(this.video); Object.assign(this.tex, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false });
    const vs = 'varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}', hoja = new THREE.PlaneGeometry(2, 2), nada = { depthTest: false, depthWrite: false };
    this.matFondo = new THREE.ShaderMaterial({ ...nada, vertexShader: vs, uniforms: { t: { value: this.tex }, e: { value: new THREE.Vector2(1, 1) } }, fragmentShader: 'uniform sampler2D t;uniform vec2 e;varying vec2 p;void main(){gl_FragColor=vec4(texture2D(t,(p-.5)*e+.5).rgb,1.);}' });
    // cuatro pixeles de gris en cada pixel de color: se lee la cuarta parte de datos
    this.matGris = new THREE.ShaderMaterial({ ...nada, vertexShader: vs, uniforms: { t: { value: this.tex }, m: { value: new THREE.Vector2(1, 1) } }, fragmentShader: `precision highp float;uniform sampler2D t;uniform vec2 m;
      float g(float x,float y){vec2 u=vec2((x+.5)/m.x,1.-(y+.5)/m.y),d=.25/m;vec3 c=texture2D(t,u+d).rgb+texture2D(t,u-d).rgb+texture2D(t,u+vec2(d.x,-d.y)).rgb+texture2D(t,u+vec2(-d.x,d.y)).rgb;return dot(c*.25,vec3(.3,.59,.11));}
      void main(){float y=floor(gl_FragCoord.y),x=floor(gl_FragCoord.x)*4.;gl_FragColor=vec4(g(x,y),g(x+1.,y),g(x+2.,y),g(x+3.,y));}` });
    // resaltado: tiras pegadas a los renglones de la imagen; oscurecen como un marcador de verdad, sin tapar la letra
    const G = 400; this.gLuz = new THREE.BufferGeometry(); this.pLuz = new THREE.BufferAttribute(new Float32Array(G * 18), 3).setUsage(THREE.DynamicDrawUsage); this.cLuz = new THREE.BufferAttribute(new Float32Array(G * 18), 3).setUsage(THREE.DynamicDrawUsage);
    this.gLuz.setAttribute('position', this.pLuz); this.gLuz.setAttribute('tono', this.cLuz); this.maxLuz = G; this.nLuz = 0;
    const mLuz = new THREE.ShaderMaterial({ ...nada, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, vertexShader: 'attribute vec3 tono;varying vec3 c;void main(){c=tono;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}', side: THREE.DoubleSide });
    this.eLuz = new THREE.Scene(); const ml = new THREE.Mesh(this.gLuz, mLuz); ml.frustumCulled = false; this.eLuz.add(ml);
    this.eFondo = new THREE.Scene(); this.eGris = new THREE.Scene(); this.cam = new THREE.Camera();
    const a = new THREE.Mesh(hoja, this.matFondo), b = new THREE.Mesh(hoja, this.matGris); a.frustumCulled = b.frustumCulled = false; this.eFondo.add(a); this.eGris.add(b);
  }
  async abrir() {
    const pide = (w, h) => navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'environment', width: { ideal: w }, height: { ideal: h }, frameRate: { ideal: 30 } } });
    this.flujo = await pide(3840, 2160).catch(e => { if (e.name === 'NotAllowedError') throw e; return pide(1920, 1080); }); // en grande, para poder leer letra pequeña
    const p = this.flujo.getVideoTracks()[0], c = p.getCapabilities ? p.getCapabilities() : {};
    if (c.focusMode && c.focusMode.includes('continuous')) await p.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(() => {});
    this.video.srcObject = this.flujo; await this.video.play(); const s = p.getSettings();
    return `${s.width}x${s.height} a ${s.frameRate}, enfoque ${s.focusMode}`;
  }
  // en grande para leer, en mediano para seguir (solo si el celular va lento)
  async tamano(grande) {
    if (!this.flujo || grande === !this.mediano) return; this.mediano = !grande;
    await this.flujo.getVideoTracks()[0].applyConstraints({ width: { ideal: grande ? 3840 : 1920 }, height: { ideal: grande ? 2160 : 1080 }, aspectRatio: { ideal: Math.max(this.vw, this.vh) / Math.min(this.vw, this.vh) }, frameRate: { ideal: 30 } }).catch(() => {});
  }
  cerrar() { if (this.flujo) this.flujo.getTracks().forEach(p => p.stop()); this.flujo = null; }
  // true si llego un cuadro nuevo
  leer() {
    const v = this.video; if (!v.videoWidth || v.currentTime === this.ultimo) return false;
    this.ultimo = v.currentTime; const vw = v.videoWidth, vh = v.videoHeight, W = vw < vh ? 360 : Math.round(360 * vw / vh / 8) * 8, H = vw < vh ? Math.round(360 * vh / vw / 8) * 8 : 360;
    if (W !== this.W || H !== this.H || vw !== this.vw) {
      this.W = W; this.H = H; this.vw = vw; this.vh = vh; if (this.rt) this.rt.dispose();
      this.rt = new THREE.WebGLRenderTarget(W / 4, H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false }); this.bytes = new Uint8Array(W * H); this.matGris.uniforms.m.value.set(W, H);
      this.tex.dispose();
    }
    this.tex.needsUpdate = true;
    this.r.setRenderTarget(this.rt); this.r.render(this.eGris, this.cam); this.r.readRenderTargetPixels(this.rt, 0, 0, W / 4, H, this.bytes); this.r.setRenderTarget(null);
    this.gris = Float32Array.from(this.bytes); return true;
  }
  // de la imagen chica a pixeles de pantalla (el video cubre la pantalla y se recorta parejo)
  vista(cw, ch) { const e = Math.max(cw / this.W, ch / this.H); return { e, x: (cw - this.W * e) / 2, y: (ch - this.H * e) / 2 }; }
  pintar(cw, ch) { const e = this.vista(cw, ch).e; this.matFondo.uniforms.e.value.set(cw / (this.W * e), ch / (this.H * e)); this.r.render(this.eFondo, this.cam); }

  // tiras: [[p0, p1, p2, p3], [r, g, b]] con esquinas en la imagen chica; H las lleva a donde esta la hoja ahora
  iluminar(tiras, H, cw, ch) {
    if (!tiras.length || !H) return; const v = this.vista(cw, ch), P = this.pLuz.array, C = this.cLuz.array; let k = 0;
    for (const [q, c] of tiras.slice(0, this.maxLuz)) { const s = q.map(p => { const a = Lector.ap(H, p[0], p[1]); return [(a[0] * v.e + v.x) / cw * 2 - 1, 1 - (a[1] * v.e + v.y) / ch * 2]; }); for (const i of [0, 1, 2, 0, 2, 3]) { P[k] = s[i][0]; P[k + 1] = s[i][1]; P[k + 2] = 0; C[k] = c[0]; C[k + 1] = c[1]; C[k + 2] = c[2]; k += 3; } }
    this.pLuz.needsUpdate = this.cLuz.needsUpdate = true; this.gLuz.setDrawRange(0, k / 3); this.r.render(this.eLuz, this.cam);
  }
  // enfocar y medir la luz en el libro, no en lo que haya detras
  async enfocar(x, y) {
    if (!this.flujo) return; const p = this.flujo.getVideoTracks()[0], c = p.getCapabilities ? p.getCapabilities() : {}; if (!c.focusMode) return;
    await p.applyConstraints({ advanced: [{ focusMode: c.focusMode.includes('continuous') ? 'continuous' : 'single-shot', pointsOfInterest: [{ x: Math.max(.05, Math.min(.95, x)), y: Math.max(.05, Math.min(.95, y)) }] }] }).catch(() => {});
  }

  // orillas de la mancha clara mas grande: el papel. null si no se distingue
  papel(g = this.gris) {
    const W = this.W, w = W >> 2, h = this.H >> 2, m = new Float32Array(w * h), hist = new Array(64).fill(0);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) s += g[(4 * y + j) * W + 4 * x + i]; m[y * w + x] = s / 16; hist[Math.min(63, s / 64 | 0)]++; }
    const tot = w * h, suma = hist.reduce((a, n, i) => a + n * i, 0); let wa = 0, sa = 0, mejor = 0, corte = 32;
    hist.forEach((n, i) => { wa += n; sa += n * i; const wb = tot - wa; if (!wa || !wb) return; const v = wa * wb * (sa / wa - (suma - sa) / wb) ** 2; if (v > mejor) { mejor = v; corte = i; } });
    const luz = (corte + 1) * 4, visto = new Uint8Array(tot), cola = []; let area = 0; const ext = [[1e9], [-1e9], [-1e9], [-1e9]];
    for (let y = h * .35 | 0; y < h * .65; y += 3) for (let x = w * .3 | 0; x < w * .7; x += 3) { const i = y * w + x; if (m[i] > luz && !visto[i]) { visto[i] = 1; cola.push(i); } }
    while (cola.length) {
      const i = cola.pop(), x = i % w, y = i / w | 0; area++;
      if (x + y < ext[0][0]) ext[0] = [x + y, x, y]; if (x - y > ext[1][0]) ext[1] = [x - y, x, y]; if (x + y > ext[2][0]) ext[2] = [x + y, x, y]; if (y - x > ext[3][0]) ext[3] = [y - x, x, y];
      for (const j of [x > 0 && i - 1, x < w - 1 && i + 1, y > 0 && i - w, y < h - 1 && i + w]) if (j !== false && !visto[j] && m[j] > luz) { visto[j] = 1; cola.push(j); }
    }
    return area > tot * .08 && area < tot * .9 ? ext.map(e => [e[1] * 4 + 2, e[2] * 4 + 2]) : null;
  }
  luz() { let s = 0; for (let i = 0; i < this.gris.length; i += 97) s += this.gris[i]; return s / (this.gris.length / 97); }
};
