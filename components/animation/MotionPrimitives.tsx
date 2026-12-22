"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Check, Phone } from "lucide-react";

/**
 * Word-level architectural clip-slide reveal for headings.
 * Preserves semantic `aria-label` on the parent and respects reduced motion.
 */
export function SplitText({
  children,
  className = "",
  delay = 0,
  stagger = 0.035,
  immediate = false,
}: {
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  const clean = children.replace(/\s+/g, " ").trim();
  if (prefersReducedMotion || isMobile) {
    return <span className={className}>{clean}</span>;
  }

  const words = clean.split(" ");
  const active = immediate || inView;

  return (
    <span ref={ref} aria-label={clean} className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="sp-split-w inline-block overflow-hidden align-bottom pt-[0.06em] -mt-[0.06em] pb-[0.26em] -mb-[0.26em]">
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: "105%", opacity: 0 }}
              animate={active ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
              transition={{
                duration: 0.56,
                delay: delay + idx * stagger,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}

/**
 * Smooth cubic-out numeric count-up that renders the final value immediately
 * under `prefers-reduced-motion`.
 */
export function CountUpMetric({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (prefersReducedMotion || !inView) return;
    const match = value.match(/^([^\d.-]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = (numStr.split(".")[1] || "").length;
    const t0 = performance.now();
    const duration = 1150;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = (target * eased).toFixed(decimals);
      setDisplay(`${prefix}${current}${suffix}`);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, prefersReducedMotion, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

export type TelemetryRow = {
  icon?: React.ReactNode;
  title: string;
  subtitle: string;
};

/**
 * Architectural SAP workflow status monitor with sequential row activation and
 * SVG sparkline trend (adapted from draft subpage `.pviz` pattern).
 */
export function LiveTelemetryCard({
  headerTitle,
  headerSubtitle,
  rows,
  footerLabel = "Live SAP Service Layer telemetry",
  className = "",
}: {
  headerTitle: string;
  headerSubtitle: string;
  rows: TelemetryRow[];
  footerLabel?: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradStrokeId = `sp-sg-${uid}`;
  const gradAreaId = `sp-sa-${uid}`;
  const visibleRows = rows.slice(0, 4);

  return (
    <div
      aria-hidden="true"
      className={`rounded-xl bg-[#050b1b]/90 border border-sky-400/20 p-3.5 text-white ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-white/10">
        <div className="min-w-0">
          <p className="text-xs font-bold text-white truncate">{headerTitle}</p>
          <p className="text-[11px] text-slate-400 truncate">{headerSubtitle}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-cyan-300 bg-cyan-400/10 border border-cyan-400/25 shrink-0">
          <span className="sp-live-dot w-1.5 h-1.5 rounded-full bg-cyan-300" />
          Live
        </span>
      </div>

      <div className="space-y-1">
        {visibleRows.map((row, idx) => (
          <div
            key={row.title}
            style={{ "--sp-d": `${(idx * 1.6).toFixed(1)}s` } as React.CSSProperties}
            className="sp-prow grid grid-cols-[28px_1fr_auto] items-center gap-2.5 px-2.5 py-2 rounded-lg"
          >
            <span className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/10 text-cyan-300 flex items-center justify-center [&>svg]:w-3.5 [&>svg]:h-3.5">
              {row.icon ?? <Check className="w-3.5 h-3.5" />}
            </span>
            <span className="min-w-0">
              <b className="block text-xs font-semibold text-white truncate leading-tight">
                {row.title}
              </b>
              <small className="block text-[11px] text-slate-400 truncate leading-tight mt-0.5">
                {row.subtitle}
              </small>
            </span>
            <span className="sp-prow-ok w-5 h-5 rounded-full border border-white/20 flex items-center justify-center shrink-0">
              <Check className="w-3 h-3" />
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 mt-2.5 pt-2.5 border-t border-white/10">
        <svg className="flex-1 h-7 overflow-visible" viewBox="0 0 200 34" preserveAspectRatio="none">
          <defs>
            <linearGradient id={gradStrokeId} x1="0" x2="1">
              <stop offset="0" stopColor="#2563eb" />
              <stop offset="1" stopColor="#7fd6f7" />
            </linearGradient>
            <linearGradient id={gradAreaId} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#38bdf8" stopOpacity="0.34" />
              <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className="sp-spark-area"
            fill={`url(#${gradAreaId})`}
            d="M2 30 C30 28 40 22 60 23 S95 14 115 16 S150 8 170 9 S190 4 198 3 V34 H2Z"
          />
          <path
            className="sp-spark-line"
            fill="none"
            stroke={`url(#${gradStrokeId})`}
            strokeWidth="2.2"
            strokeLinecap="round"
            d="M2 30 C30 28 40 22 60 23 S95 14 115 16 S150 8 170 9 S190 4 198 3"
          />
        </svg>
        <span className="text-[10px] font-medium text-slate-400 shrink-0">
          {footerLabel}
        </span>
      </div>
    </div>
  );
}

const DELIVERY_STEPS = [
  {
    step: "01",
    heading: "Free Consulting & Demo",
    copy: "Map pain points first and watch SAP B1 running scenarios from your business.",
  },
  {
    step: "02",
    heading: "Process Blueprinting",
    copy: "Clean data migration plan, GST alignment, and multi-branch approval architecture.",
  },
  {
    step: "03",
    heading: "Integration & Go-Live",
    copy: "Real-time SAP Service Layer connectors, barcode WMS scanning, and store rollout.",
  },
  {
    step: "04",
    heading: "Dedicated SLA Support",
    copy: "Continuous add-ons, performance tuning, and an L1/L2/L3 functional helpdesk.",
  },
];

/**
 * Scroll-driven 4-stage delivery timeline where the connecting rail fills cleanly
 * and lights each step badge sequentially as the section scrolls across the viewport.
 */
export function DeliveryStepper() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(prefersReducedMotion ? 1 : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const raw = (vh * 0.82 - rect.top) / Math.max(rect.height * 0.72, vh * 0.4);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress((prev) => (Math.abs(prev - clamped) > 0.005 ? clamped : prev));
    };

    const onScrollOrResize = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const activeIndex = prefersReducedMotion
    ? 3
    : progress >= 0.78
      ? 3
      : progress >= 0.52
        ? 2
        : progress >= 0.25
          ? 1
          : 0;

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop horizontal rail behind numbered badges */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-7 left-[calc(12.5%-28px)] right-[calc(12.5%-28px)] h-[2px] rounded-full bg-white/15 overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300 transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${prefersReducedMotion ? 1 : progress})` }}
        />
      </div>

      <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {DELIVERY_STEPS.map((item, idx) => {
          const isLit = prefersReducedMotion || idx <= activeIndex;
          return (
            <motion.li
              key={item.step}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative rounded-2xl p-5 border backdrop-blur-md transition-all duration-500 ${
                isLit
                  ? "bg-white/[0.07] border-sky-400/40 shadow-[0_18px_40px_-24px_rgba(56,189,248,0.45)]"
                  : "bg-white/[0.03] border-white/10"
              }`}
            >
              <div className="relative z-10 flex items-center gap-3 mb-3.5">
                <span
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-base font-extrabold border-2 transition-all duration-500 ${
                    isLit
                      ? "bg-gradient-to-br from-blue-600 to-cyan-400 border-cyan-300 text-white shadow-[0_8px_22px_-6px_rgba(56,189,248,0.75)]"
                      : "bg-[#061028] border-white/20 text-slate-400"
                  }`}
                >
                  {item.step}
                </span>
              </div>
              <h3 className="text-base font-bold text-white">{item.heading}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                {item.copy}
              </p>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * Architectural dark obsidian CTA banner inspired by `.cta-band` in index (2).html.
 */
export function EditorialCtaBand({
  heading = "Ready to modernise your ERP & operations?",
  description = "Talk to a consultant about what to fix first, then see SAP Business One running for a business like yours.",
  primaryLabel = "Book a Free Demo",
}: {
  heading?: string;
  description?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="relative z-10 py-8 sm:py-12 bg-gradient-to-b from-white via-[#F6FAFF] to-[#E8F1FF] border-t border-slate-200/80">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="sp-cta-band relative overflow-hidden isolate rounded-3xl p-7 sm:p-12 bg-[linear-gradient(140deg,#0c1733,#050b1b)] border border-sky-400/25 text-white grid grid-cols-1 lg:grid-cols-[1.35fr_auto] gap-6 lg:gap-10 items-center shadow-[0_32px_80px_-42px_rgba(14,165,233,0.45)]">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              <SplitText>{heading}</SplitText>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2.5 max-w-xl leading-relaxed">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 via-brand-cobalt to-sky-500 hover:from-blue-500 hover:to-cyan-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 btn-hover-lift"
            >
              {primaryLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+919788882076"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 bg-white/[0.06] hover:bg-white/[0.12] hover:border-sky-300/60 text-white text-sm font-semibold transition"
            >
              <Phone className="w-4 h-4 text-cyan-300" />
              +91 97888 82076
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
