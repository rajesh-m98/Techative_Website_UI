"use client";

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
  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-white">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 space-y-12 sm:space-y-14">
        {/* WHY CHOOSE TECHATIVE — 3x2 GRID (NO ORPHANS) */}
        <div>
          <Reveal className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1.5">
              The Techative Advantage
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
              Why Businesses Choose{" "}
              <span className="text-brand-cobalt">Techative</span>
            </h2>
          </Reveal>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0">
            {strengths.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={index}
                  variant="card-pop"
                  delay={index * 0.06}
                  className="snap-start shrink-0 w-[78vw] sm:w-[46vw] md:w-auto h-full"
                >
                  <div className="group h-full rounded-2xl border border-blue-200/80 bg-white p-5 card-elevated card-elevated-hover card-accent-left hover:border-brand-cobalt/50 hover:bg-blue-50/25 flex items-start gap-3.5">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-brand-tint border border-blue-100 flex items-center justify-center group-hover:bg-brand-cobalt group-hover:border-brand-cobalt group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-5 h-5 text-brand-cobalt group-hover:text-white transition-colors" />
                    </div>
                    <div className="group-hover:translate-x-1 transition-transform duration-300">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-brand-cobalt transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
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
          <div className="rounded-3xl bg-gradient-to-br from-blue-100/85 via-sky-50 to-blue-50 border border-blue-200/90 card-elevated p-5 sm:p-7 lg:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1">
                  Our Methodology
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900">
                  How We Work
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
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
                    <div className="group h-full relative rounded-2xl bg-white border border-blue-200/75 p-4 sm:p-5 card-elevated card-elevated-hover card-accent-bottom hover:bg-gradient-to-b hover:from-white hover:to-sky-50/90 hover:border-brand-cobalt/50">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-9 h-9 rounded-lg bg-brand-tint flex items-center justify-center group-hover:bg-brand-cyan group-hover:scale-110 transition-all duration-300">
                          <Icon className="w-4 h-4 text-brand-cobalt group-hover:text-white transition-colors" />
                        </div>
                        <span className="text-xs font-extrabold text-brand-cyan bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full group-hover:bg-brand-cobalt group-hover:text-white group-hover:border-brand-cobalt group-hover:scale-105 transition-all">
                          {step.num}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-cobalt transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-snug">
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
