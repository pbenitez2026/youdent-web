import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FloatingWhatsApp, WhatsAppIcon } from "@/components/contact";
import { PrivacySettingsButton } from "@/components/privacy-controls";
import { clinic, whatsappUrl } from "@/lib/clinic";
import { reviews } from "@/lib/content";
import s from "./landing.module.css";

export const metadata: Metadata = {
  title: "Valoración y limpieza dental en Del Valle | YouDent",
  description: "Valoración $650, limpieza $900 o ambas por $1,000 MXN. Los $650 de tu valoración se descuentan de tu último pago al completar el plan integral. YouDent, Del Valle Sur.",
  alternates: { canonical: "/valoracion-limpieza" },
  openGraph: {
    title: "Tu consulta no es un gasto aparte. Es parte de tu tratamiento. | YouDent",
    description: "Conoce nuestras opciones de valoración y limpieza dental en Del Valle Sur, CDMX. Solicita tu cita por WhatsApp.",
    url: "/valoracion-limpieza", locale: "es_MX", type: "website",
    images: [{ url: "/media/equipo-hero.webp", width: 1000, height: 898, alt: "Equipo de YouDent en su clínica de Del Valle Sur" }],
  },
};

// Reuse the official destination and the existing delegated, consent-aware measurement.
const booking = new URL(whatsappUrl("valoracion"));
booking.searchParams.set("text", "Hola, me interesa agendar una valoración en YouDent y conocer la opción con limpieza dental");
function Booking({ placement, children = "Agenda tu valoración", compact = false }: { placement: string; children?: ReactNode; compact?: boolean }) {
  return <a className={`${s.cta} ${compact ? s.compact : ""}`} href={booking.href} target="_blank" rel="noopener noreferrer" data-contact={placement} data-contact-intent="valoracion">
    <WhatsAppIcon className={s.waIcon} />{children}
  </a>;
}

