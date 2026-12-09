"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, PhoneCall, Sparkles } from "lucide-react";
import HeroImage from "@/public/images/HeroImage.png";
import { clientLogos } from "./LogoMarquee";
import Reveal from "@/components/animation/Reveal";
import { trackEvent } from "@/lib/analytics";

export default function HeroSection() {
  return (
    <section className="relative pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-28 lg:pb-14 bg-ice-mesh overflow-hidden border-b border-blue-200/80">
      <div className="absolute inset-0 bg-dot-grid opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT CONTENT */}
          <Reveal
            variant="slide-left"
            immediate
            duration={0.5}
            className="lg:col-span-7 flex flex-col items-start gap-4 sm:gap-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-tint border border-blue-200 text-brand-cobalt text-xs sm:text-sm font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-brand-cyan" />
              SAP Business One &amp; HANA Partner in Chennai
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              SAP B1 Solutions,{" "}
              <span className="bg-gradient-to-r from-brand-cobalt to-brand-cyan bg-clip-text text-transparent">
                the Way Your Business Thinks
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-xl leading-relaxed">
              15+ years delivering tailored SAP Business One, POS automation,
              and enterprise software for Retail, Manufacturing, and Apparel
              leaders.
            </p>

            {/* CTAS */}
            <div className="flex flex-wrap items-center gap-3 pt-1 w-full sm:w-auto">
              <Link
                href="#contact"
                onClick={() =>
                  trackEvent("cta_click", {
                    cta_name: "Book Free Demo",
                    location: "hero",
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-brand-cobalt hover:bg-brand-cobalt-dark text-white font-semibold text-sm shadow-sm btn-hover-lift flex-1 sm:flex-initial"
              >
                Book Free Demo
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#learnmore"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-white border border-slate-300 hover:border-brand-cobalt text-slate-800 hover:text-brand-cobalt font-semibold text-sm transition flex-1 sm:flex-initial"
              >
                Explore Suites
              </Link>
            </div>

            {/* TRUST ROW */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <div className="flex -space-x-2.5">
                {clientLogos.slice(0, 4).map((logo, index) => (
                  <div
                    key={index}
                    className="relative w-15 h-15 rounded-full border-2 border-white bg-white shadow-sm overflow-hidden"
                  >
                    <Image
                      src={logo.src}
                      alt={'Client Logo'}
                      fill
                      sizes="60px"
                      className="object-contain p-1"
                    />
                  </div>
                ))}
              </div>
              <div className="text-xs sm:text-sm text-slate-600">
                <span className="font-bold text-slate-900">
                  Trusted by 200+ retail stores
                </span>{" "}
                &amp; enterprise manufacturers across India
              </div>
            </div>
          </Reveal>

          {/* RIGHT VISUAL CARD */}
          <Reveal
            variant="slide-right"
            immediate
            delay={0.1}
            duration={0.55}
            className="lg:col-span-5 relative"
          >
            {/* AMBIENT GLOW ORBS FOR GLASS REFRACTION */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 -left-6 w-44 h-44 rounded-full bg-blue-500/30 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -right-4 w-48 h-48 rounded-full bg-cyan-400/35 blur-2xl"
            />

            <div className="relative rounded-3xl bg-white/45 bg-gradient-to-br from-white/70 via-white/35 to-sky-200/45 backdrop-blur-xl border border-white/85 shadow-[0_22px_50px_-10px_rgba(29,78,216,0.24),0_8px_20px_-4px_rgba(15,23,42,0.12),inset_0_1px_1px_rgba(255,255,255,0.95)] p-4 sm:p-5 overflow-hidden">
              {/* SUBTLE SPECULAR SHINE */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-white/50"
              />

              <div className="relative z-10 grid grid-cols-12 gap-3 items-stretch">
                <div className="col-span-7 flex flex-col justify-between gap-2.5 py-1">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-brand-cobalt to-brand-cyan text-white text-[11px] font-bold uppercase tracking-wider w-fit shadow-[0_6px_16px_-4px_rgba(29,78,216,0.45)]">
                    SAP Gold-Standard Delivery
                  </div>

                  <div className="rounded-2xl bg-white/65 backdrop-blur-md border border-white/90 p-3.5 shadow-[0_10px_28px_-6px_rgba(15,23,42,0.12),0_4px_12px_-2px_rgba(29,78,216,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] animate-float">
                    <div className="flex items-center gap-2 text-brand-cobalt font-bold text-xs uppercase tracking-wide">
                      <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                      15+ Years Expertise
                    </div>
                    <p className="text-xs text-slate-700 mt-1">
                      Faster go-lives with proven industry ERP templates.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/65 backdrop-blur-md border border-white/90 p-3.5 shadow-[0_10px_28px_-6px_rgba(15,23,42,0.12),0_4px_12px_-2px_rgba(29,78,216,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] animate-float-x">
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-white/80 text-brand-cobalt font-extrabold text-xs border border-blue-200/90 shadow-inner">
                        9/10
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          On-Time Rollouts
                        </p>
                        <p className="text-[11px] text-slate-600">
                          Retail, Apparel &amp; Mfg
                        </p>
                      </div>
                    </div>
                  </div>

                  <a
                    href="tel:+919788882076"
                    onClick={() =>
                      trackEvent("phone_call_click", { location: "hero_card" })
                    }
                    className="inline-flex items-center gap-2 text-xs font-bold text-brand-cobalt bg-white/65 backdrop-blur-md border border-white/90 hover:bg-white/85 px-3 py-1.5 rounded-full w-fit shadow-sm transition"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-brand-cyan" />
                    Talk to an ERP Architect
                  </a>
                </div>

                <div className="col-span-5 relative min-h-[240px] sm:min-h-[280px] lg:min-h-[320px] flex items-end justify-center">
                  <Image
                    src={HeroImage}
                    alt="Techative SAP B1 Specialist"
                    fill
                    priority
                    sizes="(max-width: 768px) 160px, 280px"
                    className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(15,23,42,0.22)]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
