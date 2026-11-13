# YouDent · experiencia web 2026

Rama de trabajo: `feat/youdent-web-experience-2026`. Vista previa local: `http://127.0.0.1:3127/`.

## Recorrido implementado

Hero aprobado → tratamientos explorables → primera consulta → registro digital → equipo → momentos reales del consultorio → casos clínicos voluntarios → experiencias de pacientes → ubicación → conversación por WhatsApp.

El hero aprobado conserva su código, fotografías, secuencia automática de cinco especialistas y controles. El resto usa un campo cromático continuo, fotografía real integrada mediante bordes suaves, titulares con funciones diferentes y movimiento moderado. Las reseñas circulan lentamente, permiten navegación manual y se pausan al interactuar. El escáner se presenta como registro, modelo y explicación dentro de una misma escena por capas.

Las cuatro guías clínicas reutilizan las ilustraciones originales. Sus etapas combinan encuadre uniforme, indicadores, trazos y explicación; no son simulaciones biomecánicas ni predicciones de un tratamiento individual. Las imágenes intraorales se cargan solo al abrir voluntariamente los casos. La secuencia con aislamiento rosa está identificada como un segundo caso, distinto del comparador con aislamiento azul.

## Recursos y procedencia

Los originales permanecen intactos. Las rutas externas de esta tabla son relativas a `C:\Users\mauri\OneDrive\Documentos\PROYECTO`.

| Recurso publicado | Original | Criterio de uso |
| --- | --- | --- |
| Logotipo e isotipo SVG | `LOGO NUEVO/logo youdent (2).pdf`, fuera del proyecto | Extracción de los trazados oficiales, sin redibujar ni deformar |
| Cinco especialistas | `public/images/team_2.jpg` a `team_6.jpg` | Fotografías reales existentes, conservadas; derivados WebP y encuadres uniformes |
| Equipo completo y cierre | `public/images/team_1.jpg` | Fotografía auténtica, ambiente aplicado en CSS |
| Ortodoncia | `public/images/orto.jpg` | Ilustración original: brackets, arco y seguimiento |
| Endodoncia | `public/images/endo.jpg` | Ilustración original: valoración, conductos y restauración |
| Implantes | `public/images/implantes.jpg` | Ilustración original: implante, pilar y corona |
| Restauraciones | `public/images/resi.jpg` | Ilustración conceptual original; los casos reales están separados |
| Periodoncia y cirugía | `public/images/perio.jpg`, `maxilo.jpg` | Ilustraciones originales recuperadas |
| Comparador clínico | `public/images/cambio1.jpg`, `cambio2.jpg` | Caso inicial y restaurado, acceso voluntario |
| Segundo caso por etapas | `public/images/cambio3.jpg` a `cambio6.jpg` | Secuencia fotográfica original, acceso voluntario |
| Escáner: registro | `10/IMG_8940.MOV`, 0.45–5.45 s | Procedimiento real; clip silencioso 720 × 900 |
| Escáner: modelo | `PAUTA 1.1/5.2.MOV`, 10–11.9 s | Modelo auténtico; campo identificador ocultado mediante seguimiento, anatomía intacta |
| Escáner: explicación | `PAUTA 1.1/3.MOV`, 2–5.8 s | Conversación real, sin recuperar sonido de otras campañas |
| Bienvenida | `PAUTA 1.1/2.MOV`, 0.4–3.6 s | Gesto natural de recepción |
| Magnificación óptica | `REEL2/IMG_8116.MOV`, 1–4.6 s | Equipo real; no se presenta como microscopio |
| Modelos de estudio | `REEL2/IMG_8039.MOV`, 3–6.6 s | Relaciones dentales en un articulador |
| Consulta y recepción | `PAUTA 1.1/3.MOV`, 2.8 s; `PAUTA 1.1/07_cierre.mp4`, 2.8 s | Fotogramas auténticos, sin texto promocional temporal |
| Reseñas | Contenido conservado del sitio original | Ocho textos existentes con sus autores; calificación 4.9 confirmada por el usuario |
| Fuentes | Manrope y Newsreader locales; Fraunces existente conservada | Misma dirección aprobada, sin solicitudes a Google Fonts |

Los seis clips se publican sin pista de audio, con H.264, SDR Rec.709 y Fast Start. La conversión HLG evita desaturación global de piel. Hay descripciones visuales VTT. No se carga ningún MP4 antes de solicitar reproducción. No se utilizó música, IA generativa ni servicios de pago.

