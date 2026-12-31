"use client";

import { useEffect } from "react";

export default function FooterSealEffect() {
  useEffect(() => {
    const ftrEl = document.querySelector<HTMLElement>("footer.ftr");
    const sealEl = ftrEl?.querySelector<HTMLAnchorElement>("a.return-home");
    if (!ftrEl || !sealEl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const facets = Array.from(sealEl.querySelectorAll<SVGGElement>(".seal g"));

    const io = new IntersectionObserver((items) => {
      items.forEach((e) => ftrEl.classList.toggle("in-view", e.isIntersecting));
    });
    io.observe(ftrEl);

    let frame = 0;
    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      const f = !reduce.matches
        ? Math.max(
            0,
            Math.min(
              1,
              (vh * 1 - sealEl.getBoundingClientRect().top) / (vh * (1 - 0.83)),
            ),
          )
        : 1;
      facets.forEach((el, i) => {
        const a = 1 - Math.max(0, Math.min(1, f * 2 - i / 16));
        el.style.translate = `${a * (i % 2 ? -130 : 130)}px ${-a * (i % 5) * 10}px`;
        el.style.opacity = String(1 - a);
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onReturnHome = (e: MouseEvent) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce.matches ? "instant" : "smooth" });
      document.querySelector<HTMLElement>("header .logo")?.focus({
        preventScroll: true,
      });
    };

    sealEl.addEventListener("click", onReturnHome);
    const rafInit = requestAnimationFrame(paint);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(rafInit);
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      sealEl.removeEventListener("click", onReturnHome);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return null;
}
