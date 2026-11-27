"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { clinic } from "@/lib/clinic";

export function LocationMap() {
  const [loaded, setLoaded] = useState(false);
  return <figure className="location-map-scene">
    <div className="map-scene-heading"><span>Mapa de llegada</span><a href={clinic.maps} target="_blank" rel="noopener noreferrer" data-measure="maps" data-placement="map_route">Abrir ruta <ArrowUpRight size={16} aria-hidden="true"/></a></div>
    <div className="location-map location-map-live">
      {loaded ? <iframe title="Mapa de YouDent en Félix Cuevas 301, Del Valle Sur, CDMX" src="https://www.google.com/maps?q=YouDent%20CDMX%20Felix%20Cuevas%20301%20Consultorio%20107%20Del%20Valle%20Sur%20Benito%20Juarez%20CDMX&output=embed" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/> : <div className="map-placeholder"><p>Félix Cuevas 301<br/>Del Valle Sur · CDMX</p><button type="button" onClick={() => setLoaded(true)}>Cargar mapa interactivo</button><p>Al abrirlo, se carga el servicio de Google Maps.</p></div>}
    </div>
    <figcaption>Félix Cuevas 301 <span>Piso 1 · Consultorio 107</span></figcaption>
  </figure>;
}
