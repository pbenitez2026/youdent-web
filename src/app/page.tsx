import Image from "next/image";
import { PrivacySettingsButton } from "@/components/privacy-controls";
import { ArrowUpRight, Clock3, MapPin, MoveUpRight, Star } from "lucide-react";
import { SpecialistHero } from "@/components/specialist-hero";
import { Navigation } from "@/components/navigation";
import { ContactLink, FloatingWhatsApp, WhatsAppIcon } from "@/components/contact";
import { TreatmentExplorer } from "@/components/treatment-explorer";
import { ScannerExperience } from "@/components/scanner-experience";
import { RealFilm } from "@/components/real-film";
import experienceStyles from "@/components/patient-experience.module.css";
import { MovingReviews } from "@/components/moving-reviews";
import { ClinicalCase } from "@/components/clinical-case";
import { LocationMap } from "@/components/location-map";
import { EditorialMotion } from "@/components/motion";
import { clinic, clinicSchema, type ContactIntent } from "@/lib/clinic";
import { team } from "@/lib/content";
import { patientFilms } from "@/lib/patient-films";

function Stars() { return <span className="stars" aria-hidden="true">{[0,1,2,3,4].map(i => <Star key={i} size={16} fill="currentColor" strokeWidth={0}/>)}</span>; }
const teamIntents: Record<string, ContactIntent> = { "Perla Benítez": "restauraciones", "Sandra Camacho": "periodoncia", "Christel Ramírez": "ortodoncia", "Marco Maturano": "cirugia", "Verónica Téllez": "valoracion" };

