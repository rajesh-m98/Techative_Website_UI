"use client";

import Reveal from "@/components/animation/Reveal";
import { SplitText } from "@/components/animation/MotionPrimitives";

type PageTitleContentProps = {
  title: string;
  subtitle?: string;
};

export default function PageTitleContent(props: PageTitleContentProps) {
  const words = props.title.trim().split(" ");
  const lastWord = words.pop();

  return (
    <section className="sp-hero-ambient relative z-10 bg-navy-cobalt-mesh text-white border-b border-sky-400/20 pt-28 pb-9 sm:pt-36 sm:pb-12 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full bg-sky-500/20 blur-3xl"
      />
      <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <Reveal immediate variant="fade-up" duration={0.35}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-3">
              Techative Advisory
            </span>
          </Reveal>
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            {words.length > 0 ? (
              <>
                <SplitText immediate>{words.join(" ")}</SplitText>{" "}
              </>
            ) : null}
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
              {lastWord}
            </span>
          </h1>
        </div>
        {props.subtitle && (
          <Reveal immediate variant="fade-up" delay={0.14} duration={0.45}>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl">
              {props.subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
