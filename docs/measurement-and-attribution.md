# Medición y atribución YouDent

## Estado de publicación

El aviso integral está publicado, sin cambios a sus cláusulas. Se elimina el bloqueo global `tagSettingsReviewed`: GA4 `G-X8S6RBBDXB` se carga exclusivamente con consentimiento analítico. Se pide una elección nueva con la versión de preferencias `integral-v1-analytics-20261126`, porque la opción anterior estaba inhabilitada. Se mantienen denegados `ad_storage`, `ad_user_data` y `ad_personalization`; Google Signals y personalización desactivados. No se instala GTM, Google Ads ni Pixel de Meta.

El mapa externo solo se carga cuando el visitante lo solicita. Los videos solo cargan al reproducirlos.

## Eventos preparados

| Evento | Parámetros permitidos | Interpretación |
|---|---|---|
| `whatsapp_click` | `placement`, `cta_type`, `contact_intent`, `button_id` | Apertura de WhatsApp; no demuestra conversación ni cita |
| `maps_click` | `placement` | Enlace hacia ubicación/ruta |
| `reviews_click` | `placement` | Enlace a reseñas, incluso si comparte destino con Maps |
| `treatment_select` | `item_index`, `treatment_id` | Posición de la opción elegida; sin nombre de especialidad ni diagnóstico |
| `phone_click` | `placement` | Solo cuando se pulsa un enlace `tel:` real; no se añade uno artificial |

Un CTA de valoración genera únicamente `whatsapp_click` con `cta_type=appointment`; no se duplica con otro supuesto evento de conversión. Se eliminó el antiguo evento `contact` y el disparo Meta `Contact`. No se envían textos de WhatsApp, números, nombres, URL de destino, URL completa con consultas, síntomas ni datos clínicos. Los eventos no se marcan automáticamente como conversiones.

## Consentimiento y comprobación

GA4 no se carga antes de la elección ni tras rechazar. Al aceptar Medición de uso se carga una única etiqueta, con analytics_storage concedido y ad_storage/ad_user_data/ad_personalization denegados. La revocación detiene la medición, borra cookies GA y recarga sin la etiqueta. La detección automática de datos personales es una función distinta y no una condición para bloquear toda la analítica.

El responsable confirmó desactivados los clics salientes y formularios automáticos, y los recopiladores específicos ya no aparecen en la configuración pública del destino. Google conserva el detector de búsqueda interna: se eliminan de la URL los parámetros libres que esta web no usa antes de cargar la etiqueta, manteniendo UTM, identificadores válidos y anclas funcionales. Esto impide que un parámetro q recibido en un enlace se convierta en search_term. No se cambia la cuenta.

Las pruebas usan la etiqueta real, no un simulador. Se comprueban respuestas HTTP 204 de /g/collect, datos enviados, un evento por botón, páginas, tratamiento y retirada. HTTP 204 demuestra recepción del envío por Google, no su incorporación a informes. Sin acceso autenticado a GA4, DebugView/Realtime siguen siendo una comprobación de cuenta pendiente; puede abrirse una sesión de depuración con sessionStorage.setItem('youdent.analytics.debug','1'), aceptar analítica y recargar. No se habilita debug globalmente.

## Atribución futura

Los parámetros presentes en la URL se conservan primero solo en memoria. Con una finalidad validada y permiso de atribución, se preservan primer y último origen hasta 30 días en almacenamiento propio. Se aceptan UTM de origen/medio/campaña/id/contenido y GCLID/GBRAID/WBRAID con longitud limitada y sin caracteres de control; los nombres UTM admiten espacios y acentos y los identificadores de clic conservan un formato estricto. No se recoge `utm_term`. La medición analítica consentida recibe los parámetros de campaña permitidos para atribuir la sesión; el almacenamiento propio adicional es independiente. Google aplica sus controles de consentimiento y redacción a los identificadores publicitarios. Sin permiso, no existe persistencia entre sesiones y la atribución puede perderse al abandonar la página.

La API interna `getAttribution()` prepara el contexto para una integración posterior. Actualmente no se añade un identificador al mensaje de WhatsApp, no se modifica el sistema de agenda y no hay un enlace automático entre clic y conversación.

Integración futura, en el sistema propio: crear un `contact_ref` opaco al efectuar un traspaso autorizado; asociarlo al webhook de WhatsApp y después al identificador interno de agenda. Distinguir `conversation_received`, `appointment_booked` y `patient_attended`, con estados reales y deduplicación por identificador de contacto/cita. Un clic web nunca se usa para afirmar esos estados. Mantener los datos clínicos y las identidades dentro de los sistemas de atención.

Cualquier importación offline a Ads requiere revisión separada de consentimiento, políticas de datos de salud y elegibilidad. No enviar diagnósticos, tratamientos de pacientes, nombres, teléfonos ni correos; no activar conversiones mejoradas sanitarias ni audiencias clínicas. No se modifican cuentas ni campañas en esta entrega.

Referencias oficiales: [Consent Mode básico](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic), [verificación en Tag Assistant](https://developers.google.com/tag-platform/security/guides/consent-debugging), [GA4 DebugView](https://support.google.com/analytics/answer/7201382?hl=es).


## Corrección de medición del 26 de noviembre de 2026

La configuración pública del flujo ya no contiene los recopiladores automáticos de salida y formularios; los detectores generales de la etiqueta no implican que esos eventos estén activos en el destino GA4. La detección de datos proporcionados por usuarios permanece configurada en la etiqueta: revisar en Administrar > Flujos de datos > Configurar ajustes de etiquetas > Mostrar todo > Permitir funciones de datos proporcionados por los usuarios. Se recomienda desactivar dicha función y su detección automática para esta web; no se usa como bloqueo de analítica normal. No se modifica la cuenta.

Se corrige la cola gtag al formato oficial Arguments. Las visitas conservan los parámetros de campaña permitidos, sin consultas libres ni fragmentos; el referente externo se limita a su origen. No se envían prefills, enlaces completos de WhatsApp, nombres, teléfonos, correos, expedientes, diagnósticos ni formularios de pacientes. Los códigos de tratamiento describen contenidos públicos consultados, no diagnósticos ni tratamientos de un paciente. Se conservan los eventos existentes; WhatsApp usa whatsapp_click con placement, contact_intent y button_id. navigation_click identifica secciones; treatment_select añade treatment_id del catálogo público.

La prueba de red debe usar la etiqueta real y consentimiento concedido, revisar las respuestas de /g/collect, parámetros y duplicados. Un HTTP 204 demuestra recepción del envío por el endpoint; no demuestra por sí solo su aparición en informes o DebugView. No afirmar acceso a la propiedad sin sesión conectada.
