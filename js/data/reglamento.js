/* =========================================================
   Reglamento interno de NovaTek: un capítulo por día.
   Resume el marco ético y jurídico que el jugador consulta.
   ========================================================= */

const REGLAMENTO = [
  {
    cap: 'I', dia: 1, titulo: 'Fundamentos de ética en TI',
    html: `
      <h4>1. Moral, ética y norma jurídica</h4>
      <table class="tabla-reg">
        <tr><th></th><th>Moral</th><th>Ética</th><th>Norma jurídica</th></tr>
        <tr><td>¿Qué es?</td><td>Convicciones personales o de un grupo sobre el bien y el mal.</td><td>Reflexión crítica y razonada sobre lo correcto.</td><td>Regla obligatoria emitida por el Estado.</td></tr>
        <tr><td>Origen</td><td>Cultura, familia, creencias.</td><td>Razonamiento y principios.</td><td>Proceso legislativo.</td></tr>
        <tr><td>Sanción</td><td>Interna (culpa) o social.</td><td>Social, profesional o interna.</td><td>Coercible: multa, prisión, reparación.</td></tr>
      </table>
      <p class="tip">Una conducta puede ser legal pero poco ética, o ética pero no exigida por la ley. El buen profesional cumple la ley <b>y</b> actúa éticamente.</p>

      <h4>2. Valores profesionales en TI</h4>
      <ul>
        <li><b>Honestidad:</b> no plagiar, no ocultar defectos, no mentir sobre datos.</li>
        <li><b>Responsabilidad:</b> responder por las consecuencias de tu trabajo.</li>
        <li><b>Respeto:</b> trato digno a colegas y usuarios; cero acoso o discriminación.</li>
        <li><b>Confidencialidad:</b> proteger la información a la que tienes acceso.</li>
        <li><b>Integridad:</b> evitar y declarar conflictos de interés.</li>
      </ul>

      <h4>3. Modelos de decisión ética</h4>
      <dl>
        <dt>Utilitarismo (consecuencias)</dt><dd>La acción correcta es la que produce más bienestar y menos daño para la mayoría. Cuidado: hay que contar <i>todas</i> las consecuencias, incluidas las de largo plazo.</dd>
        <dt>Deontología (deber/norma)</dt><dd>Hay deberes que se cumplen siempre: respetar la dignidad, decir la verdad, cumplir la ley. Las personas son fines, nunca solo medios.</dd>
        <dt>Ética de virtudes (carácter)</dt><dd>¿Qué haría una persona honesta, justa, prudente y empática? Se centra en quién quieres ser.</dd>
      </dl>
      <p class="tip">En los <b>casos grises</b> deberás elegir con qué criterio justificas tu decisión.</p>

      <h4>4. Referencias de este capítulo</h4>
      <ul>
        <li>Constitución (CPEUM), art. 1.º, último párrafo: prohíbe toda discriminación motivada por origen étnico, género, edad, discapacidad, entre otras.</li>
        <li>Ley Federal para Prevenir y Eliminar la Discriminación (LFPED), arts. 1 y 9.</li>
        <li>NOM-035-STPS-2018: obliga a los centros de trabajo a identificar y prevenir factores de riesgo psicosocial y la violencia laboral.</li>
        <li>Ley Federal de Protección al Consumidor (LFPC), art. 32: publicidad veraz y comprobable.</li>
        <li>Ley Federal del Derecho de Autor (LFDA): el software es una obra protegida.</li>
      </ul>`
  },
  {
    cap: 'II', dia: 2, titulo: 'Datos personales y propiedad intelectual',
    html: `
      <h4>1. Derechos constitucionales</h4>
      <ul>
        <li><b>Art. 6</b> — Libre manifestación de las ideas y derecho de acceso a la información <i>pública</i> (obliga a los sujetos obligados: autoridades, partidos, sindicatos, etc.).</li>
        <li><b>Art. 7</b> — Libertad de difundir opiniones, información e ideas por cualquier medio.</li>
        <li><b>Art. 8</b> — Derecho de petición: los <i>funcionarios y empleados públicos</i> deben responder por escrito y en breve término las peticiones respetuosas.</li>
        <li><b>Art. 16, párr. segundo</b> — Protección de datos personales y derechos <b>ARCO</b>: Acceso, Rectificación, Cancelación y Oposición.</li>
      </ul>
      <p class="tip">No confundas: <b>petición</b> (frente a autoridades) ≠ <b>acceso a información pública</b> (sujetos obligados) ≠ <b>derechos ARCO</b> (frente a quien trata tus datos, incluso particulares).</p>

      <h4>2. LFPDPPP (nueva ley, DOF 20/03/2025)</h4>
      <ul>
        <li><b>Principios:</b> licitud, finalidad, lealtad, consentimiento, calidad, proporcionalidad, información y responsabilidad.</li>
        <li><b>Aviso de privacidad:</b> identidad y domicilio del responsable, datos que se recaban, <b>finalidades</b>, medios para ejercer derechos ARCO y para limitar el uso.</li>
        <li><b>Proporcionalidad (minimización):</b> solo los datos necesarios para la finalidad.</li>
        <li><b>Menores de edad:</b> requieren especial cuidado y el consentimiento de quien ejerce la patria potestad o tutela.</li>
        <li><b>Derechos ARCO:</b> el responsable comunica su determinación en un plazo de 20 días hábiles y, si procede, la hace efectiva en los 15 días hábiles siguientes.</li>
        <li><b>Cancelación con excepciones:</b> se pueden conservar (bloqueados) datos que otra ley obliga a guardar, por ejemplo, los fiscales.</li>
        <li><b>Vulneraciones de seguridad:</b> deben notificarse a los titulares afectados.</li>
        <li><b>Autoridad:</b> la Secretaría Anticorrupción y Buen Gobierno (las funciones del extinto INAI pasaron a ella).</li>
      </ul>

      <h4>3. Ley Federal del Derecho de Autor (LFDA)</h4>
      <ul>
        <li><b>Derechos morales</b> (arts. 18–21): paternidad e integridad de la obra; son irrenunciables.</li>
        <li><b>Derechos patrimoniales</b> (arts. 24–27): explotar, reproducir, distribuir y autorizar.</li>
        <li><b>Transmisión</b> (art. 30): los contratos que transmiten derechos patrimoniales deben constar <b>por escrito</b>.</li>
        <li><b>Obras derivadas</b> (art. 78): solo se explotan con autorización del titular de la obra original.</li>
        <li><b>Obra por encargo</b> (art. 83) y <b>programas de cómputo</b> (arts. 101–114). Art. 103: los programas hechos por empleados en sus funciones pertenecen al empleador.</li>
      </ul>

      <h4>4. Ley Federal de Protección a la Propiedad Industrial (LFPPI)</h4>
      <p>Protege <b>marcas</b>, <b>patentes</b>, diseños industriales y <b>secretos industriales</b>. El registro se tramita ante el IMPI. No se confunde con el derecho de autor.</p>

      <h4>5. Lista de verificación para revisar código</h4>
      <ol>
        <li>¿Cada dependencia tiene licencia compatible con nuestro producto?</li>
        <li>¿Se conservan los avisos de copyright y de licencia?</li>
        <li>¿Imágenes, fuentes y sonidos tienen autor, fuente y licencia?</li>
        <li>¿Hay contrato escrito y cesión de derechos con externos?</li>
      </ol>`
  },
  {
    cap: 'III', dia: 3, titulo: 'Delitos informáticos',
    html: `
      <h4>1. Falta ética, infracción o delito</h4>
      <table class="tabla-reg">
        <tr><th></th><th>Falta ética</th><th>Infracción administrativa</th><th>Delito</th></tr>
        <tr><td>Viola</td><td>Valores, códigos de conducta.</td><td>Leyes y reglamentos administrativos.</td><td>Un tipo penal.</td></tr>
        <tr><td>Sanciona</td><td>La organización o la sociedad.</td><td>Autoridad administrativa (PROFECO, IMPI, SABG…).</td><td>Juez penal.</td></tr>
        <tr><td>Ejemplo</td><td>Mentir a un colega.</td><td>Publicidad engañosa.</td><td>Fraude, acceso ilícito.</td></tr>
      </table>

      <h4>2. Código Penal Federal (CPF)</h4>
      <ul>
        <li><b>Arts. 211 bis 1 a 211 bis 7</b> — Acceso ilícito a sistemas y equipos de informática: conocer, copiar, modificar o destruir información sin autorización.</li>
        <li><b>Art. 386</b> — Fraude: engañar o aprovechar el error de alguien para obtener un lucro indebido.</li>
        <li><b>Art. 424 bis y siguientes</b> — Delitos en materia de derechos de autor, como reproducir o distribuir obras sin autorización con fin de lucro.</li>
        <li><b>Art. 199 Octies</b> (Ley Olimpia) — Violación a la intimidad sexual: divulgar o compartir contenido íntimo sin consentimiento. Pena: 3 a 6 años de prisión y multa.</li>
      </ul>
      <p>En <b>Morelos</b>, el Código Penal estatal sanciona la violación a la intimidad sexual en su art. 150 Bis.</p>

      <h4>3. Ninguna persona puede hacerse justicia por sí misma</h4>
      <p>Art. 17 constitucional. “Hackear de regreso” también es acceso ilícito.</p>

      <h4>4. Respuesta a incidentes</h4>
      <ol>
        <li><b>Contener:</b> bloquear accesos y sesiones.</li>
        <li><b>Preservar evidencia</b> con cadena de custodia (registros, copias forenses).</li>
        <li><b>Denunciar</b> ante la Fiscalía o la policía cibernética.</li>
        <li><b>Notificar</b> a los titulares si hubo vulneración de datos (LFPDPPP).</li>
        <li><b>Prevenir:</b> capacitación, autenticación multifactor (MFA), baja de accesos el día de la salida.</li>
      </ol>

      <h4>5. Marcos internacionales</h4>
      <ul>
        <li><b>Convenio de Budapest</b> sobre ciberdelincuencia (Consejo de Europa, 2001): México participa como observador y no es Estado parte.</li>
        <li><b>Reglamento (UE) 2024/1689</b> (AI Act): clasifica los sistemas de IA por nivel de riesgo. Los sistemas de selección de personal se consideran de <b>alto riesgo</b>. Lo usamos como referencia internacional.</li>
      </ul>`
  },
  {
    cap: 'IV', dia: 4, titulo: 'Aplicaciones de la ética y la legislación',
    html: `
      <h4>1. Copyright y copyleft</h4>
      <table class="tabla-reg">
        <tr><th>Licencia</th><th>Tipo</th><th>¿Derivados cerrados?</th></tr>
        <tr><td>MIT</td><td>Permisiva</td><td>Sí, basta conservar el aviso.</td></tr>
        <tr><td>GPL v3</td><td>Copyleft</td><td>No: los derivados distribuidos deben ser GPL.</td></tr>
        <tr><td>Propietaria</td><td>Todos los derechos reservados</td><td>No se abre el código.</td></tr>
        <tr><td>Creative Commons</td><td>Para contenidos (texto, imagen, audio)</td><td>BY-SA obliga a compartir igual; no se recomienda para código.</td></tr>
      </table>
      <p class="tip"><b>Licencia ≠ cesión.</b> Una licencia autoriza usos sin transferir la titularidad. La cesión (transmisión de derechos patrimoniales) sí la transfiere y debe constar por escrito (LFDA art. 30).</p>

      <h4>2. Comercio electrónico (LFPC)</h4>
      <ul>
        <li><b>Art. 32:</b> la publicidad debe ser veraz, comprobable y clara, sin inducir a error.</li>
        <li><b>Art. 76 bis:</b> antes de la compra, el proveedor informa su domicilio físico, teléfonos y medios de reclamación; términos, condiciones, costos, cargos adicionales y formas de pago; evita prácticas engañosas y da seguridad a la transacción.</li>
      </ul>

      <h4>3. Ética en la investigación en línea</h4>
      <p>Principios del Informe Belmont: <b>respeto a las personas</b> (consentimiento informado), <b>beneficencia</b> (minimizar el daño) y <b>justicia</b>. Que un dato sea “público” no significa que se pueda usar sin límites, menos aún si es de menores.</p>

      <h4>4. Redes sociales y publicidad</h4>
      <p>El contenido pagado debe identificarse como publicidad. Ocultarlo engaña al consumidor (LFPC art. 32) y daña la confianza.</p>

      <h4>5. Sesgos algorítmicos</h4>
      <ul>
        <li>Variables <b>proxy</b> (años desde la graduación, huecos laborales) pueden discriminar indirectamente por edad o género.</li>
        <li>Medir el sesgo por grupo, corregirlo, documentarlo y auditarlo.</li>
        <li><b>Rendición de cuentas:</b> comunicar con transparencia los fallos y cómo se corrigieron.</li>
      </ul>`
  }
];
