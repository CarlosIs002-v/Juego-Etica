/* =========================================================
   Pantallas obligatorias (criterio 7: congruencia)
   Aviso de privacidad · Términos y licencia · Créditos ·
   Inspiración · Bibliografía legal · Cómo jugar
   ========================================================= */

const BIBLIOGRAFIA = [
  { ley: 'Constitución Política de los Estados Unidos Mexicanos (CPEUM)', uso: 'Arts. 1, 6, 7, 8, 16 y 17', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/CPEUM.pdf' },
  { ley: 'Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), DOF 20/03/2025', uso: 'Principios, aviso de privacidad, derechos ARCO, vulneraciones', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf' },
  { ley: 'Ley Federal del Derecho de Autor (LFDA)', uso: 'Arts. 13, 18–21, 24–27, 30, 78, 83, 101–103', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFDA.pdf' },
  { ley: 'Ley Federal de Protección a la Propiedad Industrial (LFPPI)', uso: 'Marcas, patentes y secretos industriales', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPPI.pdf' },
  { ley: 'Código Penal Federal (CPF)', uso: 'Arts. 199 Octies, 211 bis 1 a 211 bis 7, 386, 424 bis', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/CPF.pdf' },
  { ley: 'Código Penal para el Estado de Morelos', uso: 'Art. 150 Bis (violación a la intimidad sexual)', url: 'https://marcojuridico.morelos.gob.mx/' },
  { ley: 'Ley Federal de Protección al Consumidor (LFPC)', uso: 'Arts. 32 y 76 bis', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPC.pdf' },
  { ley: 'Ley Federal para Prevenir y Eliminar la Discriminación (LFPED)', uso: 'Arts. 1 y 9', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPED.pdf' },
  { ley: 'NOM-035-STPS-2018, Factores de riesgo psicosocial en el trabajo', uso: 'Prevención de la violencia laboral', url: 'https://www.dof.gob.mx/nota_detalle.php?codigo=5541828&fecha=23/10/2018' },
  { ley: 'Convenio sobre la Ciberdelincuencia (Budapest, 2001), Consejo de Europa', uso: 'Marco internacional (México: observador)', url: 'https://www.coe.int/en/web/cybercrime/the-budapest-convention' },
  { ley: 'Reglamento (UE) 2024/1689 de Inteligencia Artificial (AI Act)', uso: 'Enfoque por riesgo, referencia internacional', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
  { ley: 'Informe Belmont (1979): principios éticos para la investigación con seres humanos', uso: 'Ética en investigación en línea', url: 'https://www.hhs.gov/ohrp/regulations-and-policy/belmont-report/index.html' },
  { ley: 'GNU General Public License v3', uso: 'Copyleft', url: 'https://www.gnu.org/licenses/gpl-3.0.html' },
  { ley: 'Licencia MIT', uso: 'Licencia permisiva', url: 'https://opensource.org/license/mit' },
  { ley: 'Licencias Creative Commons 4.0', uso: 'Licencias para contenidos', url: 'https://creativecommons.org/licenses/' }
];

const LEGAL = {
  como: {
    titulo: 'Cómo jugar',
    html: () => `
      <p>Eres el <b>Oficial de Cumplimiento</b> de <b>NovaTek</b>, una startup mexicana con tres productos: <b>TareaKids</b> (app educativa para niños), <b>NovaShop</b> (tienda en línea) y <b>TalentIA</b> (IA para seleccionar personal). En cuatro días llega la auditoría.</p>
      <h4>Tu escritorio</h4>
      <ul>
        <li><b>Izquierda:</b> el visitante en turno y su expediente.</li>
        <li><b>Derecha:</b> el Reglamento. Cada día se desbloquea un capítulo nuevo. Si te atoras, usa el botón <b>💡 Pista</b>.</li>
        <li><b>Abajo:</b> tus opciones y el botón para sellar la decisión (también puedes usar las teclas <code>1</code>–<code>4</code>, <code>Enter</code> y <code>R</code>).</li>
      </ul>
      <h4>Tipos de caso</h4>
      <ul>
        <li><b>Aprobar / Rechazar / Escalar</b> una solicitud.</li>
        <li><b>Detectar errores:</b> haz clic en las cláusulas defectuosas del documento y luego decide.</li>
        <li><b>Clasificar:</b> falta ética, infracción administrativa o delito (puede ser más de una).</li>
        <li><b>Elegir</b> la opción correcta (licencia, medida, respuesta).</li>
        <li><b>Caso gris:</b> decide y justifica con un modelo ético: utilitarismo, deontología o virtudes.</li>
      </ul>
      <h4>Indicadores, racha y logros</h4>
      <p><b>Reputación</b>, <b>Cumplimiento legal</b> y <b>Ética personal</b> van de 0 a 100 y empiezan en ${CONFIG.indicadorInicial}. Si cualquiera llega a 0, te despiden y repites el día. Encadenar aciertos sube tu <b>racha 🔥</b>, tu <b>rango</b> y desbloquea <b>logros</b>. Si quieres más reto, activa el <b>Modo Presión</b> (${CONFIG.tiempoPresionSeg} s por expediente) desde la pantalla inicial.</p>
      <h4>Ojo</h4>
      <p>Algunas decisiones <b>regresan</b> más adelante. Al final, la <b>Mtra. Salas</b> audita cinco de tus decisiones, empezando por las que salieron mal.</p>`
  },

  privacidad: {
    titulo: 'Aviso de privacidad',
    html: () => `
      <p class="destacado"><b>Este juego no recaba datos personales.</b></p>
      <p><b>${CONFIG.titulo}</b> se ejecuta por completo en tu navegador. No pide tu nombre, correo ni ningún otro dato; no usa cookies, analítica, publicidad ni servicios de terceros, y no envía información a ningún servidor.</p>
      <p>Tus decisiones y puntajes existen solo en la memoria del navegador mientras juegas y se borran al cerrar o recargar la página. Tampoco se guardan en el almacenamiento local del navegador.</p>
      <p>Si en una versión futura se recabaran datos (por ejemplo, nombre o puntaje), se publicará un aviso de privacidad integral conforme a la LFPDPPP vigente, con la identidad y el domicilio del responsable, las finalidades, los medios para ejercer los derechos ARCO y un contacto.</p>
      <p class="mini">Proyecto escolar sin fines de lucro. Última actualización: ${CONFIG.fechaConsulta}.</p>`
  },

  terminos: {
    titulo: 'Términos de uso y licencia',
    html: () => `
      <h4>Uso</h4>
      <p>${CONFIG.titulo} es un juego educativo creado como proyecto final de <b>${CONFIG.materia}</b>. Su contenido tiene fines didácticos y <b>no constituye asesoría legal</b>. Las leyes cambian: consulta siempre el texto vigente en fuentes oficiales.</p>
      <p>NovaTek, sus productos y sus personajes son ficticios. Cualquier parecido con empresas o personas reales es coincidencia.</p>
      <h4>Licencia del código</h4>
      <p>El código fuente (HTML, CSS y JavaScript) se distribuye bajo la <b>Licencia MIT</b>: puedes usarlo, copiarlo, modificarlo y distribuirlo, incluso con fines comerciales, siempre que conserves el aviso de copyright y de licencia. Se ofrece “tal cual”, sin garantía. Texto completo en el archivo <code>LICENSE</code>.</p>
      <h4>Licencia del contenido</h4>
      <p>Los textos de los casos, el Reglamento, las ilustraciones de personajes y los fondos originales se comparten bajo <b>Creative Commons Atribución-CompartirIgual 4.0 Internacional (CC BY-SA 4.0)</b>: puedes compartirlos y adaptarlos dando crédito al equipo y usando la misma licencia.</p>
      <p class="mini">© ${CONFIG.anio} ${CONFIG.equipo.join(', ')}.</p>`
  },

  creditos: {
    titulo: 'Créditos y atribuciones',
    html: () => `
      <h4>Equipo</h4>
      <ul>${CONFIG.equipo.map(n => `<li>${n}</li>`).join('')}</ul>
      <p>${CONFIG.institucion} · ${CONFIG.materia}</p>
      <h4>Recursos utilizados</h4>
      <table class="tabla-reg">
        <tr><th>Recurso</th><th>Autor / fuente</th><th>Licencia</th></tr>
        <tr><td>Código fuente y motor del juego</td><td>El equipo</td><td>MIT</td></tr>
        <tr><td>Textos de casos y Reglamento</td><td>El equipo</td><td>CC BY-SA 4.0</td></tr>
        <tr><td>Ilustraciones de personajes (<code>img/sprites/</code>)</td><td>Material gráfico del proyecto (personajes principales y secundarios)</td><td>CC BY-SA 4.0</td></tr>
        <tr><td>Fondos de escenarios (<code>img/bg_oficina.png</code>, <code>img/bg_ciberataque.png</code>, <code>img/bg_auditoria.png</code>) y SVG propios</td><td>Generados para el proyecto del equipo</td><td>CC BY-SA 4.0</td></tr>
        <tr><td>Tipografías</td><td>Fuentes del sistema operativo del jugador (no se distribuyen con el juego)</td><td>Las del sistema</td></tr>
        <tr><td>Efectos de sonido</td><td>Generados en tiempo real con la Web Audio API, programados por el equipo</td><td>MIT (parte del código)</td></tr>
        <tr><td>Librerías externas</td><td>Ninguna: JavaScript puro, sin dependencias</td><td>—</td></tr>
      </table>
      <p class="mini">El juego funciona 100 % local, sin solicitudes a servidores externos.</p>`
  },

  inspiracion: {
    titulo: 'Inspiración',
    html: () => `
      <p>La mecánica de este juego combina el <b>género de simulación de inspección de documentos</b> con la puesta en escena y los recursos narrativos de las <b>novelas visuales psicológicas</b>: una fachada amable y pastel que se agrieta bajo presión ética, diálogos con reacciones en vivo y archivos de personajes.</p>
      <p>No usamos el nombre, el arte, la música, los logotipos, los personajes ni la interfaz de <i>Papers, Please</i> ni de <i>Doki Doki Literature Club!</i>. Todo el diseño, los textos, los personajes y la historia de NovaTek son originales del proyecto.</p>
      <p>El contenido se basa en el temario de ${CONFIG.materia}: Unidad I (fundamentos de ética), Unidad II (datos personales y propiedad), Unidad III (delitos informáticos) y Unidad IV (aplicaciones de la ética y la legislación).</p>`
  },

  bibliografia: {
    titulo: 'Bibliografía legal',
    html: () => `
      <p>Fecha de consulta: <b>${CONFIG.fechaConsulta}</b>. Fuentes oficiales: Diario Oficial de la Federación y Cámara de Diputados (Leyes Federales Vigentes).</p>
      <ol class="biblio">
        ${BIBLIOGRAFIA.map(b => `<li><b>${b.ley}</b>. <span class="mini">${b.uso}.</span><br><a href="${b.url}" target="_blank" rel="noopener noreferrer">${b.url}</a></li>`).join('')}
      </ol>
      <p class="mini">Las referencias a artículos son didácticas. Antes de usarlas en un contexto real, verifica el texto vigente.</p>`
  }
};
