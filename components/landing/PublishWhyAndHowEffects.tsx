"use client";

import { useEffect } from "react";

const HOW_TITLES = [
  "Consultation",
  "Demo",
  "Blueprint",
  "Implementation",
  "Support and optimisation",
];

export default function PublishWhyAndHowEffects() {
  useEffect(() => {
    const bento = document.querySelector<HTMLElement>("#why .bento");
    if (!bento) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const cards = Array.from(bento.querySelectorAll<HTMLElement>(".b-card"));
    const peopleGroup = bento.querySelector<SVGSVGElement>(".people");
    const crowd = peopleGroup
      ? Array.from(peopleGroup.querySelectorAll<SVGGElement>("g"))
      : [];
    const dots = Array.from(bento.querySelectorAll<HTMLElement>(".cdots i"));
    const award = bento.querySelector<HTMLElement>(".b-award");
    const medalB = award?.querySelector<HTMLElement>(".medal b");

    const onTransEnd = (c: HTMLElement) => (e: TransitionEvent) => {
      if (e.propertyName === "clip-path" && c.classList.contains("in")) {
        c.classList.add("settled");
      }
    };
    const handlers = cards.map((c) => {
      const fn = onTransEnd(c);
      c.addEventListener("transitionend", fn);
      return { c, fn };
    });

    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    let tick = false;
    const par = () => {
      tick = false;
      const r = bento.getBoundingClientRect();
      const p = Math.max(
        -1,
        Math.min(
          1,
          (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight,
        ),
      );
      bento.style.setProperty("--wp", p.toFixed(3));
      if (peopleGroup) {
        const vh = window.innerHeight;
        const count = motion.matches
          ? clamp(
              (vh * 0.94 - peopleGroup.getBoundingClientRect().top) /
                (vh * (0.94 - 0.32)),
            )
          : 1;
        crowd.forEach((el, i) => {
          el.style.opacity = String(0.1 + 0.9 * clamp(count * 8 - i * 0.115));
        });
      }
    };
    const onScroll = () => {
      if (!tick) {
        tick = true;
        requestAnimationFrame(par);
      }
    };
    let rafInit = 0;
    if (!reduce) {
      window.addEventListener("scroll", onScroll, { passive: true });
      rafInit = requestAnimationFrame(par);
    } else {
      crowd.forEach((el) => (el.style.opacity = "1"));
    }

    const finePointer =
      !reduce &&
      window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    const ptrHandlers: {
      c: HTMLElement;
      move: (e: PointerEvent) => void;
      leave: () => void;
    }[] = [];
    if (finePointer) {
      cards.forEach((c) => {
        const move = (e: PointerEvent) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          c.style.setProperty("--mx", x * 100 + "%");
          c.style.setProperty("--my", y * 100 + "%");
          c.style.setProperty("--ry", ((x - 0.5) * 5).toFixed(2) + "deg");
          c.style.setProperty("--rx", ((0.5 - y) * 5).toFixed(2) + "deg");
        };
        const leave = () => {
          c.style.setProperty("--rx", "0deg");
          c.style.setProperty("--ry", "0deg");
        };
        c.addEventListener("pointermove", move);
        c.addEventListener("pointerleave", leave);
        ptrHandlers.push({ c, move, leave });
      });
    }

    let dv = false;
    const ioDv = new IntersectionObserver(([e]) => {
      dv = e.isIntersecting;
    });
    ioDv.observe(bento);

    const interval = setInterval(() => {
      if (reduce || !dv || document.hidden || !dots.length) return;
      const d = dots[Math.floor(Math.random() * dots.length)];
      d.classList.remove("ping");
      requestAnimationFrame(() => {
        if (!d.isConnected) return;
        d.classList.add("ping");
      });
    }, 700);

    let moMedal: MutationObserver | null = null;
    let medalTimeout: ReturnType<typeof setTimeout> | null = null;
    if (award && medalB && !reduce) {
      moMedal = new MutationObserver((_, o) => {
        if (award.classList.contains("in")) {
          o.disconnect();
          medalTimeout = setTimeout(
            () => medalB.classList.add("landed"),
            1450,
          );
        }
      });
      moMedal.observe(award, { attributes: true, attributeFilter: ["class"] });
    }

    return () => {
      if (rafInit) cancelAnimationFrame(rafInit);
      handlers.forEach(({ c, fn }) =>
        c.removeEventListener("transitionend", fn),
      );
      window.removeEventListener("scroll", onScroll);
      ptrHandlers.forEach(({ c, move, leave }) => {
        c.removeEventListener("pointermove", move);
        c.removeEventListener("pointerleave", leave);
      });
      ioDv.disconnect();
      clearInterval(interval);
      moMedal?.disconnect();
      if (medalTimeout) clearTimeout(medalTimeout);
    };
  }, []);

  useEffect(() => {
    const howSec = document.getElementById("how");
    if (!howSec) return;
    const stepsEl = document.getElementById("steps");
    const howRing = document.getElementById("howRing") as SVGCircleElement | null;
    const howNum = document.getElementById("howNum");
    const howName = document.getElementById("howName");
    const blueprint = howSec.querySelector<SVGSVGElement>(".blueprint");
    const stageDock = howSec.querySelector<HTMLElement>(".stage-dock");
    const howMeter = howSec.querySelector<HTMLElement>(".how-meter");
    if (!stepsEl || !howRing || !howNum || !howName || !blueprint) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepEls = Array.from(stepsEl.querySelectorAll<HTMLElement>(".step"));
    const tiers = Array.from(blueprint.querySelectorAll<SVGGElement>(".tier"));
    let howOn = -1;
    let frame = 0;

    const placeBlueprint = () => {
      if (window.innerWidth <= 1024 && stageDock) {
        if (blueprint.parentElement !== stageDock) stageDock.append(blueprint);
      } else if (howMeter) {
        if (
          blueprint.previousElementSibling !== howMeter.previousElementSibling ||
          blueprint.parentElement !== howMeter.parentElement
        ) {
          howMeter.before(blueprint);
        }
      }
    };

    const paint = () => {
      frame = 0;
      const r = stepsEl.getBoundingClientRect();
      const p = reduce
        ? 1
        : Math.max(0, Math.min(1, (window.innerHeight * 0.62 - r.top) / Math.max(1, r.height)));
      stepsEl.style.setProperty("--p", String(p));
      let n = -1;
      stepEls.forEach((s, i) => {
        const on =
          reduce ||
          (s.offsetTop + s.offsetHeight * 0.35) / Math.max(1, stepsEl.offsetHeight) <= p;
        s.classList.toggle("on", on);
        if (on) n = i;
      });
      if (n !== howOn) {
        howOn = n;
        const k = Math.max(0, n);
        howNum.textContent = "0" + (k + 1);
        howName.textContent = HOW_TITLES[k];
        howRing.style.strokeDashoffset = String(
          264 * (1 - (n + 1) / stepEls.length),
        );
      }
      const builtCount = stepEls.filter((s) => s.classList.contains("on")).length;
      tiers.forEach((g, i) =>
        g.classList.toggle("built", i < Math.max(1, builtCount)),
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const ioView = new IntersectionObserver(([e]) => {
      howSec.classList.toggle("in-view", e.isIntersecting);
    });
    ioView.observe(howSec);

    const rafInit = requestAnimationFrame(() => {
      placeBlueprint();
      paint();
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", placeBlueprint);
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(rafInit);
      if (frame) cancelAnimationFrame(frame);
      ioView.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", placeBlueprint);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return null;
}
