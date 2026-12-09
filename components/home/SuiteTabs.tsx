"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Factory, Shirt, Store } from "lucide-react";
import Reveal from "@/components/animation/Reveal";

const suites = [
  {
    id: "retail",
    label: "Retail ERP",
    icon: Store,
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
      "Dynamic Promotions",
      "Vendor Rebate Automation",
      "ROL & Inventory",
      "Defective Management",
      "Salesperson App",
    ],
    cta: "/industries/retail-erp",
    ctaLabel: "Explore Retail ERP",
  },
  {
    id: "manufacturing",
    label: "Manufacturing ERP",
    icon: Factory,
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
      "Inventory",
      "MRP",
      "Production Planning",
      "Subcontracting",
      "Traceability",
      "Quality Process",
      "Gate Entry",
      "HR & Payroll",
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
  const active = suites.find((s) => s.id === activeId) ?? suites[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="learnmore"
      className="scroll-mt-20 py-10 sm:py-14 lg:py-16 bg-blue-band border-y border-blue-200/80"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* HEADER + SEGMENTED TABS */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1.5">
              Techative Suite
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
              Industry-Ready{" "}
              <span className="text-brand-cobalt">ERP Accelerators</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Techative industry suites"
            className="inline-flex p-1 rounded-full bg-white border border-blue-200/80 card-elevated overflow-x-auto no-scrollbar max-w-full"
          >
            {suites.map((suite) => {
              const Icon = suite.icon;
              const isActive = suite.id === activeId;
              return (
                <button
                  key={suite.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveId(suite.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-brand-cobalt text-white shadow-sm"
                      : "text-slate-600 hover:text-brand-cobalt"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {suite.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ACTIVE SUITE PANEL */}
        <Reveal variant="card-pop">
          <div className="rounded-3xl bg-white border border-blue-200/80 card-elevated p-5 sm:p-7 lg:p-9 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
              >
                <div className="lg:col-span-6 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-tint border border-blue-100 flex items-center justify-center">
                    <ActiveIcon className="w-6 h-6 text-brand-cobalt" />
                  </div>

                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900">
                    {active.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {active.description}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {active.highlights.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium"
                      >
                        <span className="w-5 h-5 rounded-full bg-sky-50 border border-sky-200 text-brand-cyan flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href={active.cta}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-cobalt hover:bg-brand-cobalt-dark text-white text-sm font-semibold btn-hover-lift"
                    >
                      {active.ctaLabel}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 rounded-2xl bg-brand-ice border border-slate-200/80 p-4 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Included Modules &amp; Capabilities
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {active.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
