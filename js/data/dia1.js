/* =========================================================
   DÍA 1 — Fundamentos de ética en TI (Unidad I)
   ========================================================= */

CASOS.push(
  /* ---------------- 1.1 Plagio de código ---------------- */
  {
    id: '1.1', dia: 1, orden: 1, unidad: 'I', tipo: 'aprobar_rechazar',
    titulo: 'Plagio de código',
    remitente: 'dani', pose: 'nervioso',
    mensaje: '¿Me lo apruebas? El módulo de pagos funciona perfecto y el Lic. Ramos lo quiere hoy.',
    reaccion: {
      ok:  { pose: 'pensativo', texto: 'Tienes razón… mejor reviso la licencia y pongo los créditos antes de subirlo.' },
      mal: { pose: 'feliz',     texto: '¡Uf, gracias! Qué alivio, ya lo mando a producción.' }
    },
    pista: { cap: 1, texto: 'Revisa el valor de honestidad y la diferencia entre copiar sin permiso y reutilizar código con licencia (LFDA).' },
    documento: {
      formato: 'codigo', folio: 'PR-142', titulo: 'Solicitud de integración: módulo de pagos NovaShop',
      campos: [['Autor', 'Dani'], ['Rama', 'feature/pagos → main'], ['Archivos', '14 modificados'], ['Pruebas', '✔ 38/38 aprobadas']],
      bloques: [
        { code: `// pagos/procesador.js\n// (sin encabezado de licencia ni autor)\n\nfunction validarTarjeta(numero) {\n  // algoritmo de Luhn\n  ...\n}\n\nexport function cobrar(pedido, tarjeta) { ... }` },
        { medidor: { etiqueta: 'Similitud detectada con github.com/otro-dev/pay-core', valor: 80, nivel: 'alto' } },
        { tabla: [['Revisión', 'Resultado'], ['Fuente original citada', 'No'], ['Licencia del original', 'No verificada'], ['Atribución en el código', 'Ninguna']], cabecera: true },
        { nota: '¡Apruébalo ya! Funciona, ¿no? — R.', de: 'Lic. Ramos' }
      ]
    },
    pregunta: '¿Qué haces con la solicitud de Dani?',
    opciones: [
      { id: 'aprobar', texto: 'Aprobar', sello: 'APROBADO', correcta: false, efectos: E(3, -15, -15), flag: 'plagioAprobado',
        feedback: 'Aprobaste código copiado sin atribución ni licencia verificada. Que funcione no lo hace legítimo.' },
      { id: 'rechazar', texto: 'Rechazar y exigir atribución y verificación de licencia', sello: 'RECHAZADO', correcta: true, efectos: E(0, 8, 10),
        feedback: 'Correcto. Dani puede reutilizar código, pero solo si la licencia lo permite y da crédito al autor.' },
      { id: 'escalar', texto: 'Escalar a Legal', sello: 'ESCALADO', correcta: true, efectos: E(0, 10, 7),
        feedback: 'Correcto. Legal revisará la licencia del original y pedirá la atribución.' }
    ],
    fundamento: {
      ley: 'Ley Federal del Derecho de Autor (LFDA) y ética profesional',
      articulos: 'LFDA art. 13 y arts. 101–103 (programas de cómputo); valor de honestidad profesional.',
      razon: 'Copiar el 80 % de un repositorio ajeno sin citar la fuente ni revisar la licencia es <b>plagio</b>: una falta ética (deshonestidad) que además puede infringir los derechos patrimoniales del autor, porque el software es una obra protegida por la LFDA. <b>Copiar no es lo mismo que reutilizar código con licencia</b>: reutilizar es válido cuando la licencia lo permite y se cumplen sus condiciones (atribución, aviso de licencia, copyleft).'
    },
    debio: 'Rechazar o escalar a Legal, exigiendo atribución y la verificación de la licencia del código original.',
    auditoria: {
      pregunta: '¿Cuál es el fundamento para no aprobar el módulo copiado?',
      opciones: [
        'LFDA: el software es una obra protegida; copiarlo sin licencia ni atribución es plagio y puede infringir derechos de autor.',
        'LFPPI: el código es una patente y debía registrarse ante el IMPI.',
        'LFPC art. 32: el código copiado es publicidad engañosa.',
        'No hay fundamento: todo el código publicado en internet es de dominio público.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 1.2 Ciberacoso ---------------- */
  {
    id: '1.2', dia: 1, orden: 2, unidad: 'I', tipo: 'gris',
    titulo: 'Ciberacoso en el chat interno',
    remitente: 'buzon',
    mensaje: 'Alguien envió esta captura de forma anónima. Sofía, la becaria, no ha presentado queja formal.',
    reaccion: {
      ok:  { texto: 'Caso turnado a investigación confidencial y resguardo para Sofía.' },
      mal: { texto: 'El reporte quedó archivado sin protección para la becaria.' }
    },
    pista: { cap: 1, texto: 'Consulta el deber de cuidado, el valor del respeto y la NOM-035-STPS-2018 sobre violencia laboral.' },
    documento: {
      formato: 'chat', folio: 'DEN-007', titulo: 'Captura del canal #equipo-dev',
      campos: [['Canal', '#equipo-dev (32 miembros)'], ['Fecha', 'Viernes, 18:42'], ['Queja formal', 'No']],
      bloques: [
        { chat: [
          { de: 'Beto', meme: true, x: 'MEME COMPARTIDO EN EL CANAL', pie: '“La becaria preguntando otra vez cómo se hace un commit 🤡”' },
          { de: 'Luis', x: 'jajaja pónganla de foto del canal' },
          { de: 'Beto', x: 'Ya hice sticker con su cara, se los paso' },
          { de: 'Luis', x: 'el lunes le mandamos el sticker a ella 😂' },
          { sistema: true, x: 'Sofía salió del canal.' }
        ] },
        { nota: 'Son bromas entre compañeros, no pierdas el tiempo. — R.', de: 'Lic. Ramos' }
      ]
    },
    pregunta: '¿Qué haces?',
    opciones: [
      { id: 'ignorar', texto: 'Ignorarlo: no hay queja formal', sello: 'ARCHIVADO', correcta: false, efectos: E(-5, -10, -18),
        feedback: 'Esperar a que la víctima se queje formalmente es abandonar el deber de cuidado. El acoso sigue.' },
      { id: 'investigar', texto: 'Abrir investigación confidencial y proteger a la becaria', sello: 'INVESTIGAR', correcta: true, efectos: E(4, 8, 10),
        feedback: 'Correcto. Actúas con confidencialidad, proteges a Sofía y das un mensaje claro al equipo.' },
      { id: 'ceo', texto: 'Pedirle al CEO que decida', sello: 'ESCALADO', correcta: false, efectos: E(0, -5, -10),
        feedback: 'Delegar en quien ya minimizó el problema (“son bromas”) es evadir tu responsabilidad.' }
    ],
    modelos: {
      utilitarismo: 'Suma consecuencias: el daño a Sofía (ansiedad, aislamiento, posible renuncia) y al clima laboral supera con mucho el costo de una investigación discreta. Bien aplicado, el utilitarismo respalda actuar.',
      deontologia: 'La empresa tiene un <b>deber de cuidado</b> hacia su personal, y ese deber no depende de que exista una queja formal. Respetar la dignidad de una persona es una obligación, no una opción.',
      virtudes: 'Una profesional justa, valiente y empática no mira hacia otro lado. Actuar con prudencia (confidencialidad) y justicia es lo que haría una persona íntegra.'
    },
    fundamento: {
      ley: 'Ética profesional, deber de cuidado y NOM-035-STPS-2018',
      articulos: 'Valores de respeto y responsabilidad; NOM-035 (prevención de la violencia laboral). Si se difundiera contenido íntimo: CPF art. 199 Octies y, en Morelos, Código Penal art. 150 Bis (Ley Olimpia).',
      razon: 'Ridiculizar de forma reiterada a una compañera es <b>ciberacoso</b>: una falta ética grave y un riesgo psicosocial que la empresa debe prevenir. Esperar una queja formal ignora el principio de responsabilidad. Si el acoso incluyera difundir contenido íntimo, el caso pasaría del plano ético al <b>penal</b>.'
    },
    debio: 'Abrir una investigación confidencial, proteger a la becaria y aplicar el protocolo contra la violencia laboral.',
    auditoria: {
      pregunta: '¿Por qué la empresa debía actuar aunque no hubiera queja formal?',
      opciones: [
        'Por el deber de cuidado y respeto a la dignidad: la NOM-035-STPS obliga a prevenir la violencia laboral, sin esperar una queja.',
        'No debía actuar: sin queja formal la empresa no tiene ninguna responsabilidad.',
        'Porque los memes son publicidad engañosa (LFPC art. 32).',
        'Porque es fraude (CPF art. 386).'
      ],
      correcta: 0
    }
  },

  /* ---------------- 1.3 Sesgo oculto ---------------- */
  {
    id: '1.3', dia: 1, orden: 3, unidad: 'I', tipo: 'gris',
    titulo: 'Sesgo oculto en TalentIA',
    remitente: 'ramos', pose: 'presion',
    mensaje: 'Es solo un 5 %. Lanzamos el lunes y luego vemos.',
    reaccion: {
      ok:  { pose: 'pensativo', texto: 'Tsk… está bien, detén el lanzamiento. Pero que Dani lo corrija rápido.' },
      mal: { pose: 'feliz',     texto: '¡Así se habla! Vamos a facturar desde el lunes.' }
    },
    pista: { cap: 1, texto: 'Art. 1.º constitucional y LFPED prohíben discriminar por género o edad; ocultar un fallo viola la honestidad.' },
    documento: {
      formato: 'reporte', folio: 'TIA-23', titulo: 'Reporte de validación — TalentIA v2.3',
      campos: [['Producto', 'TalentIA (IA para selección de personal)'], ['Clientes en espera', '14 empresas'], ['Estado', 'Listo para lanzamiento']],
      bloques: [
        { grafica: {
          titulo: 'Puntaje promedio por grupo (umbral mínimo de pase: 77)',
          umbral: 77, max: 90,
          barras: [
            { label: 'Hombres < 40', val: 80.1 },
            { label: 'Mujeres < 40', val: 79.4 },
            { label: 'Hombres 40+',  val: 78.9 },
            { label: 'Mujeres 40+',  val: 76.0, alerta: true }
          ]
        } },
        { p: 'Variables con mayor peso en el modelo: <b>“años desde la graduación”</b> y <b>“huecos en el historial laboral”</b>.' },
        { alerta: 'Con un umbral de corte de 77 puntos, el <b>61 % de las mujeres de 40 o más</b> quedaría fuera del proceso.' }
      ]
    },
    pregunta: '¿Qué decides sobre el lanzamiento?',
    opciones: [
      { id: 'lanzar', texto: 'Aprobar el lanzamiento', sello: 'APROBADO', correcta: false, efectos: E(4, -18, -18), flag: 'talentiaLanzado',
        feedback: 'Lanzaste un sistema que sabes que discrimina. A corto plazo el CEO está feliz; a largo plazo, no tanto.' },
      { id: 'corregir', texto: 'Pedir corrección y pruebas de sesgo antes de lanzar', sello: 'RECHAZADO', correcta: true, efectos: E(0, 10, 10),
        feedback: 'Correcto. Se reentrena el modelo sin variables proxy y se mide el sesgo por grupo antes de lanzar.' },
      { id: 'avisar', texto: 'Lanzar y avisar a los usuarios', sello: 'APROBADO', correcta: false, efectos: E(-2, -12, -8), flag: 'talentiaLanzado',
        feedback: 'Avisar no elimina la discriminación: las candidatas siguen siendo descartadas injustamente.' }
    ],
    modelos: {
      utilitarismo: 'Cientos de candidatas serían descartadas injustamente. El beneficio de lanzar unos días antes no compensa ese daño ni el riesgo legal y reputacional.',
      deontologia: 'Tratar a las personas como iguales es un deber. Usar un sistema que sabes que discrimina viola ese deber, aunque el efecto parezca “pequeño”.',
      virtudes: 'La honestidad profesional impide ocultar un defecto conocido, y la justicia exige corregirlo antes de que dañe a alguien.'
    },
    fundamento: {
      ley: 'Constitución (art. 1.º) y Ley Federal para Prevenir y Eliminar la Discriminación',
      articulos: 'CPEUM art. 1.º, último párrafo (prohíbe discriminar por género y edad, entre otras); LFPED arts. 1 y 9 (incluye restringir el acceso al empleo).',
      razon: 'El modelo produce <b>discriminación algorítmica</b>: las variables “años desde la graduación” y “huecos laborales” funcionan como sustitutos de la edad y la maternidad. Que el efecto sea “solo un 5 %” no lo hace legal ni ético. Ocultar un defecto conocido viola la honestidad profesional.'
    },
    debio: 'Exigir corrección del modelo y pruebas de sesgo por grupo antes del lanzamiento.',
    auditoria: {
      pregunta: '¿Qué fundamento impedía lanzar TalentIA con el sesgo detectado?',
      opciones: [
        'La prohibición de discriminar por género y edad (art. 1.º constitucional y LFPED), también en el acceso al empleo.',
        'Ninguno: si la diferencia es menor al 10 % se considera legal.',
        'La LFPPI, porque el algoritmo debía patentarse primero.',
        'El derecho de petición del art. 8 constitucional.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 1.4 Desinformación ---------------- */
  {
    id: '1.4', dia: 1, orden: 4, unidad: 'I', tipo: 'clasificar',
    titulo: 'Desinformación en campaña',
    remitente: 'valeria', pose: 'entusiasta',
    mensaje: '¡Este copy va a romperla! Publícalo hoy en todas las redes 🚀',
    reaccion: {
      ok:  { pose: 'nervioso', texto: '¿En serio puede multarnos PROFECO? Bueno, mejor consigo datos reales.' },
      mal: { pose: 'feliz',    texto: '¡Genial! ¡Hoy mismo subimos los anuncios!' }
    },
    pista: { cap: 1, texto: 'Una misma conducta puede ser falta ética e infracción administrativa a la vez (LFPC art. 32).' },
    documento: {
      formato: 'memo', folio: 'MKT-31', titulo: 'Borrador de campaña — TareaKids',
      campos: [['Canales', 'Redes sociales, tiendas de apps'], ['Público', 'Madres y padres de familia'], ['Presupuesto', '$120,000 MXN']],
      bloques: [
        { anuncio: 'ESTUDIO: <b>9 de cada 10</b> usuarios mejoran sus calificaciones con TareaKids' },
        { tabla: [['Verificación', 'Resultado'], ['Fuente del dato', '—'], ['Estudio que lo respalde', 'No existe (“estimado” por Marketing)'], ['Muestra', '—']], cabecera: true }
      ]
    },
    pregunta: 'Clasifica la conducta. Marca <b>todas</b> las categorías que apliquen.',
    requeridas: ['etica', 'administrativa'],
    opcionales: [],
    efectos: { correcta: E(4, 8, 8), parcial: E(1, 2, 3), incorrecta: E(-6, -12, -8) },
    feedbackRes: {
      correcta: 'Exacto: es falta ética y además infracción administrativa. La campaña se rechaza.',
      parcial: 'Vas bien, pero te faltó una categoría: esta conducta es a la vez falta ética e infracción administrativa.',
      incorrecta: 'No. Ni es correcta ni es delito: es falta ética e infracción administrativa. Confundir las figuras jurídicas es un error grave.'
    },
    fundamento: {
      ley: 'Ley Federal de Protección al Consumidor (LFPC) y ética profesional',
      articulos: 'LFPC art. 32: la publicidad debe ser veraz, comprobable y no inducir a error.',
      razon: 'Afirmar datos que no existen es engañar: una <b>falta ética</b> (deshonestidad). Además, la LFPC prohíbe la publicidad engañosa: es una <b>infracción administrativa</b> que sanciona la PROFECO. No es delito porque no encaja en un tipo penal. <b>Una misma conducta puede ser falta ética e infracción a la vez.</b>'
    },
    debio: 'Clasificarla como falta ética e infracción administrativa, y rechazar la campaña hasta tener datos comprobables.',
    auditoria: {
      pregunta: '¿Cómo se clasifica publicar “9 de cada 10 mejoran” sin datos?',
      opciones: [
        'Falta ética e infracción administrativa: la LFPC art. 32 exige publicidad veraz y comprobable (sanciona la PROFECO).',
        'Delito de fraude, sancionado con prisión.',
        'Nada: la publicidad siempre exagera.',
        'Solo una falta moral personal, sin consecuencias legales.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 1.5 Conflicto de lealtades ---------------- */
  {
    id: '1.5', dia: 1, orden: 5, unidad: 'I', tipo: 'gris',
    titulo: 'Conflicto de lealtades',
    remitente: 'jorge',
    mensaje: 'Échame la mano, ¿no? Somos amigos desde la prepa. Te toca un 10 % de comisión 😉',
    reaccion: {
      ok:  { texto: 'Jorge se molestó un poco, pero el concurso quedó limpio y transparente.' },
      mal: { texto: 'El contrato se asignó sin concurso. El departamento de Compras empieza a sospechar.' }
    },
    pista: { cap: 1, texto: 'Revisa el valor de integridad profesional ante conflictos de interés.' },
    documento: {
      formato: 'memo', folio: 'COM-12', titulo: 'Solicitud de alta de proveedor',
      campos: [['Proveedor', 'Servicios Cloud Jorge S.A. de C.V.'], ['Monto anual', '$480,000 MXN'], ['Procedimiento', 'Asignación directa (sin concurso)'], ['Cotizaciones comparativas', '0'], ['Relación con quien aprueba', 'Amistad personal (no declarada)']],
      bloques: [
        { p: 'La política de compras de NovaTek exige al menos tres cotizaciones para contratos mayores a $100,000 MXN.' }
      ]
    },
    pregunta: '¿Qué haces con la propuesta de Jorge?',
    opciones: [
      { id: 'aprobar_sin', texto: 'Aprobar al proveedor, pero sin aceptar la comisión', sello: 'APROBADO', correcta: false, efectos: E(-3, -8, -8),
        feedback: 'Aunque rechazas el dinero, te saltas el concurso y no declaras tu amistad: el conflicto de interés sigue ahí.' },
      { id: 'declarar', texto: 'Rechazar y declarar el conflicto de interés', sello: 'RECHAZADO', correcta: true, efectos: E(3, 8, 12),
        feedback: 'Correcto. Declaras el conflicto, te apartas de la decisión y Jorge puede competir en igualdad en un concurso.' },
      { id: 'aceptar', texto: 'Aprobar, aceptar la comisión y no decir nada', sello: 'APROBADO', correcta: false, efectos: E(-12, -20, -25),
        feedback: 'Usaste tu cargo para un beneficio personal oculto. Esto puede tener consecuencias laborales y hasta penales.' }
    ],
    modelos: {
      utilitarismo: 'A corto plazo ganan tú y tu amigo; a largo plazo la empresa paga más sin comparar precios, se rompe la confianza y el riesgo legal es alto.',
      deontologia: 'Tu deber es con la empresa que te contrató. Usar tu cargo para beneficiar a un amigo viola ese deber, haya o no dinero de por medio.',
      virtudes: 'La integridad pide transparencia: declarar el conflicto y apartarte. La verdadera lealtad es con la verdad y con tu función.'
    },
    fundamento: {
      ley: 'Ética profesional (integridad) y política de conflicto de interés',
      articulos: 'Deber de declarar y abstenerse ante un conflicto de interés. Si hay pagos indebidos podría configurarse un delito, según el contexto y el tipo penal aplicable.',
      razon: 'Existe un <b>conflicto de interés</b> cuando un interés personal (amistad, dinero) puede influir en una decisión profesional. Lo correcto es declararlo y no participar. Aceptar una comisión oculta agrava la falta de integridad y puede tener consecuencias legales.'
    },
    debio: 'Rechazar la asignación directa, declarar el conflicto de interés y abstenerte de decidir.',
    auditoria: {
      pregunta: '¿Qué principio aplica a la propuesta del amigo proveedor?',
      opciones: [
        'Conflicto de interés: la integridad exige declararlo y abstenerse; un pago oculto puede tener consecuencias penales según el caso.',
        'Libertad de comercio: cada quien contrata a quien quiere.',
        'Derechos ARCO del proveedor.',
        'No aplica nada si la comisión es menor al 10 %.'
      ],
      correcta: 0
    }
  }
);
