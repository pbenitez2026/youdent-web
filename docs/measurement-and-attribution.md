# Medición y atribución YouDent

## Estado de publicación

El aviso integral está publicado en `/aviso-de-privacidad`, versión institucional 1.0 del 26 de noviembre de 2026. `noticeReady=true`; las preferencias permiten aceptar y retirar atribución propia de 30 días y recordar la elección hasta 180 días. GA4 conserva `G-X8S6RBBDXB`, con `tagSettingsReviewed=false`: no se carga ni envía eventos mientras su configuración de cuenta mantenga medición automática de enlaces/formularios y datos proporcionados por usuarios. La responsable indicó que no puede modificar esos ajustes ahora. Meta y Google Ads permanecen desactivados; no se instala GTM.

El mapa externo solo se carga cuando el visitante lo solicita. Los videos solo cargan al reproducirlos.

## Eventos preparados

| Evento | Parámetros permitidos | Interpretación |
|---|---|---|
| `whatsapp_click` | `placement`, `cta_type` | Apertura de WhatsApp; no demuestra conversación ni cita |
| `maps_click` | `placement` | Enlace hacia ubicación/ruta |
| `reviews_click` | `placement` | Enlace a reseñas, incluso si comparte destino con Maps |
| `treatment_select` | `item_index` | Posición de la opción elegida; sin nombre de especialidad ni diagnóstico |
| `phone_click` | `placement` | Solo cuando se pulsa un enlace `tel:` real; no se añade uno artificial |

Un CTA de valoración genera únicamente `whatsapp_click` con `cta_type=appointment`; no se duplica con otro supuesto evento de conversión. Se eliminó el antiguo evento `contact` y el disparo Meta `Contact`. No se envían textos de WhatsApp, números, nombres, URL de destino, URL completa con consultas, síntomas ni datos clínicos. Los eventos no se marcan automáticamente como conversiones.

## Condiciones para activar después

1. Incorporar el aviso validado y sus finalidades reales, responsables, proveedores, derechos y contacto, con revisión jurídica.
2. Acceder a GA4 y revisar Enhanced Measurement. Desactivar la recopilación automática de clics salientes/formularios y cualquier captura de URL que pudiera incluir mensajes de WhatsApp o información sensible. No asumir que `send_page_view=false` desactiva todas las mediciones automáticas.
3. Desactivar Medición mejorada y las funciones de datos proporcionados por usuarios en la cuenta; verificar su configuración efectiva. Solo entonces activar `tagSettingsReviewed`, mantener el consentimiento previo y probar recepción con Tag Assistant y DebugView. La publicación del aviso no depende de este ajuste.
4. Probar desde Tag Assistant: sesión limpia sin etiquetas antes de aceptar; rechazo sin etiquetas; aceptación de analítica con una sola etiqueta/configuración; un clic, un evento; revocación, eliminación de cookies de medición y recarga bloqueada. Publicidad, Google Signals y personalización siguen denegados.
5. En GA4 DebugView comprobar recepción, parámetros, ausencia de duplicados y de datos sensibles. Esta implementación no implica acceso ni verificación de DebugView, objetivos de Ads, atribución comercial ni recepción efectiva en cuentas. Los ensayos automatizados usan un script Google simulado sin enviar datos a la propiedad.

## Atribución futura

Los parámetros presentes en la URL se conservan primero solo en memoria. Con una finalidad validada y permiso de atribución, se preservan primer y último origen hasta 30 días en almacenamiento propio. Se aceptan UTM de origen/medio/campaña/id/contenido y GCLID/GBRAID/WBRAID con longitud limitada y sin caracteres de control; los nombres UTM admiten espacios y acentos y los identificadores de clic conservan un formato estricto. No se recoge `utm_term`. No se mandan estos identificadores a Google desde los eventos. Sin permiso, no existe persistencia entre sesiones y la atribución puede perderse al abandonar la página.

La API interna `getAttribution()` prepara el contexto para una integración posterior. Actualmente no se añade un identificador al mensaje de WhatsApp, no se modifica el sistema de agenda y no hay un enlace automático entre clic y conversación.

Integración futura, en el sistema propio: crear un `contact_ref` opaco al efectuar un traspaso autorizado; asociarlo al webhook de WhatsApp y después al identificador interno de agenda. Distinguir `conversation_received`, `appointment_booked` y `patient_attended`, con estados reales y deduplicación por identificador de contacto/cita. Un clic web nunca se usa para afirmar esos estados. Mantener los datos clínicos y las identidades dentro de los sistemas de atención.

Cualquier importación offline a Ads requiere revisión separada de consentimiento, políticas de datos de salud y elegibilidad. No enviar diagnósticos, tratamientos de pacientes, nombres, teléfonos ni correos; no activar conversiones mejoradas sanitarias ni audiencias clínicas. No se modifican cuentas ni campañas en esta entrega.

Referencias oficiales: [Consent Mode básico](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic), [verificación en Tag Assistant](https://developers.google.com/tag-platform/security/guides/consent-debugging), [GA4 DebugView](https://support.google.com/analytics/answer/7201382?hl=es).
