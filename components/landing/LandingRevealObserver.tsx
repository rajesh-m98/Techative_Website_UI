"use client";

import { useEffect, useRef } from "react";

/**
 * Observes `.lp-rv` and `.lp-split` elements within `.lp-root`, builds word-level
 * blur-slide spans for `.lp-split` headings while preserving `aria-label`, reveals
 * elements cleanly on scroll, and wires subtle 3D pointer tilt & cursor spotlight across cards.
 */
export default function LandingRevealObserver({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia(
      "(hover:hover) and (pointer:fine)",
    ).matches;

    // Split `.lp-split` headings into word spans once (defensively guarded for Fast Refresh)
    const splitTargets = Array.from(root.querySelectorAll<HTMLElement>(".lp-split"));
    splitTargets.forEach((el) => {
      if (el.dataset.splitReady === "1" || el.querySelector(":scope > .w")) return;
      el.dataset.splitReady = "1";
      const cleanLabel = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (cleanLabel) el.setAttribute("aria-label", cleanLabel);

      let wordIdx = 0;
      const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === 3) {
            if (!child.parentNode) return;
            const frag = document.createDocumentFragment();
            (child.textContent || "").split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(" "));
                return;
              }
              const wrap = document.createElement("span");
              wrap.className = "w";
              wrap.setAttribute("aria-hidden", "true");
              const inner = document.createElement("span");
              inner.style.setProperty("--i", String(wordIdx++));
              inner.textContent = part;
              wrap.appendChild(inner);
              frag.appendChild(wrap);
            });
            try {
              child.replaceWith(frag);
            } catch {
              // Ignore transient DOM mutation during React Fast Refresh
            }
          } else if (child.nodeType === 1) {
            walk(child);
          }
        });
      };
      walk(el);
    });

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(".lp-rv, .lp-split"),
    );

    const tiltCleanups: (() => void)[] = [];
    if (finePointer && !reduce) {
      const tiltCards = Array.from(
        root.querySelectorAll<HTMLElement>(
          ".lp-svc, .lp-prod, .lp-ba-card, .lp-ipanel",
        ),
      );
      tiltCards.forEach((card) => {
        const onMove = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          card.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
          card.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
          card.style.setProperty("--rx", `${((0.5 - y) * 5).toFixed(2)}deg`);
          card.style.setProperty("--ry", `${((x - 0.5) * 5).toFixed(2)}deg`);
        };
        const onLeave = () => {
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
        };
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        tiltCleanups.push(() => {
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    if (reduce) {
      targets.forEach((el) => el.classList.add("in"));
      return () => tiltCleanups.forEach((fn) => fn());
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    targets.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      tiltCleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <main ref={rootRef} className="lp-root">
      {children}
    </main>
  );
}
