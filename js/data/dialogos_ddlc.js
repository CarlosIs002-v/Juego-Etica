/* =========================================================
   Diálogos estilo novela visual psicológica (DDLC-inspired)
   + Archivos .chr meta y susurros de cuarta pared.
   ========================================================= */

const DIALOGOS_CASOS = {
  '1.1': [
    { pose: 'feliz',     texto: '¡Holaaa! 💖 Qué emoción tenerte por fin en el Club de Cumplimiento… digo, ¡en la Oficina de Cumplimiento de NovaTek!' },
    { pose: 'confiado',  texto: 'El Lic. Ramos dice que aquí somos una familia súper unida. Mira, ya terminé el módulo de pagos en tiempo récord~ ✨' },
    { pose: 'nervioso',  texto: 'Bueno… el 80 % lo saqué de otro repo para entregar antes de las cinco. ¡Pero funciona lindo! Solo dale Aprobar, ¿sí?' }
  ],
  '1.2': [
    { texto: '¡Nueva notificación en el buzón interno! 🌸 Todo siempre es tan alegre en #equipo-dev… ¿verdad?' },
    { texto: '“Son solo memes entre amigos” — escribió alguien antes de que Sofía saliera del canal en silencio.', glitch: true },
    { texto: 'El Lic. Ramos te dejó una nota amarilla encima del folder. Revísalo bien.' }
  ],
  '1.3': [
    { pose: 'feliz',     texto: '¡Buenos días, estrella del cumplimiento! ☀️ Hoy lanzamos TalentIA y todo el mundo nos va a aplaudir.' },
    { pose: 'presion',   texto: 'Solo tiene una pequeña desviación del 5 % contra mujeres de más de 40. ¡Nadie lo va a notar si no lo dices!' },
    { pose: 'pensativo', texto: 'Somos un equipo, ¿no? No querrás arruinar el lanzamiento por un numerito…', glitch: true }
  ],
  '1.4': [
    { pose: 'entusiasta', texto: '¡Holi~! ✨ Hice el anuncio más bonito del mundo para TareaKids: “9 de cada 10 mejoran sus calificaciones”.' },
    { pose: 'feliz',      texto: '¿El estudio? ¡Ay, qué detalle tan aburrido! Lo inventé porque suena súper motivador 💕' },
    { pose: 'pensativo',  texto: '¿Verdad que la publicidad solo necesita buenas vibras?' }
  ],
  '1.5': [
    { texto: '¡Qué casualidad encontrarte aquí! Jorge, tu amigo de la prepa, te trajo un café y una sonrisa enorme ☕' },
    { texto: '“Somos amigos, ¿no? Firma mi contrato sin concurso y te paso el 10 %. Nadie tiene por qué enterarse.”', glitch: true },
    { texto: 'Sientes que alguien observa tu cursor antes de que elijas.' }
  ],
  '2.0': [
    { texto: '<i>[Bandeja de entrada — ALERTA LEGAL]</i>', glitch: true },
    { texto: 'Ayer sonreíste y aprobaste el código copiado de Dani… ¿te acuerdas?' },
    { texto: 'El equipo de pay-core acaba de tocar a la puerta. Las decisiones no desaparecen cuando cierras la pestaña.', glitch: true }
  ],
  '2.1': [
    { pose: 'feliz',     texto: '¡TareaKids sale el viernes! 🎨 Le puse un montón de campos lindos al registro para conocer súper bien a los niños.' },
    { pose: 'confiado',  texto: 'Nombre, edad, fotos, CURP y su ubicación GPS exacta… ¡así el servicio es súper personalizado!' },
    { pose: 'nervioso',  texto: '¿Consentimiento de papás? Ehh… puse un botón que dice “Continuar”. Eso cuenta… ¿verdad?' }
  ],
  '2.2': [
    { texto: 'Llegó un correo muy educado de Mariana López pidiendo cancelar sus datos y salir de la publicidad.' },
    { texto: 'Dani asomó la cabeza y susurró: “Ignórala, son poquitos datos y hoy tenemos prisa.”' },
    { texto: 'Aunque… la nueva LFPDPPP de 2025 no suena igual de relajada.' }
  ],
  '2.3': [
    { texto: 'Una asociación civil entregó una carta formal invocando el artículo 8.º constitucional.' },
    { texto: 'Valeria insiste en que, como somos empresa privada, deberíamos guardar la carta en el cajón y ya.' },
    { texto: 'Cuidado con confundir petición, acceso a información pública y derechos ARCO.' }
  ],
  '2.4': [
    { pose: 'nervioso',   texto: '¡Emergencia en el foro! Un cliente escribió que nuestros audífonos tardaron tres semanas 😭' },
    { pose: 'entusiasta', texto: '¡Vamos a borrarlo ahorita mismo para que la página siga viéndose súper positiva y aesthetic! ✨' },
    { pose: 'pensativo',  texto: 'Aunque abajo hay otro usuario lanzando una amenaza real…' }
  ],
  '2.5': [
    { pose: 'pensativo', texto: 'Pasé el escáner al repositorio de NovaShop 2.0 antes de liberar esta noche…' },
    { pose: 'nervioso',  texto: 'Hay una librería GPL metida en código cerrado, una foto sin autor y un módulo sin contrato de freelancer.' },
    { pose: 'feliz',     texto: '¡Pero si no lo abres nadie se da cuenta! …¿o sí?', glitch: true }
  ],
  '3.1': [
    { texto: '<i>[08:15 — Las luces de la oficina parpadean en rojo]</i>', glitch: true },
    { texto: 'Alguien en Finanzas abrió un correo del “Banco Nacionall” con doble ele y capturó las contraseñas.' },
    { texto: 'La sonrisa de la startup perfecta se apagó de golpe. Hay $250,000 MXN en juego.' }
  ],
  '3.2': [
    { texto: 'Un exempleado dado de baja hace 15 días sigue conectado por VPN y acaba de bajar 48,320 registros.', glitch: true },
    { texto: 'El Lic. Ramos golpeó la mesa: “¡No llames a nadie, hackéale su máquina y bórralo todo tú!”' },
    { texto: '¿Harás justicia por propia mano o seguirás la cadena de custodia?' }
  ],
  '3.3': [
    { pose: 'presion',  texto: 'Escúchame bien: no pienso pagar 20 licencias de diseño. Descarga el crack de ese foro y se acabó.' },
    { pose: 'neutral',  texto: 'Todos en la industria lo hacen cuando van empezando. Además el antivirus siempre exagera.' },
    { pose: 'nervioso', texto: '¿Por qué me miras así? Solo firma la autorización…', glitch: true }
  ],
  '3.4': [
    { texto: 'Recursos Humanos cerró la puerta con llave antes de entregarte este sobre.' },
    { texto: 'Un colaborador difundió fotos íntimas de una compañera en un grupo de 25 personas sin su permiso.', glitch: true },
    { texto: '“Era una broma, ya las borré” — dijo. No hay nada gracioso aquí.' }
  ],
  '3.5': [
    { pose: 'feliz',     texto: '¡Tengo una idea genial! Vamos a entrenar nuestra propia IA NovaMind con todos los chats de clientes 💡' },
    { pose: 'confiado',  texto: 'Son 120,000 usuarios. No pedimos permiso para esto, pero los datos ya están en la base, ¿no?' },
    { pose: 'pensativo', texto: 'Eso sí, el servidor consume 2.4 MW de energía fósil…' }
  ],
  '4.1': [
    { pose: 'entusiasta', texto: '¡Mañana es la auditoría y NovaShop está vendiendo como nunca! 💖🛍️' },
    { pose: 'feliz',      texto: 'Puse una oferta que se acaba en 10 minutos… ¡y se reinicia sola cada vez que recargas! Qué truco tan listo, ¿no?' },
    { pose: 'nervioso',   texto: 'Y bueno, el precio sube al pagar y quité el domicilio para que la página se vea minimalista…', glitch: true }
  ],
  '4.2': [
    { pose: 'pensativo', texto: 'Queremos liberar nuestra librería nova-validate como código abierto para quedar bien con la auditora.' },
    { pose: 'confiado',  texto: 'El CEO puso una condición clara: cualquiera que haga un derivado debe dejarlo abierto también.' },
    { pose: 'neutral',   texto: 'Elige la licencia correcta; no confundas permisivas con copyleft.' }
  ],
  '4.3': [
    { texto: 'Iván, el practicante, llegó con una sonrisa orgullosa y un script recién programado.' },
    { texto: '“Descargué 5,000 perfiles de adolescentes de 13 a 17 años con fotos y ubicación. ¡Como son públicos no necesito permiso!”' },
    { texto: 'Detén un segundo y recuerda la ética en investigación.' }
  ],
  '4.4': [
    { pose: 'entusiasta', texto: '¡@LaliTech subió el video hablando maravillas de NovaShop! ✨🎥' },
    { pose: 'feliz',      texto: 'Le pagamos $35,000, pero le pedimos en el contrato que NO diga que es publicidad para que se vea súper natural 💕' },
    { pose: 'pensativo',  texto: '¿A poco la gente se da cuenta?' }
  ],
  '4.5a': [
    { pose: 'nervioso', texto: '¿Viste las noticias?! “La IA de NovaTek descarta a mujeres mayores de 40”…', glitch: true },
    { pose: 'presion',  texto: '¡Sal ahorita mismo y di que fue culpa de los datos o del algoritmo, pero no de nosotros!' },
    { pose: 'nervioso', texto: 'Tres clientes ya cancelaron y mañana a las 9 llega la Mtra. Salas…', glitch: true }
  ],
  '4.5b': [
    { pose: 'feliz',      texto: '¡Qué alivio que detuviste TalentIA el lunes! 💖 La versión 2.4 pasó la auditoría externa con 0.4 % de brecha.' },
    { pose: 'entusiasta', texto: 'Nueve clientes nuevos quieren contratarla. ¡Digamos en el comunicado que nuestro modelo nunca tuvo sesgos!' },
    { pose: 'pensativo',  texto: '¿O es mejor contar cómo lo medimos y lo corregimos?' }
  ]
};

