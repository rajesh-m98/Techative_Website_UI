"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import TiltGlassCard from "@/components/common/TiltGlassCard";
import Reveal from "@/components/animation/Reveal";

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
  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />

      <main className="flex-1">
        {/* DARK OBSIDIAN HERO */}
        <section className="relative z-10 bg-[radial-gradient(ellipse_at_top,#0b1738,#040917_75%)] text-white border-b border-sky-400/20 pt-20 pb-6 sm:pt-28 sm:pb-12 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-sky-500/20 blur-3xl"
          />
          <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            <div className="md:col-span-7 space-y-2.5 sm:space-y-4">
              <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-300">
                {eyebrow}
              </span>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {title}{" "}
                <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
                  {titleAccent}
                </span>
              </h1>
              <p className="text-xs sm:text-base text-slate-300 max-w-xl leading-relaxed">
                {description}
              </p>

              <div className="pt-0.5 sm:pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-blue-600 via-brand-cobalt to-sky-500 hover:from-blue-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/30 btn-hover-lift"
                >
                  Talk to an Expert
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="pt-1 sm:pt-2 grid grid-cols-3 gap-2 sm:gap-3 max-w-xl">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="bg-white/10 backdrop-blur-md border border-sky-400/25 p-2.5 sm:p-3.5 rounded-xl"
                  >
                    <div className="text-base sm:text-2xl font-bold text-cyan-300">
                      {s.value}
                    </div>
                    <div className="text-[10px] sm:text-xs text-slate-200 leading-tight mt-0.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <TiltGlassCard
              variant="obsidian"
              className="hidden md:block md:col-span-5 rounded-2xl"
            >
              <div className="relative h-60 sm:h-72 md:h-80 w-full">
                <Image
                  src={heroImage}
                  alt={heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </TiltGlassCard>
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

                {/* Tab Buttons */}
                <div className="inline-flex flex-wrap gap-1 sm:gap-1.5 p-1 rounded-full bg-slate-100 border border-slate-200 w-fit">
                  {tabs.map((tab) => {
                    const isActive = tab.id === activeTab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTabId(tab.id)}
                        className={`px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                          isActive
                            ? "bg-brand-cobalt text-white shadow-sm"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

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

              {/* DESKTOP 3-COL GRID WITH 3D TILT GLASSMORPHISM */}
              <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {activeTab.items.map((item, idx) => (
                  <Reveal
                    key={`${activeTab.id}-${item.title}`}
                    variant="card-pop"
                    delay={idx * 0.05}
                    className="h-full"
                  >
                    <TiltGlassCard
                      variant="light"
                      className="h-full group p-5 sm:p-6 rounded-2xl"
                    >
                      <div className="w-11 h-11 rounded-xl bg-brand-tint border border-blue-100 text-brand-cobalt flex items-center justify-center mb-3.5 group-hover:bg-brand-cobalt group-hover:text-white group-hover:scale-110 transition-all duration-300 [&>svg]:w-5 [&>svg]:h-5">
                        {item.icon}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-cobalt transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </TiltGlassCard>
                  </Reveal>
                ))}
              </div>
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
                {highlightsHeading}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 sm:mt-2">{highlightsSubtitle}</p>
            </Reveal>

            {/* MOBILE COMPACT 2x2 HIGHLIGHTS (ZERO HORIZONTAL SCROLL) */}
            <div className="md:hidden grid grid-cols-2 gap-2.5">
              {highlights.map((h) => (
                <div
                  key={`m-${h.title}`}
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
                </div>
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
          </div>
        </section>

        <section className="relative z-10 py-6 sm:py-10 bg-gradient-to-b from-white via-[#F6FAFF] to-[#EBF3FF] border-t border-slate-200/80 text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <p className="text-sm sm:text-base font-semibold text-slate-800">
              Ready to modernize your ERP &amp; operations?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-brand-cobalt to-brand-cyan hover:from-brand-cobalt-dark hover:to-sky-600 text-white text-sm font-semibold shadow-md shadow-blue-600/20 btn-hover-lift"
            >
              Talk to an Expert
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
