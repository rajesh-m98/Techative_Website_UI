"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import FaqAccordion from "@/components/common/FaqAccordion";
import TiltGlassCard from "@/components/common/TiltGlassCard";
import Reveal from "@/components/animation/Reveal";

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
        <section className="relative z-10 bg-[radial-gradient(ellipse_at_top,#0b1738,#040917_75%)] text-white border-b border-sky-400/20 pt-20 pb-7 sm:pt-28 sm:pb-12 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-sky-500/20 blur-3xl"
          />
          <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="md:col-span-7 space-y-2.5 sm:space-y-4">
              <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-300">
                {eyebrow}
              </span>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {title}
              </h1>
              <p className="text-xs sm:text-base text-slate-300 max-w-xl leading-relaxed">
                {description}
              </p>

              <div className="pt-1 sm:pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-blue-600 via-brand-cobalt to-sky-500 hover:from-blue-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/30 btn-hover-lift"
                >
                  {primaryCtaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <TiltGlassCard
              variant="obsidian"
              className="hidden md:block md:col-span-5 rounded-2xl"
            >
              <div className="relative h-56 sm:h-68 md:h-72 w-full">
                <Image
                  src={heroImage}
                  alt={heroImageAlt}
                  fill
                  className="object-cover"
                  unoptimized={unoptimizedImage}
                />
              </div>
            </TiltGlassCard>
          </div>
        </section>

        {/* CAPABILITIES — DARK SAPPHIRE GLASS SHOWCASE OR LIGHT GRID */}
        <section className="relative z-10 py-7 sm:py-14 bg-white border-b border-slate-200/80">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
            <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-8">
              <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1">
                What We Deliver
              </span>
              <h2 className="text-xl sm:text-3xl font-bold text-slate-900">
                {capabilitiesHeading}
              </h2>
            </div>

            {/* MOBILE COMPACT LIST CARD (ZERO HORIZONTAL SCROLL) */}
            <div className="md:hidden rounded-2xl border border-blue-200/80 bg-white divide-y divide-slate-100 shadow-sm overflow-hidden">
              {capabilities.map((c) => (
                <div key={`m-${c.title}`} className="p-3.5 flex items-start gap-3">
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
                </div>
              ))}
            </div>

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
                    className="h-full group p-5 sm:p-6 rounded-2xl"
                  >
                    <div className="w-11 h-11 rounded-xl bg-brand-tint border border-blue-100 text-brand-cobalt flex items-center justify-center mb-3.5 group-hover:bg-brand-cobalt group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 [&>svg]:w-5 [&>svg]:h-5">
                      {c.icon}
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

        {/* OBSIDIAN DELIVERY FLOW BAND (MATCHING HOME RHYTHM) */}
        <section className="relative z-10 py-8 sm:py-14 bg-[radial-gradient(ellipse_at_top,#09142f,#040814_78%)] text-white border-b border-white/10 overflow-hidden">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
              <div>
                <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1">
                  How We Deliver
                </span>
                <h2 className="text-xl sm:text-3xl font-bold text-white">
                  Consultation to Long-Term Optimization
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                [
                  "01",
                  "Free Consulting & Demo",
                  "Map pain points first and watch SAP B1 running scenarios from your business.",
                ],
                [
                  "02",
                  "Process Blueprinting",
                  "Clean data migration plan, GST alignment, and multi-branch approval architecture.",
                ],
                [
                  "03",
                  "Integration & Go-Live",
                  "Real-time SAP Service Layer connectors, barcode WMS scanning, and store rollout.",
                ],
                [
                  "04",
                  "Dedicated SLA Support",
                  "Continuous add-ons, performance tuning, and L1/L2/L3 functional helpdesk.",
                ],
              ].map(([step, heading, copy]) => (
                <TiltGlassCard
                  key={step}
                  variant="obsidian"
                  className="rounded-2xl p-5"
                >
                  <span className="inline-block text-xs font-extrabold tracking-widest text-cyan-300 mb-2">
                    {step}
                  </span>
                  <h3 className="text-base font-bold text-white">{heading}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                    {copy}
                  </p>
                </TiltGlassCard>
              ))}
            </div>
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
      </main>

      <Footer />
    </div>
  );
}
