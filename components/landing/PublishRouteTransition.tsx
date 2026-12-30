"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

function normalizePath(p: string): string {
  if (!p || p === "/") return "/";
  return p.replace(/\/+$/, "") || "/";
}

export default function PublishRouteTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<"" | "closing" | "unfolding">("");

  const prevPathnameRef = useRef(pathname);
  const navigatingRef = useRef(false);
  const pushTimerRef = useRef<number | null>(null);
  const clearTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (pushTimerRef.current !== null) {
      window.clearTimeout(pushTimerRef.current);
      pushTimerRef.current = null;
    }
    if (clearTimerRef.current !== null) {
      window.clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (pathname === prevPathnameRef.current) return;
    prevPathnameRef.current = pathname;
    clearTimers();

    if (navigatingRef.current) {
      navigatingRef.current = false;
      setPhase("unfolding");
      clearTimerRef.current = window.setTimeout(() => {
        setPhase("");
        clearTimerRef.current = null;
      }, 920);
    } else {
      setPhase("");
    }
  }, [pathname]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const triggerUnfold = () => {
      clearTimers();
      navigatingRef.current = false;
      setPhase("unfolding");
      clearTimerRef.current = window.setTimeout(() => {
        setPhase("");
        clearTimerRef.current = null;
      }, 920);
    };

    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) triggerUnfold();
    };

    const onPageHide = () => {
      clearTimers();
      navigatingRef.current = false;
      setPhase("");
      document.documentElement.style.removeProperty("--departing");
    };

    // Capture phase runs BEFORE React's <Link> synthetic onClick handler so we can
    // close the diagonal curtain smoothly (matching direction.js) prior to navigation.
    const onDocumentClickCapture = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const a = target?.closest<HTMLAnchorElement>("a[href]");
      if (
        e.defaultPrevented ||
        !a ||
        a.target ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        e.button !== 0 ||
        a.hasAttribute("download")
      ) {
        return;
      }

      const rawHref = a.getAttribute("href") || "";
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (normalizePath(url.pathname) === normalizePath(window.location.pathname)) {
        return;
      }

      e.preventDefault();
      if (navigatingRef.current) return;
      navigatingRef.current = true;

      window.dispatchEvent(new CustomEvent("techative:route-closing"));
      clearTimers();
      setPhase("closing");

      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      try {
        router.prefetch(nextUrl);
      } catch {
        // Ignore prefetch failures
      }

      const mainEl = document.querySelector("main");
      mainEl?.animate([{ opacity: 1 }, { opacity: 0.62 }], {
        duration: 620,
        easing: "ease-in-out",
        fill: "forwards",
      });

      pushTimerRef.current = window.setTimeout(() => {
        pushTimerRef.current = null;
        try {
          sessionStorage.setItem("techative-arrival", url.pathname);
        } catch {
          // Ignore storage errors
        }
        router.push(nextUrl);
      }, 675);

      safetyTimerRef.current = window.setTimeout(() => {
        safetyTimerRef.current = null;
        if (navigatingRef.current) {
          navigatingRef.current = false;
          setPhase("");
          mainEl?.getAnimations().forEach((anim) => anim.cancel());
        }
      }, 4500);
    };

    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("pagehide", onPageHide);
    document.addEventListener("click", onDocumentClickCapture, true);

    return () => {
      clearTimers();
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("pagehide", onPageHide);
      document.removeEventListener("click", onDocumentClickCapture, true);
    };
  }, [router]);

  return (
    <div id="curtain" className={phase} aria-hidden="true">
      <i />
    </div>
  );
}
