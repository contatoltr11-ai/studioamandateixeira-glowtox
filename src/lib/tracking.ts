type Fbq = (...args: unknown[]) => void;
declare global { interface Window { fbq?: Fbq } }

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

export function getUtms(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const out: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  let stored: Record<string, string> = {};
  try { stored = JSON.parse(sessionStorage.getItem("utms") ?? "{}") as Record<string, string>; } catch { /* ignore */ }
  for (const k of UTM_KEYS) {
    const v = params.get(k) ?? stored[k];
    if (v) out[k] = v;
  }
  try { sessionStorage.setItem("utms", JSON.stringify(out)); } catch { /* ignore */ }
  return out;
}

export function track(event: string, params: Record<string, string> = {}) {
  window.fbq?.("track", event, { ...getUtms(), ...params });
}

export function trackWhatsappClick() {
  track("Contact", { content_name: "Glow & Tox" });
  track("Lead", { content_name: "Glow & Tox" });
}
