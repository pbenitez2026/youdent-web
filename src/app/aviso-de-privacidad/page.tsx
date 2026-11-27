import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PrivacySettingsButton } from "@/components/privacy-controls";
import notice from "@/lib/privacy-notice.json";

export const metadata: Metadata = {
  title: "Aviso de privacidad integral | YouDent",
  description: "Responsable, finalidades, derechos ARCO y preferencias de privacidad de YouDent, clínica odontológica en Del Valle Sur, Ciudad de México.",
  alternates: { canonical: "/aviso-de-privacidad" },
  robots: { index: process.env.VERCEL_ENV === "production", follow: true },
  openGraph: { title: "Aviso de privacidad integral | YouDent", url: "/aviso-de-privacidad", type: "website" },
};

function NoticeParagraph({ text }: { text: string }) {
  return <p>{text.split(/(infopacientes@youdent\.com\.mx|https:\/\/www\.clinicayoudent\.com\/aviso-de-privacidad)/g).map((part, index) => {
    if (part === "infopacientes@youdent.com.mx") return <a key={index} href={`mailto:${part}`}>{part}</a>;
    if (part === "https://www.clinicayoudent.com/aviso-de-privacidad") return <a key={index} href="/aviso-de-privacidad">{part}</a>;
    return part;
  })}</p>;
}

export default function PrivacyPage() {
  return <main className="privacy-page">
    <header className="privacy-page-header">
      <Link href="/" aria-label="YouDent, ir a la página principal"><Image src="/brand/youdent-oficial.svg" alt="YouDent · En tu sonrisa" width={265} height={62} unoptimized priority/></Link>
      <Link href="/">Volver a YouDent</Link>
    </header>
    <h1>Aviso de privacidad integral</h1>
    <p className="privacy-subtitle">{notice.subtitle}</p>
    <p className="privacy-version">Versión institucional {notice.version} · Publicación y actualización: <time dateTime={notice.published}>26 de noviembre de 2026</time></p>
    <PrivacySettingsButton/>
    <details className="privacy-contents"><summary>Contenido del aviso</summary><ol>{notice.sections.map((section, index) => <li key={section.id}><a href={`#${section.id}`}>{section.title.replace(/^\d+\. /, "")}</a><span className="sr-only">, apartado {index + 1}</span></li>)}</ol></details>
    <article aria-label="Texto íntegro del aviso de privacidad">{notice.sections.map(section => <section key={section.id} id={section.id}>
      <h2>{section.title}</h2>
      {section.paragraphs.map((text, index) => <NoticeParagraph key={index} text={text}/>)}
    </section>)}</article>
    <p className="privacy-version">{notice.finalMetadata}</p>
    <footer className="privacy-page-footer"><PrivacySettingsButton/><Link href="/">Volver a la página principal</Link></footer>
  </main>;
}
