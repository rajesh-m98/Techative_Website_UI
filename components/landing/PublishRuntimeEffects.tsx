"use client";

import { useEffect } from "react";

export default function PublishRuntimeEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const body = document.body;
    body.dataset.page = "home";
    body.classList.remove("sub");

    const splitNode = (el: HTMLElement) => {
      if (el.dataset.splitDone === "1") return;
      el.dataset.splitDone = "1";
      let i = 0;
      el.setAttribute(
        "aria-label",
        (el.textContent || "").replace(/\s+/g, " ").trim(),
      );
      const walk = (n: Node) => {
        Array.from(n.childNodes).forEach((c) => {
          if (c.nodeType === 3) {
            const f = document.createDocumentFragment();
            (c.textContent || "").split(/(\s+)/).forEach((t) => {
              if (!t) return;
              if (/^\s+$/.test(t)) {
                f.appendChild(document.createTextNode(" "));
                return;
              }
              const w = document.createElement("span");
              w.className = "w";
              w.setAttribute("aria-hidden", "true");
              const s = document.createElement("span");
              s.style.setProperty("--i", String(i++));
              s.textContent = t;
              w.appendChild(s);
              f.appendChild(w);
            });
            c.parentNode?.replaceChild(f, c);
          } else if (c.nodeType === 1) {
            walk(c);
          }
        });
      };
      walk(el);
    };

    // Reveal + count-up observer (.rv, .split) — split words lazily right before reveal
    const countUp = (el: HTMLElement) => {
      const to = Number(el.dataset.to || 0);
      if (reduce || !to) return;
      const t0 = performance.now();
      const d = 1500;
      const f = (t: number) => {
        const p = Math.min(1, (t - t0) / d);
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(f);
      };
      el.textContent = "0";
      requestAnimationFrame(f);
    };

    const ioRv = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          if (el.classList.contains("split")) splitNode(el);
          el.classList.add("in");
          ioRv.unobserve(el);
          el.querySelectorAll<HTMLElement>(".count").forEach(countUp);
        });
      },
      { threshold: 0.12, rootMargin: "120px 0px -40px" },
    );

    const observeTargets = () => {
      document.querySelectorAll(".rv,.split").forEach((el) => ioRv.observe(el));
    };
    const rafObs = requestAnimationFrame(observeTargets);

    // Section clip-path reveal (direction.js)
    const ioSec = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const section = e.target as HTMLElement;
          ioSec.unobserve(section);
          if (!reduce) {
            section.animate(
              [
                {
                  clipPath: "inset(0 3% 0 3% round 42px)",
                  transform: "translateY(44px)",
                },
                {
                  clipPath: "inset(0 0 0 0 round 0px)",
                  transform: "translateY(0px)",
                },
              ],
              { duration: 1180, easing: "cubic-bezier(.16,.84,.18,1)" },
            );
          }
        }
      },
      { rootMargin: "0px 0px -3%" },
    );
    const rafSec = requestAnimationFrame(() => {
      document
        .querySelectorAll(
          "main>section:not(.pg-hero,.film,.nx,.prob,.how),.prose .tbl-wrap,.prose blockquote",
        )
        .forEach((s) => ioSec.observe(s));
    });

    return () => {
      cancelAnimationFrame(rafObs);
      cancelAnimationFrame(rafSec);
      ioRv.disconnect();
      ioSec.disconnect();
    };
  }, []);

  return null;
}
