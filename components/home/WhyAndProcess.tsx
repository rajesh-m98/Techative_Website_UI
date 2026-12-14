"use client";

import { useState } from "react";
import {
  CheckCircle,
  Headphones,
  Layers,
  LayoutTemplate,
  RefreshCcw,
  Rocket,
  Search,
} from "lucide-react";
import Reveal from "@/components/animation/Reveal";

const strengths = [
  {
    title: "Speed of Implementation",
    description: "9/10 of our clients go live faster than industry averages.",
    icon: Rocket,
  },
  {
    title: "End-to-End Expertise",
    description:
      "From consulting to implementation to support, we handle everything.",
    icon: Layers,
  },
  {
    title: "100% Implementation",
    description:
      "We never let any bottlenecks stand in the way of go-live success.",
    icon: CheckCircle,
  },
  {
    title: "Pain Point Audit",
    description:
      "We connect at the end-user level to identify gaps and improvements.",
    icon: Search,
  },
  {
    title: "Proven Industry Templates",
    description: "15+ years of iterative R&D for faster, cleaner deployments.",
    icon: LayoutTemplate,
  },
  {
    title: "Dedicated Support",
    description: "Responsive support team that resolves queries in record time.",
    icon: Headphones,
  },
];

const steps = [
  {
    num: "01",
    title: "Discover",
    description: "Understand business goals, bottlenecks & operational pain points.",
    icon: Search,
  },
  {
    num: "02",
    title: "Architect",
    description: "Design scalable SAP B1 architecture & integration workflows.",
    icon: LayoutTemplate,
  },
  {
    num: "03",
    title: "Deploy",
    description: "Seamless implementation, data migration & user training.",
    icon: Rocket,
  },
  {
    num: "04",
    title: "Optimize",
    description: "Continuous SLA support, monitoring & feature evolution.",
    icon: RefreshCcw,
  },
];

export default function WhyAndProcess() {
  const [mobileTab, setMobileTab] = useState<"why" | "process">("why");

  return (
    <section className="relative z-10 py-8 sm:py-14 lg:py-16 bg-navy-cobalt-mesh text-white border-b border-sky-400/15 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl"
      />

      {/* MOBILE COMPACT SWITCHER (AVOIDS HORIZONTAL & LONG VERTICAL SCROLL) */}
      <div className="md:hidden relative z-10 max-w-[1480px] mx-auto px-4 space-y-4">
        <div className="text-center">
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-1">
            The Techative Advantage
          </span>
          <h2 className="text-xl font-bold text-white">
            Why Businesses Choose{" "}
            <span className="text-sky-300">Techative</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-white/10 border border-white/15">
          <button
            type="button"
            onClick={() => setMobileTab("why")}
            className={`py-1.5 rounded-full text-xs font-semibold transition ${
              mobileTab === "why"
                ? "bg-sky-500 text-white shadow-sm"
                : "text-slate-300"
            }`}
          >
            Why Techative
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("process")}
            className={`py-1.5 rounded-full text-xs font-semibold transition ${
              mobileTab === "process"
                ? "bg-sky-500 text-white shadow-sm"
                : "text-slate-300"
            }`}
          >
            4-Step Rollout
          </button>
        </div>

        <div className="rounded-2xl border border-sky-400/25 bg-[#061332]/80 divide-y divide-white/10 overflow-hidden">
          {mobileTab === "why"
            ? strengths.slice(0, 4).map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-3.5 flex items-start gap-3">
                    <div className="w-8 h-8 shrink-0 rounded-lg bg-sky-400/15 border border-sky-300/30 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-sky-300" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })
            : steps.map((step) => (
                <div key={step.num} className="p-3.5 flex items-start gap-3">
                  <span className="shrink-0 text-[11px] font-extrabold text-cyan-200 bg-sky-400/15 border border-sky-300/35 px-2 py-0.5 rounded-full mt-0.5">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
        </div>
      </div>

      {/* DESKTOP VIEW (100% UNCHANGED) */}
      <div className="hidden md:block relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 space-y-12 sm:space-y-14">
        {/* WHY CHOOSE TECHATIVE — 3x2 GRID (NO ORPHANS) */}
        <div>
          <Reveal className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1.5">
              The Techative Advantage
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Why Businesses Choose{" "}
              <span className="bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent">
                Techative
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {strengths.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={index}
                  variant="card-pop"
                  delay={index * 0.06}
                  className="h-full"
                >
                  <div className="group h-full rounded-2xl border border-sky-400/20 bg-white/[0.06] backdrop-blur-lg p-5 shadow-[0_14px_30px_-8px_rgba(2,8,23,0.5)] hover:-translate-y-1 hover:border-sky-300/55 hover:bg-white/[0.1] transition-all duration-300 flex items-start gap-3.5">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-sky-400/15 border border-sky-300/30 flex items-center justify-center group-hover:bg-sky-500 group-hover:border-sky-400 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-5 h-5 text-sky-300 group-hover:text-white transition-colors" />
                    </div>
                    <div className="group-hover:translate-x-1 transition-transform duration-300">
                      <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* HOW WE WORK — COMPACT 4-STEP PIPELINE */}
        <Reveal variant="card-pop">
          <div className="rounded-3xl bg-[#061332]/85 backdrop-blur-xl border border-sky-400/25 shadow-[0_20px_50px_-12px_rgba(2,8,23,0.7)] p-5 sm:p-7 lg:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1">
                  Our Methodology
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                  How We Work
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                From consultation to transformation — a proven 4-stage rollout
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Reveal
                    key={index}
                    variant="card-pop"
                    delay={index * 0.08}
                    className="h-full"
                  >
                    <div className="group h-full relative rounded-2xl bg-white/[0.06] border border-blue-400/20 p-4 sm:p-5 hover:-translate-y-1 hover:bg-white/[0.11] hover:border-sky-300/50 transition-all duration-300">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-9 h-9 rounded-lg bg-sky-400/15 border border-sky-300/30 flex items-center justify-center group-hover:bg-sky-500 group-hover:scale-110 transition-all duration-300">
                          <Icon className="w-4 h-4 text-sky-300 group-hover:text-white transition-colors" />
                        </div>
                        <span className="text-xs font-extrabold text-cyan-200 bg-sky-400/15 border border-sky-300/35 px-2.5 py-0.5 rounded-full group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-400 group-hover:scale-105 transition-all">
                          {step.num}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-snug">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
