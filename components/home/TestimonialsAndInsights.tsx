"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  Sparkles,
  Star,
} from "lucide-react";
import Reveal from "@/components/animation/Reveal";
import { getAllCasestudy } from "@/services/casestudy.service";
import { CaseStudyItem } from "@/services/models/casestudy.models";
import { getAllBlogs } from "@/services/blog.service";
import { BlogItem } from "@/services/models/blog.models";

const testimonials = [
  {
    name: "Digi1 Electronics",
    shortName: "Digi1",
    metric: "Zero Pilferage",
    role: "Leading Electronics Retailer in Maharashtra & Gujarat",
    image: "/images/digi1-logo.png",
    quote:
      "We are extremely pleased with the way Techative has implemented SAP in our organization. The real-time reports and seamless third-party integrations have made the solution extremely useful. Our profitability has increased, and our pilferage is now zero.",
  },
  {
    name: "Naidu Hall Family Store",
    shortName: "Naidu Hall",
    metric: "86-Year Legacy",
    role: "Legacy Apparel Retailer & Manufacturer in South India",
    image: "/images/Naiduhall.png",
    quote:
      "Implementing SAP Business One HANA with Techative has been a game-changer. Inventory visibility, financial processes, and decision-making across our stores, warehouse, and back-office have improved significantly.",
  },
  {
    name: "Nandilath G-Mart",
    shortName: "Nandilath G-Mart",
    metric: "Multi-Store Sync",
    role: "Leading Retail Electronics Giant in Kerala",
    image: "/images/Nandilath.png",
    quote:
      "Techative stood out because of their strong command over SAP Business One and multi-store retail environments. Post go-live, their support has been prompt and data flow across outlets, warehouse, and head office is completely reliable.",
  },
  {
    name: "Pai International",
    shortName: "Pai International",
    metric: "200+ Stores Live",
    role: "Retail Electronics Giant in Karnataka (200+ Stores)",
    image: "/images/Pai.png",
    quote:
      "Working with Techative across 200+ stores has been extremely smooth. Their industry knowledge and third-party API integrations helped us continuously improve our business processes.",
  },
];

const deckVariants = {
  enter: (direction: 1 | -1) => ({
    opacity: 0,
    x: direction > 0 ? 36 : -36,
    rotate: direction > 0 ? 1.5 : -1.5,
    scale: 0.97,
  }),
  center: {
    opacity: 1,
    x: 0,
    rotate: 0,
    scale: 1,
  },
  exit: (direction: 1 | -1) => ({
    opacity: 0,
    x: direction > 0 ? -36 : 36,
    rotate: direction > 0 ? -1.5 : 1.5,
    scale: 0.97,
  }),
};

