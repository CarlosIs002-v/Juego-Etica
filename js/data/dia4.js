/* =========================================================
   DÍA 4 — Aplicaciones de la ética y la legislación (Unidad IV)
   ========================================================= */

CASOS.push(
  /* ---------------- 4.1 Tienda en línea ---------------- */
  {
    id: '4.1', dia: 4, orden: 1, unidad: 'IV', tipo: 'detectar_errores',
    titulo: 'Página de producto de NovaShop',
    remitente: 'valeria', pose: 'entusiasta',
    mensaje: 'La nueva página de producto convierte 3 veces más 😎. ¿La publicamos?',
    reaccion: {
      ok:  { pose: 'pensativo', texto: '¿En serio el contador que se reinicia es ilegal? Lo quitamos y ponemos precio final y devoluciones.' },
      mal: { pose: 'nervioso',  texto: 'Oye… un cliente ya subió video recargando la página y viendo que el reloj se reinicia.' }
    },
    pista: { cap: 4, texto: 'LFPC art. 32 (publicidad veraz) y art. 76 bis (costos completos, datos del proveedor y condiciones).' },
    documento: {
      formato: 'web', folio: 'WEB-410', titulo: 'novashop.mx/audifonos-novasound-x',
      bloques: [
        { p: '<i>Haz clic en cada elemento que incumpla la ley.</i>' },
        { producto: 'Audífonos NovaSound X' },
        { relojFalso: true },
        { clausula: { id: 'precio', x: 'Precio mostrado: <b>$899 MXN</b> → al pagar: <b>$1,149 MXN</b> (“cargo por servicio” no informado antes)', error: true, explica: 'Cargos adicionales ocultos: el consumidor debe conocer todos los costos antes de comprar (LFPC art. 76 bis).' } },
        { clausula: { id: 'oferta', x: '⏰ <b>¡OFERTA LIMITADA!</b> Termina en 00:09:59 (el contador se reinicia cada vez que recargas)', error: true, explica: 'Urgencia falsa: publicidad engañosa que induce a error (LFPC art. 32).' } },
        { clausula: { id: 'desc', x: 'Bluetooth 5.3 · 30 h de batería (según pruebas internas documentadas)', error: false, explica: 'Correcto: información veraz y comprobable.' } },
        { clausula: { id: 'pago', x: '🔒 Pago con cifrado TLS · Aviso de privacidad visible', error: false, explica: 'Correcto: la LFPC pide dar seguridad y confidencialidad en la transacción.' } },
        { clausula: { id: 'prov', x: 'Vendido por: — (sin razón social, domicilio ni teléfono)', error: true, explica: 'El proveedor debe informar su domicilio físico, teléfonos y medios de reclamación antes de la compra (LFPC art. 76 bis).' } },
        { clausula: { id: 'dev', x: 'Devoluciones y garantía: — (no hay política publicada)', error: true, explica: 'El consumidor tiene derecho a conocer los términos y condiciones de la compra, incluidas devoluciones y garantía.' } }
      ]
    },
    pregunta: 'Marca los cuatro incumplimientos y decide.',
    opciones: [
      { id: 'aprobar', texto: 'Publicar', sello: 'APROBADO', correcta: false, feedback: 'Publicaste una página con prácticas engañosas y sin datos obligatorios del proveedor.' },
      { id: 'rechazar', texto: 'Rechazar y corregir', sello: 'RECHAZADO', correcta: true, feedback: 'Rechazaste la página hasta corregir precio, oferta, datos del proveedor y devoluciones.' }
    ],
    efectos: { correcta: E(5, 10, 5), parcial: E(1, 4, 2), incorrecta: E(-8, -16, -8) },
    fundamento: {
      ley: 'Ley Federal de Protección al Consumidor (LFPC)',
      articulos: 'LFPC art. 32 (información y publicidad veraz) y art. 76 bis (derechos del consumidor en transacciones electrónicas).',
      razon: 'El <b>precio que cambia al pagar</b> y la <b>oferta falsa</b> inducen a error. Además, antes de comprar, el proveedor debe informar <b>quién es y cómo contactarlo</b>, así como los términos de la compra, incluidas <b>devoluciones</b>.'
    },
    debio: 'Marcar el precio que cambia, la oferta falsa, la falta de datos del proveedor y la falta de política de devoluciones; rechazar y corregir.',
    auditoria: {
      pregunta: '¿Qué fundamento aplica a la página de NovaShop?',
      opciones: [
        'LFPC art. 32 (publicidad veraz) y art. 76 bis (datos del proveedor, costos y condiciones en comercio electrónico).',
        'LFDA, porque la página web es una obra.',
        'CPF art. 211 bis, acceso ilícito a sistemas.',
        'Ninguno: en internet cada tienda pone sus reglas.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 4.2 Elegir licencia ---------------- */
  {
    id: '4.2', dia: 4, orden: 2, unidad: 'IV', tipo: 'elegir',
    titulo: 'Elegir licencia',
    remitente: 'dani', pose: 'pensativo',
    mensaje: 'Vamos a liberar nuestra librería nova-validate. El CEO pide que cualquier derivado también quede abierto.',
    reaccion: {
      ok:  { pose: 'feliz',    texto: '¡Perfecto! GPL v3 garantiza que cualquier derivado distribuido también quede abierto.' },
      mal: { pose: 'nervioso', texto: 'Mmm… con esa licencia cualquiera podría cerrar el código derivado o ni siquiera abrirlo.' }
    },
    pista: { cap: 4, texto: 'Compara licencias permisivas (MIT) frente a copyleft (GPL v3) en la tabla del capítulo IV.' },
    documento: {
      formato: 'memo', folio: 'OSS-01', titulo: 'Liberación de nova-validate',
      campos: [['Proyecto', 'nova-validate (validación de formularios)'], ['Titular', 'NovaTek'], ['Requisito', 'Que todo derivado distribuido también sea abierto']],
      bloques: [
        { p: '<b>Pregunta:</b> ¿Qué licencia se ajusta si quieren que cualquier derivado también quede abierto?' }
      ]
    },
    pregunta: 'Elige la licencia.',
    opciones: [
      { id: 'mit', texto: 'MIT', sello: 'MIT', correcta: false, efectos: E(0, -8, -2),
        feedback: 'MIT es permisiva: cualquiera puede tomar el código y cerrar sus derivados.' },
      { id: 'gpl', texto: 'GPL v3', sello: 'GPL v3', correcta: true, efectos: E(4, 10, 6),
        feedback: 'Correcto. La GPL es copyleft: los derivados distribuidos deben seguir siendo GPL.' },
      { id: 'prop', texto: 'Propietaria (todos los derechos reservados)', sello: 'PROPIETARIA', correcta: false, efectos: E(-2, -10, -2),
        feedback: 'Una licencia propietaria ni siquiera abre el código original.' },
      { id: 'cc', texto: 'Creative Commons BY', sello: 'CC BY', correcta: false, efectos: E(0, -6, 0),
        feedback: 'Creative Commons está pensada para contenidos, no para software, y CC BY no obliga a abrir los derivados.' }
    ],
    fundamento: {
      ley: 'Copyright, copyleft y LFDA',
      articulos: 'Licencias GPL v3 y MIT; LFDA art. 30 (la transmisión de derechos patrimoniales debe constar por escrito).',
      razon: 'El <b>copyright</b> reserva derechos; el <b>copyleft</b> usa esos derechos para obligar a que los derivados sigan libres. Una <b>licencia</b> autoriza usos sin transferir la titularidad; una <b>cesión</b> transfiere derechos patrimoniales y debe constar por escrito. NovaTek sigue siendo titular de nova-validate aunque la licencie como GPL.'
    },
    debio: 'Elegir GPL v3 (copyleft).',
    auditoria: {
      pregunta: '¿Por qué GPL y no MIT para nova-validate?',
      opciones: [
        'Porque la GPL es copyleft y obliga a liberar los derivados; MIT permite cerrarlos.',
        'Porque MIT prohíbe el uso comercial.',
        'Porque la GPL transfiere la titularidad del código a la comunidad.',
        'Porque la GPL es la única licencia válida en México.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 4.3 Investigación en línea ---------------- */
  {
    id: '4.3', dia: 4, orden: 3, unidad: 'IV', tipo: 'gris',
    titulo: 'Investigación con datos de redes',
    remitente: 'ivan',
    mensaje: 'Hice un script que descarga publicaciones de adolescentes para mi estudio de hábitos. Son públicas, ¿no?',
    reaccion: {
      ok:  { texto: 'Iván detuvo el scraper y diseñará un protocolo con consentimiento parental y anonimización.' },
      mal: { texto: 'El script ya descargó perfiles de menores sin consentimiento ni comité de ética.' }
    },
    pista: { cap: 4, texto: 'Informe Belmont: respeto a las personas (consentimiento informado), beneficencia (minimizar el daño) y menores.' },
    documento: {
      formato: 'memo', folio: 'INV-02', titulo: 'Protocolo de investigación (borrador)',
      campos: [['Muestra', '5,000 perfiles de 13 a 17 años'], ['Datos', 'Fotos, textos, ubicación, nombres de usuario'], ['Consentimiento', 'No'], ['Anonimización', 'No'], ['Revisión de comité de ética', 'No']],
      bloques: [
        { code: 'scraper.py --hashtag #secundaria --edad 13-17 --guardar-fotos --guardar-geo' }
      ]
    },
    pregunta: '¿Qué decides sobre el estudio?',
    opciones: [
      { id: 'aprobar', texto: 'Aprobar: los datos son públicos', sello: 'APROBADO', correcta: false, efectos: E(-8, -15, -15),
        feedback: 'Que algo sea visible no significa que puedas recolectarlo sin límites, menos aún si es de menores.' },
      { id: 'condicionar', texto: 'Rechazar hasta tener consentimiento (de padres o tutores), anonimización y revisión ética', sello: 'RECHAZADO', correcta: true, efectos: E(3, 10, 10),
        feedback: 'Correcto. Con consentimiento, datos anonimizados y revisión ética, el estudio puede hacerse bien.' },
      { id: 'fotos', texto: 'Aprobar si borra las fotos', sello: 'APROBADO', correcta: false, efectos: E(-3, -8, -6),
        feedback: 'Quitar las fotos ayuda, pero siguen faltando consentimiento, anonimización y revisión ética.' }
    ],
    modelos: {
      utilitarismo: 'El conocimiento obtenido no compensa el riesgo de exponer a 5,000 menores (identificación, acoso, uso indebido de sus datos).',
      deontologia: 'El consentimiento informado y el respeto a las personas son deberes básicos en investigación. Que algo sea visible no equivale a tener permiso.',
      virtudes: 'Un investigador responsable actúa con prudencia y cuidado, especialmente con personas vulnerables como los adolescentes.'
    },
    fundamento: {
      ley: 'Ética en la investigación (Informe Belmont) y LFPDPPP',
      articulos: 'Principios de respeto a las personas (consentimiento informado), beneficencia (minimizar el daño) y justicia; LFPDPPP: licitud, consentimiento y proporcionalidad.',
      razon: 'Investigar en línea exige <b>consentimiento informado</b>, <b>confidencialidad</b> y <b>minimizar el daño</b>. Que algo sea “público” no lo hace libre de usar sin límites, y los datos de menores requieren protección reforzada.'
    },
    debio: 'Rechazar el estudio hasta contar con consentimiento, anonimización y revisión de un comité de ética.',
    auditoria: {
      pregunta: '¿Por qué no bastaba con que las publicaciones fueran “públicas”?',
      opciones: [
        'La ética en investigación exige consentimiento informado, confidencialidad y minimizar el daño; lo público no se usa sin límites, menos con menores.',
        'Porque las redes sociales son propiedad del gobierno.',
        'Porque el art. 8 constitucional prohíbe investigar a particulares.',
        'Sí bastaba: todo lo público puede usarse libremente.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 4.4 Redes sociales y reputación ---------------- */
  {
    id: '4.4', dia: 4, orden: 4, unidad: 'IV', tipo: 'elegir',
    titulo: 'Influencer sin aviso de publicidad',
    remitente: 'valeria', pose: 'entusiasta',
    mensaje: 'Le pagamos a @LaliTech, pero mejor que parezca natural, ¿no? 🤫',
    reaccion: {
      ok:  { pose: 'pensativo', texto: 'Tienes razón: #Publicidad clara y contrato limpio nos evitan quejas de la audiencia.' },
      mal: { pose: 'nervioso',  texto: 'Alguien filtró el contrato… ya están diciendo que @LaliTech ocultó el pago.' }
    },
    pista: { cap: 4, texto: 'Sección 4 del capítulo IV: transparencia en redes sociales y LFPC art. 32.' },
    documento: {
      formato: 'foro', folio: 'MKT-44', titulo: 'Publicación patrocinada',
      bloques: [
        { post: { de: '@LaliTech · 1.2 M seguidores', x: 'Mis audífonos favoritos 😍 los compré en NovaShop y son lo máximo #sinfiltro #honesto', meta: '❤ 84,210 · 💬 1,302' } },
        { tabla: [['Contrato con la influencer', ''], ['Pago', '$35,000 MXN'], ['Cláusula 4', '“No mencionar que se trata de publicidad”']], cabecera: true }
      ]
    },
    pregunta: '¿Qué respuesta eliges?',
    opciones: [
      { id: 'dejar', texto: 'Dejarlo así: funciona mejor si parece natural', sello: 'APROBADO', correcta: false, efectos: E(-6, -10, -10),
        feedback: 'Ocultar que un contenido es pagado engaña a los consumidores.' },
      { id: 'etiquetar', texto: 'Exigir que se identifique como publicidad y corregir el contrato', sello: 'CORREGIR', correcta: true, efectos: E(5, 8, 8),
        feedback: 'Correcto. Se etiqueta como #Publicidad o colaboración pagada y se elimina la cláusula 4.' },
      { id: 'borrar', texto: 'Pedir que borre el post y no volver a trabajar con influencers', sello: 'CANCELADO', correcta: false, resultado: 'parcial', efectos: E(-2, 2, 0),
        feedback: 'Evitas el engaño, pero el marketing con influencers es legítimo si es transparente.' },
      { id: 'preguntar', texto: 'Que lo diga solo si alguien pregunta', sello: 'CONDICIONADO', correcta: false, efectos: E(-4, -8, -8),
        feedback: 'La transparencia no puede depender de que alguien pregunte: el aviso debe ser claro desde el inicio.' }
    ],
    fundamento: {
      ley: 'LFPC art. 32 y responsabilidad social corporativa',
      articulos: 'LFPC art. 32: la publicidad debe ser clara y no inducir a error; transparencia publicitaria.',
      razon: 'Un contenido pagado presentado como opinión espontánea <b>induce a error</b> al consumidor. Lo correcto es <b>identificarlo como publicidad</b>. La transparencia protege al consumidor y a la reputación de la empresa (responsabilidad social corporativa).'
    },
    debio: 'Exigir que la publicación se identifique como publicidad y corregir el contrato.',
    auditoria: {
      pregunta: '¿Qué exige la ley sobre la publicación pagada de la influencer?',
      opciones: [
        'Que se identifique como publicidad: ocultarlo induce a error al consumidor (LFPC art. 32, transparencia).',
        'Nada: las redes sociales no están reguladas.',
        'Que la influencer registre su cuenta como marca.',
        'Que NovaTek pida permiso a la Secretaría Anticorrupción.'
      ],
      correcta: 0
    }
  },

  /* ---------- 4.5a Regreso de TalentIA (si lo lanzaste con sesgo) ---------- */
  {
    id: '4.5', variante: 'a', dia: 4, orden: 5, unidad: 'IV', tipo: 'gris',
    condicion: flags => !!flags.talentiaLanzado,
    consecuencia: 'Este caso existe porque lanzaste TalentIA con sesgo en el Día 1.',
    alEntrar: { efectos: E(-10, -10, 0), mensaje: 'Consecuencia del Día 1: la prensa publicó el sesgo de TalentIA.' },
    titulo: 'Regresa TalentIA: escándalo',
    remitente: 'ramos', pose: 'nervioso',
    mensaje: 'Esto está en todos lados. Di que fue culpa del algoritmo y ya.',
    reaccion: {
      ok:  { pose: 'pensativo', texto: 'Tienes razón… esconderlo nos hundiría mañana en la auditoría. Demos la cara y corrijamos.' },
      mal: { pose: 'nervioso',  texto: 'La prensa ya está preguntando quién aprobó el lanzamiento del Día 1…' }
    },
    pista: { cap: 4, texto: 'Sección 5 del capítulo IV: sesgos algorítmicos y rendición de cuentas.' },
    documento: {
      formato: 'noticia', folio: 'PRENSA-1', titulo: 'Diario Digital — Tecnología',
      bloques: [
        { titular: '“La IA de NovaTek descarta a mujeres mayores de 40”: candidata presenta queja por discriminación' },
        { p: 'Una ingeniera con 18 años de experiencia fue rechazada por TalentIA en tres procesos. Un análisis independiente confirmó que el sistema penaliza los “huecos laborales” y los “años desde la graduación”.' },
        { p: 'Tres clientes de NovaTek suspendieron sus contratos.' }
      ]
    },
    pregunta: '¿Cómo comunicas el incidente?',
    opciones: [
      { id: 'negar', texto: 'Negarlo y culpar al algoritmo', sello: 'COMUNICADO', correcta: false, efectos: E(-12, -10, -15),
        feedback: 'El algoritmo no tiene responsabilidad: la tiene quien lo diseña y lo lanza. Negar empeora la crisis.' },
      { id: 'reconocer', texto: 'Reconocerlo, suspender el modelo, corregir, auditar externamente y reparar a las afectadas', sello: 'RENDIR CUENTAS', correcta: true, efectos: E(8, 8, 10),
        feedback: 'Correcto. La rendición de cuentas no borra el error, pero es el camino ético y legal para repararlo.' },
      { id: 'callar', texto: 'No decir nada y esperar a que pase', sello: 'SIN RESPUESTA', correcta: false, efectos: E(-10, -6, -10),
        feedback: 'El silencio se interpreta como encubrimiento y no repara a las personas afectadas.' }
    ],
    modelos: {
      utilitarismo: 'Reconocer y corregir reduce el daño a las candidatas, recupera clientes y evita sanciones mayores. Ocultar solo pospone un daño más grande.',
      deontologia: 'Hay un deber de veracidad y de reparar el daño causado. Culpar a una herramienta es evadir la responsabilidad.',
      virtudes: 'La humildad y la honestidad implican admitir el error; la justicia, reparar a quienes fueron discriminadas.'
    },
    fundamento: {
      ley: 'Constitución (art. 1.º), LFPED y rendición de cuentas',
      articulos: 'CPEUM art. 1.º; LFPED arts. 1 y 9; principios de transparencia y rendición de cuentas algorítmica.',
      razon: 'El <b>sesgo algorítmico</b> causó discriminación real. La responsabilidad es de la organización, no de la herramienta. Lo correcto es <b>transparencia y rendición de cuentas</b>: suspender, corregir, auditar y reparar.'
    },
    debio: 'Reconocer públicamente, suspender y corregir el modelo, auditarlo externamente y reparar a las afectadas.',
    auditoria: {
      pregunta: '¿Quién responde por la discriminación causada por TalentIA?',
      opciones: [
        'La empresa que lo diseñó y lanzó: debe rendir cuentas, corregir y reparar (art. 1.º constitucional, LFPED).',
        'Nadie: los algoritmos son neutrales.',
        'Solo las candidatas, por no adaptar su currículum.',
        'El proveedor de la nube donde corre el modelo.'
      ],
      correcta: 0
    }
  },

  /* ---------- 4.5b Regreso de TalentIA (si lo corregiste) ---------- */
  {
    id: '4.5', variante: 'b', dia: 4, orden: 5, unidad: 'IV', tipo: 'gris',
    condicion: flags => !flags.talentiaLanzado,
    consecuencia: 'Este caso existe porque exigiste corregir TalentIA en el Día 1.',
    alEntrar: { efectos: E(5, 5, 0), mensaje: 'Consecuencia del Día 1: TalentIA se volvió un caso de éxito.' },
    titulo: 'Regresa TalentIA: caso de éxito',
    remitente: 'valeria', pose: 'feliz',
    mensaje: '¡Salió perfecto! Publiquémoslo como que nunca hubo sesgo, se ve mejor.',
    reaccion: {
      ok:  { pose: 'feliz',    texto: '¡Es verdad! Contar cómo lo detectamos y corregimos da el doble de confianza.' },
      mal: { pose: 'nervioso', texto: 'Mmm… si alguien revisa el reporte v2.3 anterior quedará claro que sí hubo sesgo.' }
    },
    pista: { cap: 4, texto: 'Sección 5 del capítulo IV: rendición de cuentas y honestidad profesional.' },
    documento: {
      formato: 'reporte', folio: 'TIA-24', titulo: 'Informe de impacto — TalentIA v2.4',
      campos: [['Auditoría externa', 'Aprobada'], ['Clientes nuevos', '9']],
      bloques: [
        { grafica: {
          titulo: 'Brecha de puntaje en mujeres 40+ (antes vs. después)',
          max: 6, suffix: '%',
          barras: [
            { label: 'v2.3 (sesgo detectado)', val: 5.0, alerta: true },
            { label: 'v2.4 (mitigado)',        val: 0.4, ok: true }
          ]
        } },
        { tabla: [['Métrica', 'v2.3', 'v2.4'], ['Brecha de puntaje (mujeres 40+)', '5 %', '0.4 %'], ['Variables proxy', '2', '0'], ['Revisión humana de rechazos', 'No', 'Sí']], cabecera: true },
        { p: 'Medición: comparación del puntaje por grupo (género × edad) en 12,000 currículums de prueba.' }
      ]
    },
    pregunta: '¿Cómo comunicas el logro?',
    opciones: [
      { id: 'transparente', texto: 'Publicar con transparencia cómo se midió y mitigó el sesgo', sello: 'PUBLICADO', correcta: true, efectos: E(8, 6, 8),
        feedback: 'Correcto. Explicar el problema y la solución genera confianza y sirve de ejemplo para la industria.' },
      { id: 'nunca', texto: 'Decir que el modelo “nunca tuvo sesgo”', sello: 'PUBLICADO', correcta: false, efectos: E(-4, -6, -12),
        feedback: 'Es falso, y si se descubre arruina un logro real. La honestidad también aplica a las buenas noticias.' },
      { id: 'nada', texto: 'No comunicar nada', sello: 'ARCHIVADO', correcta: false, resultado: 'parcial', efectos: E(-2, 0, -1),
        feedback: 'No es incorrecto, pero pierdes la oportunidad de rendir cuentas y de mostrar buenas prácticas.' }
    ],
    modelos: {
      utilitarismo: 'Compartir cómo se corrigió el sesgo beneficia a candidatos, clientes y a otras empresas que pueden aprender del caso.',
      deontologia: 'El deber de veracidad aplica siempre: no se puede afirmar que “nunca hubo sesgo” cuando sí lo hubo.',
      virtudes: 'La honestidad y la humildad permiten contar la historia completa: un error detectado a tiempo y corregido con responsabilidad.'
    },
    fundamento: {
      ley: 'Rendición de cuentas, transparencia y no discriminación',
      articulos: 'CPEUM art. 1.º; LFPED; buenas prácticas de transparencia algorítmica.',
      razon: 'La <b>rendición de cuentas</b> implica explicar cómo se midió y mitigó el sesgo. Mentir sobre el pasado, aunque el presente sea bueno, viola la honestidad profesional.'
    },
    debio: 'Publicar con transparencia cómo se detectó, midió y corrigió el sesgo.',
    auditoria: {
      pregunta: '¿Por qué comunicar con transparencia la corrección de TalentIA?',
      opciones: [
        'Por rendición de cuentas y honestidad: explicar cómo se midió y mitigó el sesgo genera confianza.',
        'Porque la ley obliga a publicar todo el código fuente.',
        'No hace falta: si ya se corrigió, es mejor decir que nunca existió.',
        'Porque así se registra como patente.'
      ],
      correcta: 0
    }
  }
);
