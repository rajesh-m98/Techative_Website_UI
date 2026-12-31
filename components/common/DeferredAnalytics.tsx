"use client";

import { useEffect } from "react";

export default function DeferredAnalytics() {
  useEffect(() => {
    let loaded = false;
    let timerId: number | undefined;
    const events = ["pointerdown", "touchstart", "scroll", "keydown"] as const;

    const loadAll = () => {
      if (loaded) return;
      loaded = true;
      if (timerId !== undefined) window.clearTimeout(timerId);
      events.forEach((ev) => window.removeEventListener(ev, loadAll));

      const w = window as unknown as {
        dataLayer?: unknown[];
        uetq?: unknown[];
        clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
        UET?: new (opts: Record<string, unknown>) => unknown;
      };

      // 1. GTM + GA4 + Google Ads Phone Conversion
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

      const gtag = (...args: unknown[]) => {
        w.dataLayer!.push(args);
      };
      gtag("js", new Date());
      gtag("config", "G-3N44YL3PL2", { send_page_view: true });
      gtag("config", "AW-17860772548/jz9DCI7Gx4McEMSF18RC", {
        phone_conversion_number: "+91 9788882076",
      });

      const gtmScript = document.createElement("script");
      gtmScript.async = true;
      gtmScript.src = "https://www.googletagmanager.com/gtm.js?id=GTM-KGVXL6T5";
      document.head.appendChild(gtmScript);

      const gaScript = document.createElement("script");
      gaScript.async = true;
      gaScript.src = "https://www.googletagmanager.com/gtag/js?id=G-3N44YL3PL2";
      document.head.appendChild(gaScript);

      // 2. Microsoft Bing UET
      const batScript = document.createElement("script");
      batScript.async = true;
      batScript.src = "https://bat.bing.com/bat.js";
      batScript.onload = () => {
        if (w.UET) {
          const o = { ti: "343226818", enableAutoSpaTracking: true, q: w.uetq || [] };
          const inst = new w.UET(o) as unknown[];
          w.uetq = inst;
          (inst as { push: (v: string) => void }).push("pageLoad");
        }
      };
      document.head.appendChild(batScript);

      // 3. Microsoft Clarity
      if (!w.clarity) {
        const fn = (...args: unknown[]) => {
          (fn.q = fn.q || []).push(args);
        };
        fn.q = [] as unknown[];
        w.clarity = fn;
      }
      const clarityScript = document.createElement("script");
      clarityScript.async = true;
      clarityScript.src = "https://www.clarity.ms/tag/v09az0yu36";
      document.head.appendChild(clarityScript);
    };

    events.forEach((ev) => window.addEventListener(ev, loadAll, { passive: true, once: true }));
    timerId = window.setTimeout(loadAll, 3800);

    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
      events.forEach((ev) => window.removeEventListener(ev, loadAll));
    };
  }, []);

  return null;
}
