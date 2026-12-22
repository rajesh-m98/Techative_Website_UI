"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BEFORE_AFTER, SUPPORT_PORTAL_URL } from "./LandingData";

const HUB_NODES: [string, string][] = [
  ["Stores & POS", "i-pos"],
  ["Warehouse", "i-wms"],
  ["GST & e-invoice", "i-gst"],
  ["Vendor portal", "i-vendor"],
  ["Payroll", "i-payroll"],
  ["WhatsApp & email", "i-comms"],
  ["Dashboards", "i-dashboard"],
  ["Gate access", "i-gate"],
];

const SCAT: [number, number, number][] = [
  [135, 95, -8],
  [455, 80, 7],
  [488, 270, -5],
  [440, 488, 8],
  [165, 520, -6],
  [112, 322, 6],
  [262, 205, -3],
  [352, 392, 4],
];

const RED_LINKS: [number, number, string][] = [
  [0, 6, "re-typed"],
  [1, 2, "end of day"],
  [5, 4, "spreadsheet"],
  [7, 3, "emailed"],
  [2, 7, ""],
];

const smoothStep = (a: number, b: number, v: number) => {
  const x = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return x * x * (3 - 2 * x);
};

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const mixColor = (a: [number, number, number], b: [number, number, number], k: number) =>
  `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k))).join(",")})`;

