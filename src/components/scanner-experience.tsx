import { ContactLink } from "./contact";
import { RealFilm } from "./real-film";
import { patientFilms } from "@/lib/patient-films";
import styles from "./patient-experience.module.css";

export function ScannerExperience() {
  return <div className={styles.scanner}>
    <div className={styles.scannerHeading}>
      <div><p className={styles.scannerEyebrow}>Escáner intraoral</p><h2 data-reveal>Del escaneo a <em>un modelo digital</em></h2></div>
      <p>Primero registramos la superficie de los dientes. Después podemos recorrer ese registro desde distintos ángulos y mirarlo contigo.</p>
    </div>
    <div className={styles.scannerLayout}>
      <figure className={styles.scannerFigure}>
        <RealFilm film={patientFilms.escaner} label="Ver el recorrido digital" summary="Captura, modelo y lectura en pantalla"
          description="Demostración real en YouDent: equipo en consulta, Perla capturando la superficie dental y dos vistas del modelo digital auténtico. Los datos identificables de pantalla se han ocultado"
          sizes="(max-width: 800px) 100vw, 760px"/>
        <figcaption>Captura y modelo reales en YouDent · Video sin audio</figcaption>
      </figure>
      <div className={styles.scannerUse}>
        <div>
          <p className={styles.detailEyebrow}>Lo que permite observar</p>
          <h3>La forma de tus dientes, desde otra perspectiva</h3>
          <p>La captura se convierte en una representación tridimensional. Al girarla, podemos observar superficies y relaciones entre los dientes que ayudan a estudiar tu caso.</p>
        </div>
        <div className={styles.digitalUses}>
          <h4>Un registro para planear y explicar</h4>
          <p>Puede apoyar la planeación de ortodoncia y restauraciones, y facilitar la conversación sobre las opciones de atención.</p>
          <small>Se indica según cada caso. Complementa la exploración clínica y los estudios que puedan necesitarse.</small>
        </div>
        <ContactLink intent="escaneo" placement="technology" className="text-link on-dark">Consultar si es útil para mi caso</ContactLink>
      </div>
    </div>
  </div>;
}
