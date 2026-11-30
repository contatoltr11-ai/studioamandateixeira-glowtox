import { useEffect } from "react";
import { CLARITY_ID } from "@/lib/site";

/** Microsoft Clarity: mapas de calor e gravações de sessão para analisar o caminho do lead. */
export function Clarity() {
  useEffect(() => {
    if (!CLARITY_ID || (window as unknown as { clarity?: unknown }).clarity) return;
    /* eslint-disable */
    (function (c: any, l: Document, a: string, r: string, i: string) {
      c[a] = c[a] || function (...args: unknown[]) { (c[a].q = c[a].q || []).push(args); };
      const t = l.createElement(r) as HTMLScriptElement;
      t.async = true;
      t.src = "https://www.clarity.ms/tag/" + i;
      const y = l.getElementsByTagName(r)[0];
      y?.parentNode?.insertBefore(t, y);
    })(window, document, "clarity", "script", CLARITY_ID);
  }, []);
  return null;
}
