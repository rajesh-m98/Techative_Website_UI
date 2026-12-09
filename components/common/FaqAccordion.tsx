"use client";

import { useState } from "react";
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
};

/**
 * Staggered scroll-stacking FAQ accordion with smooth expand/collapse transitions.
 */
export default function FaqAccordion({
  items,
  defaultOpenIndex = 0,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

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
              className={`group rounded-2xl border bg-white card-elevated card-accent-left transition-all duration-200 ${
                isOpen
                  ? "border-brand-cobalt/60 shadow-[0_16px_34px_-8px_rgba(29,78,216,0.22)]"
                  : "border-blue-200/80 hover:border-brand-cobalt/50 hover:translate-x-1"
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
                      isOpen
                        ? "bg-brand-cobalt text-white border-brand-cobalt"
                        : "bg-brand-tint text-brand-cobalt border-blue-200 group-hover:bg-brand-cobalt group-hover:text-white group-hover:border-brand-cobalt"
                    }`}
                  >
                    {num}
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-brand-cobalt transition-colors">
                    {faq.question}
                  </span>
                </div>

                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-slate-500 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-brand-cobalt" : ""
                  }`}
                />
              </button>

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
                    <div className="px-4 sm:px-5 pb-4 pl-14 sm:pl-16 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
