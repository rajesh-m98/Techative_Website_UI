"use client";

import Link from "next/link";
import { useRef } from "react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import TiltGlassCard from "@/components/common/TiltGlassCard";
import Reveal from "@/components/animation/Reveal";
import {
  DeliveryStepper,
  EditorialCtaBand,
  SplitText,
} from "@/components/animation/MotionPrimitives";
import { ArrowRight, Sparkles } from "lucide-react";

const PRODUCTS = [
  {
    href: "/products/nexativ-pos",
    logo: "/images/nexativ-pos_on-dark_3000px.png",
    tag: "Retail & Hybrid POS",
    title: "Nexativ POS",
    summary:
      "Online and hybrid multi-store POS billing, dynamic promotions, loyalty, and supplier rebate automation synced directly to SAP Business One across 400+ retail stores.",
    highlights: [
      "Offline-resilient billing with instant SAP B1 sync",
      "Combos, happy-hour rules & gift voucher workflows",
      "Automated brand scheme & vendor rebate claims",
    ],
  },
  {
    href: "/products/nexativ-ai",
    logo: "/images/nexativ-ai_on-dark_3000px.png",
    tag: "SAP B1 AI Copilot",
    title: "Nexativ AI",
    summary:
      "Conversational AI assistant connected to live SAP Business One & HANA via Service Layer — enabling instant stock checks, overdue alerts, and document approvals.",
    highlights: [
      "Works on WhatsApp, Web & Microsoft Teams",
      "Strict role-scoped SAP user permissions & audit trail",
      "Automated receivables follow-ups & demand summaries",
    ],
  },
  {
    href: "/products/nexativ-app",
    logo: "/images/nexativ-wordmark_on-dark_3000px.png",
    tag: "Mobile & Field Operations",
    title: "Nexativ App",
    summary:
      "Android & iOS companion app extending SAP Business One to warehouse floors, field sales reps, delivery teams, and leadership approvals.",
    highlights: [
      "Barcode GRN, bin putaway & wave picking on mobile",
      "Field order capture, dealer collections & GPS POD",
      "Real-time PO, SO & discount approvals from anywhere",
    ],
  },
];

export default function ProductsOverviewPage() {
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header headerWrapperRef={headerWrapperRef} />

      <main className="flex-1">
        <section className="sp-hero-ambient relative z-10 bg-[radial-gradient(ellipse_at_top,#0b1738,#040917_75%)] text-white border-b border-sky-400/20 pt-28 pb-12 sm:pt-36 sm:pb-16 overflow-hidden">
          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
            <Reveal immediate variant="fade-up" duration={0.38}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Nexativ Product Suite
              </span>
            </Reveal>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-[1.12]">
              <SplitText immediate>Products Built by Techative for</SplitText>{" "}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-blue-300 bg-clip-text text-transparent">
                SAP Business One
              </span>
            </h1>
            <Reveal variant="fade-up" delay={0.16} immediate>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mt-4 leading-relaxed">
                Nexativ unites store billing, conversational AI, and mobile
                warehouse &amp; field operations natively around your SAP Business
                One core.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-gradient-to-b from-white via-[#F6FAFF] to-[#E8F1FF]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCTS.map((item, idx) => (
              <Reveal key={item.href} variant="card-pop" delay={0.14 + idx * 0.08} immediate className="h-full">
                <TiltGlassCard
                  variant="light"
                  className="sp-accent-card group h-full rounded-2xl overflow-hidden flex flex-col bg-white border border-slate-200 shadow-sm"
                >
                  <div className="sp-sheen-dark h-36 bg-gradient-to-br from-[#0a1229] to-[#040917] flex items-center justify-center p-6 border-b border-slate-800/40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.logo}
                      alt={item.title}
                      width={3000}
                      height={505}
                      className="max-h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-cobalt">
                      {item.tag}
                    </span>
                    <h2 className="text-xl font-bold text-slate-900 mt-1 group-hover:text-brand-cobalt transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {item.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-slate-700 flex-1">
                      {item.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-cobalt shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={item.href}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-cobalt hover:underline"
                    >
                      Explore {item.title}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </TiltGlassCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="relative z-10 py-10 sm:py-14 bg-[radial-gradient(ellipse_at_top,#09142f,#040814_78%)] text-white border-b border-white/10 overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
              <div>
                <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1">
                  Rollout Methodology
                </span>
                <h2 className="text-xl sm:text-3xl font-bold text-white">
                  <SplitText>Deployed Around Your SAP Core</SplitText>
                </h2>
              </div>
            </div>
            <DeliveryStepper />
          </div>
        </section>

        <EditorialCtaBand />
      </main>

      <Footer />
    </div>
  );
}