export default function TestimonialsAndInsights() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTab, setActiveTab] = useState<"cases" | "blogs">("cases");
  const [caseStudies, setCaseStudies] = useState<CaseStudyItem[]>([]);
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const selectTestimonial = (nextIdx: number, explicitDir?: 1 | -1) => {
    if (nextIdx === activeIndex) return;
    setDirection(explicitDir ?? (nextIdx > activeIndex ? 1 : -1));
    setActiveIndex(nextIdx);
  };

  useEffect(() => {
    async function loadInsights() {
      try {
        setLoading(true);
        const [caseRes, blogRes] = await Promise.allSettled([
          getAllCasestudy({ page: "1", size: "3" }),
          getAllBlogs({ page: "1", size: "3" }),
        ]);

        if (
          caseRes.status === "fulfilled" &&
          caseRes.value?.data?.status
        ) {
          setCaseStudies(caseRes.value.data.data.items ?? []);
        }
        if (
          blogRes.status === "fulfilled" &&
          blogRes.value?.data?.status
        ) {
          setBlogs(blogRes.value.data.data.items ?? []);
        }
      } finally {
        setLoading(false);
      }
    }
    loadInsights();
  }, []);

  const activeTestimonial = testimonials[activeIndex];
  const getImageUrl = (imgs?: string | string[] | null) => {
    if (Array.isArray(imgs)) return imgs[0] || "/images/company-overview.jpeg";
    if (typeof imgs === "string" && imgs.trim().length > 0) return imgs;
    return "/images/company-overview.jpeg";
  };

  return (
    <section
      id="testimonials"
      className="relative z-10 scroll-mt-20 py-10 sm:py-14 lg:py-16 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 space-y-12 sm:space-y-14">
        {/* TESTIMONIAL SHOWCASE */}
        <Reveal variant="card-pop">
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="rounded-3xl bg-white border border-blue-200/85 card-elevated p-5 sm:p-7 lg:p-9 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* LEFT: HEADING + GLIDING CLIENT PILL SELECTORS */}
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Client Testimonials
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                    Client Experiences Inspire{" "}
                    <span className="text-brand-cobalt">Business Trust</span>
                  </h2>
                </div>

                {/* 2x2 COMPACT PILLS ON ALL SCREENS (ZERO HORIZONTAL SCROLL) */}
                <div className="grid grid-cols-2 gap-2 sm:gap-2.5 pt-1">
                  {testimonials.map((t, i) => {
                    const isActive = i === activeIndex;
                    return (
                      <button
                        key={t.name}
                        type="button"
                        aria-label={`View testimonial from ${t.name}`}
                        onClick={() => selectTestimonial(i)}
                        className={`relative text-left rounded-2xl p-2 sm:p-3 border transition-colors ${
                          isActive
                            ? "border-brand-cobalt/40 bg-brand-tint/60"
                            : "border-slate-200 bg-white hover:border-blue-200 hover:bg-brand-ice/60"
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="activeTestimonialHighlight"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-2xl border-2 border-brand-cobalt shadow-[0_6px_18px_-4px_rgba(29,78,216,0.22)] pointer-events-none"
                          />
                        )}
                        <div className="relative z-10 flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-white border border-blue-100 p-1 flex items-center justify-center shrink-0 shadow-xs">
                            <Image
                              src={t.image}
                              alt={t.name}
                              width={32}
                              height={32}
                              className="object-contain"
                              unoptimized
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">
                              {t.shortName}
                            </p>
                            <p className="text-[11px] font-semibold text-brand-cobalt truncate">
                              {t.metric}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT: 3D CARD-DECK STAGE */}
              <div className="lg:col-span-7 relative pb-1 sm:pb-4">
                {/* BACK STACK LAYERS (DESKTOP ONLY) */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute inset-x-4 top-3 bottom-0 rounded-2xl bg-blue-100/75 border border-blue-200/80 scale-[0.96] rotate-[1deg]"
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute inset-x-2 top-1.5 bottom-1.5 rounded-2xl bg-sky-50/90 border border-blue-200/90 scale-[0.985] -rotate-[0.6deg]"
                />

                {/* ACTIVE FRONT QUOTE CARD */}
                <div className="relative rounded-2xl bg-gradient-to-br from-[#F4F8FF] via-white to-sky-50/80 border border-blue-200 shadow-[0_14px_34px_-8px_rgba(29,78,216,0.18)] p-5 sm:p-7 overflow-hidden">

                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={activeIndex}
                      custom={direction}
                      variants={prefersReducedMotion ? undefined : deckVariants}
                      initial={prefersReducedMotion ? { opacity: 0 } : "enter"}
                      animate={prefersReducedMotion ? { opacity: 1 } : "center"}
                      exit={prefersReducedMotion ? { opacity: 0 } : "exit"}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      style={{ willChange: "transform, opacity" }}
                    >
                      {/* VERIFIED OUTCOME TOP ROW */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                        <div className="inline-flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-brand-tint border border-blue-200 flex items-center justify-center text-brand-cobalt shrink-0">
                            <Quote className="w-3.5 h-3.5" />
                          </span>
                          <div className="inline-flex items-center gap-1 text-amber-500">
                            {[0, 1, 2, 3, 4].map((star) => (
                              <Star
                                key={star}
                                className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                              />
                            ))}
                            <span className="ml-1.5 text-[11px] font-bold text-slate-600">
                              Verified SAP B1 Client
                            </span>
                          </div>
                        </div>

                        <span className="px-2.5 py-0.5 rounded-full bg-brand-tint border border-blue-200 text-brand-cobalt text-[11px] font-bold">
                          {activeTestimonial.metric}
                        </span>
                      </div>

                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed min-h-[78px]">
                        “{activeTestimonial.quote}”
                      </p>

                      <div className="mt-5 pt-4 border-t border-blue-100 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-white border border-blue-200 p-1.5 flex items-center justify-center shrink-0 shadow-xs">
                            <Image
                              src={activeTestimonial.image}
                              alt={activeTestimonial.name}
                              width={34}
                              height={34}
                              className="object-contain"
                              unoptimized
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">
                              {activeTestimonial.name}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {activeTestimonial.role}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            aria-label="Previous testimonial"
                            onClick={() =>
                              selectTestimonial(
                                (activeIndex - 1 + testimonials.length) %
                                  testimonials.length,
                                -1,
                              )
                            }
                            className="w-9 h-9 rounded-full bg-white border border-blue-200 flex items-center justify-center text-slate-700 hover:bg-brand-cobalt hover:text-white hover:border-brand-cobalt shadow-xs transition"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            aria-label="Next testimonial"
                            onClick={() =>
                              selectTestimonial(
                                (activeIndex + 1) % testimonials.length,
                                1,
                              )
                            }
                            className="w-9 h-9 rounded-full bg-white border border-blue-200 flex items-center justify-center text-slate-700 hover:bg-brand-cobalt hover:text-white hover:border-brand-cobalt shadow-xs transition"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* AUTO-ADVANCE PROGRESS BAR */}
                  {!prefersReducedMotion && !isPaused && (
                    <motion.div
                      key={`progress-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 6, ease: "linear" }}
                      style={{ transformOrigin: "left" }}
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-cobalt to-brand-cyan"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* CASE STUDIES & BLOGS — TABBED 3-CARD PREVIEW */}
        <div id="case-studies">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1">
                Insights &amp; Outcomes
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Real Results &amp;{" "}
                <span className="text-brand-cobalt">ERP Stories</span>
              </h2>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <div className="inline-flex p-1 rounded-full bg-white border border-slate-200">
                <button
                  type="button"
                  onClick={() => setActiveTab("cases")}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition ${
                    activeTab === "cases"
                      ? "bg-brand-cobalt text-white"
                      : "text-slate-600 hover:text-brand-cobalt"
                  }`}
                >
                  Case Studies
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("blogs")}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition ${
                    activeTab === "blogs"
                      ? "bg-brand-cobalt text-white"
                      : "text-slate-600 hover:text-brand-cobalt"
                  }`}
                >
                  Blogs
                </button>
              </div>

              <Link
                href={
                  activeTab === "cases"
                    ? "/insights/case-studies"
                    : "/insights/blog"
                }
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand-cobalt hover:underline whitespace-nowrap"
              >
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden animate-pulse"
                >
                  <div className="h-44 w-full bg-blue-100/70" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 w-24 rounded bg-blue-100" />
                    <div className="h-4 w-5/6 rounded bg-slate-200" />
                    <div className="h-3 w-full rounded bg-slate-100" />
                    <div className="h-3 w-2/3 rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : activeTab === "cases" ? (
            caseStudies.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-500">
                No case studies available right now.{" "}
                <Link
                  href="/insights/case-studies"
                  className="text-brand-cobalt font-semibold underline"
                >
                  Browse Case Studies
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                {caseStudies.map((c, idx) => (
                  <Reveal
                    key={c.id}
                    variant="card-pop"
                    delay={idx * 0.08}
                    className={`h-full ${idx === 2 ? "hidden md:block" : ""}`}
                  >
                    <Link
                      href={`/insights/case-studies/${c.id}`}
                      className="h-full group rounded-2xl bg-white border border-blue-200/80 overflow-hidden card-elevated card-elevated-hover hover:border-brand-cobalt/60 flex flex-row md:flex-col"
                    >
                      <div className="relative w-24 shrink-0 md:w-full h-auto min-h-[96px] md:h-44 bg-slate-100 overflow-hidden">
                        <Image
                          src={getImageUrl(c.images)}
                          alt={c.heading}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                        />
                        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-brand-navy/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <div className="p-3.5 md:p-5 flex flex-col flex-1 min-w-0">
                        <span className="text-[11px] md:text-xs font-semibold text-brand-cobalt mb-1">
                          {c.created_at
                            ? format(new Date(c.created_at), "MMM d, yyyy")
                            : "Case Study"}
                        </span>
                        <h3 className="text-sm md:text-base font-bold text-slate-900 line-clamp-2 group-hover:text-brand-cobalt transition-colors">
                          {c.heading}
                        </h3>
                        <p className="hidden md:line-clamp-2 text-sm text-slate-600 mt-1.5 mb-3">
                          {c.subheading}
                        </p>
                        <span className="mt-2 md:mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cobalt">
                          Read case study{" "}
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )
          ) : blogs.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-500">
              No blogs available right now.{" "}
              <Link
                href="/insights/blog"
                className="text-brand-cobalt font-semibold underline"
              >
                Browse Blogs
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              {blogs.map((blog, idx) => (
                <Reveal
                  key={blog.id}
                  variant="card-pop"
                  delay={idx * 0.08}
                  className={`h-full ${idx === 2 ? "hidden md:block" : ""}`}
                >
                  <Link
                    href={`/insights/blog/${blog.id}`}
                    className="h-full group rounded-2xl bg-white border border-blue-200/80 overflow-hidden card-elevated card-elevated-hover hover:border-brand-cobalt/60 flex flex-row md:flex-col"
                  >
                    <div className="relative w-24 shrink-0 md:w-full h-auto min-h-[96px] md:h-44 bg-slate-100 overflow-hidden">
                      <Image
                        src={getImageUrl(blog.images)}
                        alt={blog.heading}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                      />
                      <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-brand-navy/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-3.5 md:p-5 flex flex-col flex-1 min-w-0">
                      <span className="text-[11px] md:text-xs font-semibold text-brand-cobalt mb-1">
                        {blog.created_at
                          ? format(new Date(blog.created_at), "MMM d, yyyy")
                          : "Article"}
                      </span>
                      <h3 className="text-sm md:text-base font-bold text-slate-900 line-clamp-2 group-hover:text-brand-cobalt transition-colors">
                        {blog.heading}
                      </h3>
                      <p className="hidden md:line-clamp-2 text-sm text-slate-600 mt-1.5 mb-3">
                        {blog.description?.[0] || ""}
                      </p>
                      <span className="mt-2 md:mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cobalt">
                        Read article{" "}
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
