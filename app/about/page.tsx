"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import TiltGlassCard from "@/components/common/TiltGlassCard";
import Reveal from "@/components/animation/Reveal";
import LandingRevealObserver from "@/components/landing/LandingRevealObserver";
import ClientTestimonialsBlock from "@/components/landing/ClientTestimonialsBlock";
import { EditorialCtaBand, SplitText } from "@/components/animation/MotionPrimitives";
import { CLIENT_LOGOS, CLIENT_SECTORS } from "@/components/landing/LandingData";
// import { getAllCasestudy } from "@/services/casestudy.service";
// import { CaseStudyItem } from "@/services/models/casestudy.models";

const MISSION_PILLARS = [
  {
    short: "Tailored",
    title: "Tailored, not templated",
    desc: "We design workflows and configurations that map to your unique processes — not the other way around.",
  },
  {
    short: "Scalable",
    title: "Scalable, not static",
    desc: "Solutions that grow with your business — from single store setups to multi-location enterprise landscapes.",
  },
  {
    short: "Collaborative",
    title: "Collaborative, not transactional",
    desc: "We partner with your leadership and operations teams to ensure adoption and outcomes, not just deployments.",
  },
];

export default function AboutPage(): JSX.Element {
  const headerWrapperRef = useRef<HTMLDivElement>(null);
  const marqueeWrapRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState([30, 400, 15]);
  const [mobileMissionIdx, setMobileMissionIdx] = useState(0);

  const row1 = CLIENT_LOGOS.filter((_, i) => i % 2 === 0);
  const row2 = CLIENT_LOGOS.filter((_, i) => i % 2 === 1);

  // Pointer 3D tilt on 3D client cards + metric count-up matching Landing
  useEffect(() => {
    const el = marqueeWrapRef.current;
    if (!el) return;

    const cards = Array.from(el.querySelectorAll<HTMLElement>(".lp-lg-card"));
    const onCardMove = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / (r.width || 1);
      const py = (e.clientY - r.top) / (r.height || 1);
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      card.style.setProperty("--rx", `${((0.5 - py) * 14).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((px - 0.5) * 16).toFixed(2)}deg`);
    };
    const onCardLeave = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    };

    cards.forEach((c) => {
      c.addEventListener("pointermove", onCardMove);
      c.addEventListener("pointerleave", onCardLeave);
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      return () => {
        cards.forEach((c) => {
          c.removeEventListener("pointermove", onCardMove);
          c.removeEventListener("pointerleave", onCardLeave);
        });
      };
    }

    let animated = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated) return;
        animated = true;
        io.disconnect();
        const targets = [30, 400, 15];
        const t0 = performance.now();
        const dur = 1200;
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setCounts(targets.map((val) => Math.round(val * eased)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cards.forEach((c) => {
        c.removeEventListener("pointermove", onCardMove);
        c.removeEventListener("pointerleave", onCardLeave);
      });
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header headerWrapperRef={headerWrapperRef} />

      <LandingRevealObserver>
        {/* DARK OBSIDIAN HERO MATCHING LANDING */}
        <section className="sp-hero-ambient relative z-10 bg-[radial-gradient(ellipse_at_top,#0b1738,#040917_75%)] text-white border-b border-sky-400/20 pt-28 pb-10 sm:pt-36 sm:pb-14 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-72 rounded-full bg-sky-500/20 blur-3xl"
          />
          <div className="lp-wrap relative z-10 text-center">
            <Reveal immediate variant="fade-up" duration={0.38}>
              <span className="lp-pill mb-4">
                <b>SAP B1</b>
                About Techative Solutions
              </span>
            </Reveal>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-[1.12]">
              <SplitText immediate>ERP Systems That</SplitText>{" "}
              <span className="lp-grad-text">Think Like Your Business</span>
            </h1>
            <Reveal variant="fade-up" delay={0.15} immediate>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mt-4 leading-relaxed">
                15+ years of excellence &amp; expertise unifying SAP Business One,
                warehouse WMS, and hybrid POS operations across India.
              </p>
            </Reveal>
            <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-400 mt-5">
              <Link
                href="/"
                className="hover:text-sky-300 transition font-medium"
              >
                Home
              </Link>
              <span>/</span>
              <span className="text-white font-semibold">About Us</span>
            </div>
          </div>
        </section>

        {/* WHITE: OUR STORY + STATS + 3D GLASSMORPHIC CLIENT LOGO WALL */}
        <section
          ref={marqueeWrapRef}
          className="lp-trust lp-pad bg-white border-b border-slate-200/80"
        >
          <div className="lp-wrap">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
              <Reveal variant="slide-left" className="lg:col-span-5">
                <span className="lp-eyebrow">Our Story</span>
                <h2 className="mt-2">
                  <SplitText>Built on real operations, not generic templates</SplitText>
                </h2>
              </Reveal>
              <Reveal variant="fade-up" delay={0.1} className="lg:col-span-7 space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Techative Solutions was founded with a straightforward belief —
                  ERP systems should accelerate growth rather than slow daily
                  operations down. Across Retail, Manufacturing, Apparel, and
                  Speciality Trade, our team connects stores, warehouses, and
                  accounting into one clean SAP Business One source of truth.
                </p>
                <p>
                  Every engagement combines deep functional consulting in SAP
                  Business One and Oracle NetSuite with resilient WMS, POS, and
                  custom integration engineering.
                </p>
              </Reveal>
            </div>

            <ul className="lp-stats mb-12">
              <li className="lp-stat lp-rv in">
                <strong>{counts[0]}+</strong>
                <span>Clients across industries</span>
              </li>
              <li className="lp-stat lp-rv in lp-d1">
                <strong>{counts[1]}+</strong>
                <span>Live retail stores</span>
              </li>
              <li className="lp-stat lp-rv in lp-d2">
                <strong>{counts[2]}+</strong>
                <span>Excellence &amp; Expertise</span>
              </li>
            </ul>
          </div>

          {/* 3D Frosted Glass Client Marquee matching Home #clients */}
          {[
            { items: row1, dur: 56, rev: false },
            { items: row2, dur: 52, rev: true },
          ].map((marquee, mIdx) => (
            <div
              key={mIdx}
              className={`lp-marquee${marquee.rev ? " rev" : ""}`}
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="lp-track"
                  style={{ "--dur": `${marquee.dur}s` } as React.CSSProperties}
                  aria-hidden={dup === 1}
                >
                  {marquee.items.map(([file, name]) => (
                    <div key={`${dup}-${file}`} className="lp-lg-card">
                      <span className="lp-lg-mark">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/landing/clients/${file}`}
                          alt={`${name} logo`}
                          width={120}
                          height={60}
                          loading="lazy"
                        />
                      </span>
                      <span className="lp-lg-text">
                        <b>{name}</b>
                        <small>{CLIENT_SECTORS[file] || "SAP B1 Client"}</small>
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </section>

        {/* DARK OBSIDIAN: MISSION & PHILOSOPHY */}
        <section className="lp-pad bg-[radial-gradient(ellipse_at_top,#09142f,#040814_78%)] text-white border-b border-white/10 overflow-hidden">
          <div className="lp-wrap">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="lp-eyebrow text-cyan-300">Philosophy</span>
              <h2 className="text-white mt-2">
                Every business has its own DNA —{" "}
                <span className="lp-grad-text">and so should its ERP.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                We don&apos;t just deploy software — we align store billing,
                warehouse scanning, costing, and leadership visibility for
                measurable ROI.
              </p>
            </div>

            {/* Mobile Switcher */}
            <div className="md:hidden space-y-3">
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-white/10 border border-white/15">
                {MISSION_PILLARS.map((item, idx) => (
                  <button
                    key={item.short}
                    type="button"
                    onClick={() => setMobileMissionIdx(idx)}
                    className={`py-1.5 px-2 rounded-full text-xs font-semibold transition ${
                      mobileMissionIdx === idx
                        ? "bg-sky-500 text-white shadow-sm"
                        : "text-slate-300"
                    }`}
                  >
                    {item.short}
                  </button>
                ))}
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.07] border border-sky-400/25">
                <h3 className="font-bold text-base mb-1.5 text-white">
                  {MISSION_PILLARS[mobileMissionIdx].title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {MISSION_PILLARS[mobileMissionIdx].desc}
                </p>
              </div>
            </div>

            {/* Desktop Obsidian Glass 3D Tilt Pillars */}
            <div className="hidden md:grid md:grid-cols-3 gap-5">
              {MISSION_PILLARS.map((item, idx) => (
                <Reveal key={item.title} variant="card-pop" delay={idx * 0.08} className="h-full">
                  <TiltGlassCard
                    variant="obsidian"
                    className="sp-accent-card group h-full p-6 rounded-2xl"
                  >
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-sky-400/15 border border-sky-400/30 text-xs font-extrabold tracking-wider text-cyan-300 mb-3 group-hover:bg-sky-400/25 transition-colors">
                      0{idx + 1} · {item.short}
                    </span>
                    <h3 className="font-bold text-lg mb-2 text-white group-hover:text-sky-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </TiltGlassCard>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/contact"
                className="lp-btn lp-btn-primary inline-flex items-center gap-2"
              >
                Schedule a Strategy Session
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* PURE WHITE: CLIENT TESTIMONIALS MATCHING LANDING PAGE TIMER SLIDES */}
        <section
          className="lp-stories lp-pad"
          id="testimonials"
          aria-labelledby="stories-h"
        >
          <div className="lp-wrap">
            <ClientTestimonialsBlock
              heading="Client Experiences Inspire Business Trust"
              lead="In their own words — real results achieved on SAP Business One with Techative."
            />
          </div>
        </section>

        {/* CLEAN FOOTER TRANSITION CTA */}
        <EditorialCtaBand
          heading="Ready to build an ERP system tailored to your business?"
          primaryLabel="Talk to an Expert"
        />
      </LandingRevealObserver>

      <Footer />
    </div>
  );
}
