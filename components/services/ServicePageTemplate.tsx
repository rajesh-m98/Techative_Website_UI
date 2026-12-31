"use client";

import "@/app/landing.css";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import FaqAccordion from "@/components/common/FaqAccordion";
import TiltGlassCard from "@/components/common/TiltGlassCard";
import Reveal from "@/components/animation/Reveal";
import {
  DeliveryStepper,
  EditorialCtaBand,
  LiveTelemetryCard,
  SplitText,
} from "@/components/animation/MotionPrimitives";

export type ServiceCapability = {
  icon: React.ReactNode;
  title: string;
  desc: string;
};

export type ServiceFaq = {
  q: string;
  a: string;
};

type ServicePageTemplateProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  secondaryCtaLabel?: string;
  heroImage: string;
  heroImageAlt: string;
  heroVideo?: string;
  heroVideoTitle?: string;
  unoptimizedImage?: boolean;
  capabilitiesHeading: string;
  capabilities: ServiceCapability[];
  faqs: ServiceFaq[];
  formTitle?: string;
  formSubtitle?: string;
};

export default function ServicePageTemplate({
  eyebrow,
  title,
  description,
  primaryCtaLabel,
  heroImage,
  heroImageAlt,
  heroVideo,
  heroVideoTitle,
  unoptimizedImage = false,
  capabilitiesHeading,
  capabilities,
  faqs,
}: ServicePageTemplateProps) {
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
          <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className={`${heroVideo ? "md:col-span-6" : "md:col-span-7"} space-y-2.5 sm:space-y-4`}>
              <Reveal immediate variant="fade-up" duration={0.38}>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15 backdrop-blur-md text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-300">
                  <span className="sp-live-dot w-1.5 h-1.5 rounded-full bg-cyan-300" />
                  {eyebrow}
                </span>
              </Reveal>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                <SplitText immediate>{title}</SplitText>
              </h1>
              <Reveal variant="fade-up" delay={0.14} immediate>
                <p className="text-xs sm:text-base text-slate-300 max-w-xl leading-relaxed">
                  {description}
                </p>
              </Reveal>

              <Reveal variant="fade-up" delay={0.22} immediate className="pt-1 sm:pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-blue-600 via-brand-cobalt to-sky-500 hover:from-blue-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/30 btn-hover-lift"
                >
                  {primaryCtaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Reveal>
            </div>

            {heroVideo ? (
              <Reveal variant="card-pop" delay={0.12} immediate className="md:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-sky-400/25 bg-[#050d24] shadow-[0_32px_90px_-30px_rgba(14,165,233,0.45)]">
                  <div className="relative aspect-video w-full bg-black">
                    <video
                      src={heroVideo}
                      poster={heroImage}
                      controls
                      autoPlay
                      muted
                      playsInline
                      preload="auto"
                      className="w-full h-full object-contain"
                      aria-label={heroVideoTitle || `${title} full walkthrough video`}
                    />
                  </div>
                </div>
              </Reveal>
            ) : (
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
                      className="object-cover"
                      unoptimized={unoptimizedImage}
                    />
                  </div>
                  <LiveTelemetryCard
                    headerTitle="SAP Business One · Live Sync"
                    headerSubtitle={eyebrow}
                    rows={capabilities.slice(0, 3).map((cap) => ({
                      icon: cap.icon,
                      title: cap.title,
                      subtitle: "Service Layer connected",
                    }))}
                  />
                </TiltGlassCard>
              </Reveal>
            )}
          </div>
        </section>

        {/* CAPABILITIES — DARK SAPPHIRE GLASS SHOWCASE OR LIGHT GRID */}
        <section className="relative z-10 py-7 sm:py-14 bg-white border-b border-slate-200/80">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
            <Reveal className="text-center max-w-2xl mx-auto mb-5 sm:mb-8">
              <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1">
                What We Deliver
              </span>
              <h2 className="text-xl sm:text-3xl font-bold text-slate-900">
                <SplitText>{capabilitiesHeading}</SplitText>
              </h2>
            </Reveal>

            {/* MOBILE COMPACT LIST CARD (ZERO HORIZONTAL SCROLL) */}
            <Reveal variant="card-pop" className="md:hidden">
              <div className="sp-accent-card rounded-2xl border border-blue-200/80 bg-white divide-y divide-slate-100 shadow-sm overflow-hidden">
                {capabilities.map((c, idx) => (
                  <Reveal
                    key={`m-${c.title}`}
                    variant="fade-up"
                    delay={idx * 0.04}
                    className="p-3.5 flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-brand-tint border border-blue-100 text-brand-cobalt flex items-center justify-center shrink-0 [&>svg]:w-4 [&>svg]:h-4">
                      {c.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs font-bold text-slate-900">
                        {c.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                        {c.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>

            {/* DESKTOP CAPABILITIES GRID WITH 3D TILT GLASSMORPHISM */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {capabilities.map((c, idx) => (
                <Reveal
                  key={c.title}
                  variant="card-pop"
                  delay={idx * 0.06}
                  className="h-full"
                >
                  <TiltGlassCard
                    variant="light"
                    className="sp-accent-card h-full group p-5 sm:p-6 rounded-2xl"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <div className="w-11 h-11 rounded-xl bg-brand-tint border border-blue-100 text-brand-cobalt flex items-center justify-center group-hover:bg-brand-cobalt group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 [&>svg]:w-5 [&>svg]:h-5">
                        {c.icon}
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-brand-tint border border-blue-100 text-xs font-extrabold tracking-wider text-brand-cobalt group-hover:bg-brand-cobalt group-hover:text-white group-hover:border-brand-cobalt transition-colors duration-300">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-cobalt transition-colors">
                      {c.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {c.desc}
                    </p>
                  </TiltGlassCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* OBSIDIAN DELIVERY FLOW BAND (SCROLL-DRIVEN STEPPER MATCHING INDEX 2) */}
        <section className="relative z-10 py-8 sm:py-14 bg-[radial-gradient(ellipse_at_top,#09142f,#040814_78%)] text-white border-b border-white/10 overflow-hidden">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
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
        </section>

        {/* LIGHT FAQ BAND */}
        {faqs.length > 0 && (
          <section className="relative z-10 py-7 sm:py-12 bg-gradient-to-b from-[#F4F8FF] to-[#EBF3FF] text-slate-900 border-t border-slate-200/80">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <Reveal>
                <span className="block text-center text-[11px] sm:text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1">
                  Common Questions
                </span>
                <h2 className="text-xl sm:text-3xl font-bold text-center text-slate-900 mb-4 sm:mb-6">
                  Frequently Asked{" "}
                  <span className="text-brand-cobalt">Questions</span>
                </h2>
              </Reveal>

              <FaqAccordion
                items={faqs.map((f) => ({ question: f.q, answer: f.a }))}
                defaultOpenIndex={0}
                variant="light"
              />
            </div>
          </section>
        )}

        <EditorialCtaBand />
      </main>

      <Footer />
    </div>
  );
}
