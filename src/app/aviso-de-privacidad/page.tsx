import Link from "next/link";
import type { Metadata } from "next";
import { PrivacySettingsButton } from "@/components/privacy-controls";

export const metadata: Metadata = { title: "Privacidad | YouDent", alternates: { canonical: "/aviso-de-privacidad" }, robots: { index: false, follow: true } };

export default function PrivacyPage() {
  return <main className="privacy-page"><Link href="/">Volver a YouDent</Link><h1>Privacidad y preferencias</h1><p>El texto del aviso de privacidad está pendiente de validación. Esta página identifica ese estado y permite consultar la configuración técnica actual; no constituye un aviso legal aprobado.</p><p>Mientras se incorpora el texto validado, las etiquetas de analítica y publicidad, así como el almacenamiento de atribución de campañas, permanecen desactivados.</p><PrivacySettingsButton/></main>;
}
