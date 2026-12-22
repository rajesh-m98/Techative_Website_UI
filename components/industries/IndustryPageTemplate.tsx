"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import TiltGlassCard from "@/components/common/TiltGlassCard";
import Reveal from "@/components/animation/Reveal";
import {
  CountUpMetric,
  DeliveryStepper,
  EditorialCtaBand,
  LiveTelemetryCard,
  SplitText,
} from "@/components/animation/MotionPrimitives";

export type IndustryStat = {
  value: string;
  label: string;
};

export type IndustryFeatureItem = {
  icon: React.ReactNode;
  title: string;
  desc: string;
};

export type IndustryTab = {
  id: string;
  label: string;
  subtitle: string;
  items: IndustryFeatureItem[];
};

export type IndustryHighlight = {
  badge: string;
  title: string;
  desc: string;
};

type IndustryPageTemplateProps = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  stats: IndustryStat[];
  tabs: IndustryTab[];
  highlightsHeading: string;
  highlightsSubtitle: string;
  highlights: IndustryHighlight[];
};

/**
 * Shared compact template for Retail, Manufacturing, and Apparel ERP detail pages.
 */
export default function IndustryPageTemplate({
  eyebrow,
  title,
  titleAccent,
  description,
  heroImage,
  heroImageAlt,
  stats,
  tabs,
  highlightsHeading,
  highlightsSubtitle,
  highlights,
}: IndustryPageTemplateProps) {
  const [activeTabId, setActiveTabId] = useState(tabs[0]?.id ?? "");
  const [isMobile, setIsMobile] = useState(false);
  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];
  const prefersReducedMotion = useReducedMotion();
  const telemetrySource = tabs[1]?.items ?? activeTab?.items ?? [];

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />

      <main className="flex-1">
        {/* DARK OBSIDIAN HERO */}
        <section className="sp-hero-ambient relative z-10 bg-[radial-gradient(ellipse_at_top,#0b1738,#040917_75%)] text-white border-b border-sky-400/20 pt-28 pb-9 sm:pt-36 sm:pb-14 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-sky-500/20 blur-3xl"
          />
          <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            <div className="md:col-span-7 space-y-2.5 sm:space-y-4">
              <Reveal immediate variant="fade-up" duration={0.38}>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15 backdrop-blur-md text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-300">
                  <span className="sp-live-dot w-1.5 h-1.5 rounded-full bg-cyan-300" />
                  {eyebrow}
                </span>
              </Reveal>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                <SplitText immediate>{title}</SplitText>{" "}
                <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
                  {titleAccent}
                </span>
              </h1>
              <Reveal variant="fade-up" delay={0.14} immediate>
                <p className="text-xs sm:text-base text-slate-300 max-w-xl leading-relaxed">
                  {description}
                </p>
              </Reveal>

              <Reveal variant="fade-up" delay={0.2} immediate className="pt-0.5 sm:pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-blue-600 via-brand-cobalt to-sky-500 hover:from-blue-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/30 btn-hover-lift"
                >
                  Talk to an Expert
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Reveal>

              <div className="pt-1 sm:pt-2 grid grid-cols-3 gap-2 sm:gap-3 max-w-xl">
                {stats.map((s, sIdx) => (
                  <Reveal
                    key={s.label}
                    variant="card-pop"
                    delay={0.22 + sIdx * 0.08}
                    immediate
                  >
                    <div className="relative overflow-hidden bg-white/10 hover:bg-white/[0.15] hover:-translate-y-1 transition-all duration-300 backdrop-blur-md border border-sky-400/25 hover:border-cyan-300/50 p-2.5 sm:p-3.5 rounded-xl">
                      <div className="text-base sm:text-2xl font-bold text-cyan-300">
                        <CountUpMetric value={s.value} />
                      </div>
                      <div className="text-[10px] sm:text-xs text-slate-200 leading-tight mt-0.5">
                        {s.label}
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-300 opacity-80"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal variant="card-pop" delay={0.18} immediate className="hidden md:block md:col-span-5">
              <TiltGlassCard
                variant="obsidian"
                className="rounded-2xl p-3 space-y-3"
              >
                <div className="sp-sheen-dark relative h-44 lg:h-48 w-full rounded-xl overflow-hidden border border-white/10">
                  <Image
                    src={heroImage}
                    alt={heroImageAlt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
                {telemetrySource.length > 0 && (
                  <LiveTelemetryCard
                    headerTitle="Industry Floor · Live"
                    headerSubtitle="Synced to SAP Business One"
                    rows={telemetrySource.slice(0, 3).map((item) => ({
                      icon: item.icon,
                      title: item.title,
                      subtitle: "Real-time validation",
                    }))}
                  />
                )}
              </TiltGlassCard>
            </Reveal>
          </div>
        </section>

        {/* LIGHT INTERACTIVE TABS */}
        {activeTab && (
          <section className="relative z-10 py-7 sm:py-14 bg-white border-b border-slate-200/80">
            <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-8">
                <div>
                  <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-brand-cyan mb-0.5 sm:mb-1">
                    {activeTab.label}
                  </span>
                  <h2 className="text-xl sm:text-3xl font-bold text-slate-900">
                    {activeTab.subtitle}
                  </h2>
                </div>

                {/* Tab Buttons with sliding active pill */}
                <div className="inline-flex flex-wrap gap-1 sm:gap-1.5 p-1 rounded-full bg-slate-100 border border-slate-200 w-fit">
                  {tabs.map((tab) => {
                    const isActive = tab.id === activeTab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTabId(tab.id)}
                        className={`relative px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? "text-white"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="industryTabPill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-full bg-brand-cobalt shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTab.id}
                  initial={prefersReducedMotion || isMobile ? undefined : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion || isMobile ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReducedMotion || isMobile ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* MOBILE COMPACT LIST CARD (ZERO HORIZONTAL/LONG SCROLL) */}
                  <div className="md:hidden rounded-2xl border border-blue-200/80 bg-white divide-y divide-slate-100 shadow-sm overflow-hidden">
                    {activeTab.items.map((item) => (
                      <div key={`${activeTab.id}-m-${item.title}`} className="p-3.5 flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-brand-tint border border-blue-100 text-brand-cobalt flex items-center justify-center shrink-0 [&>svg]:w-4 [&>svg]:h-4">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-xs font-bold text-slate-900">
                            {item.title}
                          </h3>
                          <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* DESKTOP 3-COL GRID WITH 3D TILT GLASSMORPHISM + HAIRLINE WIPE */}
                  <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {activeTab.items.map((item, idx) => (
                      <motion.div
                        key={`${activeTab.id}-${item.title}`}
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          duration: 0.32,
                          delay: idx * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full"
                      >
                        <TiltGlassCard
                          variant="light"
                          className="sp-accent-card h-full group p-5 sm:p-6 rounded-2xl"
                        >
                          <div className="flex items-center justify-between gap-2 mb-3.5">
                            <div className="w-11 h-11 rounded-xl bg-brand-tint border border-blue-100 text-brand-cobalt flex items-center justify-center group-hover:bg-brand-cobalt group-hover:text-white group-hover:scale-110 transition-all duration-300 [&>svg]:w-5 [&>svg]:h-5">
                              {item.icon}
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-brand-tint border border-blue-100 text-xs font-extrabold tracking-wider text-brand-cobalt group-hover:bg-brand-cobalt group-hover:text-white group-hover:border-brand-cobalt transition-colors duration-300">
                              0{idx + 1}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-cobalt transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </TiltGlassCard>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        )}

        {/* DARK OBSIDIAN HIGHLIGHTS BAND */}
        <section className="relative z-10 py-7 sm:py-14 bg-[radial-gradient(ellipse_at_top,#09142f,#040814_78%)] text-white border-b border-white/10 overflow-hidden">
          <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
            <Reveal className="text-center max-w-2xl mx-auto mb-5 sm:mb-8">
              <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1">
                Techative Advantage
              </span>
              <h2 className="text-xl sm:text-3xl font-bold text-white">
                <SplitText>{highlightsHeading}</SplitText>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 sm:mt-2">{highlightsSubtitle}</p>
            </Reveal>

            {/* MOBILE COMPACT 2x2 HIGHLIGHTS (ZERO HORIZONTAL SCROLL) */}
            <div className="md:hidden grid grid-cols-2 gap-2.5">
              {highlights.map((h, idx) => (
                <Reveal
                  key={`m-${h.title}`}
                  variant="card-pop"
                  delay={idx * 0.05}
                  className="rounded-xl border border-sky-400/20 bg-white/[0.07] p-3"
                >
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-cyan-200 bg-sky-400/15 border border-sky-400/30 px-2 py-0.5 rounded-full mb-1.5">
                    {h.badge}
                  </span>
                  <h3 className="text-xs font-bold text-white leading-snug">
                    {h.title}
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                    {h.desc}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* DESKTOP 4-COL HIGHLIGHTS WITH OBSIDIAN GLASS + TILT */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {highlights.map((h, idx) => (
                <Reveal
                  key={h.title}
                  variant="card-pop"
                  delay={idx * 0.06}
                  className="h-full"
                >
                  <TiltGlassCard
                    variant="obsidian"
                    className="h-full rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-200 bg-sky-400/15 border border-sky-400/30 px-2.5 py-0.5 rounded-full">
                        {h.badge}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {h.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                      {h.desc}
                    </p>
                  </TiltGlassCard>
                </Reveal>
              ))}
            </div>
            {/* SCROLL-DRIVEN HOW WE DELIVER STEPPER */}
            <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-white/10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 sm:mb-9">
                <div>
                  <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1">
                    How We Deliver
                  </span>
                  <h2 className="text-xl sm:text-3xl font-bold text-white">
                    <SplitText>Consultation to Long-Term Optimization</SplitText>
                  </h2>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-cyan-300 hover:text-white transition"
                >
                  Book a tailored walkthrough
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <DeliveryStepper />
            </div>
          </div>
        </section>

        <EditorialCtaBand />
      </main>

      <Footer />
    </div>
  );
}
