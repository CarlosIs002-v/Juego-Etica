/* =========================================================
   Password, Please — Motor del juego (v5.0 Visual Overhaul)
   JavaScript puro, sin dependencias. No guarda datos.
   ========================================================= */
(function () {
  'use strict';

  const app = document.getElementById('app');
  const modalRoot = document.getElementById('modal');
  const toastRoot = document.getElementById('toast-root');

  const IND = [
    { k: 'reputacion',   n: 'Reputación',   ico: '★' },
    { k: 'cumplimiento', n: 'Cumplimiento', ico: '§' },
    { k: 'etica',        n: 'Ética',        ico: '♥' }
  ];
  const RES = {
    correcta:   { txt: 'Decisión correcta',     ico: '✔', cls: 'ok' },
    parcial:    { txt: 'Parcialmente correcta', ico: '◐', cls: 'parcial' },
    incorrecta: { txt: 'Decisión incorrecta',   ico: '✘', cls: 'mal' }
  };
  const TIPO_TXT = {
    aprobar_rechazar: 'Aprobar / Rechazar', detectar_errores: 'Detectar errores',
    clasificar: 'Clasificar', elegir: 'Elegir opción', gris: 'Caso gris'
  };
  const SELLO_CAT = { etica: 'FALTA ÉTICA', administrativa: 'INFRACCIÓN', delito: 'DELITO', ninguna: 'APROBADO' };
  const LETRAS = 'ABCDEF';

  let S = null;
  let sel = null;
  let modoPresion = false;
  let typingTimer = null;
  let autoTimer = null;
  let presionTimer = null;
  let relojFalsoTimer = null;
  let titleGlitchTimer = null;
  let chrSeleccionado = 'ramos.chr';

  /* ---------------- Utilidades ---------------- */
  const clamp = v => Math.max(0, Math.min(100, v));
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const caso = () => S.cola[S.idx];
  const claveCaso = c => c ? (c.id + (c.variante || '')) : '';

  function limpiarTimers() {
    if (typingTimer) { clearInterval(typingTimer); typingTimer = null; }
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    if (presionTimer) { clearInterval(presionTimer); presionTimer = null; }
    if (relojFalsoTimer) { clearInterval(relojFalsoTimer); relojFalsoTimer = null; }
    if (titleGlitchTimer) { clearInterval(titleGlitchTimer); titleGlitchTimer = null; }
  }

  function esGrieta() {
    if (!S) return false;
    const c = S.cola && S.cola[S.idx];
    const es45a = c && c.id === '4.5' && c.variante === 'a';
    return S.dia === 3 || es45a || S.ind.etica < 45 || S.ind.cumplimiento < 35;
  }

  function fondoActual() {
    return esGrieta() ? FONDOS.ciberataque : FONDOS.oficina;
  }

  function sincronizarAmbiente(modoAudio = null) {
    const grieta = esGrieta();
    if (document.body && document.body.classList) {
      document.body.classList.toggle('modo-grieta', grieta);
    }
    const modoFx = modoAudio === 'auditoria' ? 'auditoria' : (grieta ? 'grieta' : 'pastel');
    if (typeof FX !== 'undefined') FX.setModo(modoFx);
    if (S) {
      const m = modoAudio || (grieta ? 'grieta' : 'feliz');
      Sonido.iniciarMusica(m);
    } else {
      Sonido.detenerMusica();
    }
  }

  function dispararGlitch(ms = 320, susurro = '') {
    Sonido.glitch();
    if (typeof FX !== 'undefined') FX.burst('grieta');
    if (document.body && document.body.classList) {
      document.body.classList.add('glitch-activo');
      setTimeout(() => document.body.classList.remove('glitch-activo'), ms);
    }
    if (susurro) {
      const s = document.createElement('div');
      s.className = 'susurro-meta';
      s.textContent = susurro;
      toastRoot.appendChild(s);
      requestAnimationFrame(() => s.classList.add('visible'));
      setTimeout(() => { s.classList.remove('visible'); setTimeout(() => s.remove(), 350); }, 2800);
    }
  }

  function nuevoEstado() {
    const v = CONFIG.indicadorInicial;
    return {
      dia: 0, cola: [], idx: 0, capSel: 0,
      modoPresion,
      vistaReg: 'tarjetas',
      autoVN: false,
      ind: { reputacion: v, cumplimiento: v, etica: v },
      afinidad: { dani: 2, valeria: 2, ramos: 2, salas: 2 },
      decisiones: [], flags: {}, snap: null,
      modelos: { utilitarismo: 0, deontologia: 0, virtudes: 0 },
      racha: 0, rachaMax: 0, aciertos: 0, logros: [],
      historial: [],
      cuadernoHecho: {},
      palabrasElegidas: [],
      auditoria: [], audIdx: 0, audAciertos: 0, despidos: 0
    };
  }

  function ajustarAfinidad(pid, delta) {
    if (!S || !S.afinidad || !(pid in S.afinidad)) return;
    S.afinidad[pid] = Math.max(0, Math.min(5, S.afinidad[pid] + delta));
  }

  function corazonesHTML(pid) {
    if (!S || !S.afinidad || !(pid in S.afinidad)) return '';
    const v = S.afinidad[pid];
    const lleno = (esGrieta() && pid === 'ramos') ? '🖤' : '💖';
    return `<span class="afinidad" title="Afinidad con ${PERSONAJES[pid].nombre}: ${v}/5">${lleno.repeat(v)}${'🤍'.repeat(5 - v)}</span>`;
  }

  function rangoActual() {
    if (!S) return RANGOS[0];
    let r = RANGOS[0];
    for (const item of RANGOS) if (S.aciertos >= item.min) r = item;
    return r;
  }

  function avatar(pid, tam = '', pose = '') {
    const p = PERSONAJES[pid];
    if (p.sprites) {
      const src = p.sprites[pose || p.poseBase] || p.sprites[p.poseBase];
      return `<div class="avatar avatar-img ${tam}" style="--c:${p.color}" aria-hidden="true"><img src="${src}" alt="" /></div>`;
    }
    if (p.svg) {
      return `<div class="avatar avatar-svg ${tam}" style="--c:${p.color}" aria-hidden="true">${p.svg}</div>`;
    }
    return `<div class="avatar ${tam}" style="--c:${p.color}" aria-hidden="true"><span>${p.ini}</span></div>`;
  }

  function spriteEscena(pid, pose = '', cls = '', id = '') {
    const p = PERSONAJES[pid];
    if (!p || !p.sprites) return '';
    const src = p.sprites[pose || p.poseBase] || p.sprites[p.poseBase];
    return `<img class="vn-sprite portrait-crop ${cls}" ${id ? `id="${id}"` : ''} src="${src}" alt="${p.nombre}" />`;
  }

  function claseSello(t) {
    if (/DELITO|RECHAZADO|BORRADO|ARCHIVADO|CONTRAATAQUE|CANCELADO|SIN RESPUESTA|DESPEDIDO|NO ACREDITADO/.test(t)) return 'rojo';
    if (/ESCALADO|TURNADO|INVESTIGAR|DENUNCIAR|BLOQUEADO|RENDIR/.test(t)) return 'azul';
    if (/FALTA|INFRACCIÓN|CONDICIONADO|SIN CAMBIOS|COMUNICADO|ACEPTABLE/.test(t)) return 'ambar';
    return 'verde';
  }

  function svgLogo(tam = 96) {
    return `<svg class="logo-svg" viewBox="0 0 120 120" width="${tam}" height="${tam}" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="7 5"/>
      <path d="M43 56V44a17 17 0 0 1 34 0v12" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>
      <rect x="32" y="54" width="56" height="42" rx="8" fill="currentColor"/>
      <circle cx="60" cy="71" r="6" fill="#fff9fb"/>
      <rect x="57" y="73" width="6" height="13" rx="2" fill="#fff9fb"/>
    </svg>`;
  }

  function svgEmblemaTitulo() {
    return `<div class="emblema-titulo" aria-hidden="true">
      <svg viewBox="0 0 140 110" width="96" height="76">
        <circle cx="70" cy="52" r="44" fill="#fce7f3" stroke="#ec4899" stroke-width="4"/>
        <circle cx="70" cy="52" r="37" fill="none" stroke="#f9a8d4" stroke-width="2" stroke-dasharray="5 4"/>
        <path d="M55 50V40a15 15 0 0 1 30 0v10" fill="none" stroke="#be185d" stroke-width="6.5" stroke-linecap="round"/>
        <rect x="46" y="48" width="48" height="34" rx="8" fill="#ec4899"/>
        <path d="M70 57c-2.5-3.5-8-2.5-8 2.2 0 4.8 8 9.8 8 9.8s8-5 8-9.8c0-4.7-5.5-5.7-8-2.2z" fill="#fff"/>
        <rect x="24" y="83" width="92" height="20" rx="10" fill="#be185d"/>
        <text x="70" y="96.5" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800" font-family="sans-serif" letter-spacing="1.2">COMPLIANCE CLUB</text>
      </svg>
    </div>`;
  }

  function toast(msg, tipo = '') {
    const t = document.createElement('div');
    t.className = `toast ${tipo}`;
    t.innerHTML = msg;
    toastRoot.appendChild(t);
    requestAnimationFrame(() => t.classList.add('visible'));
    setTimeout(() => { t.classList.remove('visible'); setTimeout(() => t.remove(), 400); }, 4200);
  }

  function lanzarConfeti(cantidad = 36) {
    const colores = ['#ec4899', '#f59e0b', '#38bdf8', '#22c55e', '#a855f7'];
    for (let i = 0; i < cantidad; i++) {
      const p = document.createElement('i');
      p.className = 'confetti';
      p.style.left = (Math.random() * 100).toFixed(1) + 'vw';
      p.style.background = colores[i % colores.length];
      p.style.animationDelay = (Math.random() * 0.45).toFixed(2) + 's';
      p.style.animationDuration = (1.6 + Math.random() * 1.1).toFixed(2) + 's';
      toastRoot.appendChild(p);
      setTimeout(() => p.remove(), 3000);
    }
  }

  function particulasTinta(color) {
    const z = document.getElementById('sello-zona');
    if (!z) return;
    for (let i = 0; i < 10; i++) {
      const dot = document.createElement('i');
      const ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
      const dist = 34 + Math.random() * 34;
      dot.className = `ink-particle s-${color}`;
      dot.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
      dot.style.setProperty('--dy', (Math.sin(ang) * dist).toFixed(1) + 'px');
      z.appendChild(dot);
      setTimeout(() => dot.remove(), 600);
    }
  }

  function registrarHistorial(quien, texto) {
    if (!S) return;
    S.historial.push({ quien, texto: texto.replace(/<[^>]+>/g, '') });
    if (S.historial.length > 30) S.historial.shift();
  }

  function escribir(el, texto, pid = null, onDone = null) {
    if (typingTimer) { clearInterval(typingTimer); typingTimer = null; }
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    const plano = texto.replace(/<[^>]+>/g, '');
    const tieneHtml = plano !== texto;
    let i = 0;
    el.textContent = '';
    el.classList.add('cursor');
    const terminar = () => {
      if (typingTimer) { clearInterval(typingTimer); typingTimer = null; }
      if (tieneHtml) el.innerHTML = texto; else el.textContent = texto;
      el.classList.remove('cursor');
      if (onDone) onDone();
    };
    el.addEventListener('click', terminar, { once: true });
    typingTimer = setInterval(() => {
      i++;
      el.textContent = plano.slice(0, i);
      if (i % 3 === 0) { if (pid) Sonido.voz(pid); else Sonido.tecla(); }
      if (i >= plano.length) terminar();
    }, 18);
  }

  /* ---------------- Logros ---------------- */
  function darLogro(id) {
    if (!S || S.logros.includes(id) || !LOGROS[id]) return;
    S.logros.push(id);
    const l = LOGROS[id];
    Sonido.logro();
    if (typeof FX !== 'undefined') FX.burst('pastel');
    toast(`<span class="toast-logro-tag">🏅 LOGRO DESBLOQUEADO</span><br><b>${l.ico} ${l.titulo}</b><br><span class="mini">${l.desc}</span>`, 'logro');
  }

  function evaluarLogros(c, reg, detalle) {
    if (c.tipo === 'detectar_errores' && reg.resultado === 'correcta' && detalle && detalle.fp === 0 && detalle.fn === 0) {
      darLogro('ojo_aguila');
    }
    if (S.racha >= 5) {
      darLogro('racha_5');
      lanzarConfeti(22);
    }
    const okIds = new Set(S.decisiones.filter(d => d.resultado === 'correcta').map(d => d.id));
    if (okIds.has('1.3') && okIds.has('3.3')) darLogro('escudo_ceo');
    if (okIds.has('3.1') && okIds.has('3.4')) darLogro('cazador_phishing');
    const grisesOk = S.decisiones.filter(d => d.tipo === 'gris' && d.resultado === 'correcta').length;
    if (grisesOk >= 3) darLogro('filosofo');
  }

  /* ---------------- Modal ---------------- */
  function abrirModal(html, pie = '', cls = '', cerrable = true) {
    modalRoot.innerHTML = `
      <div class="modal-fondo" ${cerrable ? 'data-act="cerrar-modal"' : ''}></div>
      <div class="modal-caja ${cls}" role="dialog" aria-modal="true">
        <div class="modal-cuerpo">${html}</div>
        <div class="modal-pie">${pie}${cerrable ? '<button class="btn" data-act="cerrar-modal">Cerrar</button>' : ''}</div>
      </div>`;
    modalRoot.hidden = false;
    modalRoot.dataset.cerrable = cerrable ? '1' : '';
    requestAnimationFrame(() => modalRoot.classList.add('visible'));
    const b = modalRoot.querySelector('.modal-pie .btn');
    if (b) setTimeout(() => b.focus(), 50);
  }
  function cerrarModal() {
    modalRoot.classList.remove('visible');
    modalRoot.hidden = true;
    modalRoot.innerHTML = '';
  }
  function abrirDoc(clave) {
    const d = LEGAL[clave];
    abrirModal(`<h2 class="doc-modal-tit">${d.titulo}</h2><div class="doc-modal">${d.html()}</div>`, '', 'modal-doc');
  }

  /* ---------------- Explorador Archivos (.chr) & Historial ---------------- */
  function renderArchivosModal() {
    const actual = ARCHIVOS_CHR.find(a => a.id === chrSeleccionado) || ARCHIVOS_CHR[0];
    const p = actual.personaje ? PERSONAJES[actual.personaje] : null;
    return `
      <h2 class="doc-modal-tit">🗂 novatek://personajes/</h2>
      <p class="mini">Archivos de estado del sistema y afinidad de los miembros del equipo.</p>
      <div class="chr-grid">
        <div class="chr-list">
          ${ARCHIVOS_CHR.map(a => `
            <button type="button" class="chr-file ${a.id === actual.id ? 'activo' : ''}" data-act="ver-chr" data-id="${a.id}">
              <span>${a.personaje ? '🧬' : '📜'} <b>${a.nombre}</b></span>
              <small>${a.tam}</small>
            </button>`).join('')}
        </div>
        <div class="chr-viewer">
          <div class="chr-head">
            ${p ? avatar(actual.personaje, 'grande', p.poseBase) : '<div class="avatar grande" style="--c:#0f172a"><span>SYS</span></div>'}
            <div>
              <div class="chr-name">${actual.nombre}</div>
              <span class="chr-badge">${actual.estado(S)}</span>
              ${actual.personaje && S ? `<div class="chr-af">${corazonesHTML(actual.personaje)}</div>` : ''}
            </div>
          </div>
          <pre class="chr-note">${actual.nota(S)}</pre>
          <button type="button" class="btn peligro" data-act="borrar-chr" data-id="${actual.id}">🗑 Intentar eliminar</button>
        </div>
      </div>`;
  }

  function abrirArchivos() { abrirModal(renderArchivosModal(), '', 'modal-chr'); }

  function abrirHistorial() {
    const items = (S && S.historial.length)
      ? S.historial.slice().reverse().map(h => `<li class="hist-item"><b>${h.quien}:</b> <span>${h.texto}</span></li>`).join('')
      : '<li class="mini">Aún no hay diálogos registrados en esta sesión.</li>';
    abrirModal(`<h2 class="doc-modal-tit">📜 Historial de diálogos</h2><ul class="hist-list">${items}</ul>`, '', 'modal-doc');
  }

  /* ---------------- Indicadores ---------------- */
  const nivel = v => v < 25 ? 'critico' : v < 50 ? 'bajo' : v < 75 ? 'medio' : 'alto';

  function indicadorHTML(i) {
    const v = S.ind[i.k];
    return `<div class="ind" data-k="${i.k}" title="${i.n}: ${v}/100">
      <span class="ind-ico">${i.ico}</span>
      <div class="ind-info"><span class="ind-n">${i.n}</span>
        <div class="barra"><div class="relleno ${nivel(v)}" style="width:${v}%"></div></div></div>
      <span class="ind-v">${v}</span>
    </div>`;
  }
  function indicadoresMini() {
    return `<div class="ind-mini">${IND.map(i => `<div class="ind-mini-item ${nivel(S.ind[i.k])}"><span>${i.ico} ${i.n}</span><b>${S.ind[i.k]}</b><div class="barra"><div class="relleno ${nivel(S.ind[i.k])}" style="width:${S.ind[i.k]}%"></div></div></div>`).join('')}</div>`;
  }
  function aplicarEfectos(ef, pisoMin = 0) {
    const deltas = {};
    IND.forEach(i => {
      const antes = S.ind[i.k];
      S.ind[i.k] = Math.max(pisoMin, clamp(antes + (ef[i.k] || 0)));
      deltas[i.k] = S.ind[i.k] - antes;
    });
    return deltas;
  }
  function actualizarIndicadores(deltas) {
    IND.forEach(i => {
      const el = document.querySelector(`.ind[data-k="${i.k}"]`);
      if (!el) return;
      const v = S.ind[i.k];
      const r = el.querySelector('.relleno');
      r.style.width = v + '%';
      r.className = 'relleno ' + nivel(v);
      el.querySelector('.ind-v').textContent = v;
      el.title = `${i.n}: ${v}/100`;
      const d = deltas ? deltas[i.k] : 0;
      if (d) {
        const chip = document.createElement('span');
        chip.className = 'delta ' + (d > 0 ? 'pos' : 'neg');
        chip.textContent = (d > 0 ? '+' : '') + d;
        el.appendChild(chip);
        el.classList.add(d > 0 ? 'sube' : 'baja');
        setTimeout(() => { chip.remove(); el.classList.remove('sube', 'baja'); }, 1800);
      }
    });
  }
  function deltaChip(i, d) {
    const cls = d > 0 ? 'pos' : d < 0 ? 'neg' : 'cero';
    return `<span class="ef ${cls}">${i.ico} ${i.n} <b>${d > 0 ? '+' : ''}${d}</b></span>`;
  }

  /* =========================================================
     PANTALLA DE TÍTULO (Estilo DDLC con plano medio)
     ========================================================= */
  function pantallaTitulo() {
    limpiarTimers(); cerrarModal();
    sincronizarAmbiente();
    app.innerHTML = `
      <section class="screen titulo-screen vn-stage dd-pastel">
        <div class="vn-bg" style="background-image:url('${FONDOS.oficina}')"></div>
        <div class="vn-scrim pastel-scrim"></div>
        <div class="dd-title-grid">
          <div class="titulo-card dd-sidebar dd-box">
            ${svgEmblemaTitulo()}
            <h1>Password,<span> Please</span></h1>
            <p class="sub">${CONFIG.subtitulo}</p>

            <div class="modo-toggle" role="group" aria-label="Modo de juego">
              <button class="modo-btn ${!modoPresion ? 'activo' : ''}" data-act="modo-juego" data-m="normal">
                <b>🌸 Modo Normal</b><small>Sin límite de tiempo</small>
              </button>
              <button class="modo-btn ${modoPresion ? 'activo' : ''}" data-act="modo-juego" data-m="presion">
                <b>⏱ Modo Presión</b><small>${CONFIG.tiempoPresionSeg} s por expediente</small>
              </button>
            </div>

            <div class="menu dd-menu">
              <button class="btn primario grande dd-ribbon-btn" data-act="jugar">💖 Nueva partida</button>
              <button class="btn grande dd-ribbon-btn" data-act="doc" data-doc="como">📖 Cómo jugar</button>
              <button class="btn dd-ribbon-btn" data-act="archivos">🗂 Archivos (.chr)</button>
            </div>

            <nav class="legal-links" aria-label="Información legal">
              <button data-act="doc" data-doc="privacidad">Aviso de privacidad</button>
              <button data-act="doc" data-doc="terminos">Términos y licencia</button>
              <button data-act="doc" data-doc="creditos">Créditos</button>
              <button data-act="doc" data-doc="inspiracion">Inspiración</button>
              <button data-act="doc" data-doc="bibliografia">Bibliografía legal</button>
            </nav>
            <p class="pie-titulo">${CONFIG.materia} · v${CONFIG.version} · Sin recolección de datos.</p>
          </div>

          <div class="cast-showcase" aria-hidden="true">
            <div class="cast-item"><div class="cast-frame">${spriteEscena('dani', 'feliz', 'cast-sprite')}</div><span>Dani</span></div>
            <div class="cast-item"><div class="cast-frame">${spriteEscena('valeria', 'entusiasta', 'cast-sprite')}</div><span>Valeria</span></div>
            <div class="cast-item"><div class="cast-frame">${spriteEscena('ramos', 'feliz', 'cast-sprite', 'title-ramos')}</div><span id="title-ramos-tag">Lic. Ramos</span></div>
            <div class="cast-item"><div class="cast-frame">${spriteEscena('salas', 'neutral', 'cast-sprite')}</div><span>Mtra. Salas</span></div>
          </div>
        </div>
      </section>`;

    titleGlitchTimer = setInterval(() => {
      const r = document.getElementById('title-ramos');
      const tag = document.getElementById('title-ramos-tag');
      if (!r || !tag) { clearInterval(titleGlitchTimer); titleGlitchTimer = null; return; }
      r.src = PERSONAJES.ramos.sprites.presion;
      r.classList.add('zoom-intimidar');
      tag.textContent = '[TalentIA.sys]: observando…';
      setTimeout(() => {
        if (!document.getElementById('title-ramos')) return;
        r.src = PERSONAJES.ramos.sprites.feliz;
        r.classList.remove('zoom-intimidar');
        tag.textContent = 'Lic. Ramos';
      }, 240);
    }, 7500);
  }

  /* =========================================================
     INICIO DE DÍA + MINIJUEGO DEL CUADERNO DDLC
     ========================================================= */
  function iniciarDia(d) {
    S.dia = d;
    S.snap = JSON.stringify({
      ind: S.ind, n: S.decisiones.length, flags: S.flags, modelos: S.modelos,
      racha: S.racha, rachaMax: S.rachaMax, aciertos: S.aciertos, logros: S.logros,
      afinidad: S.afinidad, cuadernoHecho: S.cuadernoHecho, palabrasElegidas: S.palabrasElegidas
    });
    S.cola = CASOS.filter(c => c.dia === d && (!c.condicion || c.condicion(S.flags))).sort((a, b) => a.orden - b.orden);
    S.idx = 0;
    S.capSel = d - 1;
    pantallaIntroDia();
  }

  function pantallaIntroDia() {
    limpiarTimers();
    sincronizarAmbiente();
    const info = DIAS[S.dia];
    const amb = AMBIENTE_DIA[S.dia];
    const faltan = 5 - S.dia;
    const poseRamos = S.dia === 1 ? 'feliz' : S.dia === 3 ? 'nervioso' : 'presion';
    registrarHistorial('Lic. Ramos', info.ceo);
    app.innerHTML = `
      <section class="screen intro-dia vn-stage vn-escena dd-pastel ${amb.cls}">
        <div class="vn-bg" style="background-image:url('${fondoActual()}')"></div>
        <div class="vn-scrim"></div>
        <div class="vn-layout">
          <div class="vn-actor vn-actor-frame">
            ${spriteEscena('ramos', poseRamos, 'vn-hero')}
          </div>
          <div class="intro-card vn-dialog dd-box">
            <div class="intro-head">
              <span class="dia-num">Día ${S.dia} · ${info.nombreDia}</span>
              <span class="amb-pill">🕒 ${amb.hora} · ${amb.clima}</span>
            </div>
            <h2>Unidad ${info.unidad}: ${UNIDADES[info.unidad]}</h2>
            <p class="sub-faltan">${faltan === 1 ? '⚠ La auditoría es mañana' : `Faltan ${faltan} días para la auditoría`}</p>
            <div class="ceo-texto">
              <div class="vn-ribbon"><span>Lic. Ramos</span> <small>CEO de NovaTek</small></div>
              <p class="bocadillo grande" id="typing"></p>
            </div>
            <div class="pulso-oficina">💬 ${amb.pulso}</div>
            <div class="intro-meta">
              <span>📂 ${S.cola.length} expedientes hoy</span>
              <span>📖 Nuevo: Reglamento cap. ${REGLAMENTO[S.dia - 1].cap}</span>
              <span>${rangoActual().ico} ${rangoActual().titulo}</span>
            </div>
            ${indicadoresMini()}
            <div class="botones">
              <button class="btn primario grande" data-act="cuaderno-dia">📓 Sintonía ética del día (+Bono) ➜</button>
              <button class="btn grande" data-act="ver-capitulo">📖 Ir al Reglamento</button>
            </div>
          </div>
        </div>
      </section>`;
    escribir(document.getElementById('typing'), `“${info.ceo}”`, 'ramos');
  }

  function cuentaPalabrasDia() {
    const lista = PALABRAS_DIA[S.dia] || [];
    return lista.filter(p => S.palabrasElegidas.includes(p.id)).length;
  }

  function pantallaCuadernoDia() {
    limpiarTimers();
    const lista = PALABRAS_DIA[S.dia] || [];
    const elegidas = cuentaPalabrasDia();
    const listo = elegidas >= 3;
    app.innerHTML = `
      <section class="screen vn-stage dd-pastel ${AMBIENTE_DIA[S.dia].cls}">
        <div class="vn-bg" style="background-image:url('${fondoActual()}')"></div>
        <div class="vn-scrim pastel-scrim"></div>
        <div class="cuaderno-card dd-box">
          <div class="intro-head">
            <span class="dia-num">Día ${S.dia} · Cuaderno de Cumplimiento</span>
            <span class="amb-pill" id="cuaderno-cnt">Palabras elegidas: <b>${elegidas} / 3</b></span>
          </div>
          <h2>Elige 3 conceptos clave para preparar el turno</h2>
          <p class="mini">Cada palabra afina tus indicadores y despierta la reacción de un compañero del club antes de abrir los expedientes.</p>
          <div class="cuaderno-hoja">
            <div class="espiral" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
            <div class="palabras-grid">
              ${lista.map(item => {
                const usada = S.palabrasElegidas.includes(item.id);
                return `<button type="button" class="palabra-chip ${usada ? (item.etica ? 'usada-ok' : 'usada-mal') : ''}" data-act="palabra-dia" data-id="${item.id}" ${usada || listo ? 'disabled' : ''}>
                  <span>${item.palabra}</span>
                </button>`;
              }).join('')}
            </div>
          </div>
          <div class="chibi-row">
            ${['dani', 'valeria', 'ramos', 'salas'].map(pid => `
              <div class="chibi-item" id="chibi-${pid}">
                <div class="chibi-frame">${spriteEscena(pid, pid === 'ramos' ? 'presion' : pid === 'valeria' ? 'entusiasta' : pid === 'dani' ? 'feliz' : 'neutral', 'chibi-sprite')}</div>
                <span>${PERSONAJES[pid].nombre}</span>
                ${corazonesHTML(pid)}
              </div>`).join('')}
          </div>
          ${indicadoresMini()}
          <div class="botones">
            <button class="btn primario grande" data-act="ver-capitulo" ${listo ? '' : 'disabled'}>Continuar al Reglamento ➜</button>
            <button class="btn" data-act="ver-capitulo">Saltar ➜</button>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- Reglamento en Tarjetas o Texto Íntegro ---------------- */
  function renderContenidoCapitulo(cap) {
    if (S && S.vistaReg === 'tarjetas' && RESUMEN_VISUAL_REG[cap.dia]) {
      return `
        <div class="flashcards-reg">
          ${RESUMEN_VISUAL_REG[cap.dia].map(fc => `
            <article class="flashcard">
              <div class="fc-top"><span class="fc-ico">${fc.ico}</span><span class="fc-cita">${fc.cita}</span></div>
              <h4>${fc.titulo}</h4>
              <p>${fc.resumen}</p>
            </article>`).join('')}
        </div>
        <p class="mini tip-vista">💡 Cambia arriba a <b>📜 Íntegro</b> si quieres leer artículos y tablas completas.</p>`;
    }
    return cap.html;
  }

  function renderVistaRegSwitch() {
    const v = S ? S.vistaReg : 'tarjetas';
    return `
      <div class="vista-reg-switch" role="group" aria-label="Vista del reglamento">
        <button type="button" class="${v === 'tarjetas' ? 'activo' : ''}" data-act="vista-reg" data-v="tarjetas">⚡ Tarjetas</button>
        <button type="button" class="${v === 'completo' ? 'activo' : ''}" data-act="vista-reg" data-v="completo">📜 Íntegro</button>
      </div>`;
  }

  function modalCapitulo() {
    const cap = REGLAMENTO[S.dia - 1];
    abrirModal(
      `<div class="cap-modal-head">
        <div><span class="sello-mini">NUEVO</span><h2>Reglamento · Capítulo ${cap.cap}</h2><p>${cap.titulo}</p></div>
        ${renderVistaRegSwitch()}
      </div>
      <div class="reg-body" id="modal-reg-body">${renderContenidoCapitulo(cap)}</div>`,
      `<button class="btn primario" data-act="comenzar">Comenzar el turno ➜</button>`,
      'modal-capitulo', false
    );
  }

  function abrirReglamentoModal() {
    const caps = REGLAMENTO.filter(r => r.dia <= S.dia);
    const cap = caps[Math.min(S.capSel, caps.length - 1)];
    abrirModal(
      `<div class="cap-modal-head">
        <div><h2>📖 Reglamento · Cap. ${cap.cap}</h2><p>${cap.titulo}</p></div>
        ${renderVistaRegSwitch()}
      </div>
      <div class="reg-body" id="modal-reg-body">${renderContenidoCapitulo(cap)}</div>`,
      '', 'modal-doc'
    );
  }

  /* =========================================================
     ESCRITORIO WIDESCREEN DE 3 COLUMNAS + FASE CHARLA VN
     ========================================================= */
  function topbar() {
    const rng = rangoActual();
    return `
      <header class="topbar">
        <div class="marca">${svgLogo(24)}<b>Password, Please</b></div>
        <div class="progreso">
          <span>Día ${S.dia}/4</span>
          <span class="puntos">${S.cola.map((_, i) => `<i class="${i < S.idx ? 'hecho' : i === S.idx ? 'actual' : ''}"></i>`).join('')}</span>
          <span>${S.idx + 1}/${S.cola.length}</span>
        </div>
        <div class="top-badges">
          <span class="rango-pill" title="Rango actual">${rng.ico} ${rng.titulo}</span>
          <span class="racha-pill ${S.racha >= 2 ? 'caliente' : ''}" id="racha-pill" title="Racha de aciertos">🔥 ${S.racha}</span>
          ${S.modoPresion ? `<span class="timer-pill" id="timer-pill" title="Tiempo sugerido">⏱ <b id="timer-val">${CONFIG.tiempoPresionSeg}</b>s</span>` : ''}
        </div>
        <div class="indicadores">${IND.map(indicadorHTML).join('')}</div>
        <div class="acciones-top">
          <button class="btn-icono" data-act="archivos" title="Archivos de NovaTek (.chr)" aria-label="Abrir archivos de personajes">🗂</button>
          <button class="btn-icono solo-movil" data-act="toggle-reglamento" title="Abrir Reglamento (R)" aria-label="Abrir Reglamento">📖</button>
          <button class="btn-icono" data-act="musica" id="btn-musica" title="Música" aria-label="Activar o silenciar música">${Sonido.musicaActiva ? '🎵' : '🔕'}</button>
          <button class="btn-icono" data-act="sonido" title="Sonido" aria-label="Activar o silenciar sonido">${Sonido.activo ? '🔊' : '🔇'}</button>
          <button class="btn-icono" data-act="menu" title="Menú" aria-label="Menú">☰</button>
        </div>
      </header>`;
  }

  function renderCharlaVN(c) {
    const p = PERSONAJES[c.remitente];
    const lineas = DIALOGOS_CASOS[claveCaso(c)] || [{ pose: c.pose, texto: c.mensaje }];
    const l = lineas[sel.charlaIdx] || lineas[0];
    const tieneSprite = !!p.sprites;
    const pose = l.pose || c.pose || p.poseBase || '';
    registrarHistorial(p.nombre, l.texto);
    return `
      <div class="charla-stage ${l.glitch ? 'linea-glitch' : ''}">
        <div class="charla-bg" style="background-image:url('${fondoActual()}')"></div>
        <div class="charla-scrim"></div>
        <div class="charla-actor">
          ${tieneSprite
            ? `<img class="charla-sprite portrait-crop ${l.glitch ? 'zoom-intimidar' : ''}" id="charla-sprite" src="${p.sprites[pose] || p.sprites[p.poseBase]}" alt="${p.nombre}" />`
            : avatar(c.remitente, 'grande')}
        </div>
        <div class="charla-box dd-box">
          <div class="vn-quickbar">
            <button type="button" class="q-btn ${S.autoVN ? 'activo' : ''}" data-act="toggle-auto">▶ Auto</button>
            <button type="button" class="q-btn" data-act="historial">📜 Historial</button>
            <button type="button" class="q-btn" data-act="archivos">🗂 .chr</button>
            <button type="button" class="q-btn" data-act="modal-reglamento">📖 Reglamento</button>
            <button type="button" class="q-btn q-skip" data-act="saltar-charla">⏭ Expediente</button>
          </div>
          <div class="charla-top">
            <div class="vn-ribbon" style="--rib:${p.color}"><span>${p.nombre}</span> <small>${p.rol}</small></div>
            <div class="charla-dots">${lineas.map((_, i) => `<i class="${i === sel.charlaIdx ? 'activo' : i < sel.charlaIdx ? 'leida' : ''}"></i>`).join('')}</div>
          </div>
          <p class="charla-texto" id="charla-typing"></p>
          <div class="charla-actions">
            <span class="mini">${TIPO_TXT[c.tipo]} · Caso ${c.id}</span>
            <button type="button" class="btn primario" data-act="charla-sig">${sel.charlaIdx + 1 >= lineas.length ? 'Abrir expediente ➜' : 'Siguiente ▼'}</button>
          </div>
        </div>
      </div>`;
  }

  function renderVisitante(c) {
    const p = PERSONAJES[c.remitente];
    const tieneSprite = !!p.sprites;
    const pose = c.pose || p.poseBase || '';
    return `
      <div class="visita-stage ${tieneSprite ? 'con-sprite' : 'con-icono'}" id="visita-stage">
        <div class="visita-bg" style="background-image:url('${fondoActual()}')"></div>
        <div class="visita-scrim"></div>
        <div class="visita-actor" id="visita-actor">
          ${tieneSprite
            ? `<img class="visita-sprite portrait-crop" id="visita-sprite" src="${p.sprites[pose] || p.sprites[p.poseBase]}" alt="${p.nombre}" />`
            : avatar(c.remitente, 'grande')}
        </div>
        <div class="visita-globo">
          <div class="visita-meta">
            <div class="vn-ribbon mini-ribbon" style="--rib:${p.color}"><span>${p.nombre}</span> <small>${p.rol}</small></div>
            ${corazonesHTML(c.remitente)}
          </div>
          <p class="bocadillo" id="visita-msg">${c.mensaje}</p>
        </div>
      </div>`;
  }

  function iniciarCronometroPresion() {
    if (!S.modoPresion || presionTimer) return;
    let restante = CONFIG.tiempoPresionSeg;
    let penalizado = false;
    const pill = document.getElementById('timer-pill');
    const val = document.getElementById('timer-val');
    presionTimer = setInterval(() => {
      if (!sel || sel.fase === 'resuelto') { clearInterval(presionTimer); presionTimer = null; return; }
      if (sel.fase === 'charla') return;
      restante--;
      if (val) val.textContent = Math.max(0, restante);
      if (pill && restante <= 10 && restante > 0) {
        pill.classList.add('urgente');
        Sonido.tick();
      }
      if (restante <= 0 && !penalizado) {
        penalizado = true;
        clearInterval(presionTimer); presionTimer = null;
        if (pill) pill.classList.add('agotado');
        const deltas = aplicarEfectos(E(-3, 0, 0));
        actualizarIndicadores(deltas);
        Sonido.alarma();
        toast('⏱ El Lic. Ramos perdió la paciencia por la tardanza (-3 Reputación).', 'mal');
      }
    }, 1000);
  }

  function iniciarRelojFalso() {
    const el = document.getElementById('reloj-falso-val');
    if (!el) return;
    let seg = 599;
    const fmt = s => {
      const m = String(Math.floor(s / 60)).padStart(2, '0');
      const r = String(s % 60).padStart(2, '0');
      return `00:${m}:${r}`;
    };
    el.textContent = fmt(seg);
    relojFalsoTimer = setInterval(() => {
      seg = seg > 0 ? seg - 1 : 599;
      const target = document.getElementById('reloj-falso-val');
      if (!target) { clearInterval(relojFalsoTimer); relojFalsoTimer = null; return; }
      target.textContent = fmt(seg);
    }, 1000);
  }

  function escribirLineaCharla(c, lineas) {
    const l = lineas[sel.charlaIdx];
    const txtEl = document.getElementById('charla-typing');
    if (txtEl) {
      escribir(txtEl, l.texto, c.remitente, () => {
        if (S && S.autoVN && sel && sel.fase === 'charla') {
          autoTimer = setTimeout(() => ACCIONES['charla-sig'](), 1300);
        }
      });
    }
    if (l.glitch) dispararGlitch(280);
  }

  function renderMesaDecidir(c) {
    const desk = document.getElementById('desk');
    if (desk && desk.classList) desk.classList.remove('modo-vn-full');
    const colVis = document.getElementById('col-visitante');
    if (colVis) colVis.innerHTML = renderVisitante(c);
    const zona = document.getElementById('zona-expediente');
    if (zona) {
      zona.innerHTML = `
        ${c.consecuencia ? `<div class="banner-consecuencia">⚠ ${c.consecuencia}</div>` : ''}
        <article class="papel formato-${c.documento.formato} ${c.tipo === 'detectar_errores' ? 'modo-detectar' : ''}" id="papel">
          ${renderDocumento(c)}
          <div class="sello-zona" id="sello-zona"></div>
        </article>`;
      Sonido.papel();
      iniciarRelojFalso();
    }
    refrescarBandeja();
    iniciarCronometroPresion();
  }

  function pantallaEscritorio() {
    limpiarTimers();
    sincronizarAmbiente();
    const c = caso();
    const amb = AMBIENTE_DIA[S.dia];
    const lineas = DIALOGOS_CASOS[claveCaso(c)];
    const empiezaCharla = Array.isArray(lineas) && lineas.length > 0;
    sel = {
      opcion: null, marcas: new Set(), cats: new Set(), modelo: null,
      fase: empiezaCharla ? 'charla' : 'decidir',
      charlaIdx: 0,
      orden: c.opciones ? shuffle(c.opciones.map(o => o.id)) : [],
      pistaAbierta: false
    };

    app.innerHTML = `
      <div class="desk dd-pastel ${amb.cls} ${empiezaCharla ? 'modo-vn-full' : ''}" id="desk">
        ${topbar()}
        <main class="mesa">
          <aside class="col-visitante" id="col-visitante">${empiezaCharla ? '' : renderVisitante(c)}</aside>
          <section class="zona-expediente col-expediente" id="zona-expediente">
            ${empiezaCharla ? renderCharlaVN(c) : `
              ${c.consecuencia ? `<div class="banner-consecuencia">⚠ ${c.consecuencia}</div>` : ''}
              <article class="papel formato-${c.documento.formato} ${c.tipo === 'detectar_errores' ? 'modo-detectar' : ''}" id="papel">
                ${renderDocumento(c)}
                <div class="sello-zona" id="sello-zona"></div>
              </article>`}
          </section>
          <aside class="reglamento col-reglamento" id="reglamento" aria-label="Reglamento">${renderReglamento()}</aside>
        </main>
        <footer class="bandeja" id="bandeja">${renderBandeja()}</footer>
      </div>`;

    if (empiezaCharla) {
      escribirLineaCharla(c, lineas);
    } else {
      Sonido.papel();
      iniciarCronometroPresion();
      iniciarRelojFalso();
    }

    if (c.alEntrar) {
      const deltas = aplicarEfectos(c.alEntrar.efectos);
      setTimeout(() => {
        actualizarIndicadores(deltas);
        toast(`⚠ ${c.alEntrar.mensaje}`, Object.values(deltas).some(d => d < 0) ? 'mal' : 'ok');
        if (Object.values(deltas).some(d => d < 0)) dispararGlitch(360, SUSURROS_META[3]);
        else Sonido.ok();
      }, 450);
    }
  }

  function bannerProducto(c) {
    const txt = (c.titulo + ' ' + c.documento.titulo).toLowerCase();
    if (txt.includes('tareakids')) return '<div class="prod-banner pb-kids"><span>🧸</span><b>TareaKids</b><small>App educativa infantil</small></div>';
    if (txt.includes('novashop'))  return '<div class="prod-banner pb-shop"><span>🛍️</span><b>NovaShop</b><small>Comercio electrónico</small></div>';
    if (txt.includes('talentia'))  return '<div class="prod-banner pb-ia"><span>🤖</span><b>TalentIA</b><small>Selección algorítmica</small></div>';
    if (c.remitente === 'soc' || c.dia === 3) return '<div class="prod-banner pb-soc"><span>🛡️</span><b>Seguridad NovaTek</b><small>Respuesta a incidentes</small></div>';
    return '';
  }

  function renderDocumento(c) {
    const d = c.documento;
    let h = `
      <div class="folder-tab" aria-hidden="true">EXPEDIENTE · ${d.folio}</div>
      <svg class="paperclip-svg" viewBox="0 0 28 60" width="22" height="46" aria-hidden="true">
        <path d="M18 14v28a8 8 0 0 1-16 0V12a11 11 0 0 1 22 0v31a5 5 0 0 1-10 0V16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      </svg>
      <div class="watermark-seal" aria-hidden="true">NOVATEK</div>`;
    if (d.formato === 'web') {
      h += `<div class="web-bar" aria-hidden="true"><span class="web-dots"><i></i><i></i><i></i></span><span class="web-url">🔒 https://${d.titulo}</span></div>`;
    } else if (d.formato === 'formulario') {
      h += `<div class="app-bar" aria-hidden="true"><span>📱 TareaKids · Registro</span><span>Folio ${d.folio}</span></div>`;
    }
    h += bannerProducto(c);
    h += `
      <header class="doc-head"><span class="doc-folio">Folio ${d.folio}</span><span class="doc-marca">NovaTek · Confidencial</span></header>
      <h3 class="doc-titulo">${d.titulo}</h3>`;
    if (d.correo) {
      h += `<div class="correo-head">
        <div><b>De:</b> ${d.correo.de}</div><div><b>Para:</b> ${d.correo.para}</div><div><b>Asunto:</b> ${d.correo.asunto}</div></div>`;
    }
    if (d.campos && d.campos.length) {
      h += `<dl class="campos">${d.campos.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
    }
    h += d.bloques.map(renderBloque).join('');
    return h;
  }

  function renderBloque(b) {
    if (b.p) return `<p>${b.p}</p>`;
    if (b.code) return `<pre class="code">${b.code}</pre>`;
    if (b.alerta) return `<div class="alerta">⚠ ${b.alerta}</div>`;
    if (b.nota) return `<div class="postit"><span class="postit-de">Nota de ${b.de || 'alguien'}</span>${b.nota}</div>`;
    if (b.anuncio) return `<div class="anuncio">${b.anuncio}</div>`;
    if (b.titular) return `<h4 class="titular">${b.titular}</h4>`;
    if (b.producto) return `<div class="producto"><div class="producto-img" aria-hidden="true">🎧</div><div><div class="producto-nombre">${b.producto}</div><div class="mini">Envío nacional · En existencia</div></div></div>`;
    if (b.post) return `<div class="post"><div class="post-de">${b.post.de}</div><p>${b.post.x}</p><div class="post-meta">${b.post.meta || ''}</div></div>`;
    if (b.medidor) {
      const m = b.medidor;
      return `<div class="medidor-copia">
        <div class="medidor-head"><span>🔍 ${m.etiqueta}</span><b>${m.valor} %</b></div>
        <div class="barra"><div class="relleno ${m.nivel === 'alto' ? 'critico' : 'alto'}" style="width:${m.valor}%"></div></div>
      </div>`;
    }
    if (b.grafica) {
      const g = b.grafica;
      const max = g.max || 100;
      const suf = g.suffix || '';
      return `<div class="grafica-barras">
        <div class="grafica-tit">📊 ${g.titulo}</div>
        ${g.barras.map(item => {
          const pct = Math.min(100, Math.round((item.val / max) * 100));
          const cls = item.alerta ? 'alerta-bar' : item.ok ? 'ok-bar' : '';
          return `<div class="g-fila ${cls}">
            <span class="g-label">${item.label}</span>
            <div class="g-track"><div class="g-fill" style="width:${pct}%"></div></div>
            <span class="g-val">${item.val}${suf}</span>
          </div>`;
        }).join('')}
      </div>`;
    }
    if (b.relojFalso) {
      return `<div class="reloj-falso">
        <div><span class="reloj-etiqueta">🔥 OFERTA RELÁMPAGO TERMINA EN</span> <b class="reloj-num" id="reloj-falso-val">00:09:59</b></div>
        <button type="button" class="btn-mini" data-act="recargar-oferta">↻ Recargar página</button>
      </div>`;
    }
    if (b.tabla) {
      const filas = b.tabla.map((f, i) => {
        const tag = b.cabecera && i === 0 ? 'th' : 'td';
        return `<tr>${f.map(x => `<${tag}>${x}</${tag}>`).join('')}</tr>`;
      }).join('');
      return `<table class="doc-tabla">${filas}</table>`;
    }
    if (b.chat) {
      return `<div class="chat">${b.chat.map(m => {
        if (m.sistema) return `<div class="chat-sis">${m.x}</div>`;
        if (m.meme) {
          return `<div class="chat-msg"><span class="chat-de">${m.de}</span>
            <div class="chat-meme"><div class="meme-img">🤡💻</div><div class="meme-pie">${m.pie}</div></div></div>`;
        }
        return `<div class="chat-msg"><span class="chat-de">${m.de}</span><span class="chat-x">${m.x}</span></div>`;
      }).join('')}</div>`;
    }
    if (b.clausula) {
      const cl = b.clausula;
      return `<button type="button" class="clausula" data-act="marcar" data-id="${cl.id}" aria-pressed="false">
        <span class="clausula-check" aria-hidden="true"></span><span class="clausula-x">${cl.x}</span></button>`;
    }
    return '';
  }

  const clausulas = c => c.documento.bloques.filter(b => b.clausula).map(b => b.clausula);

  function renderReglamento() {
    const caps = REGLAMENTO.filter(r => r.dia <= S.dia);
    const cap = caps[Math.min(S.capSel, caps.length - 1)];
    return `
      <div class="reg-head"><span>📖 Reglamento</span>${renderVistaRegSwitch()}
        <button class="btn-icono solo-movil" data-act="toggle-reglamento" aria-label="Cerrar Reglamento">✕</button></div>
      <div class="reg-tabs" role="tablist">${caps.map((r, i) => `<button role="tab" class="reg-tab ${r === cap ? 'activo' : ''}" data-act="cap" data-i="${i}">Cap. ${r.cap}${r.dia === S.dia ? ' <em>nuevo</em>' : ''}</button>`).join('')}</div>
      <div class="reg-body" id="reg-body"><h3>Cap. ${cap.cap}. ${cap.titulo}</h3>${renderContenidoCapitulo(cap)}</div>`;
  }

  function renderBandeja() {
    const c = caso();
    if (sel.fase === 'charla') {
      return `
        <div class="bandeja-info">
          <div class="etiquetas"><span class="tipo-tag t-${c.tipo}">${TIPO_TXT[c.tipo]}</span><span class="caso-id">Caso ${c.id}</span></div>
          <h3>${c.titulo}</h3>
          <p class="pregunta">💬 Escucha al visitante antes de revisar su expediente.</p>
        </div>
        <div class="bandeja-acciones">
          <button class="btn primario confirmar" data-act="saltar-charla">Abrir expediente ahora ➜</button>
        </div>`;
    }
    if (sel.fase === 'modelo') return bandejaModelo(c);
    let cuerpo = '';
    if (c.tipo === 'clasificar') {
      cuerpo = `<div class="opciones cats">${Object.entries(CATEGORIAS).map(([k, v], i) => `
        <button class="op cat ${sel.cats.has(k) ? 'sel' : ''}" data-act="cat" data-k="${k}" aria-pressed="${sel.cats.has(k)}">
          <span class="check" aria-hidden="true"></span><span><b><kbd>${i + 1}</kbd> ${v.nombre}</b><small>${v.desc}</small></span></button>`).join('')}</div>`;
    } else if (c.tipo === 'aprobar_rechazar' || c.tipo === 'detectar_errores') {
      cuerpo = `<div class="opciones sellos">${c.opciones.map((o, i) => `
        <button class="op sello-btn s-${claseSello(o.sello)} ${sel.opcion === o.id ? 'sel' : ''}" data-act="op" data-id="${o.id}" aria-pressed="${sel.opcion === o.id}"><kbd>${i + 1}</kbd> ${o.texto}</button>`).join('')}</div>`;
    } else {
      cuerpo = `<div class="opciones lista">${sel.orden.map((id, i) => {
        const o = c.opciones.find(x => x.id === id);
        return `<button class="op ${sel.opcion === id ? 'sel' : ''}" data-act="op" data-id="${id}" aria-pressed="${sel.opcion === id}"><span class="op-letra">${LETRAS[i]}</span><span>${o.texto}</span></button>`;
      }).join('')}</div>`;
    }
    const contador = c.tipo === 'detectar_errores'
      ? `<p class="contador">Elementos marcados en el documento: <b id="contador">${sel.marcas.size}</b></p>` : '';
    const pistaHtml = sel.pistaAbierta && c.pista
      ? `<div class="pista-box">💡 <b>Cap. ${REGLAMENTO[c.pista.cap - 1].cap}:</b> ${c.pista.texto}</div>` : '';
    const listo = c.tipo === 'clasificar' ? sel.cats.size > 0 : !!sel.opcion;
    const txtBtn = c.tipo === 'gris' ? 'Justificar decisión ➜' : 'Sellar decisión';
    return `
      <div class="bandeja-info">
        <div class="etiquetas">
          <span class="tipo-tag t-${c.tipo}">${TIPO_TXT[c.tipo]}</span>
          <span class="caso-id">Caso ${c.id}</span>
          ${c.pista ? `<button type="button" class="btn-pista" data-act="pista">💡 Pista</button>` : ''}
        </div>
        <h3>${c.titulo}</h3>
        <p class="pregunta">${c.pregunta}</p>
        ${contador}
        ${pistaHtml}
      </div>
      <div class="bandeja-acciones">
        ${cuerpo}
        <button class="btn primario confirmar" data-act="confirmar" ${listo ? '' : 'disabled'}>${txtBtn}</button>
      </div>`;
  }

  function bandejaModelo(c) {
    const o = c.opciones.find(x => x.id === sel.opcion);
    return `
      <div class="bandeja-info">
        <div class="etiquetas"><span class="tipo-tag t-gris">Caso gris</span><span class="caso-id">Caso ${c.id}</span></div>
        <h3>¿Con qué criterio ético justificas tu decisión?</h3>
        <p class="pregunta">Tu decisión: <b>${o.texto}</b></p>
        <button class="link" data-act="volver-decidir">← Cambiar decisión</button>
      </div>
      <div class="bandeja-acciones">
        <div class="opciones modelos">${Object.entries(MODELOS).map(([k, m], i) => `
          <button class="op modelo ${sel.modelo === k ? 'sel' : ''}" data-act="modelo" data-k="${k}" aria-pressed="${sel.modelo === k}">
            <b><kbd>${i + 1}</kbd> ${m.nombre}</b><em>${m.lema}</em><small>${m.desc}</small></button>`).join('')}</div>
        <button class="btn primario confirmar" data-act="confirmar" ${sel.modelo ? '' : 'disabled'}>Sellar decisión</button>
      </div>`;
  }

  function refrescarBandeja() {
    const b = document.getElementById('bandeja');
    if (b) b.innerHTML = renderBandeja();
  }

  function asegurarModoDecidir() {
    if (sel && sel.fase === 'charla') {
      if (typingTimer) { clearInterval(typingTimer); typingTimer = null; }
      if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
      sel.fase = 'decidir';
      renderMesaDecidir(caso());
    }
  }

  /* ---------------- Resolución ---------------- */
  function reaccionarVisita(c, resultado) {
    if (!c.reaccion) return;
    const r = resultado === 'correcta' ? c.reaccion.ok : c.reaccion.mal;
    if (!r) return;
    const p = PERSONAJES[c.remitente];
    const sp = document.getElementById('visita-sprite');
    if (sp && p.sprites && r.pose && p.sprites[r.pose]) {
      sp.src = p.sprites[r.pose];
      sp.classList.remove('pop', 'zoom-intimidar');
      void sp.offsetWidth;
      sp.classList.add('pop');
    }
    const msg = document.getElementById('visita-msg');
    if (msg) {
      msg.textContent = r.texto;
      msg.classList.add('reaccion-activa');
    }
  }

  function resolver() {
    limpiarTimers();
    const c = caso();
    let resultado, efectos, sello, op = null, detalle = null, eleccion;

    if (c.tipo === 'detectar_errores') {
      op = c.opciones.find(o => o.id === sel.opcion);
      const errores = clausulas(c).filter(x => x.error).map(x => x.id);
      const tp = [...sel.marcas].filter(id => errores.includes(id)).length;
      const fp = sel.marcas.size - tp;
      const fn = errores.length - tp;
      resultado = !op.correcta ? 'incorrecta' : (fp === 0 && fn === 0 ? 'correcta' : 'parcial');
      efectos = { ...c.efectos[resultado] };
      sello = op.sello;
      detalle = { tp, fp, fn, total: errores.length };
      eleccion = `${op.texto} <span class="mini">(detectaste ${tp} de ${errores.length} errores${fp ? `; marcaste ${fp} de más` : ''})</span>`;
    } else if (c.tipo === 'clasificar') {
      const req = c.requeridas, opt = c.opcionales || [];
      const elegidas = Object.keys(CATEGORIAS).filter(k => sel.cats.has(k));
      const malas = elegidas.filter(k => !req.includes(k) && !opt.includes(k));
      const todas = req.every(k => sel.cats.has(k));
      resultado = malas.length ? 'incorrecta' : todas ? 'correcta' : 'parcial';
      efectos = { ...c.efectos[resultado] };
      sello = elegidas.map(k => SELLO_CAT[k]).join(' + ');
      eleccion = elegidas.map(k => CATEGORIAS[k].nombre).join(' + ');
    } else {
      op = c.opciones.find(o => o.id === sel.opcion);
      resultado = op.resultado || (op.correcta ? 'correcta' : 'incorrecta');
      efectos = { ...op.efectos };
      sello = op.sello;
      eleccion = op.texto;
    }

    if (c.tipo === 'gris') {
      S.modelos[sel.modelo]++;
      if (resultado === 'correcta') efectos.etica = (efectos.etica || 0) + 2;
    }

    if (resultado === 'correcta') {
      S.aciertos++;
      S.racha++;
      if (S.racha > S.rachaMax) S.rachaMax = S.racha;
      if (S.racha >= 2) Sonido.combo(S.racha);
      ajustarAfinidad('salas', 1);
      ajustarAfinidad(c.remitente, c.remitente === 'ramos' ? 0 : 1);
    } else if (resultado === 'incorrecta') {
      S.racha = 0;
      ajustarAfinidad('salas', -1);
      if (c.remitente === 'ramos') ajustarAfinidad('ramos', 1);
    }

    const deltas = aplicarEfectos(efectos);
    if (op && op.flag) S.flags[op.flag] = true;

    const reg = {
      id: c.id, variante: c.variante || '', dia: c.dia, unidad: c.unidad, titulo: c.titulo, tipo: c.tipo,
      resultado, eleccion, modelo: sel.modelo, debio: c.debio, fundamento: c.fundamento,
      auditoria: c.auditoria, deltas
    };
    S.decisiones.push(reg);
    sel.fase = 'resuelto';

    sincronizarAmbiente();
    if (resultado === 'incorrecta') {
      dispararGlitch(340, SUSURROS_META[Math.floor(Math.random() * SUSURROS_META.length)]);
    }

    const rp = document.getElementById('racha-pill');
    if (rp) {
      rp.textContent = `🔥 ${S.racha}`;
      rp.className = `racha-pill ${S.racha >= 2 ? 'caliente' : ''}`;
    }

    document.getElementById('papel').classList.add('bloqueado');
    document.getElementById('bandeja').innerHTML = `<div class="bandeja-espera">Sellando expediente…</div>`;
    estampar(sello);
    reaccionarVisita(c, resultado);
    actualizarIndicadores(deltas);
    evaluarLogros(c, reg, detalle);
    setTimeout(() => mostrarFundamento(c, reg, op), 1050);
  }

  function estampar(texto) {
    const z = document.getElementById('sello-zona');
    const rot = (Math.random() * 14 - 7).toFixed(1);
    const col = claseSello(texto);
    z.innerHTML = `<div class="sello s-${col} ${texto.length > 13 ? 'largo' : ''}" style="--rot:${rot}deg">${texto}</div>`;
    particulasTinta(col);
    Sonido.sello();
    const papel = document.getElementById('papel');
    papel.classList.add('golpe');
    setTimeout(() => papel.classList.remove('golpe'), 350);
  }

  function listaClausulas(c) {
    const items = clausulas(c).map(cl => {
      const m = sel.marcas.has(cl.id);
      let est, ico, et;
      if (cl.error && m)        { est = 'acierto'; ico = '✔'; et = 'Error detectado'; }
      else if (cl.error && !m)  { est = 'omision'; ico = '✘'; et = 'Error que no marcaste'; }
      else if (!cl.error && m)  { est = 'falso';   ico = '!'; et = 'Lo marcaste, pero estaba bien'; }
      else                      { est = 'neutral'; ico = '·'; et = 'Correcto, sin marcar'; }
      return `<li class="cl-${est}"><span class="cl-ico">${ico}</span><div><div class="cl-x">${cl.x}</div><div class="cl-exp"><b>${et}.</b> ${cl.explica}</div></div></li>`;
    }).join('');
    return `<ul class="lista-clausulas">${items}</ul>`;
  }

  function mostrarFundamento(c, reg, op) {
    const R = RES[reg.resultado];
    Sonido[reg.resultado === 'correcta' ? 'ok' : reg.resultado === 'parcial' ? 'parcial' : 'error']();
    const f = c.fundamento;
    const fb = c.tipo === 'clasificar' ? c.feedbackRes[reg.resultado] : op.feedback;
    let h = `
      <div class="fund-head ${R.cls}"><span class="fund-ico">${R.ico}</span>
        <div><div class="fund-res">${R.txt}</div><div class="fund-caso">Caso ${c.id} · ${c.titulo}</div></div></div>
      <p class="fund-eleccion"><b>Tu decisión:</b> ${reg.eleccion}</p>
      <p class="fund-feedback">${fb}</p>`;
    if (c.tipo === 'detectar_errores') h += listaClausulas(c);
    if (c.tipo === 'clasificar') {
      h += `<p class="fund-clasif">Clasificación correcta: <b>${c.requeridas.map(k => CATEGORIAS[k].nombre).join(' + ')}</b>${(c.opcionales || []).length ? ` <span class="mini">(también se acepta añadir: ${c.opcionales.map(k => CATEGORIAS[k].nombre).join(', ')})</span>` : ''}</p>`;
    }
    if (c.tipo === 'gris') {
      const m = MODELOS[reg.modelo];
      h += `<div class="fund-modelo">
        <div class="fund-modelo-head">Tu criterio: <b>${m.nombre}</b> · ${m.lema}</div>
        <p>${c.modelos[reg.modelo]}</p>
        <p class="mini">${reg.resultado === 'correcta'
          ? 'Tu decisión es coherente con lo que este criterio, bien aplicado, recomienda (+2 de Ética por justificar con coherencia).'
          : 'Fíjate: este mismo criterio, bien aplicado, apunta a otra decisión.'}</p></div>`;
    }
    h += `<div class="fund-efectos">${IND.map(i => deltaChip(i, reg.deltas[i.k])).join('')}</div>`;
    h += `<div class="fundamento"><div class="fundamento-tit">§ Fundamento</div>
      <dl><dt>Ley</dt><dd>${f.ley}</dd><dt>Artículos</dt><dd>${f.articulos}</dd><dt>Razón</dt><dd>${f.razon}</dd></dl></div>`;
    if (reg.resultado !== 'correcta') h += `<div class="debio"><b>Lo que debió hacerse:</b> ${c.debio}</div>`;
    if (op && op.flag) h += `<div class="aviso-regreso">⚠ Esta decisión tendrá consecuencias más adelante…</div>`;
    const ultimo = S.idx + 1 >= S.cola.length;
    abrirModal(h, `<button class="btn primario" data-act="siguiente">${ultimo ? 'Terminar el día ➜' : 'Siguiente expediente ➜'}</button>`, 'modal-fundamento', false);
  }

  function avanzar() {
    cerrarModal();
    if (IND.some(i => S.ind[i.k] <= 0)) return pantallaDespido();
    S.idx++;
    if (S.idx < S.cola.length) pantallaEscritorio();
    else pantallaResumenDia();
  }

  /* =========================================================
     DESPIDO
     ========================================================= */
  const MSG_DESPIDO = {
    reputacion: 'NovaTek es tendencia en redes por las razones equivocadas. Los clientes se van. Recoge tus cosas.',
    cumplimiento: 'Tres multas y una demanda en una sola semana. Legal exige tu salida. Estás fuera.',
    etica: 'El comité de ética recibió demasiadas denuncias sobre tus decisiones. Se acabó.'
  };
  function pantallaDespido() {
    limpiarTimers();
    S.despidos++;
    const caidos = IND.filter(i => S.ind[i.k] <= 0);
    Sonido.error();
    dispararGlitch(450, '[ramos.chr]: Fin de la simulación… reintentando el día.');
    app.innerHTML = `
      <section class="screen despido vn-stage vn-escena dia-3">
        <div class="vn-bg" style="background-image:url('${FONDOS.ciberataque}')"></div>
        <div class="vn-scrim"></div>
        <div class="vn-layout">
          <div class="vn-actor vn-actor-frame">${spriteEscena('ramos', 'nervioso', 'vn-hero zoom-intimidar')}</div>
          <div class="intro-card vn-dialog dd-box">
            <div class="sello s-rojo estatico">DESPEDIDO</div>
            <h2>Has sido despedido</h2>
            <p>Tu indicador de <b>${caidos.map(i => i.n).join(' y ')}</b> llegó a 0.</p>
            <div class="ceo-texto">
              <div class="vn-ribbon"><span>Lic. Ramos</span> <small>CEO de NovaTek</small></div>
              <p class="bocadillo">${MSG_DESPIDO[caidos[0].k]}</p>
            </div>
            <p class="mini">Repetirás el Día ${S.dia} desde el principio con los indicadores que tenías al empezarlo. Revisa el Reglamento con calma.</p>
            <button class="btn primario grande" data-act="reintentar">Reintentar el Día ${S.dia}</button>
          </div>
        </div>
      </section>`;
  }
  function reintentarDia() {
    const s = JSON.parse(S.snap);
    S.ind = s.ind; S.decisiones.length = s.n; S.flags = s.flags; S.modelos = s.modelos;
    S.racha = s.racha; S.rachaMax = s.rachaMax; S.aciertos = s.aciertos; S.logros = s.logros;
    S.afinidad = s.afinidad; S.cuadernoHecho = s.cuadernoHecho; S.palabrasElegidas = s.palabrasElegidas;
    iniciarDia(S.dia);
  }

  /* =========================================================
     RESUMEN DEL DÍA
     ========================================================= */
  function itemDecision(d) {
    const R = RES[d.resultado];
    return `<li class="${R.cls}"><span class="ico">${R.ico}</span><div>
      <b>${d.id} · ${d.titulo}</b>
      <div class="mini">Tu decisión: ${d.eleccion}</div>
      ${d.resultado !== 'correcta' ? `<div class="debio-mini">Debió hacerse: ${d.debio}</div>` : ''}
    </div></li>`;
  }
  function pantallaResumenDia() {
    limpiarTimers();
    const del = S.decisiones.filter(d => d.dia === S.dia);
    const cuenta = r => del.filter(d => d.resultado === r).length;
    if (del.length && cuenta('correcta') === del.length) darLogro('dia_perfecto');
    const info = DIAS[S.dia];
    app.innerHTML = `
      <section class="screen resumen vn-stage dd-pastel ${AMBIENTE_DIA[S.dia].cls}">
        <div class="vn-bg" style="background-image:url('${fondoActual()}')"></div>
        <div class="vn-scrim"></div>
        <div class="resumen-card dd-box">
          <div class="intro-head"><span class="dia-num">Fin del Día ${S.dia}</span><span>Unidad ${info.unidad}: ${UNIDADES[info.unidad]}</span></div>
          <div class="stats">
            <div class="stat ok"><b>${cuenta('correcta')}</b>Aciertos</div>
            <div class="stat parcial"><b>${cuenta('parcial')}</b>Parciales</div>
            <div class="stat mal"><b>${cuenta('incorrecta')}</b>Errores</div>
          </div>
          ${indicadoresMini()}
          <ul class="lista-decisiones">${del.map(itemDecision).join('')}</ul>
          <div class="concepto"><div class="concepto-tit">Concepto clave del día</div><p>${info.resumen}</p></div>
          <button class="btn primario grande" data-act="resumen-siguiente">${S.dia < 4 ? `Comenzar el Día ${S.dia + 1} ➜` : 'Recibir a la auditora ➜'}</button>
        </div>
      </section>`;
  }

  /* =========================================================
     AUDITORÍA (jefe final en Sala de Juntas)
     ========================================================= */
  function prepararAuditoria() {
    const cands = S.decisiones.filter(d => d.auditoria);
    const malas = shuffle(cands.filter(d => d.resultado !== 'correcta'));
    const buenas = shuffle(cands.filter(d => d.resultado === 'correcta'));
    S.auditoria = [...malas, ...buenas].slice(0, 5).map(d => ({
      d, orden: shuffle(d.auditoria.opciones.map((_, i) => i)), resp: null, ok: null
    }));
    S.audIdx = 0; S.audAciertos = 0;
  }

  function pantallaAuditoriaIntro() {
    limpiarTimers();
    sincronizarAmbiente('auditoria');
    prepararAuditoria();
    const nMalas = S.auditoria.filter(a => a.d.resultado !== 'correcta').length;
    app.innerHTML = `
      <section class="screen intro-dia auditoria-intro vn-stage vn-escena dia-aud">
        <div class="vn-bg" style="background-image:url('${FONDOS.auditoria}')"></div>
        <div class="vn-scrim"></div>
        <div class="vn-layout">
          <div class="vn-actor vn-actor-frame">${spriteEscena('salas', 'neutral', 'vn-hero')}</div>
          <div class="intro-card vn-dialog dd-box">
            <div class="intro-head"><span class="dia-num salas">Viernes</span><span>Sala de Auditoría</span></div>
            <h2>La auditoría</h2>
            <div class="ceo-texto">
              <div class="vn-ribbon" style="--rib:#047857"><span>Mtra. Salas</span> <small>Auditora externa</small></div>
              <p class="bocadillo grande" id="typing"></p>
            </div>
            <div class="intro-meta">
              <span>🔎 Revisará ${S.auditoria.length} decisiones</span>
              <span>${nMalas ? `⚠ ${nMalas} de ellas salieron mal` : '✔ Ninguna decisión mal resuelta… por ahora'}</span>
            </div>
            ${indicadoresMini()}
            <button class="btn primario grande" data-act="aud-start">Comenzar la auditoría ➜</button>
          </div>
        </div>
      </section>`;
    escribir(document.getElementById('typing'), '“Buenos días. Revisaré cinco de sus decisiones, empezando por las que más me preocupan. Para cada una, dígame cuál es el fundamento correcto.”', 'salas');
  }

  function pantallaAuditoria() {
    limpiarTimers();
    const a = S.auditoria[S.audIdx];
    const d = a.d;
    const R = RES[d.resultado];
    app.innerHTML = `
      <section class="screen auditoria vn-stage vn-escena dia-aud">
        <div class="vn-bg" style="background-image:url('${FONDOS.auditoria}')"></div>
        <div class="vn-scrim"></div>
        <div class="vn-layout">
          <div class="vn-actor vn-actor-frame">${spriteEscena('salas', 'pensativo', 'vn-hero')}</div>
          <div class="aud-card vn-dialog dd-box">
            <div class="aud-head">
              <div><div class="vn-ribbon mini-ribbon" style="--rib:#047857"><span>Mtra. Salas</span> <small>Auditora externa</small></div><div class="mini">Revisión ${S.audIdx + 1} de ${S.auditoria.length}</div></div>
              <div class="aud-prog">${S.auditoria.map((x, i) => `<i class="${x.ok === true ? 'ok' : x.ok === false ? 'mal' : i === S.audIdx ? 'actual' : ''}"></i>`).join('')}</div>
            </div>
            <div class="aud-expediente">
              <div class="mini">Expediente ${d.id} · Día ${d.dia} · Unidad ${d.unidad}</div>
              <h3>${d.titulo}</h3>
              <p>Su decisión: <b>${d.eleccion}</b> <span class="badge ${R.cls}">${R.ico} ${R.txt}</span></p>
            </div>
            <p class="aud-pregunta">${d.auditoria.pregunta}</p>
            <div class="opciones lista" id="aud-ops">${a.orden.map((oi, i) => `
              <button class="op" data-act="aud-resp" data-i="${oi}"><span class="op-letra">${LETRAS[i]}</span><span>${d.auditoria.opciones[oi]}</span></button>`).join('')}</div>
            <div id="aud-feedback"></div>
          </div>
        </div>
      </section>`;
  }

  function responderAuditoria(oi) {
    const a = S.auditoria[S.audIdx];
    if (a.resp !== null) return;
    a.resp = oi;
    a.ok = oi === a.d.auditoria.correcta;
    if (a.ok) S.audAciertos++;
    aplicarEfectos(a.ok ? E(2, 4, 2) : E(-3, -5, -2));
    (a.ok ? Sonido.ok : Sonido.error)();

    const sp = document.querySelector('.auditoria .vn-sprite');
    if (sp && PERSONAJES.salas.sprites) {
      sp.src = PERSONAJES.salas.sprites[a.ok ? 'feliz' : 'severa'];
      sp.classList.remove('pop'); void sp.offsetWidth; sp.classList.add('pop');
    }

    document.querySelectorAll('#aud-ops .op').forEach(b => {
      const i = Number(b.dataset.i);
      b.disabled = true;
      if (i === a.d.auditoria.correcta) b.classList.add('correcta');
      else if (i === oi) b.classList.add('incorrecta');
    });
    const fallida = a.d.resultado !== 'correcta';
    const obs = fallida
      ? `<p class="mini">${a.ok ? 'Usted identifica el error: la observación se registra como <b>subsanable</b>.' : 'La observación queda registrada como <b>grave</b>.'}</p>` : '';
    const ultimo = S.audIdx + 1 >= S.auditoria.length;
    document.getElementById('aud-feedback').innerHTML = `
      <div class="aud-fb ${a.ok ? 'ok' : 'mal'}">
        <div class="aud-fb-tit">${a.ok ? '✔ Fundamento correcto.' : '✘ Ese no es el fundamento correcto.'}</div>
        <p><b>${a.d.fundamento.ley}.</b> ${a.d.fundamento.articulos}</p>
        ${obs}
        <button class="btn primario" data-act="aud-sig">${ultimo ? 'Ver el dictamen final ➜' : 'Siguiente revisión ➜'}</button>
      </div>`;
    document.querySelector('.aud-prog').children[S.audIdx].className = a.ok ? 'ok' : 'mal';
  }

  /* =========================================================
     FINAL Y EXPEDIENTE
     ========================================================= */
  const FINALES = {
    estrategico: {
      sello: 'ESTRATÉGICO', titulo: 'Final estratégico', pose: 'feliz',
      desc: 'NovaTek recibe el <b>sello de buenas prácticas</b> en ética y cumplimiento.',
      salas: '“Su expediente es ejemplar. Entendió que cumplir la ley y actuar con ética no frenan al negocio: lo sostienen.”'
    },
    aceptable: {
      sello: 'ACEPTABLE', titulo: 'Final aceptable', pose: 'pensativo',
      desc: 'La auditoría termina con <b>observaciones menores</b> y un plan de mejora a 90 días.',
      salas: '“Hay buenas decisiones, pero también riesgos que no puede volver a pasar por alto. Le enviaré mis observaciones.”'
    },
    no: {
      sello: 'NO ACREDITADO', titulo: 'No acreditado', pose: 'severa',
      desc: '<b>Sanciones, pérdida de clientes y despido.</b> Revisa tu expediente: cada error está explicado.',
      salas: '“Encontré incumplimientos graves y faltas éticas reiteradas. No puedo acreditar a esta empresa.”'
    }
  };

  function calcularFinal() {
    const prom = (S.ind.reputacion + S.ind.cumplimiento + S.ind.etica) / 3;
    const pctAud = S.auditoria.length ? S.audAciertos / S.auditoria.length : 0;
    const puntaje = Math.round(prom * 0.7 + pctAud * 30);
    const cero = IND.some(i => S.ind[i.k] <= 0);
    const tipo = cero ? 'no' : puntaje >= 85 ? 'estrategico' : puntaje >= 60 ? 'aceptable' : 'no';
    return { prom: Math.round(prom), pctAud, puntaje, tipo };
  }

  function pantallaFinal() {
    limpiarTimers();
    if (S.auditoria.length && S.audAciertos === S.auditoria.length) darLogro('auditoria_5');
    const F = calcularFinal();
    const fin = FINALES[F.tipo];
    if (F.tipo === 'estrategico') {
      if (document.body && document.body.classList) document.body.classList.remove('modo-grieta');
      if (typeof FX !== 'undefined') FX.setModo('pastel');
      Sonido.iniciarMusica('feliz');
      Sonido.fanfarria();
      lanzarConfeti(45);
    } else if (F.tipo === 'aceptable') Sonido.ok();
    else Sonido.error();

    app.innerHTML = `
      <section class="screen final final-${F.tipo} vn-stage vn-escena dia-aud">
        <div class="vn-bg" style="background-image:url('${FONDOS.auditoria}')"></div>
        <div class="vn-scrim"></div>
        <div class="vn-layout">
          <div class="vn-actor vn-actor-frame">${spriteEscena('salas', fin.pose, 'vn-hero')}</div>
          <div class="resumen-card vn-dialog dd-box">
            <div class="sello s-${claseSello(fin.sello)} estatico grande-sello">${fin.sello}</div>
            <h2>${fin.titulo}</h2>
            <p class="fin-desc">${fin.desc}</p>
            <div class="ceo-texto">
              <div class="vn-ribbon mini-ribbon" style="--rib:#047857"><span>Mtra. Salas</span> <small>Auditora externa</small></div>
              <p class="bocadillo">${fin.salas}</p>
            </div>
            ${indicadoresMini()}
            <table class="tabla-puntaje">
              <tr><td>Promedio de indicadores</td><td>${F.prom} / 100</td><td>× 0.7</td><td><b>${Math.round(F.prom * 0.7)}</b></td></tr>
              <tr><td>Auditoría</td><td>${S.audAciertos} / ${S.auditoria.length} fundamentos</td><td>× 30</td><td><b>${Math.round(F.pctAud * 30)}</b></td></tr>
              <tr class="total"><td colspan="3">Puntaje final (Estratégico ≥ 85 · Aceptable ≥ 60)</td><td><b>${F.puntaje}</b></td></tr>
            </table>
            <div class="botones">
              <button class="btn primario grande" data-act="expediente">Ver “Tu expediente” ➜</button>
              <button class="btn grande" data-act="jugar">Volver a jugar</button>
            </div>
          </div>
        </div>
      </section>`;
  }

  const PERFILES = {
    utilitarismo: 'Tiendes a decidir evaluando <b>consecuencias</b>: buscas el mayor bienestar y el menor daño. Recuerda contar también los efectos de largo plazo y a quienes no están en la sala.',
    deontologia: 'Tiendes a decidir por <b>deberes y normas</b>: hay cosas que se hacen o no se hacen, sin importar el resultado. Es una base sólida para el cumplimiento legal.',
    virtudes: 'Tiendes a decidir desde el <b>carácter</b>: te preguntas qué haría una persona íntegra. La honestidad, la justicia y la prudencia guían tus decisiones.',
    mixto: 'Usas <b>varios criterios</b> según el caso. Combinar consecuencias, deberes y virtudes suele dar decisiones más completas.'
  };

  function pantallaExpediente() {
    limpiarTimers();
    const F = calcularFinal();
    const fin = FINALES[F.tipo];
    const rng = rangoActual();
    const unidades = ['I', 'II', 'III', 'IV'].map(u => {
      const ds = S.decisiones.filter(d => d.unidad === u);
      const pts = ds.reduce((s, d) => s + (d.resultado === 'correcta' ? 1 : d.resultado === 'parcial' ? 0.5 : 0), 0);
      const pct = ds.length ? Math.round(pts / ds.length * 100) : 0;
      return { u, pct, pts, n: ds.length };
    });
    const m = S.modelos;
    const max = Math.max(m.utilitarismo, m.deontologia, m.virtudes);
    const dominantes = Object.keys(m).filter(k => m[k] === max);
    const perfil = dominantes.length === 1 ? dominantes[0] : 'mixto';
    const leyes = [...new Set(S.decisiones.map(d => d.fundamento.ley))];
    const fecha = new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });

    app.innerHTML = `
      <section class="screen expediente-screen">
        <article class="expediente">
          <header class="exp-head">
            <div>${svgLogo(44)}</div>
            <div><h2>Tu expediente</h2><p>${rng.ico} ${rng.titulo} · NovaTek · ${fecha}</p></div>
            <div class="sello s-${claseSello(fin.sello)} estatico">${fin.sello}</div>
          </header>

          <section><h3>Indicadores finales</h3>${indicadoresMini()}
            <p class="mini">Puntaje final: <b>${F.puntaje}</b> · Racha máxima: <b>🔥 ${S.rachaMax}</b> · Auditoría: ${S.audAciertos}/${S.auditoria.length} · Modo: ${S.modoPresion ? 'Presión' : 'Normal'} · Despidos: ${S.despidos}</p></section>

          <section><h3>Afinidad con el equipo</h3>
            <div class="afinidad-grid">
              ${['dani', 'valeria', 'ramos', 'salas'].map(pid => `
                <div class="af-card">${avatar(pid, '', PERSONAJES[pid].poseBase)}<div><b>${PERSONAJES[pid].nombre}</b>${corazonesHTML(pid)}</div></div>`).join('')}
            </div></section>

          <section><h3>Logros (${S.logros.length}/${Object.keys(LOGROS).length})</h3>
            <div class="logros-grid">${Object.values(LOGROS).map(l => {
              const on = S.logros.includes(l.id);
              return `<div class="logro-card ${on ? 'desbloqueado' : 'bloqueado'}"><span>${on ? l.ico : '🔒'}</span><div><b>${l.titulo}</b><small>${l.desc}</small></div></div>`;
            }).join('')}</div></section>

          <section><h3>Aciertos por unidad</h3>
            <div class="unidades">${unidades.map(x => `
              <div class="unidad"><div class="unidad-head"><b>Unidad ${x.u}</b><span>${UNIDADES[x.u]}</span><b>${x.pct}%</b></div>
              <div class="barra"><div class="relleno ${nivel(x.pct)}" style="width:${x.pct}%"></div></div>
              <span class="mini">${x.pts} de ${x.n} puntos</span></div>`).join('')}</div></section>

          <section><h3>Tu perfil ético</h3>
            <div class="perfil">${Object.entries(MODELOS).map(([k, mo]) => `<div class="perfil-item ${dominantes.includes(k) ? 'dom' : ''}"><b>${m[k]}</b><span>${mo.nombre}</span></div>`).join('')}</div>
            <p>${PERFILES[perfil]}</p></section>

          <section><h3>Decisiones</h3>
            <ul class="lista-decisiones">${S.decisiones.map(itemDecision).join('')}</ul></section>

          <section><h3>Auditoría de la Mtra. Salas</h3>
            <ul class="lista-decisiones">${S.auditoria.map(a => `<li class="${a.ok ? 'ok' : 'mal'}"><span class="ico">${a.ok ? '✔' : '✘'}</span><div><b>${a.d.id} · ${a.d.auditoria.pregunta}</b><div class="mini">Fundamento correcto: ${a.d.auditoria.opciones[a.d.auditoria.correcta]}</div></div></li>`).join('')}</ul></section>

          <section><h3>Repaso de leyes citadas</h3>
            <ul class="leyes">${leyes.map(l => `<li>${l}</li>`).join('')}</ul>
            <p class="mini">Consulta las fuentes completas en la Bibliografía legal (fecha de consulta: ${CONFIG.fechaConsulta}).</p></section>

          <div class="botones no-print">
            <button class="btn primario" data-act="imprimir">🖨 Imprimir / guardar PDF</button>
            <button class="btn" data-act="doc" data-doc="bibliografia">Bibliografía legal</button>
            <button class="btn" data-act="inicio">Volver al inicio</button>
          </div>
        </article>
      </section>`;
  }

  /* =========================================================
     MENÚ EN PARTIDA
     ========================================================= */
  function modalMenu() {
    abrirModal(`
      <h2 class="doc-modal-tit">Menú</h2>
      <div class="menu-grid">
        <button class="btn" data-act="archivos">🗂 Archivos de NovaTek (.chr)</button>
        <button class="btn" data-act="historial">📜 Historial de diálogos</button>
        <button class="btn" data-act="doc" data-doc="como">Cómo jugar</button>
        <button class="btn" data-act="doc" data-doc="privacidad">Aviso de privacidad</button>
        <button class="btn" data-act="doc" data-doc="terminos">Términos y licencia</button>
        <button class="btn" data-act="doc" data-doc="creditos">Créditos</button>
        <button class="btn" data-act="doc" data-doc="inspiracion">Inspiración</button>
        <button class="btn" data-act="doc" data-doc="bibliografia">Bibliografía legal</button>
        <button class="btn peligro" data-act="abandonar">Abandonar la partida</button>
      </div>`, '', 'modal-menu');
  }

  /* =========================================================
     EVENTOS
     ========================================================= */
  const ACCIONES = {
    'modo-juego'(b) {
      modoPresion = b.dataset.m === 'presion';
      Sonido.click();
      document.querySelectorAll('.modo-btn').forEach(x => x.classList.toggle('activo', (x.dataset.m === 'presion') === modoPresion));
    },
    jugar() { Sonido.click(); S = nuevoEstado(); cerrarModal(); iniciarDia(1); },
    inicio() { S = null; pantallaTitulo(); },
    doc(b) { Sonido.click(); abrirDoc(b.dataset.doc); },
    'cerrar-modal'() { cerrarModal(); },
    archivos() { Sonido.click(); abrirArchivos(); },
    historial() { Sonido.click(); abrirHistorial(); },
    'modal-reglamento'() { Sonido.papel(); abrirReglamentoModal(); },
    'ver-chr'(b) {
      chrSeleccionado = b.dataset.id;
      Sonido.click();
      const cuerpo = modalRoot.querySelector('.modal-cuerpo');
      if (cuerpo) cuerpo.innerHTML = renderArchivosModal();
    },
    'borrar-chr'(b) {
      dispararGlitch(300, `Acceso denegado: no puedes eliminar ${b.dataset.id}.`);
      toast(`🔒 Solo el cumplimiento real y la auditoría cambian la historia de <b>${b.dataset.id}</b>.`, 'mal');
    },
    'cuaderno-dia'() {
      Sonido.papel();
      if (typingTimer) { clearInterval(typingTimer); typingTimer = null; }
      pantallaCuadernoDia();
    },
    'palabra-dia'(b) {
      if (!S) return;
      const lista = PALABRAS_DIA[S.dia] || [];
      const item = lista.find(p => p.id === b.dataset.id);
      if (!item || S.palabrasElegidas.includes(item.id) || cuentaPalabrasDia() >= 3) return;
      S.palabrasElegidas.push(item.id);
      aplicarEfectos(item.ef, 1);
      ajustarAfinidad(item.quien, item.etica ? 1 : -1);
      if (item.etica) {
        Sonido.ping();
        if (typeof FX !== 'undefined') FX.burst('pastel');
      } else {
        dispararGlitch(220);
      }
      if (cuentaPalabrasDia() >= 3) S.cuadernoHecho[S.dia] = true;
      pantallaCuadernoDia();
      const chibi = document.getElementById(`chibi-${item.quien}`);
      if (chibi) {
        chibi.classList.add('salto');
        const heart = document.createElement('span');
        heart.className = 'chibi-heart';
        heart.textContent = item.etica ? '💖' : '🖤';
        chibi.appendChild(heart);
      }
    },
    'vista-reg'(b) {
      if (!S) return;
      S.vistaReg = b.dataset.v === 'completo' ? 'completo' : 'tarjetas';
      Sonido.click();
      const reg = document.getElementById('reglamento');
      if (reg) reg.innerHTML = renderReglamento();
      const mb = document.getElementById('modal-reg-body');
      if (mb) {
        const caps = REGLAMENTO.filter(r => r.dia <= S.dia);
        const cap = caps[Math.min(S.capSel, caps.length - 1)];
        mb.innerHTML = renderContenidoCapitulo(cap);
        modalRoot.querySelectorAll('.vista-reg-switch button').forEach(btn => {
          btn.classList.toggle('activo', btn.dataset.v === S.vistaReg);
        });
      }
    },
    'ver-capitulo'() { Sonido.papel(); if (typingTimer) { clearInterval(typingTimer); typingTimer = null; } modalCapitulo(); },
    comenzar() { cerrarModal(); pantallaEscritorio(); },
    'toggle-auto'() {
      if (!S) return;
      S.autoVN = !S.autoVN;
      Sonido.click();
      const qb = document.querySelector('.vn-quickbar [data-act="toggle-auto"]');
      if (qb) qb.classList.toggle('activo', S.autoVN);
      if (S.autoVN && sel && sel.fase === 'charla' && !typingTimer) {
        autoTimer = setTimeout(() => ACCIONES['charla-sig'](), 900);
      } else if (!S.autoVN && autoTimer) {
        clearTimeout(autoTimer); autoTimer = null;
      }
    },
    'charla-sig'() {
      if (!sel || sel.fase !== 'charla') return;
      if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
      const c = caso();
      const lineas = DIALOGOS_CASOS[claveCaso(c)] || [];
      sel.charlaIdx++;
      if (sel.charlaIdx >= lineas.length) {
        if (typingTimer) { clearInterval(typingTimer); typingTimer = null; }
        sel.fase = 'decidir';
        renderMesaDecidir(c);
      } else {
        const z = document.getElementById('zona-expediente');
        if (z) z.innerHTML = renderCharlaVN(c);
        escribirLineaCharla(c, lineas);
      }
    },
    'saltar-charla'() {
      if (!sel || sel.fase !== 'charla') return;
      asegurarModoDecidir();
    },
    cap(b) {
      S.capSel = Number(b.dataset.i);
      document.getElementById('reglamento').innerHTML = renderReglamento();
      Sonido.papel();
    },
    'toggle-reglamento'() { document.getElementById('reglamento').classList.toggle('abierto'); },
    musica(b) {
      Sonido.musicaActiva = !Sonido.musicaActiva;
      b.textContent = Sonido.musicaActiva ? '🎵' : '🔕';
      if (Sonido.musicaActiva) sincronizarAmbiente(); else Sonido.detenerMusica();
      Sonido.click();
    },
    sonido(b) {
      Sonido.activo = !Sonido.activo;
      b.textContent = Sonido.activo ? '🔊' : '🔇';
      if (Sonido.activo && Sonido.musicaActiva) sincronizarAmbiente();
      Sonido.click();
    },
    menu() { modalMenu(); },
    abandonar() {
      abrirModal('<h2 class="doc-modal-tit">¿Abandonar la partida?</h2><p>Se perderá todo tu progreso (el juego no guarda datos).</p>',
        '<button class="btn peligro" data-act="inicio">Sí, abandonar</button>', 'modal-menu');
    },
    pista() {
      asegurarModoDecidir();
      const c = caso();
      if (!c || !c.pista) return;
      sel.pistaAbierta = true;
      S.capSel = c.pista.cap - 1;
      const reg = document.getElementById('reglamento');
      if (reg) {
        reg.innerHTML = renderReglamento();
        reg.classList.add('abierto', 'brillo-pista');
        setTimeout(() => reg.classList.remove('brillo-pista'), 1400);
      }
      Sonido.ping();
      refrescarBandeja();
    },
    'recargar-oferta'() {
      const el = document.getElementById('reloj-falso-val');
      if (el) el.textContent = '00:09:59';
      Sonido.ping();
      toast('🔄 ¡Recargaste la página y el reloj volvió a 00:09:59! La oferta es falsa.', 'mal');
    },
    marcar(b) {
      asegurarModoDecidir();
      if (!sel || sel.fase !== 'decidir') return;
      const id = b.dataset.id;
      if (sel.marcas.has(id)) sel.marcas.delete(id); else sel.marcas.add(id);
      const on = sel.marcas.has(id);
      b.classList.toggle('marcada', on);
      b.setAttribute('aria-pressed', on);
      const cnt = document.getElementById('contador');
      if (cnt) cnt.textContent = sel.marcas.size;
      Sonido.marcar();
    },
    cat(b) {
      asegurarModoDecidir();
      if (!sel || sel.fase !== 'decidir') return;
      const k = b.dataset.k;
      if (sel.cats.has(k)) sel.cats.delete(k);
      else {
        if (k === 'ninguna') sel.cats.clear(); else sel.cats.delete('ninguna');
        sel.cats.add(k);
      }
      Sonido.click(); refrescarBandeja();
    },
    op(b) {
      asegurarModoDecidir();
      if (!sel || sel.fase !== 'decidir') return;
      sel.opcion = b.dataset.id;
      Sonido.click();
      refrescarBandeja();
    },
    modelo(b) { if (!sel || sel.fase !== 'modelo') return; sel.modelo = b.dataset.k; Sonido.click(); refrescarBandeja(); },
    'volver-decidir'() { sel.fase = 'decidir'; sel.modelo = null; refrescarBandeja(); },
    confirmar() {
      if (!sel || sel.fase === 'charla') return;
      const c = caso();
      if (c.tipo === 'gris' && sel.fase === 'decidir') { if (!sel.opcion) return; sel.fase = 'modelo'; Sonido.click(); refrescarBandeja(); return; }
      if (sel.fase === 'modelo' && !sel.modelo) return;
      if (sel.fase === 'decidir' && c.tipo !== 'clasificar' && !sel.opcion) return;
      if (sel.fase === 'decidir' && c.tipo === 'clasificar' && !sel.cats.size) return;
      resolver();
    },
    siguiente() { avanzar(); },
    reintentar() { reintentarDia(); },
    'resumen-siguiente'() { if (S.dia < 4) iniciarDia(S.dia + 1); else pantallaAuditoriaIntro(); },
    'aud-start'() { pantallaAuditoria(); },
    'aud-resp'(b) { responderAuditoria(Number(b.dataset.i)); },
    'aud-sig'() { S.audIdx++; if (S.audIdx < S.auditoria.length) pantallaAuditoria(); else pantallaFinal(); },
    expediente() { pantallaExpediente(); window.scrollTo(0, 0); },
    imprimir() { window.print(); }
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const fn = ACCIONES[b.dataset.act];
    if (fn) fn(b, e);
  });

  document.addEventListener('mouseover', e => {
    if (!S || !sel || sel.fase !== 'decidir') return;
    const opBtn = e.target.closest('#bandeja .op[data-id]');
    if (!opBtn) return;
    const c = caso();
    if (!c || !c.reaccion) return;
    const p = PERSONAJES[c.remitente];
    if (!p || !p.sprites) return;
    const op = c.opciones && c.opciones.find(o => o.id === opBtn.dataset.id);
    const sp = document.getElementById('visita-sprite');
    if (!op || !sp) return;
    const r = op.correcta ? c.reaccion.ok : c.reaccion.mal;
    if (r && r.pose && p.sprites[r.pose]) {
      sp.src = p.sprites[r.pose];
      sp.classList.toggle('zoom-intimidar', !op.correcta && c.remitente === 'ramos');
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modalRoot.hidden && modalRoot.dataset.cerrable) { cerrarModal(); return; }
    if (!modalRoot.hidden) {
      if (e.key === 'Enter') {
        const prim = modalRoot.querySelector('.modal-pie .btn.primario');
        if (prim) { e.preventDefault(); prim.click(); }
      }
      return;
    }
    if (!S || !sel || sel.fase === 'resuelto') return;
    if (sel.fase === 'charla') {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        ACCIONES['charla-sig']();
      }
      return;
    }
    if (e.key === 'r' || e.key === 'R') {
      const reg = document.getElementById('reglamento');
      if (reg) reg.classList.toggle('abierto');
      return;
    }
    if (/^[1-4]$/.test(e.key)) {
      const ops = document.querySelectorAll('#bandeja .op');
      const idx = Number(e.key) - 1;
      if (ops[idx]) ops[idx].click();
      return;
    }
    if (e.key === 'Enter') {
      const btn = document.querySelector('#bandeja .confirmar');
      if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
    }
  });

  // API mínima para pruebas automatizadas (no expone datos personales: no existen).
  window.__PP = { estado: () => S, acciones: ACCIONES, esGrieta };

  pantallaTitulo();
})();