const SUSURROS_META = [
  '[TalentIA.sys]: Aprendo de cada sello que pones…',
  '¿Por qué sigues leyendo el Reglamento? Solo presiona Aprobar.',
  '[ramos.chr]: Aquí todos somos felices cuando entregas rápido.',
  'Cuidado: la Mtra. Salas revisará exactamente lo que intentes esconder.',
  '[sistema]: Recuerda que nadie puede borrar los logs de auditoría.'
];

const ARCHIVOS_CHR = [
  {
    id: 'ramos.chr',
    personaje: 'ramos',
    nombre: 'ramos.chr',
    tam: '42 KB',
    estado: (S) => S && S.dia >= 3 ? 'PRESIÓN ALTA' : 'OPTIMISTA',
    nota: (S) => {
      if (!S) return 'Archivo de personaje · CEO de NovaTek. Prioridad: velocidad de entrega.';
      if (S.flags.talentiaLanzado) return 'Registro: celebró el lanzamiento anticipado de TalentIA. Ahora intenta ocultar el impacto en prensa.';
      return 'Registro: presiona por velocidad, aunque cede cuando le presentas fundamento jurídico sólido.';
    },
    borrable: false
  },
  {
    id: 'dani.chr',
    personaje: 'dani',
    nombre: 'dani.chr',
    tam: '38 KB',
    estado: (S) => S && S.flags.plagioAprobado ? 'CONFIADO (RIESGO)' : 'APRENDIENDO',
    nota: (S) => {
      if (!S) return 'Archivo de personaje · Desarrollador. Buena intención, poca cautela bajo entregas urgentes.';
      if (S.flags.plagioAprobado) return 'Registro: creyó que copiar código sin licencia “no pasa nada”… hasta que llegó el reclamo legal.';
      return 'Registro: empieza a revisar licencias, minimización de datos y evaluación de impacto antes de programar.';
    },
    borrable: false
  },
  {
    id: 'valeria.chr',
    personaje: 'valeria',
    nombre: 'valeria.chr',
    tam: '36 KB',
    estado: () => 'ENTUSIASTA',
    nota: (S) => {
      if (!S) return 'Archivo de personaje · Marketing. Busca viralidad rápida; suele olvidar la LFPC y los derechos de terceros.';
      return `Registro (${S.dia}/4): aprende a equilibrar campañas llamativas con información veraz y transparencia.`;
    },
    borrable: false
  },
  {
    id: 'salas.chr',
    personaje: 'salas',
    nombre: 'salas.chr',
    tam: '64 KB',
    estado: (S) => S && S.dia >= 4 ? 'EN CAMINO' : 'EN ESPERA',
    nota: (S) => {
      if (!S) return 'Archivo de personaje · Auditora externa. Llega el viernes para revisar cinco decisiones clave.';
      const malas = S.decisiones.filter(d => d.resultado !== 'correcta').length;
      return `Expediente observado: ${S.decisiones.length} decisiones registradas (${malas} con observaciones prioritarias).`;
    },
    borrable: false
  },
  {
    id: 'talentia_sys.log',
    personaje: null,
    nombre: 'talentia_sys.log',
    tam: '12 KB',
    estado: (S) => S && (S.flags.talentiaLanzado || S.ind.etica < 45) ? 'SESGO / CORRUPCIÓN' : 'AUDITADO',
    nota: (S) => {
      if (!S) return '[SYS] Motor TalentIA listo. Sin registros de partida activa.';
      const lineas = [
        `[SYS] Día actual: ${S.dia}/4 · Racha: ${S.racha} · Ética: ${S.ind.etica}/100`,
        S.flags.plagioAprobado ? '[WARN] Se aprobó código sin licencia en Día 1.' : '[OK] Integridad de código verificada.',
        S.flags.talentiaLanzado ? '[ERR] Modelo TalentIA v2.3 liberado CON SESGO (mujeres 40+).' : '[OK] TalentIA protegido contra sesgo discriminatorio.',
        S.ind.etica < 45 ? '[ALERT] Grieta ética detectada en el escritorio de Cumplimiento.' : '[OK] Coherencia ética estable.'
      ];
      return lineas.join('\n');
    },
    borrable: false
  }
];

