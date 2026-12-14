
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Factory,
  Shirt,
  Store,
} from "lucide-react";
import Reveal from "@/components/animation/Reveal";

const suites = [
  {
    id: "retail",
    label: "Retail ERP",
    icon: Store,
    theme: "from-[#061437] via-[#133B9B] to-[#0284C7]",
    title: "End-to-End Retail Automation",
    description:
      "Connects your entire retail ecosystem — real-time POS billing, multi-store inventory, finance, dynamic promotions, and vendor rebate operations.",
    highlights: [
      "Unified multi-branch sync across 200+ stores",
      "Zero-pilferage barcode & serial tracking",
      "Instant supplier scheme & rebate claims",
    ],
    tags: [
      "Online POS",
      "Hybrid POS",
      "WMS Integration",
      "Dynamic Promotions",
      "Vendor Rebate Automation",
      "ROL & Inventory",
      "SAP AI Chatbot",
    ],
    cta: "/industries/retail-erp",
    ctaLabel: "Explore Retail ERP",
  },
  {
    id: "manufacturing",
    label: "Manufacturing ERP",
    icon: Factory,
    theme: "from-[#091D4D] via-[#1D4ED8] to-[#0EA5E9]",
    title: "Core Manufacturing ERP",
    description:
      "Complete shop-floor to dispatch visibility — from material procurement and MRP to subcontracting, quality control, and plant maintenance.",
    highlights: [
      "Accurate BOM, MRP & capacity planning",
      "Batch & lot-level end-to-end traceability",
      "Integrated gate entry & QC checkpoints",
    ],
    tags: [
      "Purchase Operations",
      "WMS & Barcode Sync",
      "MRP",
      "Production Planning",
      "Subcontracting",
      "Traceability",
      "Quality Process",
      "Gate Entry",
      "SAP AI Chatbot",
      "MIS Reports",
      "Plant Maintenance",
    ],
    cta: "/industries/manufacturing-erp",
    ctaLabel: "Explore Manufacturing ERP",
  },
  {
    id: "apparel",
    label: "Apparel ERP",
    icon: Shirt,
    theme: "from-[#081A45] via-[#1E40AF] to-[#06B6D4]",
    title: "Core Apparel ERP Suite",
    description:
      "Built on SAP Business One for garment & textile manufacturers — PLM, style/size/color matrix, line balancing, job work, and real-time costing.",
    highlights: [
      "Style, color & size matrix across every order",
      "Job-work & cut-to-pack WIP monitoring",
      "Real-time export & domestic order costing",
    ],
    tags: [
      "Sales Operations",
      "Purchase Operations",
      "Inventory",
      "MRP",
      "Production Planning",
      "Job Work",
      "Traceability",
      "Quality Control",
      "Gate Entry",
      "HR & Payroll",
      "MIS Reports",
    ],
    cta: "/industries/apparel-erp",
    ctaLabel: "Explore Apparel ERP",
  },
];

