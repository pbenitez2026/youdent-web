"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createMeasurementController, type PrivacySnapshot } from "@/lib/measurement-core";
import { privacyPolicy } from "@/lib/privacy-config";

const available = privacyPolicy.noticeReady && privacyPolicy.tagSettingsReviewed;
const serverSnapshot: PrivacySnapshot = { analytics: false, attribution: false, decided: false, available };
const noopSubscribe = () => () => {};
const getServerSnapshot = () => serverSnapshot;

export function PrivacySettingsButton() {
  return <button type="button" className="privacy-settings-link" onClick={() => window.dispatchEvent(new Event("youdent:privacy-open"))}>Preferencias de privacidad</button>;
}

export function PrivacyControls({ enabled }: { enabled: boolean }) {
  const [controller] = useState(() => typeof window === "undefined" ? null : createMeasurementController(window, { ...privacyPolicy, noticeReady: available, enabled }));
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
      dialog.current?.showModal();
    }
    else dialog.current?.close();
  }, [open, state.analytics, state.attribution]);
  function choose(analyticsChoice: boolean, attributionChoice: boolean) {
    const result = controller?.choose({ analytics: analyticsChoice, attribution: attributionChoice });
    setOpen(false);
    if (result?.reload) window.location.reload();
  }
  return <>
    {state.available && !state.decided && !open && <aside className="privacy-banner" aria-label="Preferencias de privacidad"><p>La medición y la atribución son opcionales. Puedes elegir cómo se utilizan en esta web. <a href="/aviso-de-privacidad">Consultar privacidad</a></p><div><button onClick={() => choose(false, false)}>Solo necesarias</button><button onClick={() => setOpen(true)}>Configurar</button><button onClick={() => choose(true, true)}>Aceptar opcionales</button></div></aside>}
    <dialog ref={dialog} className="privacy-dialog" aria-labelledby="privacy-title" onCancel={() => setOpen(false)} onClose={() => setOpen(false)}>
      <h2 id="privacy-title">Tu privacidad</h2>
      {!state.available ? <p>La medición opcional está desactivada. El aviso de privacidad está pendiente de validación; mientras tanto no activamos etiquetas de analítica ni publicidad.</p> : <p>Puedes cambiar tu elección en cualquier momento. <a href="/aviso-de-privacidad">Consultar el aviso de privacidad</a></p>}
      <label><input type="checkbox" checked disabled/><span><strong>Funcionamiento esencial</strong><small>Navegación y conservación de tus preferencias.</small></span></label>
      <label><input ref={analytics} type="checkbox" defaultChecked={state.analytics} disabled={!state.available}/><span><strong>Medición de uso</strong><small>Interacciones generales con la web, sin nombres, teléfonos ni información clínica.</small></span></label>
      <label><input ref={attribution} type="checkbox" defaultChecked={state.attribution} disabled={!state.available}/><span><strong>Atribución de campañas</strong><small>Conservar el origen de una visita para una futura integración de contactos y agenda.</small></span></label>
      <p className="privacy-note">La personalización publicitaria y las conversiones mejoradas permanecen desactivadas.</p>
      <div className="privacy-actions">{state.available && <><button onClick={() => choose(false, false)}>Solo necesarias</button><button onClick={() => choose(!!analytics.current?.checked, !!attribution.current?.checked)}>Guardar elección</button></>}<button onClick={() => setOpen(false)}>Cerrar</button></div>
    </dialog>
  </>;
}
