"use client";

import Image from "next/image";
import { Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PatientFilm } from "@/lib/patient-films";
import styles from "./patient-experience.module.css";

type RealFilmProps = {
  film: PatientFilm;
  description: string;
  label: string;
  summary: string;
  sizes?: string;
};

/** Complete, silent documentary sequences. Media loads only on deliberate play. */
export function RealFilm({ film, description, label, summary, sizes = "(max-width: 800px) 100vw, 600px" }: RealFilmProps) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [chapter, setChapter] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.current?.pause();
    });
    observer.observe(element);
    const pauseWhenHidden = () => { if (document.hidden) video.current?.pause(); };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", pauseWhenHidden); };
  }, []);

  return <div ref={root} className={styles.filmSequence} data-film={film.id}>
    <div className={styles.film} style={{ aspectRatio: `${film.width} / ${film.height}` }}>
      {playing ? <video ref={video} src={film.src} poster={film.poster} controls autoPlay muted playsInline preload="none"
        aria-label={description} onTimeUpdate={event => {
          const time = event.currentTarget.currentTime;
          const next = film.chapters.findIndex((item, index) => time >= item.start && (index === film.chapters.length - 1 || time < film.chapters[index + 1].start));
          setChapter(Math.max(0, next));
        }} onError={() => { setPlaying(false); setFailed(true); }}>
        <track kind="descriptions" src={film.track} srcLang="es" label="Descripción visual"/>
        Tu navegador no puede reproducir este video.
      </video> : <>
        <Image src={film.poster} alt={description} fill sizes={sizes} quality={85} className={styles.filmPoster}/>
        <button className={styles.filmPlay} type="button" aria-label={`${failed ? "Reintentar" : label}. ${Math.round(film.duration)} segundos. ${description}. Video sin audio`}
          onClick={() => { setFailed(false); setChapter(0); setPlaying(true); }}>
          {failed ? <RotateCcw size={18} aria-hidden="true"/> : <Play size={18} fill="currentColor" aria-hidden="true"/>}
          <span>{failed ? "Reintentar video" : label}</span><small>{Math.round(film.duration)} s</small>
        </button>
      </>}
    </div>
    <div className={styles.filmReading}>
      <div className={styles.filmProgress} aria-hidden="true">{film.chapters.map((item, index) => <span key={item.start} data-current={playing && index === chapter} data-passed={playing && index < chapter}/>)}</div>
      <p><span aria-hidden="true">{playing ? `${String(chapter + 1).padStart(2, "0")} / ${String(film.chapters.length).padStart(2, "0")}` : "El recorrido"}</span><strong>{playing ? film.chapters[chapter].title : summary}</strong></p>
    </div>
  </div>;
}
