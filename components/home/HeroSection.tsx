"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  // Bot,
  Boxes,
  CheckCircle2,
  Database,
  Factory,
  Play,
  Sparkles,
  Store,
  X,
} from "lucide-react";
import { clientLogos } from "./LogoMarquee";
import HeroMotionBackdrop from "./HeroMotionBackdrop";
import Reveal from "@/components/animation/Reveal";
import { trackEvent } from "@/lib/analytics";

/**
 * Drop your MP4/WebM file at public/videos/hero-bg.mp4 (or paste an external MP4/YouTube URL)
 * to automatically activate full-bleed background & modal video playback.
 */
const HERO_VIDEO_URL: string = "/videos/hero-bg.mp4";
const SLIDE_DURATION_MS = 5000;

const HERO_SLIDES = [
  {
    id: "sap-b1",
    tabTitle: "SAP Business One",
    tabSub: "Pai • Nandilath G-Mart",
    icon: Database,
    badge: "Core ERP & HANA",
    headline: "Unified Finance, Multi-Store Sales & In-Memory Analytics",
    desc: "End-to-end SAP B1 & HANA rollouts with GST, e-invoicing, custom add-ons, and real-time enterprise MIS.",
    metric: "200+ Live Retail Stores",
    href: "/services/sap-b1",
    ticker:
      "SAP Business One & HANA Partner • Trusted by Pai International & Nandilath G-Mart",
  },
  {
    id: "wms",
    tabTitle: "WMS Integration",
    tabSub: "Real-Time Warehouse Sync",
    icon: Boxes,
    badge: "SAP B1 ↔ WMS",
    headline: "Bidirectional Barcode Putaway, Wave Picking & Dispatch",
    desc: "Live SAP Service Layer sync for GRPO, RF bin tracking, FIFO/serial traceability, and cycle counts.",
    metric: "Zero Stock Discrepancy",
    href: "/services/wms-integration",
  },
  // Commented out SAP Chatbot module per request
  // {
  //   id: "ai-chatbot",
  //   tabTitle: "AI Chatbot for SAP",
  //   tabSub: "PAI • NRE",
  //   icon: Bot,
  //   badge: "Conversational SAP AI",
  //   headline: "Query Live Stock, Invoices & Approvals in Natural Language",
  //   desc: "24/7 AI assistants integrated with SAP B1 for dealer self-service, instant approvals, and order alerts.",
  //   metric: "24/7 Instant SAP Copilot",
  //   href: "/services/chatbot-development",
  // },
  {
    id: "retail-erp",
    tabTitle: "Retail & Hybrid POS",
    tabSub: "Digi1 • Naidu Hall",
    icon: Store,
    badge: "Omnichannel Retail",
    headline: "High-Speed Store Billing, Schemes & Vendor Rebate Control",
    desc: "Unified online/offline hybrid POS synced across branches with automated supplier rebate claims.",
    metric: "9/10 On-Time Rollouts",
    href: "/industries/retail-erp",
  },
  {
    id: "mfg-erp",
    tabTitle: "Manufacturing & Apparel",
    tabSub: "Malabar • KICL",
    icon: Factory,
    badge: "Shop-Floor & PLM",
    headline: "Precision MRP, Style/Size Matrix & End-to-End Traceability",
    desc: "Complete BOM, subcontracting, gate entry, quality checkpoints, and cut-to-pack WIP monitoring.",
    metric: "Full Batch Traceability",
    href: "/industries/manufacturing-erp",
  },
] as const;

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const elapsedRef = useRef(0);

  const isEmbedUrl =
    HERO_VIDEO_URL.includes("youtube.com") ||
    HERO_VIDEO_URL.includes("youtu.be") ||
    HERO_VIDEO_URL.includes("vimeo.com");

  useEffect(() => {
    elapsedRef.current = 0;
    setProgress(0);
  }, [activeSlide]);

  useEffect(() => {
    if (isPaused || videoModalOpen) return;

    const TICK_MS = 50;
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      elapsedRef.current += TICK_MS;
      const pct = (elapsedRef.current / SLIDE_DURATION_MS) * 100;
      if (pct >= 100) {
        elapsedRef.current = 0;
        setProgress(0);
        setActiveSlide((s) => (s + 1) % HERO_SLIDES.length);
      } else {
        setProgress(pct);
      }
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [isPaused, videoModalOpen]);

  const currentSlide = HERO_SLIDES[activeSlide];
  const SlideIcon = currentSlide.icon;

  return (
    <section className="relative z-10 pt-[82px] pb-7 sm:pt-22 sm:pb-10 lg:pt-26 lg:pb-13 bg-navy-cobalt-mesh text-white overflow-hidden border-b border-white/25">
      {/* Full-HD 1920x860 Architectural Backdrop Photo + Uniform Royal-Blue Overlay */}
      <Image
        src="/images/HeroBg.jpg"
        alt=""
        fill
        priority
        quality={100}
        aria-hidden="true"
        sizes="100vw"
        className="pointer-events-none object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030A1C]/88 via-[#071946]/72 to-[#071B4A]/70"
      />

      {/* Full-Bleed Playable Video Background Layer (automatically shows brightly once public/videos/hero-bg.mp4 exists) */}
      {!isEmbedUrl && (
        <video
          src={HERO_VIDEO_URL}
          poster="/images/HeroBg.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoAvailable(true)}
          onError={() => setVideoAvailable(false)}
          className={`pointer-events-none absolute inset-0 z-[1] w-full h-full object-cover transition-opacity duration-700 ${videoAvailable ? "opacity-75" : "opacity-0"
            }`}
        />
      )}

      {/* Subtle Floating Network Backdrop (No Waves) */}
      <HeroMotionBackdrop />

      {/* Subtle Blueprint Grid + Soft Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(to_right,rgba(56,189,248,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.06)_1px,transparent_1px)] bg-[size:64px_64px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-[2] -top-28 right-8 w-[480px] h-[480px] rounded-full bg-sky-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-[2] bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-blue-600/20 blur-3xl"
      />

      <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT EDITORIAL CONTENT */}
          <Reveal
            variant="slide-left"
            immediate
            duration={0.5}
            className="lg:col-span-6 flex flex-col items-start gap-3.5 sm:gap-4"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-400/30 text-sky-200 text-xs sm:text-sm font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              SAP Business One • AI Chatbot • WMS Integration
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[48px] font-extrabold text-white tracking-tight leading-[1.36] sm:leading-[1.34] lg:leading-[1.32] xl:leading-[1.28]">
              SAP B1 &amp; AI Agents{" "}
              <span className="font-bold bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-400 bg-clip-text text-transparent pb-0.5">
                the Way Your Business Thinks
              </span>{" "}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-xl leading-relaxed">
              {/* Original: 3+ years delivering */}
              15+ years of excellence &amp; expertise delivering{" "}
              <span className="text-white font-semibold">SAP Business One</span>{" "}
              and real-time{" "}
              <span className="text-white font-semibold">WMS integration</span>{" "}
              across Retail, Manufacturing, &amp; Apparels.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 w-full sm:w-auto">
              <Link
                href="#contact"
                onClick={() =>
                  trackEvent("cta_click", {
                    cta_name: "Book Free Demo",
                    location: "hero",
                  })
                }
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 h-11 px-4 sm:px-6 rounded-full bg-gradient-to-r from-blue-600 via-brand-cobalt to-sky-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold text-[13px] sm:text-sm whitespace-nowrap shadow-lg shadow-blue-600/30 btn-hover-lift flex-1 sm:flex-initial"
              >
                Book Free Demo
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>

              <Link
                href="#learnmore"
                className="inline-flex items-center justify-center gap-2 h-11 px-4 sm:px-6 rounded-full bg-white/10 backdrop-blur-md border border-white/25 hover:border-sky-300/60 hover:bg-white/15 text-white font-semibold text-[13px] sm:text-sm whitespace-nowrap transition flex-1 sm:flex-initial"
              >
                Explore Suites
              </Link>

              <button
                type="button"
                onClick={() => {
                  trackEvent("cta_click", {
                    cta_name: "Watch Overview Video Mobile",
                    location: "hero_mobile",
                  });
                  setVideoModalOpen(true);
                }}
                className="lg:hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.12] border border-sky-300/40 text-sky-100 text-sm font-semibold hover:bg-white/20 transition"
              >
                <Play className="w-3.5 h-3.5 fill-cyan-300 text-cyan-300" />
                Watch Platform Guide
              </button>
            </div>

            {/* METRIC & TRUST STRIP */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex -space-x-2.5">
                {clientLogos.slice(0, 4).map((logo, index) => (
                  <div
                    key={index}
                    className="relative w-10 h-10 rounded-full border-2 border-[#0A2259] bg-white shadow-sm overflow-hidden"
                  >
                    <Image
                      src={logo.src}
                      alt="Enterprise Client Logo"
                      fill
                      sizes="40px"
                      className="object-contain p-1"
                    />
                  </div>
                ))}
              </div>

              <div className="text-xs sm:text-sm text-slate-300">
                <span className="font-bold text-white">
                  Trusted by 1000+ retail stores
                </span>{" "}
                &amp; manufacturers •{" "}
                <span className="text-emerald-300 font-semibold">
                  9/10 On-Time Rollouts
                </span>
              </div>
            </div>
          </Reveal>

          {/* RIGHT PLUG-AND-PLAY VIDEO SHOWCASE (DESKTOP ONLY — MOBILE USES INLINE TOUR BUTTON) */}
          <Reveal
            variant="slide-right"
            immediate
            delay={0.1}
            duration={0.55}
            className="hidden lg:block lg:col-span-6 relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-600/25 via-cyan-400/20 to-indigo-500/25 blur-2xl"
            />

            <div className="relative rounded-2xl border border-white/25 bg-[#051232]/72 backdrop-blur-xl shadow-[0_24px_60px_-12px_rgba(2,8,23,0.65),inset_0_1px_1px_rgba(255,255,255,0.22)] overflow-hidden">


              {/* 16:9 Unified Dark-Glass Showcase Container */}
              <div className="relative aspect-video w-full bg-[#040E29]/35 overflow-hidden">
                {videoAvailable && !isEmbedUrl ? (
                  <video
                    src={HERO_VIDEO_URL}
                    poster="/images/HeroBg.jpg"
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    {/* Synchronized Live Slide Content + Play Trigger */}
                    <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-6">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentSlide.id}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 10 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -10 }
                          }
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="rounded-xl bg-white/[0.08] backdrop-blur-md border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] p-3 sm:p-4 flex items-start justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                              <SlideIcon className="w-3.5 h-3.5" />
                              {currentSlide.badge}
                            </span>
                            <h3 className="text-xs sm:text-sm font-bold text-white mt-0.5 line-clamp-1">
                              {currentSlide.headline}
                            </h3>
                            <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2 hidden sm:block">
                              {currentSlide.desc}
                            </p>
                          </div>

                          <Link
                            href={currentSlide.href}
                            className="shrink-0 inline-flex items-center gap-1 rounded-full bg-sky-400/20 hover:bg-sky-500 border border-sky-300/40 px-2.5 py-1 text-[11px] font-semibold text-white transition"
                          >
                            View
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        </motion.div>
                      </AnimatePresence>

                      {/* Center Play CTA */}
                      <div className="flex flex-col items-center justify-center text-center my-auto py-1">
                        <button
                          type="button"
                          onClick={() => {
                            trackEvent("cta_click", {
                              cta_name: "Watch Overview Video",
                              location: "hero_video",
                            });
                            setVideoModalOpen(true);
                          }}
                          aria-label="Watch Techative platform overview video"
                          className="group relative inline-flex items-center justify-center w-13 h-13 sm:w-15 sm:h-15 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 text-white shadow-[0_0_32px_rgba(14,165,233,0.6)] hover:scale-105 transition-transform p-3.5"
                        >
                          <span className="absolute -inset-1.5 rounded-full border border-sky-300/50 animate-ping opacity-40" />
                          <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white translate-x-0.5" />
                        </button>
                        <p className="mt-2 text-xs sm:text-sm font-bold text-white">
                          Watch Platform Guide
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-300 border-t border-white/10 pt-2">
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          {currentSlide.metric}
                        </span>
                        <Link
                          href={currentSlide.href}
                          className="text-sky-300 hover:text-white font-semibold transition"
                        >
                          {currentSlide.tabTitle} →
                        </Link>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        {/* GLASSMORPHISM TIMED AUTO-SLIDING SERVICES + CLIENT SHOWCASE BAR */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-6 sm:mt-7 rounded-2xl border border-white/25 bg-white/[0.08] backdrop-blur-2xl backdrop-saturate-150 shadow-[0_18px_44px_-8px_rgba(2,8,23,0.55),inset_0_1px_0_rgba(255,255,255,0.22)] overflow-hidden"
        >
          {/* MOBILE COMPACT TIMED SLIDE CARD (ZERO ORPHAN PILLS / ZERO SCROLL) */}
          <div className="lg:hidden relative p-3.5">
            <span
              style={{
                transform: prefersReducedMotion
                  ? "scaleX(1)"
                  : `scaleX(${Math.min(progress / 100, 1)})`,
                transformOrigin: "left",
              }}
              className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 via-cyan-300 to-sky-400 transition-transform duration-75 ease-linear"
            />
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  <SlideIcon className="w-3 h-3" />
                  {currentSlide.badge}
                </span>
                <p className="text-sm font-bold text-white truncate mt-0.5">
                  {currentSlide.tabTitle}
                </p>
              </div>
              <Link
                href={currentSlide.href}
                className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-[11px] font-semibold text-white"
              >
                View
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="mt-2.5 flex items-center gap-1.5">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={`m-${slide.id}`}
                  type="button"
                  aria-label={`Select ${slide.tabTitle}`}
                  onClick={() => {
                    setActiveSlide(idx);
                    setProgress(0);
                  }}
                  className={`h-1.5 rounded-full transition-all ${idx === activeSlide
                    ? "w-6 bg-cyan-300"
                    : "w-1.5 bg-white/30"
                    }`}
                />
              ))}
            </div>
          </div>

          {/* DESKTOP 5-COLUMN BAR (UNCHANGED) */}
          <div className="hidden lg:grid lg:grid-cols-5 divide-x divide-white/15">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    setActiveSlide(idx);
                    setProgress(0);
                  }}
                  aria-pressed={isActive}
                  className={`relative px-4 py-3 text-left transition cursor-pointer ${isActive
                    ? "bg-white/[0.14]"
                    : "hover:bg-white/[0.08] text-slate-200"
                    }`}
                >
                  {isActive && (
                    <span
                      style={{
                        transform: prefersReducedMotion
                          ? "scaleX(1)"
                          : `scaleX(${Math.min(progress / 100, 1)})`,
                        transformOrigin: "left",
                      }}
                      className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 via-cyan-300 to-sky-400 transition-transform duration-75 ease-linear"
                    />
                  )}
                  <p className="text-xs sm:text-sm font-bold text-white truncate">
                    {slide.tabTitle}
                  </p>

                </button>
              );
            })}
          </div>


        </div>
      </div>

      {/* VIDEO / PLATFORM TOUR MODAL */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl border border-sky-400/30 bg-[#061332] text-white shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <span className="text-sm font-bold text-white">
                Techative SAP B1, WMS Integration &amp; AI Chatbot Overview
              </span>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close video preview"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {videoAvailable && !isEmbedUrl ? (
              <div className="aspect-video w-full bg-black">
                <video
                  src={HERO_VIDEO_URL}
                  poster="/images/HeroBg.jpg"
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            ) : isEmbedUrl ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={HERO_VIDEO_URL}
                  title="Techative Platform Overview"
                  className="w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="p-6 sm:p-8 space-y-5">
                <div className="rounded-xl border border-sky-400/20 bg-white/[0.04] p-5 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                    Video Player Configured (/videos/hero-bg.mp4)
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    Unified SAP Business One, Warehouse WMS &amp; Conversational AI
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Place your MP4 file at{" "}
                    <code className="px-1.5 py-0.5 rounded bg-white/10 text-sky-200">
                      public/videos/hero-bg.mp4
                    </code>{" "}
                    to activate automatic background + full video playback. In
                    the meantime, jump straight into any service module below or
                    book a live 15-minute SAP sandbox walkthrough.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <Link
                    href="/services/sap-b1"
                    onClick={() => setVideoModalOpen(false)}
                    className="p-3.5 rounded-xl bg-white/[0.06] border border-white/10 hover:border-sky-400/50 transition"
                  >
                    <p className="font-bold text-white">SAP Business One</p>
                    <p className="text-slate-300 mt-1">
                      Core ERP, HANA analytics &amp; multi-store POS
                    </p>
                  </Link>
                  <Link
                    href="/services/wms-integration"
                    onClick={() => setVideoModalOpen(false)}
                    className="p-3.5 rounded-xl bg-white/[0.06] border border-white/10 hover:border-sky-400/50 transition"
                  >
                    <p className="font-bold text-white">WMS Integration</p>
                    <p className="text-slate-300 mt-1">
                      GRN, barcode putaway, wave picking &amp; SAP sync
                    </p>
                  </Link>
                  {/* <Link
                    href="/services/chatbot-development"
                    onClick={() => setVideoModalOpen(false)}
                    className="p-3.5 rounded-xl bg-white/[0.06] border border-white/10 hover:border-sky-400/50 transition"
                  >
                    <p className="font-bold text-white">AI Chatbot for SAP</p>
                    <p className="text-slate-300 mt-1">
                      WhatsApp &amp; Teams live stock &amp; order copilot
                    </p>
                  </Link> */}
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(false)}
                    className="px-4 py-2 rounded-full border border-white/20 text-xs sm:text-sm font-medium text-slate-200 hover:bg-white/10 transition"
                  >
                    Close
                  </button>
                  <Link
                    href="#contact"
                    onClick={() => setVideoModalOpen(false)}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-xs sm:text-sm font-semibold text-white"
                  >
                    Book Live Sandbox Demo
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
