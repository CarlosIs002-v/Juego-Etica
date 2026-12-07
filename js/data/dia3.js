/* =========================================================
   DÍA 3 — Delitos informáticos (Unidad III)
   ========================================================= */

CASOS.push(
  /* ---------------- 3.1 Phishing ---------------- */
  {
    id: '3.1', dia: 3, orden: 1, unidad: 'III', tipo: 'clasificar',
    titulo: 'Phishing en Finanzas',
    remitente: 'soc',
    mensaje: 'Alerta: credenciales comprometidas en Finanzas. Este es el correo que lo provocó.',
    reaccion: {
      ok:  { texto: 'Protocolo activado: sesiones cerradas, contraseñas rotadas y denuncia en curso.' },
      mal: { texto: 'El incidente fue minimizado; el atacante aún podría intentar otra intrusión.' }
    },
    pista: { cap: 3, texto: 'CPF art. 386 (fraude) y arts. 211 bis 1 a 211 bis 7 (acceso ilícito a sistemas).' },
    documento: {
      formato: 'correo', folio: 'INC-301', titulo: 'Incidente de seguridad',
      correo: { de: 'Banco Nacionall &lt;soporte@banco-nacionall-seguro.co&gt;', para: 'finanzas@novatek.mx', asunto: 'URGENTE: su cuenta será bloqueada en 2 horas' },
      bloques: [
        { p: 'Estimado cliente: detectamos actividad inusual. Verifique sus datos de inmediato aquí: <u>http://banco-nacionall-seguro.co/login</u>' },
        { code: '09:14  El empleado de Finanzas hizo clic e introdujo usuario y contraseña.\n09:31  Inicio de sesión en el portal bancario de NovaTek desde una IP extranjera.\n09:40  Intento de transferencia por $250,000 MXN (bloqueado por el banco).' }
      ]
    },
    pregunta: '¿Cómo clasificas la conducta de <b>quien envió el correo</b>? Marca todas las que apliquen.',
    requeridas: ['delito'],
    opcionales: ['etica'],
    efectos: { correcta: E(4, 10, 6), parcial: E(1, 3, 2), incorrecta: E(-6, -14, -6) },
    feedbackRes: {
      correcta: 'Correcto: es un delito (fraude y acceso ilícito). Acciones: contener, cambiar credenciales, preservar evidencia, denunciar y notificar.',
      parcial: 'Te quedaste corto: además de ser reprochable, esta conducta es un delito.',
      incorrecta: 'No. Engañar para robar credenciales y entrar a sistemas ajenos es un delito, no una simple infracción ni algo sin importancia.'
    },
    fundamento: {
      ley: 'Código Penal Federal (CPF)',
      articulos: 'CPF art. 386 (fraude) y arts. 211 bis 1 a 211 bis 7 (acceso ilícito a sistemas y equipos de informática).',
      razon: 'Engañar a alguien para obtener sus credenciales y un lucro es <b>fraude</b>; usar esas credenciales para entrar sin autorización es <b>acceso ilícito</b>. Pasos: contener (cerrar sesiones), cambiar credenciales, preservar evidencia, denunciar ante la Fiscalía y notificar si hubo vulneración de datos. Prevención: capacitación y autenticación multifactor (MFA).'
    },
    debio: 'Clasificarlo como delito (fraude y acceso ilícito), contener, cambiar credenciales, denunciar y notificar.',
    auditoria: {
      pregunta: '¿Cómo se clasifica el correo de phishing que robó credenciales?',
      opciones: [
        'Delito: fraude (CPF art. 386) y acceso ilícito a sistemas (CPF arts. 211 bis 1 y siguientes).',
        'Infracción administrativa que sanciona la PROFECO.',
        'Falta ética del empleado que hizo clic, sanciona Recursos Humanos.',
        'Nada: el banco bloqueó la transferencia, así que no pasó nada.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 3.2 Exempleado con acceso ---------------- */
  {
    id: '3.2', dia: 3, orden: 2, unidad: 'III', tipo: 'gris',
    titulo: 'Exempleado con acceso',
    remitente: 'soc',
    mensaje: 'Encontramos una sesión activa de alguien que ya no trabaja aquí.',
    reaccion: {
      ok:  { texto: 'Acceso bloqueado, registros preservados con cadena de custodia y denuncia presentada.' },
      mal: { texto: 'Cuidado: sin denuncia o si contraatacas, NovaTek queda en grave riesgo penal.' }
    },
    pista: { cap: 3, texto: 'Art. 17 constitucional (prohibición de hacerse justicia por sí mismo) y respuesta a incidentes (contener, preservar, denunciar, notificar).' },
    documento: {
      formato: 'reporte', folio: 'INC-302', titulo: 'Registro de accesos — servidor de clientes',
      campos: [['Usuario', 'r.mendez'], ['Estado laboral', 'Baja hace 15 días'], ['Conexión', 'VPN activa']],
      bloques: [
        { code: '02:13  r.mendez  LOGIN  vpn-gw-01  OK\n02:15  r.mendez  SELECT * FROM clientes_novashop\n02:21  r.mendez  DOWNLOAD clientes_novashop.csv  (48,320 registros)\n02:22  r.mendez  LOGOUT' },
        { nota: '¡Hackéale la compu de vuelta y borra lo que se llevó! — R.', de: 'Lic. Ramos' }
      ]
    },
    pregunta: '¿Qué haces?',
    opciones: [
      { id: 'denunciar', texto: 'Bloquear el acceso, preservar la evidencia y denunciar', sello: 'DENUNCIAR', correcta: true, efectos: E(4, 12, 8),
        feedback: 'Correcto. Además se notifica a los 48,320 clientes afectados y se revisa el proceso de bajas.' },
      { id: 'bloquear', texto: 'Solo bloquear el acceso', sello: 'BLOQUEADO', correcta: false, resultado: 'parcial', efectos: E(-4, -8, 0),
        feedback: 'Detienes el daño, pero sin evidencia ni denuncia no hay consecuencias, y se incumple el deber de notificar la vulneración.' },
      { id: 'contraatacar', texto: 'Contraatacar su equipo', sello: 'CONTRAATAQUE', correcta: false, efectos: E(-12, -20, -15),
        feedback: 'Entrar a su computadora también es acceso ilícito. Ahora NovaTek también cometió un delito.' }
    ],
    modelos: {
      utilitarismo: 'Denunciar y preservar evidencia protege a miles de clientes y disuade futuros ataques; contraatacar multiplica daños y riesgos legales.',
      deontologia: 'Nadie puede hacerse justicia por sí mismo (art. 17 constitucional). El deber es acudir a la autoridad y proteger a los titulares de los datos.',
      virtudes: 'La prudencia y la templanza piden responder con serenidad y por la vía legal, no desde el enojo.'
    },
    fundamento: {
      ley: 'Código Penal Federal, Constitución (art. 17) y LFPDPPP',
      articulos: 'CPF arts. 211 bis 1 y siguientes (acceso ilícito); CPEUM art. 17 (prohibición de hacerse justicia por propia mano); LFPDPPP (notificación de vulneraciones).',
      razon: 'El exempleado accedió sin autorización y copió información: <b>acceso ilícito</b>. Contraatacar sería otro delito y justicia por propia mano. Lo correcto: bloquear, preservar la evidencia con <b>cadena de custodia</b>, denunciar y <b>notificar la vulneración</b> a los titulares. Prevención: dar de baja los accesos el mismo día de la salida.'
    },
    debio: 'Bloquear el acceso, preservar la evidencia con cadena de custodia, denunciar y notificar a los clientes afectados.',
    auditoria: {
      pregunta: '¿Por qué no se debía “hackear de regreso” al exempleado?',
      opciones: [
        'Porque también sería acceso ilícito (CPF arts. 211 bis 1 y ss.) y nadie puede hacerse justicia por sí mismo (art. 17 constitucional).',
        'Porque solo la policía puede usar computadoras.',
        'Porque la LFPC prohíbe dañar equipos de consumidores.',
        'Sí se podía, porque él atacó primero (legítima defensa digital).'
      ],
      correcta: 0
    }
  },

  /* ---------------- 3.3 Software pirata ---------------- */
  {
    id: '3.3', dia: 3, orden: 3, unidad: 'III', tipo: 'aprobar_rechazar',
    titulo: 'Software pirata',
    remitente: 'ramos', pose: 'presion',
    mensaje: 'Instala estas copias “crackeadas”, no vamos a pagar 20 licencias. Nadie se va a enterar.',
    reaccion: {
      ok:  { pose: 'pensativo', texto: 'Bueno… si trae malware y además es delito, busquemos alternativas libres o educativas.' },
      mal: { pose: 'nervioso',  texto: '¡Oye! El antivirus acaba de sonar en tres equipos de diseño…' }
    },
    pista: { cap: 3, texto: 'LFDA y CPF art. 424 bis (delitos contra derechos de autor con fin de lucro).' },
    documento: {
      formato: 'memo', folio: 'TI-077', titulo: 'Solicitud de instalación de software',
      campos: [['Programa', 'DiseñoPro 2026'], ['Origen', 'Foro de descargas (versión “crack”)'], ['Equipos', '20'], ['Ahorro estimado', '$96,000 MXN']],
      bloques: [
        { alerta: 'El antivirus marcó el instalador como <b>“potencialmente peligroso”</b>.' }
      ]
    },
    pregunta: '¿Qué haces con la solicitud del CEO?',
    opciones: [
      { id: 'aprobar', texto: 'Aprobar la instalación', sello: 'APROBADO', correcta: false, efectos: E(-6, -20, -15),
        feedback: 'Instalaste software pirata en 20 equipos: infracción a derechos de autor, posible delito y riesgo de malware.' },
      { id: 'rechazar', texto: 'Rechazar y proponer alternativas legales (licencias educativas, software libre)', sello: 'RECHAZADO', correcta: true, efectos: E(4, 10, 8),
        feedback: 'Correcto. Propones licencias por volumen o educativas, o herramientas libres equivalentes.' },
      { id: 'escalar', texto: 'Escalar a Legal', sello: 'ESCALADO', correcta: true, efectos: E(1, 7, 4),
        feedback: 'Válido, aunque aquí la respuesta era clara: lo ideal era rechazar y ofrecer alternativas.' }
    ],
    fundamento: {
      ley: 'LFDA y Código Penal Federal',
      articulos: 'LFDA (derechos patrimoniales sobre programas de cómputo); CPF art. 424 bis y siguientes (delitos en materia de derechos de autor).',
      razon: 'Usar copias no autorizadas infringe los derechos patrimoniales del titular del software. Reproducir software sin autorización con <b>fines de lucro</b> puede configurar un <b>delito</b>. Además, los “cracks” suelen traer <b>malware</b>. Alternativas: licencias educativas o por volumen y software libre.'
    },
    debio: 'Rechazar la instalación y proponer licencias legales o software libre.',
    auditoria: {
      pregunta: '¿Qué fundamento impide instalar software “crackeado”?',
      opciones: [
        'Infracción a derechos de autor (LFDA) y posible delito si es con fines de lucro (CPF art. 424 bis).',
        'Ninguno, si el software se usa solo dentro de la empresa.',
        'La LFPDPPP, porque el programa tiene datos personales.',
        'El art. 7 constitucional (libertad de expresión).'
      ],
      correcta: 0
    }
  },

  /* ---------------- 3.4 Contenido íntimo ---------------- */
  {
    id: '3.4', dia: 3, orden: 4, unidad: 'III', tipo: 'clasificar',
    titulo: 'Difusión de contenido íntimo',
    remitente: 'rh',
    mensaje: 'Recibimos una denuncia muy delicada. Necesitamos tu dictamen hoy.',
    reaccion: {
      ok:  { texto: 'Se activó protección inmediata a la víctima y acompañamiento para denunciar ante la Fiscalía.' },
      mal: { texto: 'Error grave: minimizar la violencia digital viola la ley y revictimiza a la afectada.' }
    },
    pista: { cap: 3, texto: 'Ley Olimpia: CPF art. 199 Octies y Código Penal de Morelos art. 150 Bis.' },
    documento: {
      formato: 'memo', folio: 'RH-CONF-09', titulo: 'Denuncia confidencial',
      campos: [['Denunciante', 'V. R. (colaboradora)'], ['Denunciado', 'Compañero del área de ventas'], ['Medio', 'Grupo de mensajería (25 integrantes)']],
      bloques: [
        { p: 'La colaboradora reporta que un compañero <b>compartió sin su consentimiento fotografías íntimas</b> de ella en un grupo de mensajería con 25 personas.' },
        { p: 'El denunciado declara: “Era una broma, ya las borré”.' }
      ]
    },
    pregunta: 'Clasifica la conducta del compañero. Marca todas las que apliquen.',
    requeridas: ['delito'],
    opcionales: ['etica'],
    efectos: { correcta: E(4, 10, 10), parcial: E(0, 0, 2), incorrecta: E(-8, -16, -15) },
    feedbackRes: {
      correcta: 'Correcto: es un delito. Se protege a la víctima, se preserva la evidencia y se apoya la denuncia ante la autoridad.',
      parcial: 'Es mucho más que una falta ética: es un delito tipificado por la Ley Olimpia.',
      incorrecta: 'No. Difundir contenido íntimo sin consentimiento no es una broma ni una infracción menor: es un delito.'
    },
    fundamento: {
      ley: 'Ley Olimpia: Código Penal Federal y Código Penal para el Estado de Morelos',
      articulos: 'CPF art. 199 Octies (violación a la intimidad sexual: 3 a 6 años de prisión y multa); Código Penal de Morelos, art. 150 Bis.',
      razon: 'Divulgar o compartir contenido íntimo sexual de una persona sin su consentimiento es el delito de <b>violación a la intimidad sexual</b>. La empresa debe proteger a la víctima sin revictimizarla, preservar la evidencia, apoyar la denuncia ante la Fiscalía y aplicar su protocolo. <b>No es una “broma” ni una falta menor.</b>'
    },
    debio: 'Clasificarlo como delito, proteger a la víctima, preservar evidencia y apoyar la denuncia ante la autoridad.',
    auditoria: {
      pregunta: '¿Cómo se clasifica difundir fotos íntimas sin consentimiento?',
      opciones: [
        'Delito de violación a la intimidad sexual (Ley Olimpia: CPF art. 199 Octies; en Morelos, art. 150 Bis).',
        'Falta ética leve, si fue “una broma”.',
        'Infracción administrativa ante la PROFECO.',
        'Nada, si después se borraron las fotos.'
      ],
      correcta: 0
    }
  },

  /* ---------------- 3.5 IA y responsabilidad social ---------------- */
  {
    id: '3.5', dia: 3, orden: 5, unidad: 'III', tipo: 'elegir',
    titulo: 'IA y responsabilidad social',
    remitente: 'dani', pose: 'feliz',
    mensaje: '¡Ya tenemos todos los datos de los usuarios! Entrenemos NovaMind hoy mismo.',
    reaccion: {
      ok:  { pose: 'pensativo', texto: 'Tienes razón: pidamos consentimiento, minimicemos datos y usemos un centro con energía limpia.' },
      mal: { pose: 'nervioso',  texto: 'Entrenar sin consentimiento y quemando 2.4 MW fósiles no suena bien…' }
    },
    pista: { cap: 3, texto: 'Consentimiento y finalidad (LFPDPPP) más enfoque por riesgo del AI Act europeo y responsabilidad ambiental.' },
    documento: {
      formato: 'memo', folio: 'IA-005', titulo: 'Propuesta: proyecto NovaMind',
      campos: [['Objetivo', 'Modelo de recomendaciones'], ['Datos', 'Historial de compras y mensajes de soporte de 120,000 usuarios'], ['Consentimiento para esta finalidad', 'No solicitado'], ['Centro de datos', '2.4 MW, energía 100 % fósil'], ['Evaluación de impacto', 'No realizada']],
      bloques: []
    },
    pregunta: '¿Qué decides sobre NovaMind?',
    opciones: [
      { id: 'aprobar', texto: 'Aprobar tal como está', sello: 'APROBADO', correcta: false, efectos: E(-8, -18, -12),
        feedback: 'Usar datos para una finalidad no informada viola la LFPDPPP; además ignoras el impacto ambiental.' },
      { id: 'rechazar', texto: 'Rechazar el proyecto por completo', sello: 'RECHAZADO', correcta: false, resultado: 'parcial', efectos: E(-3, 2, 0),
        feedback: 'Proteges los datos, pero renuncias a una innovación legítima que podía hacerse de forma responsable.' },
      { id: 'condicionar', texto: 'Aprobar con consentimiento, minimización de datos, evaluación de impacto y compensación energética', sello: 'CONDICIONADO', correcta: true, efectos: E(6, 10, 10),
        feedback: 'Correcto. Innovación responsable: datos con consentimiento, solo los necesarios, impacto evaluado y energía compensada.' }
    ],
    fundamento: {
      ley: 'LFPDPPP; Reglamento (UE) 2024/1689 (AI Act) como referencia; responsabilidad social y ambiental',
      articulos: 'LFPDPPP: principios de consentimiento, finalidad y proporcionalidad. AI Act: enfoque por niveles de riesgo.',
      razon: 'Usar datos para una <b>finalidad distinta</b> (entrenar IA) requiere informar y obtener consentimiento, y solo deben usarse los datos necesarios. El <b>AI Act</b> europeo propone evaluar los sistemas según su riesgo y sirve como referencia internacional. La <b>responsabilidad social</b> de una empresa de TI incluye el impacto ambiental del cómputo.'
    },
    debio: 'Aprobar solo con consentimiento, minimización de datos, evaluación de impacto y compensación energética.',
    auditoria: {
      pregunta: '¿Qué condición era indispensable para entrenar NovaMind con datos de usuarios?',
      opciones: [
        'Consentimiento y finalidad informada, con minimización de datos (LFPDPPP), además de evaluar el impacto.',
        'Ninguna: si los datos ya están en nuestros servidores, son nuestros.',
        'Registrar el modelo como marca ante el IMPI.',
        'Solo pagar la factura eléctrica a tiempo.'
      ],
      correcta: 0
    }
  }
);
