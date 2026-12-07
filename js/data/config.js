/* =========================================================
   Password, Please — Configuración general, personajes y logros
   Edita aquí los nombres del equipo y la fecha de consulta.
   ========================================================= */

const CONFIG = {
  titulo: 'Password, Please',
  subtitulo: 'Simulador de cumplimiento ético en TI',
  materia: 'Ética y Legislación en TI (E-ELTI-3)',
  // TODO equipo: sustituyan por sus nombres reales.
  equipo: ['Integrante 1', 'Integrante 2', 'Integrante 3', 'Integrante 4'],
  institucion: 'Nombre de la institución',
  version: '5.0.0',
  anio: 2026,
  // Fecha en que el equipo verificó las leyes en el DOF / Cámara de Diputados.
  fechaConsulta: '26 de noviembre de 2026',
  indicadorInicial: 60,
  tiempoPresionSeg: 45
};

const FONDOS = {
  oficina: 'img/bg_oficina.png',
  auditoria: 'img/bg_auditoria.png',
  ciberataque: 'img/bg_ciberataque.png'
};

/* Personajes que firman los expedientes (los principales usan sprites ilustrados) */
const PERSONAJES = {
  ramos: {
    nombre: 'Lic. Ramos', rol: 'CEO de NovaTek', color: '#b45309', ini: 'LR', poseBase: 'neutral',
    sprites: {
      neutral:   'img/sprites/ramos_neutral.png',
      pensativo: 'img/sprites/ramos_pensativo.png',
      presion:   'img/sprites/ramos_presion.png',
      feliz:     'img/sprites/ramos_feliz.png',
      nervioso:  'img/sprites/ramos_nervioso.png'
    }
  },
  dani: {
    nombre: 'Dani', rol: 'Desarrollador', color: '#2563eb', ini: 'DA', poseBase: 'neutral',
    sprites: {
      neutral:   'img/sprites/dani_neutral.png',
      pensativo: 'img/sprites/dani_pensativo.png',
      confiado:  'img/sprites/dani_confiado.png',
      feliz:     'img/sprites/dani_feliz.png',
      nervioso:  'img/sprites/dani_nervioso.png'
    }
  },
  valeria: {
    nombre: 'Valeria', rol: 'Marketing', color: '#db2777', ini: 'VA', poseBase: 'neutral',
    sprites: {
      neutral:    'img/sprites/valeria_neutral.png',
      entusiasta: 'img/sprites/valeria_entusiasta.png',
      pensativo:  'img/sprites/valeria_pensativo.png',
      feliz:      'img/sprites/valeria_feliz.png',
      nervioso:   'img/sprites/valeria_nervioso.png'
    }
  },
  salas: {
    nombre: 'Mtra. Salas', rol: 'Auditora externa', color: '#047857', ini: 'MS', poseBase: 'neutral',
    sprites: {
      neutral:    'img/sprites/salas_neutral.png',
      pensativo:  'img/sprites/salas_pensativo.png',
      severa:     'img/sprites/salas_severa.png',
      feliz:      'img/sprites/salas_feliz.png',
      preocupada: 'img/sprites/salas_preocupada.png'
    }
  },
  soc: {
    nombre: 'Mesa de Seguridad', rol: 'Centro de operaciones (SOC)', color: '#7c3aed', ini: 'SOC', poseBase: 'neutral',
    sprites: { neutral: 'img/sprites/sec_soc.png' }
  },
  rh: {
    nombre: 'Recursos Humanos', rol: 'Gestión de personal', color: '#0e7490', ini: 'RH', poseBase: 'neutral',
    sprites: { neutral: 'img/sprites/sec_legal.png' }
  },
  buzon: {
    nombre: 'Buzón anónimo', rol: 'Canal de denuncias interno', color: '#475569', ini: '?',
    svg: '<svg viewBox="0 0 36 36" width="38" height="38"><rect x="5" y="9" width="26" height="18" rx="3.5" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M6 11l12 9 12-9" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/></svg>'
  },
  jorge: {
    nombre: 'Jorge', rol: 'Amigo y proveedor', color: '#65a30d', ini: 'JO', poseBase: 'neutral',
    sprites: { neutral: 'img/sprites/sec_jorge.png' }
  },
  ac: {
    nombre: 'Infancia Digital A.C.', rol: 'Asociación civil', color: '#9333ea', ini: 'AC', poseBase: 'neutral',
    sprites: { neutral: 'img/sprites/sec_legal.png' }
  },
  externo: {
    nombre: 'Correo externo', rol: 'Remitente fuera de NovaTek', color: '#64748b', ini: '@',
    svg: '<svg viewBox="0 0 36 36" width="38" height="38"><circle cx="18" cy="18" r="12" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M18 11v8M18 23.5v1.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'
  },
  ivan: {
    nombre: 'Iván', rol: 'Practicante de datos', color: '#ea580c', ini: 'IV', poseBase: 'neutral',
    sprites: { neutral: 'img/sprites/sec_ivan.png' }
  },
  atc: {
    nombre: 'Atención a usuarios', rol: 'Soporte NovaShop', color: '#0284c7', ini: 'AU', poseBase: 'neutral',
    sprites: { neutral: 'img/sprites/sec_legal.png' }
  }
};

