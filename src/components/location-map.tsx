"use client";

import Image from "next/image";
import { MapPinned } from "lucide-react";
import { useState } from "react";

export function LocationMap() {
  const [load, setLoad] = useState(false);
  return <div className="location-map">
    {load ? <iframe title="Mapa de YouDent en Félix Cuevas 301, Del Valle Sur, CDMX" src="https://www.google.com/maps?q=YouDent%20CDMX%20Felix%20Cuevas%20301%20Consultorio%20107%20Del%20Valle%20Sur%20Benito%20Juarez%20CDMX&output=embed" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/> : <>
      <Image src="/media/consultorio-recepcion.webp" alt="Recepción e instalaciones reales de YouDent" fill sizes="(max-width: 800px) 90vw, 650px" className="cover"/>
      <button type="button" className="map-load button button-light" onClick={()=>setLoad(true)}><MapPinned size={20} aria-hidden="true"/>Ver mapa interactivo</button>
    </>}
  </div>;
}