export default function SuiteTabs() {
  const [activeId, setActiveId] = useState("retail");

  const activeSuite =
    suites.find((suite) => suite.id === activeId) ?? suites[0];
  const ActiveMobileIcon = activeSuite.icon;

  return (
    <section
      id="learnmore"
      className="
        relative z-10 w-full
        lg:min-h-[calc(100svh-104px)]
        scroll-mt-[104px]
        bg-white
        border-b border-slate-200/80
        flex items-center justify-center
        py-8 lg:py-6
        overflow-x-hidden
      "
    >
      <div
        className="
          w-full max-w-[1540px]
          mx-auto px-4 sm:px-6 lg:px-10
        "
      >
        {/* SECTION HEADING */}

        <div className="mb-7 lg:mb-8 text-center">
          <span
            className="
              inline-block
              text-xs sm:text-sm
              font-bold uppercase
              tracking-[0.2em]
              text-brand-cyan
            "
          >
            Techative Industry Solutions
          </span>

          <h2
            className="
              text-2xl sm:text-3xl lg:text-4xl
              font-bold text-slate-900
              mt-2 leading-tight
            "
          >
            Industry-Ready{" "}
            <span className="text-brand-cobalt">
              ERP Accelerators
            </span>
          </h2>

          <p
            className="
              mx-auto max-w-2xl
              text-sm sm:text-base
              text-slate-600
              mt-3 leading-7
            "
          >
            Explore our industry-focused solutions.
            Select a suite to discover its capabilities.
          </p>
        </div>

        {/* MOBILE-ONLY COMPACT INDUSTRY SWITCHER (HIDES DENSE DESKTOP MODULE GRID) */}
        <div className="lg:hidden space-y-4">
          <div className="flex gap-1.5 p-1 rounded-full bg-slate-100 border border-slate-200 overflow-x-auto no-scrollbar">
            {suites.map((suite) => {
              const isSelected = suite.id === activeId;
              return (
                <button
                  key={suite.id}
                  type="button"
                  onClick={() => setActiveId(suite.id)}
                  className={`flex-1 min-w-fit px-3.5 py-2 rounded-full text-xs font-semibold transition whitespace-nowrap ${
                    isSelected
                      ? "bg-brand-cobalt text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {suite.label}
                </button>
              );
            })}
          </div>

          <div
            className={`rounded-2xl border border-sky-400/25 bg-gradient-to-br ${activeSuite.theme} p-5 text-white shadow-lg`}
          >
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
                <ActiveMobileIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-200">
                {activeSuite.label}
              </span>
            </div>

            <h3 className="text-xl font-bold leading-snug text-white">
              {activeSuite.title}
            </h3>
            <p className="mt-2 text-xs text-white/90 leading-relaxed">
              {activeSuite.description}
            </p>

            <ul className="mt-3.5 space-y-1.5">
              {activeSuite.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs font-medium text-white"
                >
                  <Check className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <Link
              href={activeSuite.cta}
              className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-full bg-white text-brand-cobalt text-xs font-bold shadow-md"
            >
              {activeSuite.ctaLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* DESKTOP ERP CARDS — UNCHANGED WEB VIEW */}
        <Reveal variant="card-pop" className="hidden lg:block">
          <div className="flex flex-row items-stretch gap-4 h-[480px]">
            {suites.map((suite) => {
              const isActive = suite.id === activeId;
              const Icon = suite.icon;

              return (
                <div
                  key={suite.id}
                  onClick={() => setActiveId(suite.id)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  aria-label={`Select ${suite.label}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(suite.id);
                    }
                  }}
                  style={{ flexGrow: isActive ? 7 : 1.15, flexBasis: 0 }}
                  className={`
                    relative min-w-0
                    rounded-3xl overflow-hidden
                    border border-sky-400/25
                    shadow-[0_20px_50px_-12px_rgba(15,23,42,0.28)] cursor-pointer
                    bg-gradient-to-br ${suite.theme}
                    transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                    ${isActive ? "lg:h-full" : "min-h-[82px] lg:min-h-0 lg:h-full"}
                  `}
                >
                  {/* BACKGROUND DECORATION */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -left-20 -bottom-20 w-64 h-64 rounded-full bg-black/15 blur-3xl pointer-events-none"
                  />

                  {isActive ? (
                    /* EXPANDED CARD */
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-5 h-full p-5 sm:p-6">
                      {/* LEFT CONTENT */}
                      <div className="min-w-0 flex flex-col justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 shrink-0 rounded-xl bg-white/20 border border-white/35 flex items-center justify-center">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-cyan-200">
                              {suite.label}
                            </span>
                          </div>

                          <h3 className="text-xl sm:text-2xl lg:text-[28px] font-bold leading-tight text-white">
                            {suite.title}
                          </h3>

                          <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-white/90 max-w-xl">
                            {suite.description}
                          </p>

                          <ul className="mt-3.5 space-y-2">
                            {suite.highlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 text-xs sm:text-sm leading-5 font-medium text-white"
                              >
                                <span className="w-5 h-5 shrink-0 rounded-full bg-white/20 border border-white/30 flex items-center justify-center mt-0.5">
                                  <Check className="w-3 h-3" />
                                </span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <Link
                            href={suite.cta}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-brand-cobalt text-xs sm:text-sm font-bold shadow-lg hover:bg-sky-50 hover:-translate-y-0.5 transition-all"
                          >
                            {suite.ctaLabel}
                            <ArrowRight className="w-4 h-4" />
                          </Link>

                          <span className="hidden xl:inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-200/90">
                            Techative Industry Solutions
                          </span>
                        </div>
                      </div>

                      {/* RIGHT MODULE PANEL */}
                      <div className="min-w-0 w-full flex flex-col justify-center rounded-2xl bg-[#040E27]/45 backdrop-blur-md border border-sky-300/25 p-4 sm:p-5 overflow-hidden">
                        <div className="mb-3 shrink-0">
                          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-cyan-300">
                            {suite.label}
                          </span>
                          <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
                            Modules &amp; Capabilities
                          </h4>
                        </div>

                        <div className="grid grid-cols-2 gap-2 w-full min-w-0">
                          {suite.tags.map((tag) => (
                            <div
                              key={tag}
                              className="flex items-center justify-center w-full min-w-0 min-h-[40px] px-2.5 py-1.5 rounded-xl bg-white/[0.12] border border-sky-300/30 text-center text-[11px] sm:text-xs font-semibold leading-tight text-white hover:bg-sky-400/25 hover:border-sky-300/70 transition-colors"
                            >
                              <span className="block w-full min-w-0 break-words">
                                {tag}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* COLLAPSED CARD */
                    <div className="relative z-10 w-full h-full flex flex-row lg:flex-col items-center justify-between lg:justify-center gap-4 lg:gap-6 px-5 py-4 lg:p-4">
                      <div className="flex items-center lg:flex-col gap-3.5 lg:gap-5">
                        <div className="w-11 h-11 lg:w-14 lg:h-14 shrink-0 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center">
                          <Icon className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                        </div>

                        <span className="text-sm lg:text-base font-bold text-white text-center lg:[writing-mode:vertical-rl] lg:rotate-180 whitespace-nowrap">
                          {suite.label}
                        </span>
                      </div>

                      <span className="lg:hidden text-xs font-medium text-sky-200">
                        Explore →
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