## Antes y después

- Antes: ilustraciones estáticas, reseñas inmóviles y recursos audiovisuales con menor integración. Ahora: guías de componentes y etapas, reseñas en movimiento y seis clips reales a demanda.
- Antes: dos H1 y un CTA telefónico en la página original. Ahora: un H1 y enlaces de WhatsApp centralizados por intención, conservando un único botón flotante.
- La versión intermedia de las secciones inferiores fue reemplazada; el hero aprobado no se rediseñó.

Las capturas originales y actuales, comprobaciones de integridad y resultados detallados se guardan en `.local-review/`, excluida de Git y del directorio público.

## Validación y revisión

`npm run lint`, TypeScript y `npm run build`. Revisión real en Chrome a 320, 390, 820 y 1440 px, con teclado, navegación móvil, reproducción de los seis clips, comparador y etapas, controles de reseñas, retorno del bucle, movimiento reducido y contenido alternativo sin JavaScript. Revisión visual de secciones y estados de las cuatro guías clínicas.

Los scripts de revisión y preparación no forman parte de la web pública. Requieren las herramientas locales ya disponibles; no instalan dependencias. Los resultados de movimiento reducido y navegación no equivalen a una certificación completa WCAG ni las pruebas locales a mediciones de campo de Core Web Vitals.

## Recuperación y publicación

- Original recuperable: etiqueta `archive/youdent-original-20261112`, commit `50bfd2e`.
- Hero y estado anterior recuperables: `checkpoint/hero-aprobado-20261112`, commit `fc519ca`.
- Git remoto configurado: `https://github.com/pbenitez2026/youdent-web.git`.
- Trabajo y commits locales en la rama de desarrollo. No se ha hecho push, fusión con `main`, cambio de dominio ni despliegue.
- Vercel Preview requiere una sesión autorizada disponible; la revisión actual es local. Analytics y píxel no se ejecutan en esta vista previa.

Referencias de dirección estudiadas: [Lightship](https://lightshiprv.com/), [Snøhetta](https://www.snohetta.com/) y [Polestar](https://www.polestar.com/us/). Se aplicaron principios de continuidad y escala; no se copiaron fotografías, código ni recursos de esas marcas.

## Refinamiento final de prioridades

Se conservaron las proporciones del hero y el control manual de tratamientos, etapas clínicas y contenidos. Se mantuvo el movimiento moderado de reseñas.

Se sustituyó la recepción por `consultorio-jornada.mp4`: 6.3 segundos, 720 × 900, H.264 High, Rec.709 SDR y sin audio. Se montó desde tres originales, sin fotogramas generados: `PAUTA 1.1/3.MOV` (2.0–4.2 s), `REEL2/IMG_8116.MOV` (1.5–3.3 s) y `REEL2/IMG_8039.MOV` (3.1–5.4 s). La secuencia muestra conversación, preparación de magnificación y modelos de estudio; no se presenta como el registro continuo de una sola visita. La recepción anterior se conserva como archivo y no se referencia en la galería.

En ubicación se retiró la fotografía y se dio protagonismo al mapa real de Google con carga diferida, sin máscaras sobre sus controles ni atribución. Los datos de llegada y atención reciben una jerarquía moderada, sin tarjetas nuevas ni cambios en la escala del resto del sitio.

Esta revisión está en un checkout aislado dentro del área de trabajo permitida. Se conservan la historia y las dos etiquetas de respaldo originales. La vista previa es `http://127.0.0.1:3128/`. El repositorio original no recibió estos últimos ajustes: la revisión automática no pudo autorizar esa escritura por un límite de uso del servicio. No es un rechazo por inseguridad.

Lint, TypeScript y compilación optimizada correctos. El montaje nuevo pasó FFprobe y decodificación completa; se revisó su secuencia temporal mediante extracción de fotogramas. Las capturas anteriores se hicieron a escala 1× en escritorio y viewports de 320, 390, 820 y 1440 px. La comprobación visual automatizada de los últimos ajustes a 100% sigue pendiente: Chrome no pudo iniciar su proceso gráfico dentro del contexto restringido. No se desactivó su sandbox ni se modificaron políticas de Windows.

El `turbopack.root` de este checkout tiene una modificación local exclusiva de validación para reutilizar las dependencias instaladas fuera de la carpeta temporal. Esa modificación no se incluye en el commit de la propuesta ni debe copiarse al repositorio original.