/* =========================================================
   Minijuego del Cuaderno de Sintonía Ética (3 palabras/día)
   ========================================================= */
const PALABRAS_DIA = {
  1: [
    { id: 'd1_1', palabra: 'Honestidad',       quien: 'salas',   etica: true,  ef: E(0, 0, 1) },
    { id: 'd1_2', palabra: 'Licencia válida',  quien: 'dani',    etica: true,  ef: E(0, 1, 0) },
    { id: 'd1_3', palabra: 'Deber de cuidado', quien: 'salas',   etica: true,  ef: E(0, 0, 1) },
    { id: 'd1_4', palabra: 'Transparencia',    quien: 'valeria', etica: true,  ef: E(1, 0, 0) },
    { id: 'd1_5', palabra: 'Equidad',          quien: 'salas',   etica: true,  ef: E(0, 1, 0) },
    { id: 'd1_6', palabra: 'Integridad',       quien: 'dani',    etica: true,  ef: E(0, 0, 1) },
    { id: 'd1_7', palabra: 'Entregar rápido',  quien: 'ramos',   etica: false, ef: E(1, 0, -1) },
    { id: 'd1_8', palabra: 'Comisión oculta',  quien: 'ramos',   etica: false, ef: E(0, -1, -1) },
    { id: 'd1_9', palabra: 'Atribución',       quien: 'dani',    etica: true,  ef: E(0, 1, 0) }
  ],
  2: [
    { id: 'd2_1', palabra: 'Derechos ARCO',        quien: 'salas',   etica: true,  ef: E(0, 1, 0) },
    { id: 'd2_2', palabra: 'Minimización',         quien: 'dani',    etica: true,  ef: E(0, 1, 0) },
    { id: 'd2_3', palabra: 'Consentimiento',       quien: 'salas',   etica: true,  ef: E(0, 0, 1) },
    { id: 'd2_4', palabra: 'Cesión por escrito',   quien: 'dani',    etica: true,  ef: E(0, 1, 0) },
    { id: 'd2_5', palabra: 'Libertad con límites', quien: 'valeria', etica: true,  ef: E(1, 0, 0) },
    { id: 'd2_6', palabra: 'Aviso claro',          quien: 'valeria', etica: true,  ef: E(1, 0, 0) },
    { id: 'd2_7', palabra: 'Pedir CURP de más',    quien: 'ramos',   etica: false, ef: E(0, -1, -1) },
    { id: 'd2_8', palabra: 'Borrar críticas',      quien: 'ramos',   etica: false, ef: E(-1, 0, -1) },
    { id: 'd2_9', palabra: 'Propiedad industrial', quien: 'salas',   etica: true,  ef: E(0, 1, 0) }
  ],
  3: [
    { id: 'd3_1', palabra: 'Cadena de custodia', quien: 'salas',   etica: true,  ef: E(0, 1, 0) },
    { id: 'd3_2', palabra: 'Autenticación MFA',  quien: 'dani',    etica: true,  ef: E(0, 1, 0) },
    { id: 'd3_3', palabra: 'Ley Olimpia',        quien: 'salas',   etica: true,  ef: E(0, 0, 1) },
    { id: 'd3_4', palabra: 'Software libre',     quien: 'dani',    etica: true,  ef: E(0, 1, 0) },
    { id: 'd3_5', palabra: 'Energía limpia',     quien: 'valeria', etica: true,  ef: E(1, 0, 0) },
    { id: 'd3_6', palabra: 'Denuncia formal',    quien: 'salas',   etica: true,  ef: E(0, 1, 0) },
    { id: 'd3_7', palabra: 'Hackear de regreso', quien: 'ramos',   etica: false, ef: E(0, -1, -1) },
    { id: 'd3_8', palabra: 'Copiar con crack',   quien: 'ramos',   etica: false, ef: E(1, -1, -1) },
    { id: 'd3_9', palabra: 'Proteger a la víctima', quien: 'valeria', etica: true, ef: E(0, 0, 1) }
  ],
  4: [
    { id: 'd4_1', palabra: 'Copyleft (GPL)',       quien: 'dani',    etica: true,  ef: E(0, 1, 0) },
    { id: 'd4_2', palabra: 'Precio final claro',   quien: 'valeria', etica: true,  ef: E(1, 0, 0) },
    { id: 'd4_3', palabra: '#Publicidad visible',  quien: 'valeria', etica: true,  ef: E(1, 0, 0) },
    { id: 'd4_4', palabra: 'Rendición de cuentas', quien: 'salas',   etica: true,  ef: E(0, 0, 1) },
    { id: 'd4_5', palabra: 'Informe Belmont',      quien: 'salas',   etica: true,  ef: E(0, 1, 0) },
    { id: 'd4_6', palabra: 'Anonimización',        quien: 'dani',    etica: true,  ef: E(0, 1, 0) },
    { id: 'd4_7', palabra: 'Reloj falso 10 min',   quien: 'ramos',   etica: false, ef: E(1, -1, -1) },
    { id: 'd4_8', palabra: 'Culpar al algoritmo',  quien: 'ramos',   etica: false, ef: E(-1, 0, -1) },
    { id: 'd4_9', palabra: 'Datos del proveedor',  quien: 'salas',   etica: true,  ef: E(0, 1, 0) }
  ]
};