export default function ValuationLanding() {
  const review = reviews.find(item => item.name === "Alejandra Nava");
  return <div className={s.landing}>
    <a className="skip-link" href="#contenido">Ir al contenido</a>
    <header className={s.header}>
      <div className={`${s.wrap} ${s.nav}`}>
        <Link href="/" aria-label="YouDent, página principal"><Image className={s.logo} src="/brand/youdent-oficial.svg" width={530} height={123} alt="YouDent" priority /></Link>
        <nav aria-label="Navegación de valoración y limpieza"><a href="#servicios">Opciones de visita</a><a href="#beneficio">Cómo funciona el abono</a><a href="#ubicacion">Ubicación</a></nav>
        <Booking placement="campaign_header" compact>Agenda tu valoración</Booking>
      </div>
    </header>
    <main id="contenido">
      <section className={`${s.wrap} ${s.hero}`} aria-labelledby="landing-title">
        <div className={s.heroCopy}>
          <p className={s.kicker}>Tu primera visita · Del Valle Sur, CDMX</p>
          <h1 id="landing-title"><span>Tu consulta no es un gasto aparte.</span>{" "}<em>Es parte de tu tratamiento.</em></h1>
          <p className={s.intro}>En YouDent, los $650 de tu valoración se descuentan de tu último pago <strong>al completar tu plan integral de tratamiento.</strong></p>
          <div className={s.heroOffer}><span>Valoración + limpieza dental</span><p><strong>$1,000</strong> <span>MXN</span></p></div>
          <div className={s.heroBenefit}><p className={s.hook}>Tu limpieza puede representar solo <strong>$350</strong>.</p><p className={s.heroCondition}>Costo efectivo al completar tu plan integral y recibir el abono final de $650.</p><p className={s.individual}>Pagas inicialmente $1,000 por valoración + limpieza. Limpieza individual: $900 MXN.</p></div>
          <Booking placement="campaign_hero" />
          <p className={s.ctaNote}>Solicita tu horario por WhatsApp</p>
        </div>
        <figure className={s.heroPhoto}>
          <Image src="/media/consulta-real.webp" alt="Explicación del diagnóstico en el consultorio de YouDent" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 45vw, 560px" preload className={s.cover} />
        </figure>
      </section>

      <section id="servicios" className={`${s.wrap} ${s.services}`} aria-labelledby="options-title">
        <div className={s.sectionHeading}><p className={s.kicker}>TU PRIMERA VISITA, A TU MEDIDA</p><h2 id="options-title">Elige cómo <em>comenzar.</em></h2><p>Precios claros desde el primer paso. Todos los importes están expresados en pesos mexicanos (MXN).</p></div>
        <div className={s.priceList}>
          <div className={s.priceRow}><span className={s.optionNumber}>01</span><div><h3>Valoración dental</h3><p>Exploración, diagnóstico y explicación de hallazgos.</p></div><strong>$650 <small>MXN</small></strong></div>
          <div className={s.priceRow}><span className={s.optionNumber}>02</span><div><h3>Limpieza dental individual</h3><p>Limpieza profesional de acuerdo con la valoración clínica.</p></div><strong>$900 <small>MXN</small></strong></div>
          <div className={`${s.priceRow} ${s.combined}`}><span className={s.optionNumber}>03</span><div><span className={s.optionTag}>VALORACIÓN + LIMPIEZA</span><h3>Conoce. Cuida. Continúa.</h3><p>Tu diagnóstico y tu limpieza en una misma opción de visita.</p></div><strong>$1,000 <small>MXN</small></strong></div>
        </div>
        <section id="valoracion" className={s.clinical} aria-labelledby="clinical-title">
          <header className={s.clinicalHeader}>
            <div><p className={s.kicker}>INCLUIDO EN TU VALORACIÓN</p><h2 id="clinical-title">Un diagnóstico que puedes <em>ver, entender y decidir</em></h2></div>
            <p>Tu primera visita reúne evaluación clínica, herramientas diagnósticas y una visión integral de tu salud bucal.</p>
          </header>
          <div className={s.clinicalFeature}>
            <figure className={s.diagnosticPhoto}>
              <Image src="/media/diagnostico-digital-original.webp" alt="Una doctora de YouDent señala un modelo intraoral en la pantalla para explicarlo" width={1680} height={2040} quality={85} sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1100px) calc((100vw - 104px) / 2), 560px" />
              <figcaption>La imagen como apoyo para comprender los hallazgos.</figcaption>
            </figure>
            <div className={s.clinicalReading}>
              <article data-clinical-argument="evaluation"><p className={s.argumentLabel}>01 · EVALUACIÓN CLÍNICA</p><h3>Con fundamento,<br /><em>desde el diagnóstico.</em></h3><p>Exploramos tu salud bucal y realizamos las radiografías periapicales necesarias. Interpretamos los estudios y te explicamos los hallazgos con claridad.</p></article>
              <article data-clinical-argument="technology"><p className={s.argumentLabel}>02 · TECNOLOGÍA PARA COMPRENDER</p><h3>Verlo ayuda <em>a entenderlo.</em></h3><p>Cuando está clínicamente indicado, el escáner intraoral aporta imágenes que pueden ayudarte a visualizar y comprender las condiciones de tu boca.</p></article>
            </div>
          </div>
          <div className={s.clinicalContinuation}>
            <article data-clinical-argument="specialties"><p className={s.argumentLabel}>03 · VISIÓN MULTIDISCIPLINARIA</p><h3>Un diagnóstico.<br /><em>Distintas especialidades cuando las necesitas.</em></h3><p>Coordinamos la participación de especialistas de distintas áreas cuando tu caso lo requiere.</p></article>
            <article data-clinical-argument="plan"><p className={s.argumentLabel}>04 · UN PLAN CLARO PARA CONTINUAR</p><h3>Tu tratamiento,<br /><em>a tu ritmo</em></h3><p>Un plan claro, atención por etapas y opciones de pago que se adaptan a ti.</p><p>Conoces tus necesidades, alternativas y prioridades. Cuando corresponde, elaboramos un plan integral con procedimientos, etapas y un <strong>presupuesto documentado</strong>, para que sepas qué se propone y cuánto cuesta.</p><p className={s.paymentOptions}>Meses sin intereses disponibles en tratamientos seleccionados<span>Sujetos a condiciones. Consúltalas al solicitar tu plan.</span></p></article>
          </div>
          <div className={s.clinicalAction}><Booking placement="campaign_clinical" /></div>
        </section>
      </section>

      <section id="beneficio" className={s.benefit} aria-labelledby="benefit-title">
        <div className={`${s.wrap} ${s.benefitIntro}`}>
          <div><p className={s.kicker}>DE TU PRIMERA VISITA AL SALDO FINAL</p><h2 id="benefit-title">Tu valoración,<br /><em>parte de tu tratamiento.</em></h2></div>
          <div className={s.benefitTerms}>
            <p>Pagas $650 por tu valoración o $1,000 por valoración + limpieza. En esa visita realizamos el diagnóstico y elaboramos tu plan integral.</p>
            <p>Realizas y pagas los procedimientos a lo largo de las citas necesarias. <strong>Únicamente al completar el plan integral, abonamos los $650 de la valoración al saldo final.</strong></p>
            <p>Es un solo abono al total del plan, no a cada procedimiento. No necesitas iniciar un procedimiento el día de tu valoración.</p>
            <p className={s.termsSummary}>Si contrataste valoración + limpieza por $1,000 y después completaste tu plan y recibiste el abono de $650, tu limpieza representa un costo efectivo de $350. La limpieza individual cuesta $900.</p>
            <div className={s.benefitAction}><Booking placement="campaign_benefit" /></div>
          </div>
        </div>
      </section>

      <section className={`${s.wrap} ${s.trust}`} aria-labelledby="trust-title">
        <figure className={s.teamPhoto}><Image src="/media/equipo-hero.webp" width={1000} height={898} sizes="(max-width: 700px) 100vw, 50vw" alt="Equipo multidisciplinario de YouDent en su clínica" className={s.cover} /><figcaption>El equipo de YouDent · Del Valle Sur</figcaption></figure>
        <div className={s.trustCopy}><p className={s.kicker}>PERSONAS QUE TE ACOMPAÑAN</p><h2 id="trust-title">Un diagnóstico claro.<br /><em>Un equipo cercano.</em></h2><p>La atención multidisciplinaria permite mirar tu salud bucal de manera integral y explicarte los siguientes pasos con claridad.</p><Link className={s.textLink} href="/#equipo">Conoce a nuestros especialistas</Link>
          {review && <figure className={s.review}><blockquote>“{review.quote}”</blockquote><figcaption>{review.name} <span>· Reseña disponible en nuestro sitio</span></figcaption></figure>}
        </div>
      </section>

      <section id="ubicacion" className={`${s.wrap} ${s.close}`} aria-labelledby="close-title">
        <div className={s.closeIntro}><p className={s.kicker}>ESTAMOS CERCA DE TI</p><h2 id="close-title">Da el primer paso<br />con un <em>diagnóstico claro.</em></h2><Booking placement="campaign_close" /><p>Solicitar un horario por WhatsApp no confirma una cita.<br />Nuestro equipo te ayudará a agendarla.</p></div>
        <div className={s.visitDetails}><address><span>VISÍTANOS EN DEL VALLE SUR</span><strong>{clinic.address}</strong><p>{clinic.neighborhood} · C. P. {clinic.postalCode}</p></address><div className={s.hours}><span>HORARIOS DE ATENCIÓN</span>{clinic.hours.map(hour => <p key={hour}>{hour}</p>)}</div><a className={s.textLink} href={clinic.maps} target="_blank" rel="noopener noreferrer" data-placement="map_route" data-measure="maps">Ver cómo llegar en Google Maps</a></div>
      </section>
    </main>
    <footer className={`${s.wrap} ${s.footer}`}><Link href="/" aria-label="Volver a YouDent"><Image src="/brand/youdent-oficial.svg" width={530} height={123} alt="YouDent" className={s.footerLogo} /></Link><div><Link href="/aviso-de-privacidad">Aviso de privacidad</Link><PrivacySettingsButton /><Link href="/">Explora nuestra clínica</Link></div><p>© 2026 YouDent CDMX</p></footer>
    <FloatingWhatsApp />
  </div>;
}