const UNIDADES = {
  I:   'Fundamentos de ética en TI',
  II:  'Datos personales y propiedad intelectual',
  III: 'Delitos informáticos',
  IV:  'Aplicaciones de la ética y la legislación'
};

const AMBIENTE_DIA = {
  1: { cls: 'dia-1', hora: '09:00', clima: 'Mañana despejada', pulso: 'Slack #general: “Hoy arranca la semana previa a la auditoría.”' },
  2: { cls: 'dia-2', hora: '10:30', clima: 'Mediodía en oficina', pulso: 'Slack #dev: “El viernes sale TareaKids… si Legal no la frena.”' },
  3: { cls: 'dia-3', hora: '08:15', clima: 'Alerta en el SOC', pulso: 'Mesa de Seguridad: “Se detectaron incidentes graves durante la noche.”' },
  4: { cls: 'dia-4', hora: '17:40', clima: 'Cierre previo a auditoría', pulso: 'Dirección: “Mañana a primera hora llega la Mtra. Salas.”' }
};

const DIAS = {
  1: { unidad: 'I',   nombreDia: 'Lunes',
       ceo: 'Bienvenido a NovaTek. Aquí la regla es entregar rápido. No me traigas problemas, tráeme soluciones. La auditoría es en cuatro días.',
       resumen: '<b>Moral</b>: convicciones personales sobre el bien y el mal. <b>Ética</b>: reflexión crítica y razonada sobre lo correcto. <b>Norma jurídica</b>: regla obligatoria, emitida por el Estado, cuyo incumplimiento tiene sanción. Una conducta puede ser inmoral sin ser ilegal, y viceversa.' },
  2: { unidad: 'II',  nombreDia: 'Martes',
       ceo: 'La app de niños sale el viernes. Que Legal no la frene. Y que nadie me hable de “avisos de privacidad”, eso nadie lo lee.',
       resumen: 'La privacidad es un derecho (art. 16 constitucional): los datos se tratan con finalidad, proporcionalidad e información, y los titulares pueden ejercer sus derechos ARCO. La libertad de expresión tiene límites claros. El <b>derecho de autor</b> (LFDA) protege obras como el software; la <b>propiedad industrial</b> (LFPPI) protege marcas, patentes y secretos industriales.' },
  3: { unidad: 'III', nombreDia: 'Miércoles',
       ceo: 'Anoche nos atacaron. Quiero culpables, no explicaciones. Y si hay que “hackear de regreso”, se hace.',
       resumen: '<b>Falta ética</b>: viola principios o valores; su sanción es social o interna. <b>Infracción administrativa</b>: viola una ley o reglamento y la sanciona una autoridad administrativa (multas, clausuras). <b>Delito</b>: conducta tipificada en un código penal, sancionada por un juez con prisión o multa. La prevención (capacitación, MFA, bajas de acceso a tiempo) es la mejor defensa.' },
  4: { unidad: 'IV',  nombreDia: 'Jueves',
       ceo: 'Mañana viene la auditoría. Que todo se vea bonito. Lo que no se vea, no existe… ¿verdad?',
       resumen: 'Copyright reserva derechos; <b>copyleft</b> (GPL) obliga a que los derivados sigan libres; las licencias permisivas (MIT) no. Licenciar no es ceder. En comercio electrónico la información debe ser veraz y completa (LFPC arts. 32 y 76 bis). Investigar en línea exige consentimiento y minimizar el daño, y los algoritmos requieren rendición de cuentas.' }
};

