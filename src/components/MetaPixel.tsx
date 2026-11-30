import { useEffect } from "react";
import { META_PIXEL_ID } from "@/lib/site";
import { getUtms, track } from "@/lib/tracking";

export function MetaPixel() {
  useEffect(() => {
    getUtms();
    if (!META_PIXEL_ID || window.fbq) return;
    /* eslint-disable */
    (function (f: any, b: Document, e: string, v: string) {
      if (f.fbq) return;
      const n: any = (f.fbq = function (...a: unknown[]) { n.callMethod ? n.callMethod(...a) : n.queue.push(a); });
      n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
      const t = b.createElement(e) as HTMLScriptElement; t.async = true; t.src = v;
      b.head.appendChild(t);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    (window.fbq as ((...a: unknown[]) => void) | undefined)?.("init", META_PIXEL_ID);
    track("PageView");
    let sent = false;
    const onScroll = () => {
      const h = document.documentElement;
      if (!sent && (window.scrollY + window.innerHeight) / h.scrollHeight >= 0.5) {
        sent = true; track("ViewContent", { content_name: "Glow & Tox" });
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return null;
}
