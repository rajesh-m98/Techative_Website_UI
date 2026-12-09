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
    <section className="bg-ice-mesh border-b border-slate-200/80 pt-24 pb-8 sm:pt-28 sm:pb-10">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <Reveal immediate variant="fade-up" duration={0.35}>
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            {words.join(" ")}{" "}
            <span className="text-brand-cobalt">{lastWord}</span>
          </h1>
        </Reveal>
        {props.subtitle && (
          <Reveal immediate variant="fade-up" delay={0.08} duration={0.35}>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl">
              {props.subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
