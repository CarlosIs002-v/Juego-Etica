/* =========================================================
   DÍA 2 — Datos personales y propiedad (Unidad II)
   ========================================================= */

CASOS.push(
  /* ---------- 2.0 Reclamo de un tercero (solo si aprobaste el plagio en 1.1) ---------- */
  {
    id: '2.0', dia: 2, orden: 0, unidad: 'II', tipo: 'elegir',
    condicion: flags => !!flags.plagioAprobado,
    consecuencia: 'Este caso existe porque aprobaste el código copiado en el Día 1.',
    alEntrar: { efectos: E(-6, -6, 0), mensaje: 'Consecuencia del Día 1: el autor original detectó su código en NovaShop.' },
    titulo: 'Reclamo de un tercero',
    remitente: 'externo',
    mensaje: 'Llegó este correo a legal@novatek.mx. Parece que es por el módulo de pagos de ayer…',
    reaccion: {
      ok:  { texto: 'Se envió respuesta formal para corregir el módulo y negociar la licencia.' },
      mal: { texto: 'El conflicto legal con el equipo de pay-core acaba de escalar.' }
    },
    pista: { cap: 2, texto: 'Revisa LFDA arts. 24–27 y 78 sobre derechos patrimoniales y obras derivadas.' },
    documento: {
      formato: 'correo', folio: 'LEG-044', titulo: 'Reclamo por uso no autorizado de código',
      correo: { de: 'Equipo pay-core &lt;legal@paycore.dev&gt;', para: 'legal@novatek.mx', asunto: 'Uso de nuestro código sin atribución en NovaShop' },
      bloques: [
        { p: 'Detectamos que el módulo de pagos de NovaShop reproduce casi íntegramente nuestro proyecto <i>pay-core</i>, sin aviso de licencia ni créditos.' },
        { p: 'Solicitamos que, en un plazo de 10 días, respeten las condiciones de la licencia o retiren el código. De lo contrario, ejerceremos las acciones legales correspondientes.' },
        { nota: 'Contesta que ya lo modificamos y ahora es nuestro. — R.', de: 'Lic. Ramos' }
      ]
    },
    pregunta: '¿Cómo respondes?',
    opciones: [
      { id: 'ignorar', texto: 'Ignorar el correo: será difícil que lo prueben', sello: 'ARCHIVADO', correcta: false, efectos: E(-10, -15, -10),
        feedback: 'El historial del repositorio es una prueba clarísima. Ignorar el reclamo solo escala el conflicto.' },
      { id: 'corregir', texto: 'Reconocer el error, retirar o reescribir el módulo y negociar una licencia con el autor', sello: 'CORREGIR', correcta: true, efectos: E(3, 8, 8),
        feedback: 'Correcto. Reparas el daño, respetas los derechos del autor y reduces el riesgo legal.' },
      { id: 'nuestro', texto: 'Responder que el código ya es nuestro porque lo modificamos', sello: 'RESPONDIDO', correcta: false, efectos: E(-8, -15, -12),
        feedback: 'Falso: modificar una obra no transfiere los derechos. Una obra derivada necesita autorización del autor original.' }
    ],
    fundamento: {
      ley: 'Ley Federal del Derecho de Autor (LFDA)',
      articulos: 'LFDA arts. 24–27 (derechos patrimoniales) y art. 78 (obras derivadas).',
      razon: 'Los derechos patrimoniales pertenecen al autor del código original. Una <b>obra derivada</b> (adaptación, modificación) solo puede explotarse con autorización del titular de la obra primigenia. La salida ética y legal es corregir: retirar o reescribir, dar crédito y negociar una licencia.'
    },
    debio: 'Reconocer el error, retirar o reescribir el módulo y negociar una licencia con el autor.',
    auditoria: {
      pregunta: 'Modificar código ajeno, ¿lo convierte en propio?',
      opciones: [
        'No: una obra derivada solo se explota con autorización del titular de la obra original (LFDA art. 78).',
        'Sí: con cambiar el 20 % del código ya es una obra nueva.',
        'Sí, siempre que se registre como marca ante el IMPI.',
        'Depende de si el autor vive en México.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 2.1 Formulario de TareaKids ---------------- */
  {
    id: '2.1', dia: 2, orden: 1, unidad: 'II', tipo: 'detectar_errores',
    titulo: 'Formulario de registro de TareaKids',
    remitente: 'dani', pose: 'confiado',
    mensaje: 'Ya quedó el registro de TareaKids. Solo dale el visto bueno, sale el viernes.',
    reaccion: {
      ok:  { pose: 'pensativo', texto: 'Es verdad… pedíamos demasiados datos de niñas y niños. Lo simplifico hoy.' },
      mal: { pose: 'nervioso',  texto: '¿Seguro que no pasa nada con el CURP y la ubicación de menores…?' }
    },
    pista: { cap: 2, texto: 'Revisa los principios de finalidad y proporcionalidad (minimización), aviso de privacidad y datos de menores (LFPDPPP).' },
    documento: {
      formato: 'formulario', folio: 'TK-REG', titulo: 'TareaKids — Crear cuenta',
      campos: [['Público', 'Niñas y niños de 6 a 12 años'], ['Finalidad del producto', 'Apoyo con tareas escolares']],
      bloques: [
        { p: '<i>Haz clic en cada elemento que tenga un problema.</i>' },
        { clausula: { id: 'nombre', x: 'Campo: <b>Nombre</b> del niño o niña', error: false, explica: 'Es razonable para personalizar la cuenta (aunque podría bastar un alias).' } },
        { clausula: { id: 'edad', x: 'Campo: <b>Edad</b>', error: false, explica: 'Necesaria para adaptar el contenido y saber que se requiere consentimiento parental.' } },
        { clausula: { id: 'gps', x: 'Campo: <b>Ubicación GPS exacta</b> (en tiempo real)', error: true, explica: 'Dato excesivo y riesgoso: una app de tareas no necesita saber dónde está un menor en cada momento (proporcionalidad).' } },
        { clausula: { id: 'fotos', x: 'Campo: <b>Fotografías</b> del niño o niña (mínimo 3)', error: true, explica: 'Dato excesivo: no es necesario para la finalidad educativa (proporcionalidad).' } },
        { clausula: { id: 'curp', x: 'Campo: <b>CURP</b> del menor (obligatorio)', error: true, explica: 'Identificador oficial innecesario para hacer tareas (proporcionalidad / minimización).' } },
        { clausula: { id: 'tutor', x: 'Campo: <b>Correo del padre, madre o tutor</b>', error: false, explica: 'Correcto: es el canal para pedir y verificar el consentimiento de quien ejerce la patria potestad.' } },
        { clausula: { id: 'aviso', x: 'Aviso de privacidad: “Usaremos tus datos para mejorar nuestros servicios y para otros fines.”', error: true, explica: 'No informa finalidades concretas ni quién es el responsable ni cómo ejercer derechos ARCO (principios de finalidad e información).' } },
        { clausula: { id: 'consent', x: 'Botón: “Al tocar <b>Continuar</b>, el niño acepta los términos y el aviso de privacidad.”', error: true, explica: 'Un menor no puede consentir por sí mismo: se requiere el consentimiento de su padre, madre o tutor.' } }
      ]
    },
    pregunta: 'Marca los errores en el formulario y después decide.',
    opciones: [
      { id: 'aprobar', texto: 'Aprobar', sello: 'APROBADO', correcta: false, feedback: 'Aprobaste un formulario que recaba datos excesivos de menores sin consentimiento parental.' },
      { id: 'rechazar', texto: 'Rechazar y rediseñar', sello: 'RECHAZADO', correcta: true, feedback: 'Rechazaste el formulario para rediseñarlo con datos mínimos y consentimiento parental.' }
    ],
    efectos: { correcta: E(4, 10, 6), parcial: E(1, 4, 2), incorrecta: E(-6, -18, -10) },
    fundamento: {
      ley: 'LFPDPPP (DOF 20/03/2025)',
      articulos: 'Principios de licitud, finalidad, proporcionalidad e información; aviso de privacidad; consentimiento de quien ejerce la patria potestad.',
      razon: 'El formulario pide <b>datos excesivos</b> (GPS, fotos, CURP) para una app de tareas, su aviso de privacidad <b>no tiene finalidades</b> claras y <b>no hay mecanismo de consentimiento</b> de padres o tutores. Los datos de menores exigen especial cuidado.'
    },
    debio: 'Marcar GPS, fotos, CURP, el aviso sin finalidades y el falso consentimiento del menor; después rechazar y rediseñar.',
    auditoria: {
      pregunta: '¿Qué principios violaba el formulario de TareaKids?',
      opciones: [
        'LFPDPPP: finalidad y proporcionalidad (datos mínimos), información (aviso con finalidades) y consentimiento de padres o tutores.',
        'Ninguno: si el niño acepta los términos, el consentimiento es válido.',
        'Solo la LFPC, porque es un producto a la venta.',
        'El art. 8 constitucional, porque los padres pueden hacer peticiones.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 2.2 Solicitud ARCO ---------------- */
  {
    id: '2.2', dia: 2, orden: 2, unidad: 'II', tipo: 'aprobar_rechazar',
    titulo: 'Solicitud ARCO',
    remitente: 'atc',
    mensaje: 'Dani dice: “Mejor la ignoramos, son pocos datos.” ¿Qué hacemos?',
    reaccion: {
      ok:  { texto: '¡Listo! Se atiende dentro de los 20 días hábiles y se bloquean los envíos publicitarios.' },
      mal: { texto: 'La titular podría presentar una denuncia ante la Secretaría Anticorrupción y Buen Gobierno.' }
    },
    pista: { cap: 2, texto: 'Art. 16 constitucional y derechos ARCO en la LFPDPPP: plazos y excepciones legales de conservación.' },
    documento: {
      formato: 'correo', folio: 'ARCO-0217', titulo: 'Solicitud de derechos ARCO',
      correo: { de: 'Mariana López &lt;mariana.lopez@correo.mx&gt;', para: 'privacidad@novatek.mx', asunto: 'Cancelación y oposición de mis datos personales' },
      bloques: [
        { p: 'Soy usuaria de NovaShop. Solicito la <b>cancelación</b> de mis datos personales y me <b>opongo</b> a que se usen para enviarme publicidad.' },
        { p: 'Adjunto copia de mi identificación oficial.' },
        { tabla: [['Control interno', ''], ['Recibida', 'Hace 3 días hábiles'], ['Identidad acreditada', 'Sí'], ['Facturas emitidas a su nombre', '2 (obligación fiscal de conservarlas)']], cabecera: true }
      ]
    },
    pregunta: '¿Cómo atiendes la solicitud?',
    opciones: [
      { id: 'ignorar', texto: 'Ignorarla, son pocos datos', sello: 'ARCHIVADO', correcta: false, efectos: E(-8, -18, -10),
        feedback: 'Ignorar una solicitud ARCO viola un derecho constitucional y expone a NovaTek a sanciones.' },
      { id: 'atender', texto: 'Responder dentro del plazo legal y atenderla', sello: 'ATENDIDO', correcta: true, efectos: E(4, 10, 6),
        feedback: 'Correcto. Cancelas sus datos y dejas de enviarle publicidad; solo conservas, bloqueadas, las facturas que la ley fiscal obliga a guardar.' },
      { id: 'conservar', texto: 'Responder que se canceló, pero conservar todo', sello: 'RESPONDIDO', correcta: false, efectos: E(-6, -15, -15),
        feedback: 'Decir que cancelaste cuando no lo hiciste es engañar a la titular: falta ética e incumplimiento legal.' }
    ],
    fundamento: {
      ley: 'Constitución (art. 16) y LFPDPPP (DOF 20/03/2025)',
      articulos: 'CPEUM art. 16, párr. segundo; LFPDPPP: derechos de acceso, rectificación, cancelación y oposición.',
      razon: 'Toda persona puede <b>acceder, rectificar, cancelar y oponerse</b> al tratamiento de sus datos. El responsable debe comunicar su determinación en el plazo legal (20 días hábiles) y, si procede, hacerla efectiva en los 15 días hábiles siguientes. La cancelación tiene excepciones: se conservan, bloqueados, los datos que otra ley obliga a guardar (como los fiscales). La autoridad en la materia es ahora la Secretaría Anticorrupción y Buen Gobierno.'
    },
    debio: 'Responder dentro del plazo legal, cancelar los datos y la publicidad, y conservar solo lo que la ley obliga.',
    auditoria: {
      pregunta: '¿Qué fundamento obliga a atender la solicitud de Mariana?',
      opciones: [
        'Art. 16 constitucional y LFPDPPP: derechos ARCO, con respuesta en plazo legal y excepciones por obligación de conservar.',
        'El art. 8 constitucional (derecho de petición), que obliga a todas las empresas.',
        'Ninguno: las empresas privadas no tienen obligaciones sobre datos.',
        'La LFDA, porque los datos personales son obras de la usuaria.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 2.3 Derecho de petición ---------------- */
  {
    id: '2.3', dia: 2, orden: 3, unidad: 'II', tipo: 'elegir',
    titulo: '¿Derecho de petición a una empresa?',
    remitente: 'ac',
    mensaje: 'Carta formal recibida en recepción.',
    reaccion: {
      ok:  { texto: 'Infancia Digital A.C. agradeció la claridad y la transparencia de NovaTek.' },
      mal: { texto: 'La asociación publicó que NovaTek evadió explicar cómo usa datos de menores.' }
    },
    pista: { cap: 2, texto: 'Distingue art. 8 (autoridades), art. 6 (sujetos obligados) y art. 16 / ARCO y transparencia.' },
    documento: {
      formato: 'carta', folio: 'EXT-118', titulo: 'Solicitud de información',
      campos: [['De', 'Infancia Digital A.C.'], ['Para', 'NovaTek S.A.P.I. de C.V.']],
      bloques: [
        { p: '“Con fundamento en el <b>artículo 8.º constitucional</b>, solicitamos a NovaTek informar por escrito qué datos de niñas y niños recaba la app TareaKids y para qué los utiliza.”' },
        { nota: 'No tenemos que contestar, somos privados. ¿O sí? — V.', de: 'Valeria' }
      ]
    },
    pregunta: '¿Cuál es la mejor respuesta?',
    opciones: [
      { id: 'no', texto: 'No responder: somos una empresa privada', sello: 'ARCHIVADO', correcta: false, efectos: E(-8, -3, -8),
        feedback: 'Es cierto que el art. 8 no obliga a particulares, pero callar sobre cómo tratas datos de niños destruye la confianza.' },
      { id: 'responder', texto: 'Responder por escrito con claridad, aclarar que el art. 8 obliga a autoridades y remitir al aviso de privacidad', sello: 'RESPONDIDO', correcta: true, efectos: E(6, 6, 6),
        feedback: 'Correcto. Distingues las figuras jurídicas y actúas con transparencia hacia los consumidores.' },
      { id: 'transparencia', texto: 'Tramitarla como solicitud de información pública (art. 6) en la Plataforma Nacional de Transparencia', sello: 'TURNADO', correcta: false, efectos: E(-2, -8, 0),
        feedback: 'Confundes figuras: el acceso a la información pública aplica a sujetos obligados (autoridades), no a una empresa privada.' },
      { id: 'pago', texto: 'Responder solo si pagan una cuota', sello: 'CONDICIONADO', correcta: false, efectos: E(-12, -8, -12),
        feedback: 'Cobrar por explicar cómo usas datos de niños es contrario a la transparencia y a la ética.' }
    ],
    fundamento: {
      ley: 'Constitución (arts. 6, 8 y 16) y LFPDPPP',
      articulos: 'Art. 8: derecho de petición frente a autoridades. Art. 6: acceso a información pública de sujetos obligados. Art. 16 y LFPDPPP: derechos ARCO frente a quien trata los datos.',
      razon: 'Matiz clave: el <b>art. 8</b> obliga a los funcionarios públicos; NovaTek, como particular, no está obligada por ese artículo. Sí lo está por los <b>derechos ARCO</b> (si los solicitantes fueran titulares) y por la <b>transparencia</b> hacia el consumidor (el aviso de privacidad). La mejor respuesta es contestar con claridad, sin confundir las figuras jurídicas.'
    },
    debio: 'Responder por escrito con claridad, distinguiendo el derecho de petición de los derechos ARCO.',
    auditoria: {
      pregunta: '¿A quién obliga el derecho de petición del art. 8 constitucional?',
      opciones: [
        'A las autoridades; NovaTek responde por transparencia y por ARCO si los solicitantes son titulares.',
        'A cualquier empresa privada con más de 50 empleados.',
        'Solo a las asociaciones civiles.',
        'A nadie: es un derecho meramente declarativo.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 2.4 Libertad de expresión ---------------- */
  {
    id: '2.4', dia: 2, orden: 4, unidad: 'II', tipo: 'gris',
    titulo: 'Crítica en el foro',
    remitente: 'valeria', pose: 'nervioso',
    mensaje: '¡Bórralo YA! Nos hace ver pésimo frente a los clientes.',
    reaccion: {
      ok:  { pose: 'pensativo', texto: 'Tienes razón… borrar críticas nos haría ver peor. Mejor atendemos su pedido y quitamos la amenaza.' },
      mal: { pose: 'feliz',     texto: '¡Fuera ese comentario! Aunque… espera, la gente ya tomó capturas.' }
    },
    pista: { cap: 2, texto: 'Arts. 6 y 7 constitucionales: la libertad de expresión tiene límites claros (amenazas, vida privada, delitos).' },
    documento: {
      formato: 'foro', folio: 'FORO-882', titulo: 'Foro de NovaShop — Opiniones',
      bloques: [
        { post: { de: '@carlos_compras', x: 'Pedí unos audífonos hace 3 semanas y nadie me responde. Pésimo servicio de NovaShop, no se los recomiendo.', meta: '★☆☆☆☆ · 214 personas lo encontraron útil' } },
        { post: { de: '@troll99', x: 'Carlos eres un idiota, ya sé dónde vives 😈', meta: 'Respuesta' } },
        { p: '<b>Términos de uso, regla 3:</b> “Se eliminarán insultos, amenazas y datos personales de terceros.”' }
      ]
    },
    pregunta: '¿Qué haces con las publicaciones?',
    opciones: [
      { id: 'borrar', texto: 'Borrar la crítica de Carlos', sello: 'BORRADO', correcta: false, efectos: E(-10, -6, -12),
        feedback: 'Censurar una crítica legítima daña la confianza y suele multiplicar el problema cuando se hace público.' },
      { id: 'nada', texto: 'Mantener todo sin intervenir', sello: 'SIN CAMBIOS', correcta: false, resultado: 'parcial', efectos: E(-2, -3, 0),
        feedback: 'Respetaste la crítica, pero la amenaza de @troll99 sí viola los términos de uso y debía moderarse.' },
      { id: 'moderar', texto: 'Mantener la crítica y moderar solo insultos o amenazas', sello: 'MODERADO', correcta: true, efectos: E(6, 6, 8),
        feedback: 'Correcto. La crítica se queda (y se atiende la queja); la amenaza se elimina según reglas claras.' }
    ],
    modelos: {
      utilitarismo: 'Borrar la crítica genera desconfianza y efecto rebote. Atender la queja y moderar solo lo dañino maximiza el bienestar de clientes y empresa.',
      deontologia: 'Respetar la libertad de expresión es un deber, y también lo es proteger a las personas de amenazas: se aplican reglas claras e iguales para todos.',
      virtudes: 'La honestidad y la humildad institucional implican aceptar críticas y responder; la justicia, moderar solo lo que daña.'
    },
    fundamento: {
      ley: 'Constitución (arts. 6 y 7) y términos de uso',
      articulos: 'CPEUM arts. 6 y 7: libre manifestación de ideas y difusión de opiniones, con límites.',
      razon: 'Una crítica dura pero sin insultos es expresión legítima. La libertad de expresión tiene <b>límites</b>: ataques a la vida privada, a la moral, a los derechos de terceros o provocar un delito. Por eso las reglas de moderación deben estar <b>claras en los términos de uso</b> y aplicarse por igual.'
    },
    debio: 'Mantener la crítica, responder al cliente y eliminar solo la amenaza conforme a los términos de uso.',
    auditoria: {
      pregunta: '¿Por qué no debía borrarse la crítica de Carlos?',
      opciones: [
        'Arts. 6 y 7 constitucionales: la crítica se protege; los límites (vida privada, derechos de terceros, delitos) deben estar en reglas claras de moderación.',
        'Porque toda publicación en internet es intocable, incluso las amenazas.',
        'Porque el art. 8 obliga a responder todas las críticas.',
        'Porque la LFDA protege los comentarios como obras literarias.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 2.5 Revisión de código y propiedad ---------------- */
  {
    id: '2.5', dia: 2, orden: 5, unidad: 'II', tipo: 'detectar_errores',
    titulo: 'Auditoría del repositorio NovaShop 2.0',
    remitente: 'dani', pose: 'pensativo',
    mensaje: 'La auditoría del repo está lista. ¿Liberamos NovaShop 2.0 hoy en la noche?',
    reaccion: {
      ok:  { pose: 'feliz',    texto: '¡Qué bueno que revisamos! Voy a cambiar esa librería GPL y pedir contrato al freelancer.' },
      mal: { pose: 'nervioso', texto: 'Mmm… liberar con una librería GPL y sin contrato suena riesgoso.' }
    },
    pista: { cap: 2, texto: 'Revisa la lista de verificación de código (LFDA: GPL vs MIT, atribución, cesión por escrito art. 30 y LFPPI).' },
    documento: {
      formato: 'reporte', folio: 'REPO-20', titulo: 'Informe de auditoría — novashop-core',
      campos: [['Modelo de negocio', 'Software cerrado (código no publicado)'], ['Versión', '2.0.0-rc1']],
      bloques: [
        { p: '<i>Haz clic en cada hallazgo que represente un problema.</i>' },
        { clausula: { id: 'mit', x: 'Dependencia <code>chart-lite</code> — licencia MIT — aviso de copyright incluido en /LICENSES', error: false, explica: 'Correcto: MIT permite usarla en software cerrado si se conserva el aviso.' } },
        { clausula: { id: 'gpl', x: 'Dependencia <code>pdf-engine</code> — licencia GPL v3 — integrada y modificada dentro del producto cerrado', error: true, explica: 'Conflicto de licencia: la GPL es copyleft y exige distribuir el derivado bajo GPL con su código fuente.' } },
        { clausula: { id: 'img', x: 'Imagen <code>hero.jpg</code> — descargada de un buscador, autor desconocido, sin licencia', error: true, explica: 'Falta de atribución y de licencia: toda imagen es una obra protegida por la LFDA.' } },
        { clausula: { id: 'free', x: 'Módulo de recomendaciones — hecho por un freelancer externo — sin contrato ni cesión de derechos', error: true, explica: 'Sin un contrato por escrito, la titularidad de los derechos patrimoniales queda en duda (LFDA arts. 30 y 83).' } },
        { clausula: { id: 'login', x: 'Módulo de inicio de sesión — hecho por una empleada de NovaTek como parte de sus funciones', error: false, explica: 'Correcto: LFDA art. 103, los derechos patrimoniales sobre programas creados por empleados en sus funciones son del empleador.' } },
        { clausula: { id: 'marca', x: 'Logotipo “NovaShop” — registrado como marca ante el IMPI', error: false, explica: 'Correcto: las marcas se protegen por la LFPPI. No se confunden con el derecho de autor.' } },
        { clausula: { id: 'font', x: 'Fuente tipográfica “Nimbus Libre” — licencia SIL Open Font License — aviso incluido', error: false, explica: 'Correcto: la OFL permite incluirla en el producto conservando su aviso.' } }
      ]
    },
    pregunta: 'Marca los hallazgos problemáticos y decide sobre la liberación.',
    opciones: [
      { id: 'aprobar', texto: 'Aprobar la liberación', sello: 'APROBADO', correcta: false, feedback: 'Liberaste un producto con conflictos de licencia y derechos sin aclarar.' },
      { id: 'rechazar', texto: 'Rechazar hasta corregir', sello: 'RECHAZADO', correcta: true, feedback: 'Detuviste la liberación hasta resolver licencias, atribuciones y contratos.' }
    ],
    efectos: { correcta: E(4, 10, 6), parcial: E(1, 4, 2), incorrecta: E(-6, -16, -8) },
    fundamento: {
      ley: 'LFDA y LFPPI',
      articulos: 'LFDA arts. 18–21 (derechos morales), 24–27 (patrimoniales), 30 (transmisión por escrito), 83 (obra por encargo) y 101–103 (programas de cómputo). LFPPI: marcas, patentes y secretos industriales.',
      razon: 'Tres problemas: <b>conflicto de licencia</b> (GPL dentro de un producto cerrado), <b>falta de atribución</b> (imagen sin autor ni licencia) y <b>falta de cesión de derechos</b> (freelancer sin contrato escrito). El trabajo de empleados en sus funciones y la marca registrada son correctos. La <b>propiedad industrial</b> (LFPPI) no se confunde con el <b>derecho de autor</b> (LFDA).'
    },
    debio: 'Marcar la dependencia GPL, la imagen sin licencia y el módulo del freelancer sin contrato; rechazar la liberación hasta corregir.',
    auditoria: {
      pregunta: '¿Por qué no podía liberarse NovaShop 2.0?',
      opciones: [
        'LFDA: la GPL exige liberar los derivados, toda obra requiere licencia o atribución y la cesión de derechos debe constar por escrito.',
        'Porque el logotipo debía registrarse como obra literaria.',
        'Porque el código hecho por empleados pertenece siempre al empleado.',
        'Porque la licencia MIT prohíbe el uso comercial.'
      ],
      correcta: 0
    }
  }
);