export default function Home() {
  return <>
    <a className="skip-link" href="#contenido">Ir al contenido</a>
    <Navigation/>
    <main id="contenido" tabIndex={-1}>
      <SpecialistHero/>
      <div className="site-flow">
        <div className="flow-arrival"><div className="practical-strip wrap"><div className="practical-place"><MapPin size={21} aria-hidden="true"/><p><strong>Del Valle Sur · CDMX</strong><span>Félix Cuevas 301 · Consultorio 107</span></p></div><div className="practical-appointment"><Clock3 size={21} aria-hidden="true"/><p><strong>Atención con previa cita</strong><span>Lunes a sábado</span></p></div><a className="practical-route" href="#ubicacion">Cómo llegar <ArrowUpRight size={21} aria-hidden="true"/></a></div></div>

        <section className="section wrap treatments-section" id="tratamientos" aria-labelledby="treatment-title">
          <div className="section-intro treatment-intro"><div><p className="eyebrow">Tratamientos</p><h2 id="treatment-title" data-reveal>Atención para lo que necesitas</h2></div><p>Una molestia, tu mordida, las encías o una pieza por restaurar. Encuentra el área que puede ayudarte y conoce cómo dar el primer paso.</p></div>
          <TreatmentExplorer/>
        </section>

        <section className="visit-section" id="experiencia" aria-labelledby="visit-title">
          <span id="nosotros" className="legacy-anchor" aria-hidden="true"/>
          <div className={`visit-grid wrap ${experienceStyles.consultationGrid}`}>
            <figure className={experienceStyles.consultationVisual} data-depth><RealFilm film={patientFilms.consulta} label="Conoce cómo trabajamos" summary="De la conversación a los siguientes pasos" description="Recorrido por el trabajo real de YouDent: consultorio, conversación con una paciente, exploración, preparación del equipo, atención clínica y explicación"/><figcaption>De la valoración al trabajo clínico · Video sin audio</figcaption></figure>
            <div className={`visit-copy ${experienceStyles.consultationCopy}`}><div className={experienceStyles.consultationIntro}><p className="eyebrow">La primera consulta</p><h2 id="visit-title" className="editorial-heading" data-reveal>Una consulta empieza contigo</h2><p className="section-description">No necesitas saber qué tratamiento pedir. La valoración permite revisar tu salud bucal, entender lo que te preocupa y conocer los siguientes pasos.</p></div>
              <div className={experienceStyles.consultationDetails}><ol className="visit-steps">
                <li><span>01</span><div><h3>Tu motivo de consulta</h3><p>Nos compartes tus molestias, antecedentes y lo que te gustaría atender.</p></div></li>
                <li><span>02</span><div><h3>Exploración y registros</h3><p>Revisamos tu boca. Si necesitas estudios adicionales, te explicamos para qué.</p></div></li>
                <li><span>03</span><div><h3>Hallazgos y siguientes pasos</h3><p>Conoces las prioridades, las opciones de atención y qué hace falta antes de decidir.</p></div></li>
              </ol>
              <p className={experienceStyles.consultationNote}>La atención continúa con la preparación y los procedimientos que se indiquen para tu caso.</p><ContactLink placement="first_visit" className="button button-glass">Agenda tu primera valoración</ContactLink></div>
            </div>
          </div>
        </section>

        <section className="scanner-section" id="escaneo-3d" aria-label="Escáner intraoral en YouDent"><div className="wrap"><ScannerExperience/></div></section>

        <section className="section team-section" id="equipo" aria-labelledby="team-title"><div className="wrap">
          <div className="section-intro"><div><p className="eyebrow">El equipo</p><h2 id="team-title" data-reveal>Un equipo para cuidar de ti</h2></div><div><p>Cinco profesionales, distintas especialidades. Tu necesidad orienta quién te atiende y cuándo conviene colaborar entre áreas.</p><ContactLink intent="equipo" placement="team" className="text-link">Consultar con el equipo</ContactLink></div></div>
          <div className="team-grid">{team.map(person => <article className="team-member" key={person.name}><div className="portrait" data-depth><Image src={`/media/especialista-${person.image}.webp`} alt={`${person.prefix} ${person.name}`} fill sizes="(max-width: 600px) 72vw, (max-width: 1000px) 40vw, 270px" className="cover"/></div><p className="doctor-prefix">{person.prefix}</p><h3>{person.name}</h3><p className="doctor-role">{person.role}</p><ContactLink intent={teamIntents[person.name]} placement="team_specialist" className="doctor-contact" label={`Consultar ${person.role} con ${person.prefix} ${person.name}`}>Consultar esta área</ContactLink></article>)}</div>
        </div></section>

        <section className="case-section wrap" id="casos" aria-label="Caso clínico opcional"><ClinicalCase/></section>

        <section className="reviews-section" id="resenas" aria-labelledby="reviews-title">
          <div className="wrap reviews-heading"><div><p className="eyebrow">Experiencias compartidas</p><h2 id="reviews-title" data-reveal>Lo que queda después de la visita</h2></div><a href={clinic.maps} className="review-score" data-measure="reviews" data-placement="reviews_score" target="_blank" rel="noopener noreferrer" aria-label="Calificación 4.9 de 5 en Google, ver reseñas"><span>{clinic.rating}</span><div><Stars/><p>en Google</p></div><ArrowUpRight size={22} aria-hidden="true"/></a></div>
          <MovingReviews/>
          <div className="wrap"><a className="text-link" href={clinic.maps} data-measure="reviews" data-placement="reviews_link" target="_blank" rel="noopener noreferrer">Leer reseñas completas en Google <ArrowUpRight size={17} aria-hidden="true"/></a></div>
        </section>

        <section className="section location-section" id="ubicacion" aria-labelledby="location-title"><div className="wrap location-grid"><div><p className="eyebrow">Nos vemos en</p><h2 id="location-title" className="editorial-heading" data-reveal>Del Valle Sur</h2><address><strong>{clinic.address}</strong><span>{clinic.neighborhood}</span><span>Código postal {clinic.postalCode}</span></address><div className="opening-hours"><Clock3 size={19} aria-hidden="true"/><div>{clinic.hours.map(h => <p key={h}>{h}</p>)}<small>Atención con previa cita</small></div></div><div className="location-actions"><ContactLink placement="location" className="button button-glass">Agendar una valoración</ContactLink><a className="text-link" href={clinic.maps} data-measure="maps" data-placement="location" target="_blank" rel="noopener noreferrer">Abrir en Google Maps <ArrowUpRight size={17} aria-hidden="true"/></a></div></div><LocationMap/></div></section>

        <section className="closing-section" aria-labelledby="closing-title">
          <div className="closing-portrait" aria-hidden="true"><Image src="/media/equipo-hero.webp" alt="" fill sizes="(max-width: 800px) 100vw, 70vw" className="cover"/></div>
          <div className="wrap closing-grid"><div><p className="eyebrow light">El siguiente paso</p><h2 id="closing-title" data-reveal>Hablemos de <em>lo que necesitas</em></h2><p>Cuéntanos qué te trae. Por WhatsApp podemos orientarte para agendar tu visita.</p><ContactLink placement="closing" className="button button-glass"><WhatsAppIcon className="button-whatsapp"/>Agenda una valoración</ContactLink><small>La indicación de un tratamiento requiere valoración clínica.</small></div></div>
        </section>
      </div>
    </main>
    <footer className="site-footer campaign-footer"><div className="wrap"><div className="footer-top"><a href="#inicio" aria-label="Volver al inicio de YouDent"><Image src="/brand/youdent-oficial.svg" alt="YouDent · En tu sonrisa" width={530} height={123} unoptimized className="footer-logo"/></a><p>Odontología integral<br/>Del Valle Sur, Ciudad de México</p><div className="footer-links"><a href={`mailto:${clinic.email}`}>{clinic.email}<ArrowUpRight size={15} aria-hidden="true"/></a><a href={clinic.instagram} target="_blank" rel="noopener noreferrer">@youdentcdmx <ArrowUpRight size={15} aria-hidden="true"/></a><a href={clinic.facebook} target="_blank" rel="noopener noreferrer">Facebook <ArrowUpRight size={15} aria-hidden="true"/></a></div></div><div className="footer-bottom"><a href="/aviso-de-privacidad">Aviso de privacidad</a><PrivacySettingsButton/><small>© {new Date().getFullYear()} YouDent CDMX</small><span>En tu sonrisa</span><a href="#inicio">Volver arriba <MoveUpRight size={14} aria-hidden="true"/></a></div></div></footer>
    <FloatingWhatsApp/>
    <EditorialMotion/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(clinicSchema).replace(/</g,"\\u003c")}}/>
  </>;
}
