import Image from "next/image";
import { ArrowUpRight, Clock3, MapPin, MoveUpRight, Star } from "lucide-react";
import { SpecialistHero } from "@/components/specialist-hero";
import { Navigation } from "@/components/navigation";
import { ContactLink, FloatingWhatsApp, WhatsAppIcon } from "@/components/contact";
import { TreatmentExplorer } from "@/components/treatment-explorer";
import { ScannerExperience } from "@/components/scanner-experience";
import { ClinicalCase } from "@/components/clinical-case";
import { LocationMap } from "@/components/location-map";
import { EditorialMotion } from "@/components/motion";
import { clinic, clinicSchema } from "@/lib/clinic";
import { reviews, team } from "@/lib/content";

function Stars() { return <span className="stars" aria-hidden="true">{[0,1,2,3,4].map(i=><Star key={i} size={15} fill="currentColor" strokeWidth={0}/>)}</span>; }

export default function Home() {
  return <>
    <a className="skip-link" href="#contenido">Ir al contenido</a>
    <Navigation/>
    <main id="contenido" tabIndex={-1}>
      <SpecialistHero/>

      <div className="practical-strip wrap"><p><MapPin size={16} aria-hidden="true"/>Félix Cuevas 301 · Piso 1 · Consultorio 107</p><p><Clock3 size={16} aria-hidden="true"/>Atención con previa cita</p><a href="#ubicacion">Cómo llegar <ArrowUpRight size={16} aria-hidden="true"/></a></div>

      <section className="section wrap" id="tratamientos" aria-labelledby="treatment-title">
        <div className="section-intro"><div><p className="eyebrow">01 / Tratamientos</p><h2 id="treatment-title" data-reveal>Cada necesidad,<br/><em>su tratamiento.</em></h2></div><p>Explora las opciones y resuelve tus dudas. La valoración determina qué tiene sentido para tu caso.</p></div>
        <TreatmentExplorer/>
      </section>

      <section className="visit-section" id="experiencia" aria-labelledby="visit-title">
        <span id="nosotros" className="legacy-anchor" aria-hidden="true"/><div className="visit-grid wrap">
          <figure className="visit-photo" data-reveal><Image src="/media/consulta-real.webp" alt="Perla conversa con una paciente en el consultorio de YouDent" fill sizes="(max-width: 800px) 90vw, 550px" className="cover"/><figcaption>Una consulta en YouDent. Conversamos antes de comenzar.</figcaption></figure>
          <div className="visit-copy"><p className="eyebrow">02 / Tu primera visita</p><h2 id="visit-title" data-reveal>Hay espacio<br/>para <em>preguntar.</em></h2><p className="section-description">No necesitas llegar sabiendo qué tratamiento pedir. La primera consulta sirve para conocer tu situación y ordenar los siguientes pasos.</p>
            <ol className="visit-steps">
              <li><span>01</span><div><h3>Nos cuentas qué te trae</h3><p>Síntomas, objetivos, antecedentes y dudas.</p></div></li>
              <li><span>02</span><div><h3>Revisamos y registramos</h3><p>Exploración clínica y los estudios que se indiquen.</p></div></li>
              <li><span>03</span><div><h3>Conoces tus opciones</h3><p>Qué atender, por qué y cómo podría avanzar tu plan.</p></div></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="scanner-section" id="escaneo-3d" aria-label="Escáner intraoral en YouDent"><div className="wrap"><ScannerExperience/></div></section>

      <section className="section wrap team-section" id="equipo" aria-labelledby="team-title">
        <div className="section-intro"><div><p className="eyebrow">04 / El equipo</p><h2 id="team-title" data-reveal>Distintas miradas.<br/><em>Un mismo equipo.</em></h2></div><div><p>Conoce a las personas y las áreas que se reúnen en YouDent. Cuando tu caso lo necesita, el plan se aborda entre especialidades.</p><ContactLink intent="equipo" placement="team" className="text-link">Consultar con el equipo</ContactLink></div></div>
        <div className="team-grid">{team.map(person=><article className="team-member" key={person.name}><div className="portrait"><Image src={`/media/especialista-${person.image}.webp`} alt={`${person.prefix} ${person.name}`} fill sizes="(max-width: 600px) 65vw, (max-width: 1000px) 30vw, 230px" className="cover"/></div><p className="doctor-prefix">{person.prefix}</p><h3>{person.name}</h3><p className="doctor-role">{person.role}</p></article>)}</div>
      </section>

      <section className="case-section wrap" id="casos" aria-label="Caso clínico opcional"><ClinicalCase/></section>

      <section className="reviews-section" id="resenas" aria-labelledby="reviews-title"><div className="wrap">
        <div className="reviews-heading"><div><p className="eyebrow">05 / Experiencias compartidas</p><h2 id="reviews-title" data-reveal>Lo que cuentan<br/><em>después de venir.</em></h2></div><a href={clinic.maps} className="review-score" target="_blank" rel="noopener noreferrer" aria-label="Calificación 4.9 de 5 en Google, ver reseñas"><span>{clinic.rating}</span><div><Stars/><p>en Google</p></div><ArrowUpRight size={21} aria-hidden="true"/></a></div>
        <div className="review-grid">{reviews.map(review=><figure className="review" key={review.name}><span className="quote-mark" aria-hidden="true">“</span><blockquote>{review.quote}</blockquote><figcaption><span className="review-initial" aria-hidden="true">{review.name.charAt(0)}</span><div><strong>{review.name}</strong><span>Fragmento de reseña en Google</span></div></figcaption></figure>)}</div>
        <a className="text-link" href={clinic.maps} target="_blank" rel="noopener noreferrer">Leer reseñas completas en Google <ArrowUpRight size={18} aria-hidden="true"/></a>
      </div></section>

      <section className="section wrap location-section" id="ubicacion" aria-labelledby="location-title"><div className="location-grid"><div><p className="eyebrow">06 / Ven a conocernos</p><h2 id="location-title" data-reveal>Nos vemos<br/>en <em>Del Valle Sur.</em></h2><address><strong>{clinic.address}</strong><span>{clinic.neighborhood}</span><span>Código postal {clinic.postalCode}</span></address><div className="opening-hours"><Clock3 size={19} aria-hidden="true"/><div>{clinic.hours.map(h=><p key={h}>{h}</p>)}<small>Atención con previa cita.</small></div></div><div className="location-actions"><ContactLink placement="location">Agendar una valoración</ContactLink><a className="text-link" href={clinic.maps} target="_blank" rel="noopener noreferrer">Abrir en Google Maps <ArrowUpRight size={17} aria-hidden="true"/></a></div></div><LocationMap/></div></section>

      <section className="closing-section" aria-labelledby="closing-title"><div className="wrap closing-grid"><div><p className="eyebrow light">El siguiente paso es una conversación</p><h2 id="closing-title" data-reveal>Empecemos<br/><em>por tu valoración.</em></h2></div><div><p>Cuéntanos qué necesitas. Por WhatsApp podemos orientarte para agendar tu visita.</p><ContactLink placement="closing" className="button button-aqua"><WhatsAppIcon className="button-whatsapp"/>Hablemos por WhatsApp</ContactLink><small>La indicación de un tratamiento requiere valoración clínica.</small></div></div></section>
    </main>

    <footer className="site-footer wrap"><div className="footer-top"><a href="#inicio" aria-label="Volver al inicio de YouDent"><Image src="/brand/youdent-oficial.svg" alt="YouDent · En tu sonrisa" width={530} height={123} unoptimized className="footer-logo"/></a><p>Odontología integral<br/>Del Valle Sur, Ciudad de México.</p><div className="footer-links"><a href={`mailto:${clinic.email}`}>{clinic.email}<ArrowUpRight size={15} aria-hidden="true"/></a><a href={clinic.instagram} target="_blank" rel="noopener noreferrer">@youdentcdmx <ArrowUpRight size={15} aria-hidden="true"/></a><a href={clinic.facebook} target="_blank" rel="noopener noreferrer">Facebook <ArrowUpRight size={15} aria-hidden="true"/></a></div></div><div className="footer-bottom"><small>© {new Date().getFullYear()} YouDent CDMX.</small><span>En tu sonrisa.</span><a href="#inicio">Volver arriba <MoveUpRight size={14} aria-hidden="true"/></a></div></footer>
    <FloatingWhatsApp/>
    <EditorialMotion/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(clinicSchema).replace(/</g,"\\u003c")}}/>
  </>;
}
