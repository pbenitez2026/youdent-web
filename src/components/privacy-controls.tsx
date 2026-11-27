"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createMeasurementController, type PrivacySnapshot } from "@/lib/measurement-core";
import { privacyPolicy } from "@/lib/privacy-config";

const available = privacyPolicy.noticeReady;
const serverSnapshot: PrivacySnapshot = { analytics: false, attribution: false, decided: false, available };
const noopSubscribe = () => () => {};
const getServerSnapshot = () => serverSnapshot;

export function PrivacySettingsButton() {
  return <button type="button" className="privacy-settings-link" onClick={() => window.dispatchEvent(new Event("youdent:privacy-open"))}>Preferencias de privacidad</button>;
}

export function PrivacyControls({ enabled }: { enabled: boolean }) {
  const [controller] = useState(() => typeof window === "undefined" ? null : createMeasurementController(window, { ...privacyPolicy, analyticsReady: privacyPolicy.tagSettingsReviewed, enabled }));
  const state = useSyncExternalStore(controller?.subscribe || noopSubscribe, controller?.getSnapshot || getServerSnapshot, getServerSnapshot);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const analytics = useRef<HTMLInputElement>(null), attribution = useRef<HTMLInputElement>(null);
  useEffect(() => {
    controller?.start();
    const show = () => setOpen(true);
    window.addEventListener("youdent:privacy-open", show);
    return () => { controller?.stop(); window.removeEventListener("youdent:privacy-open", show); };
  }, [controller]);
  useEffect(() => {
    if (open) {
      if (analytics.current) analytics.current.checked = state.analytics;
      if (attribution.current) attribution.current.checked = state.attribution;
      if (!dialog.current?.open) dialog.current?.showModal();
    } else dialog.current?.close();
  }, [open, state.analytics, state.attribution]);
  function choose(analyticsChoice: boolean, attributionChoice: boolean) {
    const result = controller?.choose({ analytics: analyticsChoice, attribution: attributionChoice });
    setOpen(false);
    if (result?.reload) window.location.reload();
  }
  return <>
    {state.available && !state.decided && !open && <aside className="privacy-banner" aria-label="Preferencias de privacidad"><p>Tu privacidad: guardamos lo necesario para recordar tu elección. Si lo autorizas, también podemos conservar el origen de tu visita durante 30 días. <a href="/aviso-de-privacidad">Aviso de privacidad</a></p><div><button onClick={() => choose(false, false)}>Solo necesarias</button><button onClick={() => setOpen(true)}>Configurar</button><button onClick={() => choose(privacyPolicy.tagSettingsReviewed, true)}>Aceptar opcionales</button></div></aside>}
    <dialog ref={dialog} className="privacy-dialog" aria-labelledby="privacy-title" onCancel={() => setOpen(false)} onClose={() => setOpen(false)}>
      <h2 id="privacy-title">Tu privacidad</h2>
      <p>Puedes cambiar tu elección en cualquier momento. <a href="/aviso-de-privacidad">Consultar el aviso de privacidad</a></p>
      <label><input type="checkbox" checked disabled/><span><strong>Funcionamiento esencial</strong><small>Navegación y conservación de tu elección durante seis meses. No activa analítica ni publicidad.</small></span></label>
      <label><input ref={analytics} type="checkbox" defaultChecked={state.analytics} disabled={!state.available || !privacyPolicy.tagSettingsReviewed}/><span><strong>Medición de uso</strong><small>{privacyPolicy.tagSettingsReviewed ? "Google Analytics mide visitas e interacciones generales, sin nombres, teléfonos ni información clínica." : "Desactivada por ahora: Google Analytics no se carga mientras completamos su configuración de privacidad."}</small></span></label>
      <label><input ref={attribution} type="checkbox" defaultChecked={state.attribution} disabled={!state.available}/><span><strong>Origen de la visita</strong><small>Guardar durante 30 días el primer y último origen de campaña en este navegador. Estos datos no se envían a Google ni a Meta desde esta web. No identifica una conversación o una cita.</small></span></label>
      <p className="privacy-note">Las etiquetas de Google Ads y Meta, la personalización publicitaria y las conversiones mejoradas están desactivadas. Los enlaces a WhatsApp, Maps y reseñas abren servicios con sus propias políticas.</p>
      <div className="privacy-actions"><button onClick={() => choose(false, false)}>Solo necesarias</button><button onClick={() => choose(!!analytics.current?.checked, !!attribution.current?.checked)}>Guardar elección</button><button onClick={() => setOpen(false)}>Cerrar</button></div>
    </dialog>
  </>;
}