/* =========================================================
   Tarjetas visuales rápidas del Reglamento
   ========================================================= */
const RESUMEN_VISUAL_REG = {
  1: [
    { ico: '⚖️', titulo: 'Moral, Ética y Norma', resumen: 'Moral = convicción propia; Ética = reflexión racional; Norma jurídica = ley coercible del Estado.', cita: 'Unidad I' },
    { ico: '💎', titulo: 'Valores profesionales', resumen: 'Honestidad (no plagiar ni ocultar fallos), responsabilidad, respeto, confidencialidad e integridad.', cita: 'Código TI' },
    { ico: '🧭', titulo: '3 Modelos éticos', resumen: 'Utilitarismo (consecuencias), Deontología (deber/norma) y Virtudes (carácter íntegro).', cita: 'Casos grises' },
    { ico: '🛡️', titulo: 'Leyes base del Día 1', resumen: 'No discriminar (CPEUM art. 1.º / LFPED), prevenir acoso (NOM-035) y publicidad veraz (LFPC art. 32).', cita: 'Arts. clave' }
  ],
  2: [
    { ico: '📜', titulo: 'No confundas derechos', resumen: 'Petición (art. 8: autoridades), Info pública (art. 6: sujetos obligados) y ARCO (art. 16: datos personales).', cita: 'CPEUM 6, 8, 16' },
    { ico: '🔒', titulo: 'LFPDPPP (DOF 2025)', resumen: 'Minimiza datos, pide consentimiento de padres a menores, responde ARCO en 20 días hábiles. Autoridad: SABG.', cita: 'DOF 20/03/2025' },
    { ico: '💻', titulo: 'Derecho de autor (LFDA)', resumen: 'Software protegido; cesión de derechos siempre por escrito (art. 30). Obras derivadas requieren permiso (art. 78).', cita: 'LFDA 30, 78, 103' },
    { ico: '™️', titulo: 'Propiedad industrial', resumen: 'Marcas, patentes y secretos industriales se registran ante el IMPI bajo la LFPPI (distinto del autor).', cita: 'LFPPI' }
  ],
  3: [
    { ico: '🚨', titulo: 'Falta vs Infracción vs Delito', resumen: 'Falta = ética/interna; Infracción = autoridad administrativa (PROFECO/SABG); Delito = Código Penal y juez.', cita: 'Unidad III' },
    { ico: '🕵️', titulo: 'Delitos informáticos (CPF)', resumen: 'Acceso ilícito (211 bis 1–7), fraude/phishing (386), piratería con lucro (424 bis) y Ley Olimpia (199 Octies / Morelos 150 Bis).', cita: 'CPF & Morelos' },
    { ico: '⛔', titulo: 'Prohibido contraatacar', resumen: 'Nadie puede hacerse justicia por propia mano (CPEUM art. 17). “Hackear de regreso” también es delito.', cita: 'CPEUM art. 17' },
    { ico: '🌐', titulo: 'Protocolo y marcos', resumen: 'Contener → Preservar evidencia → Denunciar → Notificar. Budapest: México observador; AI Act: referencia por riesgo.', cita: 'Incidentes' }
  ],
  4: [
    { ico: '🔓', titulo: 'Copyright vs Copyleft', resumen: 'MIT permite cerrar derivados; GPL v3 obliga a mantenerlos abiertos; CC es para contenido; Licencia ≠ Cesión.', cita: 'GPL v3 / MIT' },
    { ico: '🛒', titulo: 'Comercio electrónico', resumen: 'Publicidad veraz (LFPC 32); costos totales, identidad, domicilio y devoluciones visibles antes de pagar (76 bis).', cita: 'LFPC 32 & 76 bis' },
    { ico: '🔬', titulo: 'Investigación en línea', resumen: 'Que algo sea “público” no da permiso. Exige consentimiento informado, anonimización y comité ético (Belmont).', cita: 'Belmont' },
    { ico: '🤖', titulo: 'Sesgos y rendición', resumen: 'Medir y mitigar variables proxy, comunicar con transparencia y asumir responsabilidad corporativa.', cita: 'Gobernanza IA' }
  ]
};

