"use client";

import { useEffect } from "react";

export default function PublishServiceStoryEffect() {
  useEffect(() => {
    const story = document.getElementById("problem");
    if (!story) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (x: number) => Math.min(1, Math.max(0, x));
    const cards = Array.from(story.querySelectorAll<SVGGElement>(".terminal")).map(
      (node) => {
        const nums = (node.dataset.pos || "0 0 0 0 0").split(" ").map(Number);
        return {
          node,
          x: nums[0],
          y: nums[1],
          dx: nums[2],
          dy: nums[3],
          r: nums[4],
        };
      },
    );
    const wires = Array.from(story.querySelectorAll<SVGGElement>(".wire"));
    const rows = Array.from(story.querySelectorAll<HTMLAnchorElement>(".service-list a"));
    const chip = story.querySelector<SVGGElement>(".processor");

    function assemble(p: number) {
      const stage = Math.round(p * 3);
      rows.forEach((a, i) => a.classList.toggle("lit", stage === i));
      const offsets = [0, 0, 0.55, 0.55, 1.45, 2.2];
      cards.forEach(({ node, x, y, dx, dy, r }, i) => {
        const t = clamp((p * 3 - offsets[i] + 0.2) / 0.91);
        const loose = 1 - t * t * (3 - 2 * t);
        node.setAttribute(
          "transform",
          `translate(${x + dx * loose} ${y + dy * loose}) rotate(${r * loose})`,
        );
        const dot = node.lastElementChild as SVGElement | null;
        if (dot) dot.style.opacity = String(t);
        const w = wires[i];
        if (w) {
          const [base, line, pulse] = Array.from(w.children) as SVGElement[];
          if (base) base.style.opacity = String(t);
          if (line) line.style.strokeDashoffset = String(1 - t);
          if (pulse) pulse.style.opacity = String(clamp(5 * t - 4));
        }
      });
      if (chip) {
        chip.style.transform = `scale(${0.65 + 0.35 * clamp(p * 3)})`;
      }
    }

    let frame = 0;
    let setupFrame = 0;
    let progress = -1;

    function position(el: HTMLElement) {
      const rect = el.getBoundingClientRect();
      if (el.classList.contains("pinned")) {
        const firstChild = el.firstElementChild as HTMLElement | null;
        const boxH = firstChild ? firstChild.offsetHeight : 0;
        return clamp((76 - rect.top) / Math.max(1, rect.height - boxH));
      }
      return clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height));
    }

    function update() {
      frame = 0;
      const target = reduced.matches ? 1 : position(story!);
      progress =
        progress < 0 || Math.abs(target - progress) < 0.0005
          ? target
          : progress + 0.14 * (target - progress);
      assemble(progress);
      if (progress !== target) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function setup() {
      if (!rows.some((a) => a.classList.contains("lit"))) assemble(0);
      story!.style.setProperty("--travel", "155svh");
      story!.classList.add("pinned");
      if (setupFrame) cancelAnimationFrame(setupFrame);
      setupFrame = requestAnimationFrame(() => {
        setupFrame = 0;
        const box = story!.firstElementChild as HTMLElement | null;
        if (
          !box ||
          getComputedStyle(box).position !== "sticky" ||
          Array.from(box.children).some(
            (child) =>
              (child as HTMLElement).offsetTop + (child as HTMLElement).offsetHeight >
              box.clientHeight + 1,
          )
        ) {
          story!.classList.remove("pinned");
        }
        schedule();
      });
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        e.target.classList.toggle("nx-active", e.isIntersecting);
        if (e.isIntersecting) e.target.classList.add("nx-visible");
      });
    });
    io.observe(story);

    setup();
    document.fonts?.ready.then(setup);
    window.addEventListener("resize", setup);
    window.addEventListener("scroll", schedule, { passive: true });
    reduced.addEventListener("change", setup);

    return () => {
      if (setupFrame) cancelAnimationFrame(setupFrame);
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("resize", setup);
      window.removeEventListener("scroll", schedule);
      reduced.removeEventListener("change", setup);
    };
  }, []);

  return null;
}
