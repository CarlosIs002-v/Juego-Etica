/* =========================================================
   Partículas ambientales en <canvas> (0 dependencias).
   Modos: 'pastel' (pétalos/destellos), 'grieta' (brasas/interferencia),
   'auditoria' (motas doradas). Seguro si no hay Canvas en tests.
   ========================================================= */

const FX = (() => {
  const canvas = typeof document !== 'undefined' ? document.getElementById('fx-canvas') : null;
  const ctx = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
  let modo = 'pastel';
  let particulas = [];
  let rafId = null;
  let w = 0, h = 0;

  function resize() {
    if (!canvas) return;
    w = canvas.width = window.innerWidth || 1280;
    h = canvas.height = window.innerHeight || 720;
  }

  function crearParticula(randomY = false) {
    const esGrieta = modo === 'grieta';
    const esAud = modo === 'auditoria';
    return {
      x: Math.random() * (w || 1280),
      y: randomY ? Math.random() * (h || 720) : (esGrieta ? (h || 720) + 12 : -12),
      vx: (Math.random() - 0.5) * (esGrieta ? 0.9 : 0.65),
      vy: esGrieta ? -(0.6 + Math.random() * 1.3) : (0.45 + Math.random() * 0.9),
      r: esGrieta ? (2 + Math.random() * 3) : (3 + Math.random() * 5),
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.03,
      alpha: 0.25 + Math.random() * 0.45,
      color: esGrieta
        ? (Math.random() < 0.7 ? '#f43f5e' : '#a855f7')
        : esAud
          ? (Math.random() < 0.6 ? '#fbbf24' : '#38bdf8')
          : (Math.random() < 0.55 ? '#f9a8d4' : Math.random() < 0.5 ? '#fbcfe8' : '#fde68a')
    };
  }

  function poblar(n = 28) {
    particulas = [];
    for (let i = 0; i < n; i++) particulas.push(crearParticula(true));
  }

  function tick() {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < particulas.length; i++) {
      const p = particulas[i];
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      if (p.y > h + 20 || p.y < -20 || p.x < -20 || p.x > w + 20) {
        particulas[i] = crearParticula(false);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (modo === 'pastel') {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.r * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    if (modo === 'grieta' && Math.random() < 0.04) {
      ctx.save();
      ctx.globalAlpha = 0.09;
      ctx.fillStyle = Math.random() < 0.5 ? '#ff0055' : '#00e5ff';
      ctx.fillRect(0, Math.random() * h, w, 2 + Math.random() * 6);
      ctx.restore();
    }
    rafId = requestAnimationFrame(tick);
  }

  if (ctx) {
    resize();
    poblar(28);
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('resize', resize);
    }
    tick();
  }

  return {
    setModo(m) {
      if (!m || modo === m) return;
      modo = m;
      if (ctx) poblar(m === 'grieta' ? 34 : 28);
    },
    burst(tipo = 'pastel') {
      if (!ctx) return;
      for (let i = 0; i < 14; i++) {
        const p = crearParticula(true);
        p.vy = -1.5 - Math.random() * 2;
        p.vx = (Math.random() - 0.5) * 3;
        p.color = tipo === 'grieta' ? '#f43f5e' : '#fbbf24';
        p.alpha = 0.85;
        particulas.push(p);
      }
      if (particulas.length > 60) particulas.splice(0, particulas.length - 45);
    },
    get modo() { return modo; },
    detener() { if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId); }
  };
})();
