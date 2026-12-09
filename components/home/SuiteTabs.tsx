
"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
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
    theme: "from-amber-400 via-orange-400 to-orange-500",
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
    theme: "from-sky-500 via-blue-500 to-indigo-600",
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
    theme: "from-fuchsia-500 via-purple-500 to-violet-600",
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

  const orderedSuites = [
    ...suites.filter((suite) => suite.id === activeId),
    ...suites.filter((suite) => suite.id !== activeId),
  ];

  return (
    <section
      id="learnmore"
      className="
        relative w-full
        min-h-[calc(100svh-104px)]
        scroll-mt-[104px]
        bg-blue-band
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

        {/* ERP CARDS */}

        <Reveal variant="card-pop">
          <div
            className="
              flex flex-col lg:flex-row
              items-stretch gap-4
              lg:h-[min(620px,calc(100svh-230px))]
              lg:min-h-[480px]
            "
          >
            {orderedSuites.map((suite) => {
              const isActive = suite.id === activeId;
              const Icon = suite.icon;

              return (
                <motion.div
                  key={suite.id}
                  layout
                  onClick={() => setActiveId(suite.id)}
                  animate={{
                    flexGrow: isActive ? 7 : 1.1,
                  }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ flexBasis: 0 }}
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
                  className={`
                    relative min-w-0
                    rounded-3xl overflow-hidden
                    shadow-xl cursor-pointer
                    bg-gradient-to-br ${suite.theme}
                    ${
                      isActive
                        ? "min-h-[560px] lg:min-h-0"
                        : "min-h-[90px] lg:min-h-0"
                    }
                  `}
                >
                  {/* BACKGROUND DECORATION */}

                  <motion.div
                    animate={{
                      scale: isActive ? 1.2 : 1,
                      rotate: isActive ? 15 : 0,
                    }}
                    transition={{ duration: 1 }}
                    className="
                      absolute -right-24 -top-24
                      w-72 h-72 rounded-full
                      bg-white/10 blur-3xl
                      pointer-events-none
                    "
                  />

                  <div
                    className="
                      absolute -left-20 -bottom-20
                      w-64 h-64 rounded-full
                      bg-black/10 blur-3xl
                      pointer-events-none
                    "
                  />

                  <AnimatePresence mode="wait">
                    {isActive ? (
                      /* EXPANDED CARD */

                      <motion.div
                        key={`${suite.id}-active`}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="
                          relative z-10
                          grid grid-cols-1
                          lg:grid-cols-[0.85fr_1.15fr]
                          gap-5
                          h-full min-h-0
                          p-5 sm:p-6 lg:p-6 xl:p-7
                        "
                      >
                        {/* LEFT CONTENT */}

                        <div
                          className="
                            min-w-0 min-h-0
                            flex flex-col justify-between
                          "
                        >
                          <div className="min-w-0">
                            {/* ICON AND LABEL */}

                            <div
                              className="
                                flex items-center
                                gap-3 mb-5
                              "
                            >
                              <motion.div
                                animate={{
                                  y: [0, -4, 0],
                                  rotate: [0, 4, -4, 0],
                                }}
                                transition={{
                                  duration: 4,
                                  repeat: Infinity,
                                }}
                                className="
                                  w-12 h-12 shrink-0
                                  rounded-xl bg-white/20
                                  border border-white/35
                                  flex items-center justify-center
                                "
                              >
                                <Icon className="w-7 h-7 text-white" />
                              </motion.div>

                              <span
                                className="
                                  text-sm font-bold uppercase
                                  tracking-wider text-white
                                "
                              >
                                {suite.label}
                              </span>
                            </div>

                            {/* TITLE */}

                            <h3
                              className="
                                text-2xl sm:text-3xl
                                lg:text-[30px] xl:text-[34px]
                                font-bold leading-tight text-white
                              "
                            >
                              {suite.title}
                            </h3>

                            {/* DESCRIPTION */}

                            <p
                              className="
                                mt-4 text-sm sm:text-base
                                leading-7 text-white/90 max-w-xl
                              "
                            >
                              {suite.description}
                            </p>

                            {/* HIGHLIGHTS */}

                            <ul className="mt-5 space-y-3">
                              {suite.highlights.map((point, index) => (
                                <motion.li
                                  key={point}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    delay: index * 0.08,
                                  }}
                                  className="
                                    flex items-start gap-3
                                    text-xs sm:text-sm
                                    leading-5 font-medium text-white
                                  "
                                >
                                  <span
                                    className="
                                      w-5 h-5 shrink-0
                                      rounded-full bg-white/20
                                      border border-white/30
                                      flex items-center
                                      justify-center mt-0.5
                                    "
                                  >
                                    <Check className="w-3 h-3" />
                                  </span>

                                  <span>{point}</span>
                                </motion.li>
                              ))}
                            </ul>

                            {/* EXPLORE BUTTON */}

                            <Link
                              href={suite.cta}
                              onClick={(e) => e.stopPropagation()}
                              className="
                                inline-flex items-center gap-2
                                mt-6 px-5 py-3 rounded-full
                                bg-white text-slate-900
                                text-sm font-bold shadow-lg
                                hover:bg-slate-100
                                hover:-translate-y-1
                                transition-all
                              "
                            >
                              {suite.ctaLabel}
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          </div>

                          {/* FOOTER - ALL THREE INDUSTRIES */}

                          <div
                            className="
                              relative mt-5
                              h-10 w-full shrink-0
                              overflow-hidden
                              rounded-lg
                              bg-orange-500/20
                              border border-orange-200/30
                              flex items-center justify-center
                            "
                          >
                            <motion.span
                              animate={{ x: [15, -15, 15] }}
                              transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="
                                whitespace-nowrap
                                text-xs sm:text-sm
                                font-bold uppercase
                                tracking-[0.16em]
                                text-orange-100
                              "
                            >
                              TECHATIVE INDUSTRY SOLUTIONS
                            </motion.span>
                          </div>
                        </div>

                        {/* RIGHT MODULE PANEL */}

                        <div
                          className="
                            min-w-0 w-full
                            flex flex-col
                            justify-start
                            rounded-2xl
                            bg-black/[0.07]
                            border border-white/20
                            px-5 sm:px-6
                            pt-5 sm:pt-6
                            pb-8
                            overflow-hidden
                          "
                        >
                          {/* MODULE HEADING */}

                          <div className="mb-3 shrink-0 px-1">
                            <span
                              className="
                                text-[10px] sm:text-xs
                                font-bold uppercase
                                tracking-widest text-white/75
                              "
                            >
                              {suite.label}
                            </span>

                            <h4
                              className="
                                text-base sm:text-lg lg:text-xl
                                font-bold text-white mt-1
                              "
                            >
                              Modules & Capabilities
                            </h4>
                          </div>

                          {/* MODULE TILES */}

                          <div
                            className="
                              grid grid-cols-1 sm:grid-cols-2
                              gap-2.5
                              w-full min-w-0
                              px-2 sm:px-3
                              pt-1 pb-3
                            "
                          >
                            {suite.tags.map((tag, index) => (
                              <motion.div
                                key={tag}
                                initial={{
                                  opacity: 0,
                                  y: 8,
                                }}
                                animate={{
                                  opacity: 1,
                                  y: 0,
                                }}
                                transition={{
                                  delay: index * 0.03,
                                  duration: 0.25,
                                }}
                                whileHover={{ y: -2 }}
                                className="
                                  flex items-center justify-center
                                  w-full min-w-0
                                  min-h-[48px]
                                  px-3 py-2
                                  rounded-xl
                                  bg-white/20
                                  border border-white/35
                                  backdrop-blur-sm
                                  shadow-sm
                                  text-center
                                  text-[11px] sm:text-xs
                                  font-semibold
                                  leading-4
                                  text-white
                                  hover:bg-white/35
                                  hover:border-white/70
                                  transition-colors
                                "
                              >
                                <span
                                  className="
                                    block w-full min-w-0
                                    whitespace-normal
                                    break-words
                                    hyphens-none
                                  "
                                >
                                  {tag}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      /* COLLAPSED CARDS */

                      <motion.div
                        key={`${suite.id}-collapsed`}
                        initial={{
                          opacity: 0,
                          scale: 0.9,
                        }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                        }}
                        exit={{ opacity: 0 }}
                        className="
                          relative z-10
                          w-full h-full
                          flex flex-row lg:flex-col
                          items-center justify-center
                          gap-4 lg:gap-7 p-4
                        "
                      >
                        <div
                          className="
                            w-14 h-14 lg:w-16 lg:h-16
                            shrink-0 rounded-2xl
                            bg-white/20 border border-white/35
                            flex items-center justify-center
                          "
                        >
                          <Icon className="w-8 h-8 text-white" />
                        </div>

                        <span
                          className="
                            text-sm lg:text-base
                            font-bold text-white text-center
                            lg:[writing-mode:vertical-rl]
                            lg:rotate-180 whitespace-nowrap
                          "
                        >
                          {suite.label}
                        </span>

                        <span
                          className="
                            lg:hidden text-xs text-white/80
                          "
                        >
                          Click to explore
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
