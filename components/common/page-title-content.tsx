"use client";

import Reveal from "@/components/animation/Reveal";

type PageTitleContentProps = {
  title: string;
  subtitle?: string;
};

export default function PageTitleContent(props: PageTitleContentProps) {
  const words = props.title.trim().split(" ");
  const lastWord = words.pop();

  return (
    <section className="relative z-10 bg-navy-cobalt-mesh text-white border-b border-sky-400/20 pt-24 pb-8 sm:pt-28 sm:pb-10 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full bg-sky-500/20 blur-3xl"
      />
      <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <Reveal immediate variant="fade-up" duration={0.35}>
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            {words.join(" ")}{" "}
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
              {lastWord}
            </span>
          </h1>
        </Reveal>
        {props.subtitle && (
          <Reveal immediate variant="fade-up" delay={0.08} duration={0.35}>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl">
              {props.subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
