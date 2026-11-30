export type PrivacyChoice = { analytics: boolean; attribution: boolean };
export type PrivacySnapshot = PrivacyChoice & { decided: boolean; available: boolean };
export type MeasurementPolicy = { enabled: boolean; noticeReady: boolean; noticeVersion: string; analyticsId: string };
type TagWindow = Window & { Element: typeof Element; dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
const consentKey = "youdent.privacy.v1", campaignKey = "youdent.campaign.v1";
const retention = 30 * 24 * 60 * 60 * 1000;
const preferenceRetention = 180 * 24 * 60 * 60 * 1000;
const eventNames = new Set(["whatsapp_click", "maps_click", "reviews_click", "phone_click", "treatment_select", "navigation_click"]);
const treatmentIds = ["ortodoncia", "endodoncia", "implantes", "periodoncia", "cirugia", "restauraciones"];
const intents = new Set(["valoracion", "equipo", "escaneo", ...treatmentIds]);
const sectionIds = new Set(["inicio", "tratamientos", "experiencia", "nosotros", "escaneo-3d", "equipo", "resenas", "ubicacion", "servicios", "valoracion", "beneficio"]);
const placements = new Set(["hero", "navigation", "mobile_navigation", "floating", "first_visit", "technology", "team", "team_specialist", "treatment", "location", "closing", "hero_reputation", "reviews_score", "reviews_link", "map_route", "campaign_header", "campaign_hero", "campaign_clinical", "campaign_benefit", "campaign_credit", "campaign_close", "other"]);

export function createMeasurementController(windowObject: Window, policy: MeasurementPolicy) {
  const w = windowObject as TagWindow;
  let state: PrivacySnapshot = { analytics: false, attribution: false, decided: false, available: policy.noticeReady };
  const listeners = new Set<() => void>();
  let started = false, loaded = false, pageSent = false;
  let campaign: { first: Record<string, string>; last: Record<string, string>; expires: number } | null = null;
  const processed = new WeakSet<Event>();
  const read = (key: string) => { try { return JSON.parse(w.localStorage.getItem(key) || "null"); } catch { return null; } };
  const remove = (key: string) => { try { w.localStorage.removeItem(key); } catch {} };
  const save = (key: string, value: unknown) => { try { w.localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  function notify(next: PrivacySnapshot) { state = next; listeners.forEach(fn => fn()); }
  function clearLegacyCookies() {
    const host = w.location.hostname;
    const domains = ["", `; Domain=${host}`, ...(host.split(".").length > 2 ? [`; Domain=.${host.split(".").slice(-2).join(".")}`] : [])];
    for (const cookie of w.document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim();
      if (/^(_ga(?:_|$)|_gcl_|_fbp$|_fbc$)/.test(name)) for (const domain of domains) w.document.cookie = `${name}=; Max-Age=0; Path=/${domain}; SameSite=Lax`;
    }
  }
  function campaignParameters() {
    const query = new URL(w.location.href).searchParams;
    const touch: Record<string, string> = {};
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_content", "gclid", "gbraid", "wbraid"]) {
      const value = query.get(key)?.normalize("NFC");
      if (!value) continue;
      const valid = ["gclid", "gbraid", "wbraid"].includes(key)
        ? /^[A-Za-z0-9._~-]{1,512}$/.test(value)
        : value.length <= 256 && !/[\u0000-\u001f\u007f]/.test(value);
      if (valid && !/@|(?:\d[ ()+.-]*){10,}/.test(value)) touch[key] = value;
    }
    return touch;
  }
  function captureCampaign() {
    const touch = campaignParameters();
    if (Object.keys(touch).length) campaign = { first: touch, last: touch, expires: Date.now() + retention };
  }
  function persistCampaign() {
    if (!policy.noticeReady || !state.attribution) { remove(campaignKey); return; }
    const prior = read(campaignKey);
    if (prior?.expires > Date.now() && prior.first) {
      campaign = { first: prior.first, last: campaign?.last || prior.last, expires: prior.expires };
    }
    if (campaign) save(campaignKey, campaign);
  }
  function pageContext() {
    const page = new URL(w.location.href);
    // Only campaign parameters are forwarded; free-form queries and fragments never are.
    const safe = new URL(page.origin + page.pathname);
    const landing = campaignParameters();
    for (const [key, value] of Object.entries(landing)) safe.searchParams.set(key, value);
    let referrer = "";
    try { const prior = new URL(w.document.referrer); if (/^https?:$/.test(prior.protocol)) referrer = prior.origin + "/"; } catch {}
    return { page_location: safe.href, page_referrer: referrer, page_title: w.location.pathname === "/aviso-de-privacidad" ? "Aviso de privacidad | YouDent" : "YouDent | Odontología integral" };
  }
  function loadAnalytics() {
    if (!policy.enabled || !policy.noticeReady || !state.analytics || loaded) return;
    // The active automatic site-search detector reads location directly. Remove unused
    // free-form queries before loading Google; keep campaign attribution and real anchors.
    const safeLocation = pageContext().page_location + (sectionIds.has(w.location.hash.slice(1)) ? w.location.hash : "");
    if (w.location.href !== safeLocation) w.history.replaceState(w.history.state, "", safeLocation);
    loaded = true;
    Reflect.set(w, `ga-disable-${policy.analyticsId}`, false);
    w.dataLayer = w.dataLayer || [];
    // Match the documented Google gtag command queue (Arguments, not a data-layer array).
    // eslint-disable-next-line prefer-rest-params
    w.gtag = function () { w.dataLayer!.push(arguments); };
    w.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    w.gtag("set", "ads_data_redaction", true);
    w.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    w.gtag("js", new Date());
    w.gtag("config", policy.analyticsId, { send_page_view: false, cookie_expires: 15552000, cookie_update: false, allow_google_signals: false, allow_ad_personalization_signals: false, ...pageContext(), ...(w.sessionStorage.getItem("youdent.analytics.debug") === "1" ? { debug_mode: true } : {}) });
    const script = w.document.createElement("script");
    script.id = "youdent-ga4"; script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${policy.analyticsId}`;
    script.onload = () => {
      if (state.analytics && !pageSent) {
        pageSent = true;
        w.gtag?.("event", "page_view", { ...pageContext() });
      }
    };
    if (!w.document.getElementById(script.id)) w.document.head.appendChild(script);
  }
  function track(name: string, values: Record<string, unknown>) {
    if (!policy.enabled || !policy.noticeReady || !state.analytics || !eventNames.has(name)) return;
    const params: Record<string, string | number> = {};
    if (typeof values.placement === "string") params.placement = placements.has(values.placement) ? values.placement : "other";
    if (values.cta_type === "appointment" || values.cta_type === "contact") params.cta_type = values.cta_type;
    if (Number.isInteger(values.item_index) && Number(values.item_index) >= 1 && Number(values.item_index) <= 20) { params.item_index = Number(values.item_index); const treatment = treatmentIds[Number(values.item_index) - 1]; if (treatment) params.treatment_id = treatment; }
    if (typeof values.contact_intent === "string" && intents.has(values.contact_intent)) {
      params.contact_intent = values.contact_intent;
      params.button_id = String(params.placement || "other") + "_" + values.contact_intent;
    }
    if (typeof values.section_id === "string" && sectionIds.has(values.section_id)) params.section_id = values.section_id;
    w.gtag?.("event", name, params);
  }
  function click(event: Event) {
    if (processed.has(event)) return;
    processed.add(event);
    const element = event.target instanceof w.Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
    if (!element) return;
    const url = new URL(element.href, w.location.href);
    if (url.hostname === "wa.me" || url.hostname === "api.whatsapp.com") track("whatsapp_click", { placement: element.dataset.contact || "other", contact_intent: element.dataset.contactIntent || "valoracion", cta_type: ["treatment", "technology", "team", "team_specialist"].includes(element.dataset.contact || "") ? "contact" : "appointment" });
    else if (url.origin === w.location.origin && sectionIds.has(url.hash.slice(1))) track("navigation_click", { section_id: url.hash.slice(1) });
    else if (url.protocol === "tel:") track("phone_click", { placement: element.dataset.placement || "other" });
    else if (element.dataset.measure === "reviews") track("reviews_click", { placement: element.dataset.placement || "other" });
    else if (element.dataset.measure === "maps") track("maps_click", { placement: element.dataset.placement || "other" });
  }
  function interaction(event: Event) {
    const detail = (event as CustomEvent).detail;
    if (detail?.type === "treatment_select") track("treatment_select", { item_index: detail.item_index });
  }
  return {
    getSnapshot: () => state,
    subscribe: (listener: () => void) => { listeners.add(listener); return () => listeners.delete(listener); },
    start() {
      if (started) return;
      started = true; captureCampaign();
      const stored = policy.noticeReady ? read(consentKey) : null;
      if (stored?.version === policy.noticeVersion && stored.expiresAt > Date.now() && typeof stored.analytics === "boolean" && typeof stored.attribution === "boolean") notify({ analytics: stored.analytics, attribution: stored.attribution, decided: true, available: true });
      if (!state.analytics) clearLegacyCookies();
      persistCampaign(); loadAnalytics();
      w.document.addEventListener("click", click);
      w.addEventListener("youdent:interaction", interaction);
    },
    stop() { w.document.removeEventListener("click", click); w.removeEventListener("youdent:interaction", interaction); started = false; },
    choose(choice: PrivacyChoice) {
      if (!policy.noticeReady) return;
      const revoke = state.analytics && !choice.analytics;
      notify({ analytics: !!choice.analytics, attribution: !!choice.attribution, decided: true, available: true });
      save(consentKey, { analytics: state.analytics, attribution: state.attribution, version: policy.noticeVersion, updatedAt: new Date().toISOString(), expiresAt: Date.now() + preferenceRetention });
      persistCampaign();
      if (revoke) {
        Reflect.set(w, `ga-disable-${policy.analyticsId}`, true);
        w.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
        clearLegacyCookies(); w.document.getElementById("youdent-ga4")?.remove();
      } else loadAnalytics();
      return { reload: revoke };
    },
    getAttribution: () => policy.noticeReady && state.attribution && campaign && campaign.expires > Date.now() ? structuredClone(campaign) : null,
  };
}
