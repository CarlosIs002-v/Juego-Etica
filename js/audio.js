/* =========================================================
   Efectos de sonido y música procedural (Web Audio API).
   No se usan archivos de audio de terceros.
   ========================================================= */

const Sonido = (() => {
  let ctx = null;
  let activo = true;
  let musicaActiva = true;
  let bgmTimer = null;
  let bgmModo = null;
  let paso = 0;

  function contexto() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tono(freq, dur, tipo = 'sine', vol = 0.15, retraso = 0, freqFinal = null, detune = 0) {
    const c = contexto(); if (!c || !activo) return;
    const t = c.currentTime + retraso;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, t);
    if (detune) osc.detune.setValueAtTime(detune, t);
    if (freqFinal) osc.frequency.exponentialRampToValueAtTime(freqFinal, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function ruido(dur, vol = 0.2, corte = 1000, retraso = 0) {
    const c = contexto(); if (!c || !activo) return;
    const t = c.currentTime + retraso;
    const buffer = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = c.createBufferSource();
    src.buffer = buffer;
    const filtro = c.createBiquadFilter();
    filtro.type = 'lowpass';
    filtro.frequency.value = corte;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filtro).connect(g).connect(c.destination);
    src.start(t);
  }

  /* Secuenciador BGM estilo caja de música pastel / grieta */
  const MOTIVOS = {
    feliz:     { ms: 340, notas: [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.00, 698.46, 523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33] },
    grieta:    { ms: 460, notas: [523.25, 622.25, 739.99, 622.25, 493.88, 659.25, 554.37, 466.16] },
    auditoria: { ms: 420, notas: [392.00, 493.88, 587.33, 493.88, 349.23, 440.00, 523.25, 440.00] }
  };

  function detenerMusica() {
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    bgmModo = null;
  }

  function iniciarMusica(modo = 'feliz') {
    if (!musicaActiva || !activo) { detenerMusica(); return; }
    if (bgmModo === modo && bgmTimer) return;
    detenerMusica();
    bgmModo = modo;
    const m = MOTIVOS[modo] || MOTIVOS.feliz;
    const c = contexto();
    if (!c) return;
    bgmTimer = setInterval(() => {
      if (!musicaActiva || !activo) return;
      const f = m.notas[paso % m.notas.length];
      paso++;
      if (modo === 'grieta') {
        const det = (paso % 3 === 0 ? -45 : -18) + (Math.random() * 14 - 7);
        tono(f, 0.38, 'triangle', 0.032, 0, null, det);
      } else if (modo === 'auditoria') {
        tono(f, 0.34, 'sine', 0.03);
      } else {
        tono(f, 0.28, 'sine', 0.035);
      }
    }, m.ms);
  }

  const VOCES = {
    ramos: 260, dani: 420, valeria: 560, salas: 350
  };

  return {
    get activo() { return activo; },
    set activo(v) {
      activo = !!v;
      if (!activo) detenerMusica();
    },
    get musicaActiva() { return musicaActiva; },
    set musicaActiva(v) {
      musicaActiva = !!v;
      if (!musicaActiva) detenerMusica();
    },
    iniciarMusica,
    detenerMusica,
    sello()   { ruido(0.12, 0.55, 700); tono(115, 0.2, 'sine', 0.45, 0, 45); },
    click()   { tono(700, 0.04, 'square', 0.03); },
    marcar()  { tono(520, 0.06, 'triangle', 0.08); },
    ok()      { tono(523, 0.12, 'triangle', 0.14); tono(659, 0.12, 'triangle', 0.14, 0.09); tono(784, 0.2, 'triangle', 0.14, 0.18); },
    parcial() { tono(440, 0.15, 'triangle', 0.12); tono(494, 0.2, 'triangle', 0.12, 0.12); },
    error()   { tono(220, 0.22, 'sawtooth', 0.07); tono(165, 0.3, 'sawtooth', 0.07, 0.14); },
    papel()   { ruido(0.16, 0.07, 3500); },
    tecla()   { tono(1100 + Math.random() * 400, 0.012, 'square', 0.012); },
    voz(pid)  { const b = VOCES[pid] || 460; tono(b + Math.random() * 60, 0.025, 'sine', 0.028); },
    glitch()  { ruido(0.14, 0.18, 4200); tono(140, 0.07, 'sawtooth', 0.06, 0, 620); tono(490, 0.08, 'square', 0.04, 0.06, 95); },
    latido()  { tono(68, 0.11, 'sine', 0.22, 0, 46); tono(64, 0.13, 'sine', 0.18, 0.16, 42); },
    alarma()  { tono(880, 0.15, 'square', 0.06); tono(660, 0.15, 'square', 0.06, 0.18); tono(880, 0.15, 'square', 0.06, 0.36); },
    combo(n)  { const base = 440 + Math.min(n, 6) * 55; tono(base, 0.09, 'triangle', 0.12); tono(base * 1.25, 0.14, 'triangle', 0.12, 0.07); },
    logro()   { [587, 740, 880, 1175].forEach((f, i) => tono(f, 0.16, 'triangle', 0.13, i * 0.07)); },
    ping()    { tono(880, 0.08, 'sine', 0.08); tono(1175, 0.12, 'sine', 0.08, 0.06); },
    tick()    { tono(980, 0.03, 'square', 0.025); },
    fanfarria(){ [523, 659, 784, 1046].forEach((f, i) => tono(f, 0.24, 'triangle', 0.15, i * 0.11)); }
  };
})();
