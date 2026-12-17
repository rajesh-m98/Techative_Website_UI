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
  const [activeBeat, setActiveBeat] = useState(0);

  // Build and animate SVG integration hub synced to scroll inside .lp-prob-pin
  useEffect(() => {
    const hs = hubSvgRef.current;
    const pinEl = pinRef.current;
    if (!hs || !pinEl) return;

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

    const nodes = HUB_NODES.map(([label, ic]) => {
      const g = mk("g", { class: "nd" }, hs);
      const box = mk(
        "rect",
        { x: -88, y: -24, width: 176, height: 48, rx: 24, fill: "#fff", "stroke-width": 1.5 },
        g,
      );
      mk("circle", { cx: -62, cy: 0, r: 16, fill: "#eef2f7" }, g);
      const blue = mk("circle", { cx: -62, cy: 0, r: 16, fill: "#1d4ed8" }, g);
      const u = mk("use", { href: `#${ic}`, x: -70.5, y: -8.5, width: 17, height: 17 }, g);
      const t = mk(
        "text",
        { x: -38, y: 5, "font-size": 13.5, "font-weight": 700, fill: "#0f172a" },
        g,
      );
      t.textContent = label;
      return { g, box, blue, u };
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

  // Service cards radial hover spotlight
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
    return () => cards.forEach((c) => c.removeEventListener("pointermove", onMove));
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
          <h2 id="plat-h" className="lp-rv">
            One connected SAP Business One landscape
          </h2>
          {/* Original: SAP B1 keeps the record. Integrations keep stores and warehouses in step. The AI chatbot lets your team act on it from chat. */}
          {/* Original: SAP B1 keeps the record. WMS and Hybrid POS integrations keep your stores and warehouses in real-time step. */}
          <p className="lp-lead lp-rv">
            SAP B1 keeps the record. WMS integration and Power BI dashboards keep
            your warehouses and leadership in real-time step.
          </p>

          <div className="lp-layers">
            <div className="lp-col lp-rv">
              <div className="lp-col-h">
                <b>1</b>Run the business
              </div>
              <article className="lp-svc core">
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

            <div className="lp-pipe" aria-hidden="true" />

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
              <article className="lp-svc">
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
                <Link className="lp-link" href="/services/power-bi">
                  Power BI dashboards for SAP
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </article>
            </div>

            {/* Commented out Column 3: AI Chatbot for SAP per request
            <div className="lp-pipe" aria-hidden="true" />

            <div className="lp-col lp-rv lp-d2">
              <div className="lp-col-h">
                <b>3</b>Ask &amp; act
              </div>
              <article className="lp-svc">
                <span className="lp-ico">
                  <svg>
                    <use href="#i-chat" />
                  </svg>
                </span>
                <h3>AI Chatbot for SAP</h3>
                <p>
                  A conversational copilot for live SAP stock, pricing,
                  invoices, orders and approvals, mapped to SAP user
                  permissions.
                </p>
                <div className="tags">
                  <span>WhatsApp</span>
                  <span>Web</span>
                  <span>Teams</span>
                </div>
                <Link className="lp-link" href="/services/chatbot-development">
                  AI chatbot for SAP Business One
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </article>
            </div>
            */}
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
