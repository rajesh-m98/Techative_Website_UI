"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/animation/Reveal";

export type FaqEntry = {
  id?: string | number;
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: FaqEntry[];
  defaultOpenIndex?: number | null;
  variant?: "light" | "dark";
};

/**
 * Staggered scroll-stacking FAQ accordion with smooth expand/collapse transitions.
 */
export default function FaqAccordion({
  items,
  defaultOpenIndex = 0,
  variant = "light",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const [isMobile, setIsMobile] = useState(false);
  const isDark = variant === "dark";

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  return (
    <div className="space-y-3">
      {items.map((faq, index) => {
        const isOpen = openIndex === index;
        const num = String(index + 1).padStart(2, "0");

        return (
          <Reveal
            key={faq.id ?? index}
            variant="card-pop"
            delay={Math.min(index * 0.08, 0.4)}
            duration={0.42}
          >
            <div
              className={`group rounded-2xl border card-accent-left transition-all duration-200 ${
                isDark
                  ? isOpen
                    ? "bg-[#0B1E4B]/90 border-sky-400/60 shadow-[0_16px_34px_-8px_rgba(2,8,23,0.65)]"
                    : "bg-white/[0.06] border-sky-400/20 hover:border-sky-300/50 hover:bg-white/[0.1] hover:translate-x-1"
                  : isOpen
                    ? "bg-white card-elevated border-brand-cobalt/60 shadow-[0_16px_34px_-8px_rgba(29,78,216,0.22)]"
                    : "bg-white card-elevated border-blue-200/80 hover:border-brand-cobalt/50 hover:translate-x-1"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 px-4 sm:px-5 py-4 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`shrink-0 text-[11px] font-extrabold px-2 py-0.5 rounded-full border transition-colors ${
                      isDark
                        ? isOpen
                          ? "bg-sky-500 text-white border-sky-400"
                          : "bg-sky-400/15 text-cyan-200 border-sky-400/30 group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-400"
                        : isOpen
                          ? "bg-brand-cobalt text-white border-brand-cobalt"
                          : "bg-brand-tint text-brand-cobalt border-blue-200 group-hover:bg-brand-cobalt group-hover:text-white group-hover:border-brand-cobalt"
                    }`}
                  >
                    {num}
                  </span>
                  <span
                    className={`text-sm sm:text-base font-semibold transition-colors ${
                      isDark
                        ? "text-white group-hover:text-sky-300"
                        : "text-slate-900 group-hover:text-brand-cobalt"
                    }`}
                  >
                    {faq.question}
                  </span>
                </div>

                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                    isDark
                      ? isOpen
                        ? "rotate-180 text-sky-300"
                        : "text-slate-300"
                      : isOpen
                        ? "rotate-180 text-brand-cobalt"
                        : "text-slate-500"
                  }`}
                />
              </button>

              {isMobile ? (
                isOpen && (
                  <div
                    className={`px-4 sm:px-5 pb-4 pl-14 sm:pl-16 text-xs sm:text-sm leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {faq.answer}
                  </div>
                )
              ) : (
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`px-4 sm:px-5 pb-4 pl-14 sm:pl-16 text-xs sm:text-sm leading-relaxed ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
