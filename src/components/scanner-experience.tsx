"use client";

import Image from "next/image";
import { Play, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { scannerSteps } from "@/lib/content";
import { ContactLink } from "./contact";

export function ScannerExperience() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = scannerSteps[active];
  function change(i: number, focus = false) { setPlaying(false); setError(false); setActive(i); if (focus) tabs.current[i]?.focus(); }
  return <div className="scanner-grid">
    <div className="scanner-copy">
      <p className="eyebrow light">03 / Tecnología que puedes ver</p>
      <h2 data-reveal>Tu boca, desde<br/><em>otra perspectiva.</em></h2>
      <p className="scanner-intro">Escaneo intraoral. Un registro digital para acompañar tu valoración y visualizar la superficie de tus dientes.</p>
      <div className="scanner-tabs" role="tablist" aria-label="Los pasos del escaneo">
        {scannerSteps.map((s,i)=><button type="button" key={s.id} id={`scan-${s.id}`} role="tab" aria-selected={active===i} aria-controls={`scan-panel-${s.id}`} tabIndex={active===i?0:-1} ref={e=>{tabs.current[i]=e;}} onClick={()=>change(i)} onKeyDown={e=>{
          let next=i;
          if(e.key==="ArrowRight") next=(i+1)%3; else if(e.key==="ArrowLeft") next=(i+2)%3; else if(e.key==="Home") next=0; else if(e.key==="End") next=2; else return;
          e.preventDefault();change(next,true);
        }}><span>{s.number}</span>{s.label}</button>)}
      </div>
      {scannerSteps.map((s,i)=>i===active?null:<div hidden key={s.id} role="tabpanel" id={`scan-panel-${s.id}`} aria-labelledby={`scan-${s.id}`}/>)}
      <div className="scanner-detail" role="tabpanel" id={`scan-panel-${step.id}`} aria-labelledby={`scan-${step.id}`} key={step.id}>
        <h3>{step.title}</h3><p>{step.text}</p>
      </div>
      <ContactLink intent="escaneo" placement="technology" className="text-link on-dark">Consultar por el escaneo</ContactLink>
    </div>
    <figure className="scanner-media" key={`media-${step.id}`}>
      <div className="scanner-stage">
        {playing ? <video className="scanner-video" src={step.video} poster={step.poster} width={720} height={900} controls autoPlay muted playsInline preload="none" aria-label={step.alt} aria-describedby={`description-${step.id}`} onError={()=>{setPlaying(false);setError(true);}}>
          <track kind="descriptions" src={`/media/escaneo-${step.id}.vtt`} srcLang="es" label="Descripción visual en español"/>
          Tu navegador no reproduce este video. Puedes consultar por WhatsApp.
        </video> : <>
          <Image src={step.poster} alt={step.alt} fill sizes="(max-width: 800px) 90vw, 540px" className="cover"/>
          <button type="button" className="video-play" onClick={()=>setPlaying(true)} aria-label={`${error ? "Reintentar" : "Reproducir"}: ${step.label}. Video sin audio`}><span>{error?<RotateCcw size={23}/>:<Play size={23} fill="currentColor"/>}</span>{error?"Reintentar video":"Ver el proceso real"}</button>
        </>}
        <span className="media-label">YouDent / Escaneo intraoral</span>
      </div>
      <figcaption id={`description-${step.id}`}>{step.description}</figcaption>
      <noscript><p>Los videos se reproducen al activar el control. Para conocer el procedimiento puedes <a href="/media/escaneo-registro.mp4">abrir el video de registro, sin audio</a>.</p></noscript>
    </figure>
  </div>;
}
