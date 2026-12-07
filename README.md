# Password, Please — Simulador de cumplimiento ético en TI

Proyecto final de **Ética y Legislación en TI (E-ELTI-3)**. Juego educativo de decisiones estilo revisión de expedientes donde asumes el rol de Oficial de Cumplimiento en **NovaTek**, una startup mexicana con tres productos (**TareaKids**, **NovaShop** y **TalentIA**), durante los cuatro días previos a su auditoría externa.

## Cómo ejecutar el juego

No requiere instalación, servidor ni conexión a internet:

1. Abre [index.html](index.html) directamente con doble clic en cualquier navegador moderno (Chrome, Edge, Firefox).
2. Haz clic en **Nueva partida** para iniciar el Día 1.

## Personalización antes de entregar

Edita [js/data/config.js](js/data/config.js) para colocar los nombres reales del equipo, la institución y la fecha de consulta de las leyes:

- `CONFIG.equipo`: nombres de los integrantes.
- `CONFIG.institucion`: nombre de la escuela o universidad.
- `CONFIG.fechaConsulta`: fecha en que verificaron las fuentes en el DOF / Cámara de Diputados.

## Estructura del proyecto

- `index.html`: punto de entrada.
- `css/styles.css`: diseño del escritorio, expedientes, sellos, modales e impresión.
- `js/data/config.js`: configuración general, personajes, días y modelos éticos.
- `js/data/reglamento.js`: Reglamento interno de NovaTek (Capítulos I a IV).
- `js/data/dia1.js` – `js/data/dia4.js`: los 20 casos base + consecuencias diferidas (`2.0`, `4.5a`, `4.5b`).
- `js/data/legal.js`: pantallas obligatorias de congruencia (Aviso de privacidad, Términos y licencia, Créditos, Inspiración y Bibliografía legal).
- `js/audio.js`: efectos de sonido sintetizados en tiempo real con la Web Audio API (sin archivos de audio externos).
- `js/game.js`: motor completo del juego, auditoría final de la Mtra. Salas e informe imprimible *"Tu expediente"*.
- `LICENSE`: licencia dual (MIT para el código, CC BY-SA 4.0 para el contenido).

## Mecánicas incluidas

- **5 tipos de caso**: Aprobar/Rechazar/Escalar, Detectar errores en un documento, Clasificar (falta ética / infracción / delito), Elegir opción y Casos grises con justificación mediante **Utilitarismo, Deontología o Ética de virtudes**.
- **Consecuencias diferidas**: aprobar el plagio en el Día 1 dispara un reclamo de tercero en el Día 2; lanzar o corregir TalentIA en el Día 1 cambia el caso 4.5 en el Día 4.
- **Indicadores (0–100)**: Reputación, Cumplimiento y Ética personal. Si alguno llega a 0 hay despido y se repite el día.
- **Jefe final (Auditoría)** y **"Tu expediente"** imprimible/exportable a PDF.
- **Privacidad por diseño**: cero recolección de datos, cero cookies, cero librerías o recursos externos.