export default function LandingProblemAndServices() {
  const pinRef = useRef<HTMLDivElement>(null);
  const hubSvgRef = useRef<SVGSVGElement>(null);
  const pbarRef = useRef<HTMLElement>(null);
  const platRef = useRef<HTMLElement>(null);
  const layersRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const [layersLock, setLayersLock] = useState(0);

  // Build and animate SVG integration hub synced to scroll inside .lp-prob-pin (desktop/tablet only)
  useEffect(() => {
    const hs = hubSvgRef.current;
    const pinEl = pinRef.current;
    if (!hs || !pinEl) return;
    if (window.matchMedia("(max-width: 767px)").matches) {
      hs.innerHTML = "";
      return;
    }

    hs.innerHTML = "";
    const NS = "http://www.w3.org/2000/svg";
    const mk = <K extends keyof SVGElementTagNameMap>(
      tag: K,
      attrs: Record<string, string | number>,
      parent?: Element,
    ) => {
      const el = document.createElementNS(NS, tag);
      for (const k in attrs) el.setAttribute(k, String(attrs[k]));
      if (parent) parent.appendChild(el);
      return el;
    };

    const R = 205;
    const C = 300;
    const defs = mk("defs", {}, hs);
    const cg = mk("radialGradient", { id: "cglow" }, defs);
    mk("stop", { offset: 0, "stop-color": "#0ea5e9", "stop-opacity": 0.35 }, cg);
    mk("stop", { offset: 1, "stop-color": "#0ea5e9", "stop-opacity": 0 }, cg);

    const ring = mk(
      "circle",
      {
        cx: C,
        cy: C,
        r: R,
        fill: "none",
        stroke: "#bfdbfe",
        "stroke-width": 1.5,
        "stroke-dasharray": "3 9",
      },
      hs,
    );
    const glow = mk("circle", { cx: C, cy: C, r: 170, fill: "url(#cglow)" }, hs);
    const spokes = HUB_NODES.map(() =>
      mk(
        "line",
        { x1: C, y1: C, stroke: "#60a5fa", "stroke-width": 2, "stroke-linecap": "round" },
        hs,
      ),
    );
    const reds = RED_LINKS.map((r) => ({
      l: mk(
        "line",
        { stroke: "#f87171", "stroke-width": 2, "stroke-dasharray": "5 7" },
        hs,
      ),
      t: r[2]
        ? mk(
            "text",
            {
              "text-anchor": "middle",
              "font-size": 13,
              "font-weight": 700,
              fill: "#dc2626",
              stroke: "#f4f8ff",
              "stroke-width": 5,
              "paint-order": "stroke",
            },
            hs,
          )
        : null,
      r,
    }));
    reds.forEach((o) => {
      if (o.t) o.t.textContent = o.r[2];
    });

    const pkts = Array.from({ length: 16 }, () =>
      mk("circle", { r: 4, fill: "#0ea5e9" }, hs),
    );
    const core = mk("g", {}, hs);
    const pulse = mk(
      "circle",
      { cx: 0, cy: 0, r: 80, fill: "none", stroke: "#67e8f9", "stroke-width": 2 },
      core,
    );
    mk("circle", { cx: 0, cy: 0, r: 80, fill: "#040b1d", stroke: "#2563eb", "stroke-width": 2 }, core);
    mk(
      "path",
      {
        d: "M-38 -38 H38 L0 30 Z",
        fill: "none",
        stroke: "#67e8f9",
        "stroke-width": 2.5,
        "stroke-linejoin": "round",
      },
      core,
    );
    mk("path", { d: "M-11 -24 H11 L0 -4 Z", fill: "#38bdf8" }, core);
    const ct = mk(
      "text",
      {
        x: 0,
        y: 54,
        "text-anchor": "middle",
        "font-size": 13,
        "font-weight": 700,
        fill: "#e2e8f0",
      },
      core,
    );
    ct.textContent = "SAP Business One";

    const drawDoc = (i: number, g: SVGGElement) => {
      const W = "#ffffff";
      const L = "#cbd5e1";
      const T = "#94a3b8";
      const F = "#e2e8f0";
      const A = "#2563eb";
      const ln = (x1: number, y1: number, x2: number, y2: number, c = F, w = 4) =>
        mk("line", { x1, y1, x2, y2, stroke: c, "stroke-width": w, "stroke-linecap": "round" }, g);
      const rc = (x: number, y: number, w: number, h: number, f = W, rx = 6, s = L) =>
        mk("rect", { x, y, width: w, height: h, rx, fill: f, stroke: s, "stroke-width": 1.5 }, g);
      if (i === 0) {
        mk("path", { d: "M-34 -50 H34 V44 l-8.5 6 -8.5 -6 -8.5 6 -8.5 -6 -8.5 6 -8.5 -6 -8.5 6 -8.5 -6 Z", fill: W, stroke: L, "stroke-width": 1.5 }, g);
        ln(-20, -36, 20, -36, T, 3);
        for (let k = 0; k < 4; k++) {
          ln(-22, -20 + k * 12, 6, -20 + k * 12);
          ln(14, -20 + k * 12, 22, -20 + k * 12);
        }
        ln(-22, 32, 22, 32, A, 4);
      } else if (i === 1) {
        rc(-58, -36, 116, 72);
        for (let k = 0; k < 22; k++) {
          mk("rect", { x: -48 + k * 4.4, y: -24, width: k % 3 ? 1.6 : 3, height: 36, fill: "#334155" }, g);
        }
        ln(-40, 24, 40, 24, T, 3);
      } else if (i === 2) {
        rc(-46, -56, 92, 112);
        mk("rect", { x: -46, y: -56, width: 92, height: 20, rx: 6, fill: A }, g);
        const gt = mk("text", { x: 0, y: -42, "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: "#fff" }, g);
        gt.textContent = "GSTR-1";
        for (let k = 0; k < 5; k++) {
          ln(-34, -22 + k * 14, -6, -22 + k * 14, T, 3);
          rc(0, -27 + k * 14, 34, 10, "#f8fafc", 2);
        }
      } else if (i === 3) {
        rc(-60, -40, 120, 80);
        mk("rect", { x: -60, y: -40, width: 120, height: 16, rx: 6, fill: F }, g);
        [-50, -42, -34].forEach((cx) => mk("circle", { cx, cy: -32, r: 2.5, fill: T }, g));
        rc(-48, -14, 40, 40, "#f1f5f9", 4, F);
        ln(0, -8, 46, -8);
        ln(0, 4, 40, 4);
        ln(0, 16, 30, 16);
      } else if (i === 4) {
        rc(-44, -54, 88, 108);
        const pt = mk("text", { x: -32, y: -34, "font-size": 12, "font-weight": 800, fill: "#475569" }, g);
        pt.textContent = "Payslip";
        for (let k = 0; k < 5; k++) {
          ln(-32, -16 + k * 13, 0, -16 + k * 13);
          const rt = mk("text", { x: 30, y: -12 + k * 13, "text-anchor": "end", "font-size": 10, "font-weight": 700, fill: T }, g);
          rt.textContent = "₹";
        }
        ln(-32, 48, 32, 48, A, 3);
      } else if (i === 5) {
        mk("path", { d: "M-56 -34 a10 10 0 0 1 10 -10 H40 a10 10 0 0 1 10 10 V2 a10 10 0 0 1 -10 10 H-30 l-14 12 v-12 h-2 a10 10 0 0 1 -10 -10 Z", fill: "#dcfce7", stroke: "#86efac", "stroke-width": 1.5 }, g);
        ln(-42, -28, 30, -28, "#86efac", 4);
        ln(-42, -14, 10, -14, "#86efac", 4);
        mk("path", { d: "M-20 18 H54 a8 8 0 0 1 8 8 V46 a8 8 0 0 1 -8 8 H-20 a8 8 0 0 1 -8 -8 V26 a8 8 0 0 1 8 -8 Z", fill: W, stroke: L, "stroke-width": 1.5 }, g);
        mk("path", { d: "M-24 22 L17 40 L58 22", fill: "none", stroke: T, "stroke-width": 1.5 }, g);
      } else if (i === 6) {
        rc(-60, -42, 120, 84);
        mk("rect", { x: -60, y: -42, width: 120, height: 14, rx: 6, fill: "#dcfce7" }, g);
        for (let c = 1; c < 5; c++) ln(-60 + c * 24, -42, -60 + c * 24, 42, F, 1);
        for (let r = 1; r < 6; r++) ln(-60, -42 + r * 14, 60, -42 + r * 14, F, 1);
      } else {
        rc(-38, -52, 76, 104);
        mk("rect", { x: -10, y: -46, width: 20, height: 6, rx: 3, fill: F }, g);
        mk("circle", { cx: 0, cy: -14, r: 14, fill: F }, g);
        ln(-22, 14, 22, 14, T, 4);
        ln(-16, 28, 16, 28);
        mk("rect", { x: -38, y: 38, width: 76, height: 14, fill: A, opacity: 0.85 }, g);
      }
    };

    const nodes = HUB_NODES.map(([label, ic], di) => {
      const g = mk("g", { class: "nd" }, hs);
      const doc = mk("g", { class: "doc" }, g);
      drawDoc(di, doc);
      const cap = mk("text", { x: 0, y: 76, "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: "#64748b" }, doc);
      cap.textContent = label;
      const pill = mk("g", { class: "pill" }, g);
      const box = mk(
        "rect",
        { x: -88, y: -24, width: 176, height: 48, rx: 24, fill: "#fff", "stroke-width": 1.5 },
        pill,
      );
      mk("circle", { cx: -62, cy: 0, r: 16, fill: "#eef2f7" }, pill);
      const blue = mk("circle", { cx: -62, cy: 0, r: 16, fill: "#1d4ed8" }, pill);
      const u = mk("use", { href: `#${ic}`, x: -70.5, y: -8.5, width: 17, height: 17 }, pill);
      const t = mk(
        "text",
        { x: -38, y: 5, "font-size": 13.5, "font-weight": 700, fill: "#0f172a" },
        pill,
      );
      t.textContent = label;
      return { g, box, blue, u, doc, pill };
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pT = reduce ? 1 : 0;
    let pS = pT;
    let hT = 0;
    let hubVis = false;
    let hubRaf = 0;
    let lastBeat = -1;

    const frame = () => {
      pS += (pT - pS) * 0.12;
      if (Math.abs(pT - pS) < 0.0005) pS = pT;
      hT += 0.016;
      const p = pS;
      const m = smoothStep(0.1, 0.3, p);
      const flow = smoothStep(0.74, 0.86, p);
      const cAll = smoothStep(0.46, 0.64, p);

      const pos = HUB_NODES.map((_, i) => {
        const c = smoothStep(0.42 + i * 0.018, 0.62 + i * 0.018, p);
        const a = ((-90 + i * 45) * Math.PI) / 180;
        const x =
          lerp(SCAT[i][0], C + R * Math.cos(a), c) +
          (reduce ? 0 : (1 - c) * Math.sin(hT * 1.3 + i * 1.7) * 0);
        const y =
          lerp(SCAT[i][1], C + R * Math.sin(a), c) +
          (reduce ? 0 : (1 - c) * Math.sin(hT * 1.3 + i * 1.7) * 7);
        const rot =
          lerp(SCAT[i][2], 0, c) + (reduce ? 0 : (1 - c) * Math.sin(hT + i) * 1.5);
        const n = nodes[i];
        n.g.setAttribute(
          "transform",
          `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)})`,
        );
        n.doc.setAttribute("opacity", (1 - smoothStep(0, 0.55, c)).toFixed(3));
        n.pill.setAttribute("opacity", smoothStep(0.3, 0.8, c).toFixed(3));
        n.box.setAttribute(
          "stroke",
          mixColor([203, 213, 225], [147, 197, 253], c),
        );
        n.blue.setAttribute("opacity", String(c));
        n.u.style.color = mixColor([100, 116, 139], [255, 255, 255], c);
        const s = spokes[i];
        const len = Math.hypot(x - C, y - C);
        s.setAttribute("x2", String(x));
        s.setAttribute("y2", String(y));
        s.style.strokeDasharray = String(len);
        s.style.strokeDashoffset = String(len * (1 - c));
        s.setAttribute("opacity", c > 0.01 ? "1" : "0");
        return [x, y, c] as const;
      });

      reds.forEach((o) => {
        const a = pos[o.r[0]];
        const b = pos[o.r[1]];
        const k = m * (1 - Math.max(a[2], b[2]));
        o.l.setAttribute("x1", String(a[0]));
        o.l.setAttribute("y1", String(a[1]));
        o.l.setAttribute("x2", String(b[0]));
        o.l.setAttribute("y2", String(b[1]));
        o.l.setAttribute("opacity", String(k));
        if (o.t) {
          o.t.setAttribute("x", String((a[0] + b[0]) / 2));
          o.t.setAttribute("y", String((a[1] + b[1]) / 2 - 8));
          o.t.setAttribute("opacity", String(k));
        }
      });

      core.setAttribute(
        "transform",
        `translate(${C} ${C}) scale(${(0.65 + 0.35 * cAll).toFixed(3)})`,
      );
      core.setAttribute("opacity", String(cAll));
      glow.setAttribute("opacity", String(cAll));
      ring.setAttribute("opacity", String(cAll * 0.9));

      const pr = (hT * 35) % 60;
      pulse.setAttribute("r", String(80 + pr));
      pulse.setAttribute("opacity", String((1 - pr / 60) * flow * 0.7));
      pkts.forEach((d, k) => {
        const i = k % 8;
        const [nx, ny] = pos[i];
        const f = (hT * 0.42 + k * 0.37) % 1;
        const ff = k < 8 ? f : 1 - f;
        d.setAttribute("cx", String(lerp(nx, C, ff)));
        d.setAttribute("cy", String(lerp(ny, C, ff)));
        d.setAttribute("opacity", String(flow * Math.sin(Math.PI * f)));
      });

      const bi = p < 0.22 ? 0 : p < 0.44 ? 1 : p < 0.72 ? 2 : 3;
      if (bi !== lastBeat) {
        lastBeat = bi;
        setActiveBeat(bi);
      }
      if (pbarRef.current) pbarRef.current.style.setProperty("--p", String(p));
      hubRaf = hubVis && !reduce ? requestAnimationFrame(frame) : 0;
    };

    const onScroll = () => {
      if (reduce) return;
      const r = pinEl.getBoundingClientRect();
      const denom = r.height - window.innerHeight;
      pT = denom > 0 ? Math.max(0, Math.min(1, -r.top / denom)) : 1;
      if (hubVis && !hubRaf) hubRaf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      hubVis = entry.isIntersecting;
      if (hubVis && !hubRaf) hubRaf = requestAnimationFrame(frame);
    });
    io.observe(pinEl);
    window.addEventListener("scroll", onScroll, { passive: true });
    frame();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (hubRaf) cancelAnimationFrame(hubRaf);
    };
  }, []);

  // Service cards radial hover spotlight + scroll-lock joint choreography
  useEffect(() => {
    const el = platRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".lp-svc"));
    const onMove = (e: PointerEvent) => {
      const target = e.currentTarget as HTMLElement;
      const r = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${e.clientX - r.left}px`);
      target.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    cards.forEach((c) => c.addEventListener("pointermove", onMove));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const updateLock = () => {
      raf = 0;
      const layersEl = layersRef.current;
      if (!layersEl) return;
      if (reduce) {
        setLayersLock(1);
        return;
      }
      const r = layersEl.getBoundingClientRect();
      const vh = window.innerHeight;
      let p = Math.min(1, Math.max(0, (vh * 0.95 - r.top) / (vh * 0.6)));
      p = p * p * (3 - 2 * p);
      setLayersLock(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateLock);
    };
    updateLock();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cards.forEach((c) => c.removeEventListener("pointermove", onMove));
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const beats = [
    [
      "01",
      "Your business runs on many systems.",
      "Store billing, warehouse scanning, GST portals, payroll, vendor emails and WhatsApp.",
    ],
    [
      "02",
      "Each one keeps its own version of the truth.",
      "Data moves by end-of-day uploads, spreadsheets and re-typing, so stock, prices and payables rarely agree.",
    ],
    [
      "03",
      "Techative connects them to SAP Business One.",
      "Integrations and add-ons link every system to one core through SAP Service Layer.",
    ],
    [
      "04",
      "One live record, everywhere.",
      "A sale, a scan or an invoice updates SAP the moment it happens.",
    ],
  ];

  return (
    <>
      {/* 4. WHY IT MATTERS: SCROLL-DRIVEN HUB */}
      <section className="lp-prob" id="problem" aria-labelledby="prob-h">
        <div ref={pinRef} className="lp-prob-pin">
          <div className="lp-prob-sticky">
            <div className="lp-wrap lp-prob-grid">
              <div className="prob-copy">
                <span className="lp-eyebrow">Why it matters</span>
                <h2 id="prob-h">
                  Run your whole business on{" "}
                  <span className="hl">one connected system.</span>
                </h2>
                <ol className="lp-beats">
                  {beats.map(([n, title, desc], idx) => (
                    <li
                      key={n}
                      data-n={n}
                      className={activeBeat === idx ? "on" : ""}
                    >
                      <b>{title}</b>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ol>
                <div className="lp-pbar" aria-hidden="true">
                  <i ref={pbarRef} />
                </div>
              </div>

              <div className="lp-hub" aria-hidden="true">
                <svg ref={hubSvgRef} viewBox="0 0 600 600" />
              </div>
            </div>
          </div>
        </div>

        <div className="lp-wrap lp-prob-after">
          <h3 className="lp-rv">What changes for your team</h3>
          <div className="lp-ba">
            {BEFORE_AFTER.map((b, i) => (
              <div
                key={b[0]}
                className={`lp-ba-card lp-rv${
                  i ? ` lp-d${Math.min(i, 3)}` : ""
                }`}
              >
                <span className="lab">{b[0]}</span>
                <p>
                  <span className="was">{b[1]}</span>
                </p>
                <p className="now">
                  <svg>
                    <use href="#i-check" />
                  </svg>
                  <span>
                    <b>{b[2]}.</b> {b[3]}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SERVICES AS ONE LANDSCAPE */}
      <section
        ref={platRef}
        className="lp-plat lp-pad"
        id="platform"
        aria-labelledby="plat-h"
      >
        <div className="lp-wrap">
          <span className="lp-eyebrow lp-rv">Services</span>
          <h2 id="plat-h" className="lp-split">
            One connected SAP Business One landscape
          </h2>
          {/* Original: SAP B1 keeps the record. Integrations keep stores and warehouses in step. The AI chatbot lets your team act on it from chat. */}
          {/* Original: SAP B1 keeps the record. WMS and Hybrid POS integrations keep your stores and warehouses in real-time step. */}
          <p className="lp-lead lp-rv">
            SAP B1 keeps the record. WMS integration and Power BI dashboards keep
            warehouses and leadership in step. Nexativ AI lets your team act on
            it from chat.
          </p>

          <div
            ref={layersRef}
            className={`lp-layers${layersLock > 0.995 ? " locked" : ""}`}
            style={{ "--lk": layersLock.toFixed(3) } as React.CSSProperties}
          >
            <div className="lp-col lp-rv">
              <div className="lp-col-h">
                <b>1</b>Run the business
              </div>
              <article className="lp-svc core lp-svc-b1">
                <span className="lp-ico">
                  <svg>
                    <use href="#i-erp" />
                  </svg>
                </span>
                <h3>SAP Business One</h3>
                <p>
                  End-to-end, customised SAP B1 implementation unifying finance,
                  multi-branch retail sales, purchasing, GST compliance and live
                  inventory. HANA adds instant executive dashboards and real-time
                  forecasting.
                </p>
                <div className="lp-b1-viz" aria-hidden="true">
                  <div className="lp-b1-top">
                    <span className="lp-b1-live">
                      <i />
                      SAP HANA · Unified Core
                    </span>
                    <span className="lp-b1-badge">Real-Time Sync</span>
                  </div>
                  <div className="lp-b1-grid">
                    <div className="cell c1">
                      <b>Finance &amp; GST</b>
                      <span>e-Invoice &amp; Ledger</span>
                      <i className="bar" />
                    </div>
                    <div className="cell c2">
                      <b>Multi-Branch Sales</b>
                      <span>400+ Retail Outlets</span>
                      <i className="bar" />
                    </div>
                    <div className="cell c3">
                      <b>Purchasing &amp; MRP</b>
                      <span>Auto Reorder Flow</span>
                      <i className="bar" />
                    </div>
                    <div className="cell c4">
                      <b>Live Inventory</b>
                      <span>Batch &amp; Bin Control</span>
                      <i className="bar" />
                    </div>
                  </div>
                </div>
                <div className="tags">
                  <span>Core ERP</span>
                  <span>HANA analytics</span>
                  <span>GST &amp; e-invoicing</span>
                </div>
                <Link className="lp-link" href="/services/sap-b1">
                  SAP Business One implementation
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </article>
            </div>

            <div className="lp-pipe" aria-hidden="true">
              <span className="lp-pipe-track">
                <i className="pl" />
                <i className="pr" />
              </span>
              <b className="lp-pipe-joint" />
            </div>

            <div className="lp-col lp-rv lp-d1">
              <div className="lp-col-h">
                <b>2</b>Connect operations
              </div>
              <article className="lp-svc">
                <span className="lp-ico">
                  <svg>
                    <use href="#i-wms" />
                  </svg>
                </span>
                <h3>WMS Integration</h3>
                <p>
                  Bidirectional SAP B1 ↔ WMS sync covering GRN, barcode bin
                  putaway, wave picking, FIFO and dispatch.
                </p>
                <Link className="lp-link" href="/services/wms-integration">
                  WMS integration for SAP
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </article>

              {/* Commented out Retail & Hybrid POS card per request — replaced with Power BI Dashboard
              <article className="lp-svc">
                <span className="lp-ico">
                  <svg>
                    <use href="#i-pos" />
                  </svg>
                </span>
                <h3>Retail &amp; Hybrid POS</h3>
                <p>
                  Online and hybrid POS billing with dynamic promotions and
                  supplier rebate automation, live across 400+ outlets.
                </p>
                <Link className="lp-link" href="/industries/retail-erp">
                  SAP B1 for retail
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </article>
              */}
              <article className="lp-svc lp-svc-pbi">
                <span className="lp-ico">
                  <svg>
                    <use href="#i-powerbi" />
                  </svg>
                </span>
                <h3>Power BI Dashboard</h3>
                <p>
                  Live executive KPIs, branch margin trends, inventory ageing,
                  and automated financial reporting directly over SAP Business One
                  &amp; HANA.
                </p>
                <div className="lp-pbi-viz" aria-hidden="true">
                  <div className="lp-pbi-bars">
                    <i style={{ "--s1": "0.42", "--s2": "0.62", "--d": "0s" } as React.CSSProperties} />
                    <i style={{ "--s1": "0.28", "--s2": "0.46", "--d": "0.2s" } as React.CSSProperties} />
                    <i style={{ "--s1": "0.62", "--s2": "0.84", "--d": "0.4s" } as React.CSSProperties} />
                    <i style={{ "--s1": "0.36", "--s2": "0.56", "--d": "0.6s" } as React.CSSProperties} />
                    <i style={{ "--s1": "0.74", "--s2": "0.94", "--d": "0.8s" } as React.CSSProperties} />
                    <i style={{ "--s1": "0.86", "--s2": "1", "--d": "1s" } as React.CSSProperties} />
                  </div>
                  <svg
                    className="lp-pbi-line"
                    viewBox="0 0 220 56"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="pbiLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#1d4ed8" />
                        <stop offset="55%" stopColor="#0ea5e9" />
                        <stop offset="100%" stopColor="#22d3ee" />
                      </linearGradient>
                    </defs>
                    <path
                      className="lp-pbi-track"
                      d="M6 42 C 36 38, 48 48, 76 30 S 118 36, 146 20 S 184 18, 214 8"
                    />
                    <path
                      className="lp-pbi-glow"
                      d="M6 42 C 36 38, 48 48, 76 30 S 118 36, 146 20 S 184 18, 214 8"
                    />
                    <circle className="lp-pbi-dot" r="3.5" fill="#0ea5e9">
                      <animateMotion
                        dur="3.4s"
                        repeatCount="indefinite"
                        path="M6 42 C 36 38, 48 48, 76 30 S 118 36, 146 20 S 184 18, 214 8"
                      />
                    </circle>
                  </svg>
                </div>
                <Link className="lp-link" href="/services/power-bi">
                  Power BI dashboards for SAP
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </article>
            </div>

            <div className="lp-pipe" aria-hidden="true">
              <span className="lp-pipe-track">
                <i className="pl" />
                <i className="pr" />
              </span>
              <b className="lp-pipe-joint" />
            </div>

            <div className="lp-col lp-rv lp-d2">
              <div className="lp-col-h">
                <b>3</b>Ask &amp; act
              </div>
              <article className="lp-svc lp-svc-nai">
                <span className="lp-ico">
                  <svg>
                    <use href="#i-chat" />
                  </svg>
                </span>
                <h3>Nexativ AI</h3>
                <p>
                  Our AI chatbot for SAP: a conversational copilot for live SAP
                  stock, pricing, invoices, orders and approvals, mapped to SAP
                  user permissions.
                </p>
                <div className="lp-nai-feed" aria-hidden="true">
                  <div className="lp-nai-head">
                    <span className="lp-nai-status">
                      <i />
                      SAP B1 Copilot · Live
                    </span>
                    <span className="lp-nai-wave">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                  <div className="lp-nai-q">
                    <span className="tag">You</span>
                    <span>Stock check · Chennai WH?</span>
                  </div>
                  <div className="lp-nai-a">
                    <div className="row r1">
                      <b>412 units ready</b>
                      <span>SKU-409</span>
                    </div>
                    <div className="row r2">
                      <b>2 POs awaiting sign-off</b>
                      <span>₹4.8L</span>
                    </div>
                    <div className="row r3">
                      <b>GST Inv synced</b>
                      <span>Just now</span>
                    </div>
                    <div className="lp-nai-scan" />
                  </div>
                </div>
                <div className="tags">
                  <span>WhatsApp</span>
                  <span>Web</span>
                  <span>Teams</span>
                </div>
                <Link className="lp-link" href="/products/nexativ-ai">
                  Explore Nexativ AI
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </article>
            </div>
          </div>

          <div className="lp-base lp-rv">
            <span className="lp-ico">
              <svg>
                <use href="#i-support" />
              </svg>
            </span>
            <p>
              <b>Dedicated SAP support underneath it all.</b> Continuous
              optimisation, custom B1 add-ons and an SLA-backed functional and
              technical helpdesk.
            </p>
            <a
              className="lp-link"
              href={SUPPORT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Client Support Portal
              <svg>
                <use href="#i-arrow" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