/* Modelos de decisión ética (Unidad I) */
const MODELOS = {
  utilitarismo: { nombre: 'Utilitarismo', lema: 'Consecuencias', desc: 'Elige la acción que produce el mayor bienestar y el menor daño para el mayor número de personas.' },
  deontologia:  { nombre: 'Deontología',  lema: 'Deber y norma',  desc: 'Hay deberes que se cumplen siempre, sin importar el resultado: respetar la dignidad, decir la verdad, cumplir la ley.' },
  virtudes:     { nombre: 'Ética de virtudes', lema: 'Carácter y valores', desc: 'Pregunta qué haría una persona íntegra: honesta, justa, prudente, responsable y empática.' }
};

/* Categorías para los casos de clasificación */
const CATEGORIAS = {
  etica:          { nombre: 'Falta ética',               desc: 'Viola valores o principios profesionales.' },
  administrativa: { nombre: 'Infracción administrativa', desc: 'Viola una ley; la sanciona una autoridad administrativa.' },
  delito:         { nombre: 'Delito',                    desc: 'Conducta tipificada en un código penal.' },
  ninguna:        { nombre: 'Nada irregular (aprobar)',  desc: 'La conducta es correcta y se aprueba.' }
};

/* Rangos progresivos del jugador según aciertos acumulados */
const RANGOS = [
  { min: 0,  titulo: 'Becario de Cumplimiento', ico: '📋' },
  { min: 3,  titulo: 'Analista Júnior',         ico: '🔍' },
  { min: 7,  titulo: 'Oficial de Cumplimiento', ico: '🛡️' },
  { min: 12, titulo: 'Guardián Legal',          ico: '⚖️' },
  { min: 17, titulo: 'Director Ético',          ico: '🏆' }
];

/* Logros desbloqueables durante la partida */
const LOGROS = {
  ojo_aguila:       { id: 'ojo_aguila',       titulo: 'Ojo de Águila',       desc: 'Detectaste todos los errores sin fallos en una auditoría de documento.', ico: '🦅' },
  escudo_ceo:       { id: 'escudo_ceo',       titulo: 'Escudo ante el CEO',  desc: 'Frenaste al Lic. Ramos en TalentIA (1.3) y en software pirata (3.3).',   ico: '🛡️' },
  filosofo:         { id: 'filosofo',         titulo: 'Criterio Filosófico', desc: 'Resolviste correctamente al menos 3 casos grises.',                       ico: '🦉' },
  cazador_phishing: { id: 'cazador_phishing', titulo: 'Cazador de Delitos',  desc: 'Clasificaste bien phishing (3.1) y violencia digital (3.4).',              ico: '🕵️' },
  racha_5:          { id: 'racha_5',          titulo: 'Racha Imparable',     desc: 'Alcanzaste una racha de 5 decisiones correctas seguidas.',                ico: '🔥' },
  dia_perfecto:     { id: 'dia_perfecto',     titulo: 'Jornada Perfecta',    desc: 'Completaste un día entero sin cometer un solo error.',                    ico: '✨' },
  auditoria_5:      { id: 'auditoria_5',      titulo: 'Expediente Blindado', desc: 'Acertaste 5/5 fundamentos frente a la Mtra. Salas.',                      ico: '🏆' }
};

/* Contenedor global de casos (cada archivo dia*.js agrega los suyos) */
const CASOS = [];

/* Atajo para escribir efectos: E(reputación, cumplimiento, ética) */
const E = (r, c, e) => ({ reputacion: r, cumplimiento: c, etica: e });
