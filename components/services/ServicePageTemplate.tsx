"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import FaqAccordion from "@/components/common/FaqAccordion";
import ProjectForm from "@/components/contact/ProjectForm";
import Reveal from "@/components/animation/Reveal";

export type ServiceCapability = {
  icon: React.ReactNode;
  title: string;
  desc: string;
};

export type ServiceFaq = {
  q: string;
  a: string;
};

type ServicePageTemplateProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  heroImage: string;
  heroImageAlt: string;
  unoptimizedImage?: boolean;
  capabilitiesHeading: string;
  capabilities: ServiceCapability[];
  faqs: ServiceFaq[];
  formTitle?: string;
  formSubtitle?: string;
};

export default function ServicePageTemplate({
  eyebrow,
  title,
  description,
  primaryCtaLabel,
  secondaryCtaLabel,
  heroImage,
  heroImageAlt,
  unoptimizedImage = false,
  capabilitiesHeading,
  capabilities,
  faqs,
  formTitle = "Start a Project",
  formSubtitle = "Tell us about your requirements — our experts will get back within one business day.",
}: ServicePageTemplateProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />

      <main className="flex-1">
        {/* HERO */}
        <section className="bg-ice-mesh border-b border-slate-200/80 pt-24 pb-10 sm:pt-28 sm:pb-12">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan">
                {eyebrow}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
                {title}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                {description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="px-6 py-2.5 rounded-full bg-brand-cobalt hover:bg-brand-cobalt-dark text-white text-sm font-semibold btn-hover-lift"
                >
                  {primaryCtaLabel}
                </Link>

                <a
                  href="#service-inquiry"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cobalt hover:underline"
                >
                  {secondaryCtaLabel} <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="md:col-span-5 relative h-56 sm:h-68 md:h-72 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
              <Image
                src={heroImage}
                alt={heroImageAlt}
                fill
                className="object-cover"
                unoptimized={unoptimizedImage}
              />
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section className="py-10 sm:py-14 bg-white">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1">
                What We Deliver
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {capabilitiesHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {capabilities.map((c, idx) => (
                <Reveal key={c.title} variant="card-pop" delay={idx * 0.06} className="h-full">
                  <div className="h-full group p-5 sm:p-6 rounded-2xl border border-blue-200/80 bg-white card-elevated card-elevated-hover card-accent-top hover:border-brand-cobalt/50">
                    <div className="w-11 h-11 rounded-xl bg-brand-tint border border-blue-100 text-brand-cobalt flex items-center justify-center mb-3.5 group-hover:bg-brand-cobalt group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 [&>svg]:w-5 [&>svg]:h-5">
                      {c.icon}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-cobalt transition-colors">
                      {c.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        {faqs.length > 0 && (
          <section className="py-10 sm:py-12 bg-blue-band border-y border-blue-200/80">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <Reveal>
                <h2 className="text-2xl sm:text-3xl font-bold text-center text-slate-900 mb-6">
                  Frequently Asked{" "}
                  <span className="text-brand-cobalt">Questions</span>
                </h2>
              </Reveal>

              <FaqAccordion
                items={faqs.map((f) => ({ question: f.q, answer: f.a }))}
                defaultOpenIndex={0}
              />
            </div>
          </section>
        )}

        {/* INQUIRY FORM */}
        <section id="service-inquiry" className="py-10 sm:py-14 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-6">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1">
                Let&apos;s Talk
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {formTitle}
              </h2>
              <p className="text-sm text-slate-600 mt-1">{formSubtitle}</p>
            </div>

            <div className="rounded-2xl border border-blue-200/80 bg-white p-5 sm:p-8 card-elevated">
              <ProjectForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
