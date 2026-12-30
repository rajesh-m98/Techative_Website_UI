"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";
// import { BROCHURE_URL } from "./LandingData";
import { startStarfield, startWave } from "./LandingCanvasHelpers";

export default function LandingHero() {
  const heroRef = useRef<HTMLElement>(null);
  const starsRef = useRef<HTMLCanvasElement>(null);
  const waveRef = useRef<HTMLCanvasElement>(null);
  const prismRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const edgeGradRef = useRef<SVGLinearGradientElement>(null);

  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const small = window.matchMedia("(max-width: 720px)").matches;

    if (!isMobile && !reduce && starsRef.current) {
      cleanups.push(startStarfield(starsRef.current));
    }
    if (!reduce && waveRef.current) {
      cleanups.push(
        startWave(waveRef.current, isMobile ? 34 : 44, isMobile ? 0.85 : 0.9),
      );
    }

    const heroEl = heroRef.current;

    if (!reduce && !small && heroEl) {
      let tx = 50;
      let ty = 30;
      let cx = 50;
      let cy = 30;
      let raf = 0;

      const loop = () => {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        if (lightRef.current) {
          lightRef.current.style.setProperty("--lx", `${cx}%`);
          lightRef.current.style.setProperty("--ly", `${cy}%`);
        }
        if (edgeGradRef.current) {
          edgeGradRef.current.setAttribute("x1", String(cx * 4));
          edgeGradRef.current.setAttribute("y1", String(cy * 3.6));
          edgeGradRef.current.setAttribute("x2", String(400 - cx * 4));
          edgeGradRef.current.setAttribute("y2", String(360 - cy * 3.6));
        }
        raf =
          Math.abs(tx - cx) + Math.abs(ty - cy) > 0.2
            ? requestAnimationFrame(loop)
            : 0;
      };

      const onPointerMove = (e: PointerEvent) => {
        const prism = prismRef.current;
        if (!prism) return;
        const r = prism.getBoundingClientRect();
        tx = Math.max(-20, Math.min(120, ((e.clientX - r.left) / r.width) * 100));
        ty = Math.max(-20, Math.min(120, ((e.clientY - r.top) / r.height) * 100));
        if (!raf) raf = requestAnimationFrame(loop);
      };

      heroEl.addEventListener("pointermove", onPointerMove);
      cleanups.push(() => {
        heroEl.removeEventListener("pointermove", onPointerMove);
        if (raf) cancelAnimationFrame(raf);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section
      ref={heroRef}
      className="lp-hero lp-dark"
      aria-labelledby="hero-h"
    >
      <canvas ref={starsRef} className="stars" aria-hidden="true" />
      <canvas ref={waveRef} className="wave" aria-hidden="true" />

      <div className="lp-wrap lp-hero-grid">
        <div className="lp-hero-in">
          <span className="lp-pill">
            <b>SAP B1</b>
            SAP Business One partner in Chennai
          </span>

          <h1 id="hero-h">
            SAP Business One for{" "}
            <span className="lp-grad-text">
              Retailers &amp; Manufacturers
            </span>{" "}
            in India
          </h1>

          {/* Original: ERP with real-time WMS integration and an AI chatbot for SAP. 15+ years and 30+ clients, live across 200+ retail stores. */}
          <p className="sub">
            ERP with real-time WMS integration, Power BI dashboards, and{" "}
            <strong>Nexativ POS</strong> for SAP. 15+ years of excellence &amp;
            expertise across 30+ clients and 1000+ live retail stores.
          </p>

          <div className="ctas">
            <Link
              href="/contact"
              onClick={() =>
                trackEvent("cta_click", {
                  cta_name: "Book a free demo",
                  location: "hero",
                })
              }
              className="lp-btn lp-btn-primary"
            >
              Book a free demo
              <svg className="arr">
                <use href="#i-arrow" />
              </svg>
            </Link>

            <a
              href="#guide"
              onClick={() =>
                trackEvent("cta_click", {
                  cta_name: "Explore platform guide",
                  location: "hero",
                })
              }
              className="lp-btn lp-btn-ghost"
            >
              {/* Commented out video play badge per request
              <span className="play">
                <svg>
                  <use href="#i-play" />
                </svg>
              </span>
              */}
              Explore platform guide
            </a>

            {/* Commented out Brochure download per request
            <a
              href={BROCHURE_URL}
              download="Techative-Brochure.pdf"
              onClick={() =>
                trackEvent("cta_click", {
                  cta_name: "Download Brochure",
                  location: "hero",
                })
              }
              className="lp-btn lp-btn-ghost"
            >
              <svg>
                <use href="#i-download" />
              </svg>
              Download Brochure
            </a>
            */}
          </div>

          <nav className="lp-quick" aria-label="Solutions">
            <Link href="/industries/retail-erp">Retail</Link>
            <Link href="/industries/manufacturing-erp">Manufacturing</Link>
            <Link href="/industries/apparel-erp">Apparel</Link>
            <Link href="/services/wms-integration">WMS</Link>
            <Link href="/products/nexativ-pos">Nexativ POS</Link>
            <Link href="/products/nexativ-ai">Nexativ AI</Link>
            {/* <Link href="/services/chatbot-development">AI chatbot</Link> */}
          </nav>
        </div>

        <div ref={prismRef} className="lp-prism" aria-hidden="true">
          <div className="ring" />
          <div className="ring r2" />
          <div ref={lightRef} className="light" />
          <svg className="tri" viewBox="0 0 400 360">
            <defs>
              <linearGradient id="tf" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0b1a3f" />
                <stop offset="1" stopColor="#040b1d" />
              </linearGradient>
              <linearGradient
                ref={edgeGradRef}
                id="te"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="400"
                y2="360"
              >
                <stop offset="0" stopColor="#67e8f9" />
                <stop offset=".5" stopColor="#2563eb" stopOpacity=".5" />
                <stop offset="1" stopColor="#0ea5e9" stopOpacity=".1" />
              </linearGradient>
              <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#38bdf8" />
                <stop offset="1" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>
            <path
              d="M20 20 H380 L200 340 Z"
              fill="url(#tf)"
              stroke="url(#te)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M150 70 H250 L200 160 Z" fill="url(#tb)" />
          </svg>
          <span className="tag t1">
            <i />
            <span>
              SAP Business One<small>Core ERP &amp; HANA</small>
            </span>
          </span>
          <span className="tag t2">
            <i />
            <span>
              WMS Integration<small>Barcode &amp; bin sync</small>
            </span>
          </span>
          {/* <span className="tag t3">
            <i />
            <span>
              AI Chatbot for SAP<small>WhatsApp, Web &amp; Teams</small>
            </span>
          </span> */}
          <span className="tag t3">
            <i />
            <span>
              Nexativ POS &amp; AI<small>1000+ live retail stores</small>
            </span>
          </span>
        </div>
      </div>

      <a
        className="lp-scroll-cue"
        href="#clients"
        aria-label="Scroll to clients"
      >
        <span />
      </a>
    </section>
  );
}
