/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

interface ActionItem {
  l: string;
  pri?: number;
  done?: string;
  info?: string;
  follow?: ScenarioItem;
}

interface ScenarioItem {
  icon?: string;
  chip?: string;
  q: string;
  src: string[];
  steps: string[];
  ans: () => string;
  acts?: ActionItem[];
}

const T_DONE = {
  transfer40:
    "Transfer request created in SAP Business One for 40 units from Chennai main WH to Store 27.",
  pr180:
    "Draft purchase request for 180 units of Item A-1024 created in SAP Business One for your review.",
  approve:
    "Approved. PR-0001 is updated in SAP Business One and the Chennai store has been notified.",
  reject:
    "Rejected. PR-0001 has been sent back to the Chennai store for changes.",
};

const hbars = (
  rows: [string, number, number?, number?][],
  max: number,
) =>
  `<div class="hb">${rows
    .map(
      (r) =>
        `<div class="r"><span>${r[0]}</span><span class="tr"><i class="fl${r[3] ? " low" : ""}" data-w="${Math.min(100, (r[1] / max) * 100).toFixed(1)}"></i>${r[2] != null ? `<i class="ro" style="left:${Math.min(100, (r[2] / max) * 100).toFixed(1)}%"></i>` : ""}</span><span class="v">${r[1]}</span></div>`,
    )
    .join("")}</div>`;

const BYSTORE: ScenarioItem = {
  q: "Break that forecast down by store.",
  src: ["sec", "sales", "inv"],
  steps: [
    "Reading store-level sales history from SAP HANA",
    "Splitting the 4-week forecast by each store’s share",
    "Comparing each store’s forecast with its stock on hand",
  ],
  ans: () => `<div class="ah"><b>4-week forecast by store · Item A-1024</b><span>Sample data</span></div>
   ${hbars([["Store 12", 120, 64], ["Store 27", 95, 18, 1], ["Store 33", 80, 51], ["Other stores", 60, 140]], 160)}
   <div class="legend"><span><i style="background:#3b8fd6"></i>Forecast, next 4 weeks</span><span><i style="background:#f59e0b"></i>Stock covers under 25%</span><span><i style="background:#fca5a5;width:3px"></i>Stock on hand</span></div>
   <p><b>Store 27 needs stock first:</b> 95 units forecast against 18 on hand.</p>`,
  acts: [
    {
      l: "Create transfer request",
      pri: 1,
      done: "Transfer request created in SAP Business One for 80 units from Chennai main WH to Store 27.",
    },
    { l: "Draft purchase request", done: T_DONE.pr180 },
  ],
};

const WHYPR: ScenarioItem = {
  q: "Why is this request higher than last month?",
  src: ["sec", "po", "sales"],
  steps: [
    "Comparing PR-0001 with last month’s requests from this store",
    "Checking the demand forecast for each requested item",
  ],
  ans: () => `<div class="ah"><b>PR-0001 · line items</b><span>Sample data</span></div>
   <table class="tbl"><tr><td>Item A-1024 · 180 units<span class="tag up">Demand +22%</span></td><td>₹1,26,000</td></tr><tr><td>Item B-2210 · 40 units</td><td>₹38,000</td></tr><tr><td>Item C-0875 · 25 units</td><td>₹22,000</td></tr></table>
   <p><b>Item A-1024 is 68% of the value.</b> Its demand is forecast to rise 22% over the next 4 weeks, and it is already below reorder level at 2 stores.</p>`,
  acts: [
    { l: "Approve", pri: 1, done: T_DONE.approve },
    { l: "Reject", info: T_DONE.reject },
  ],
};

const SCN: ScenarioItem[] = [
  {
    icon: "i-box",
    chip: "Live stock",
    q: "How much of Item A-1024 do we have across warehouses?",
    src: ["sec", "inv", "sales"],
    steps: [
      "Checking your SAP user permissions",
      "Reading warehouse stock for Item A-1024 in SAP B1",
      "Comparing each location with its reorder level",
      "Checking open sales orders that will use this stock",
    ],
    ans: () => `<div class="ah"><b>Stock by warehouse · Item A-1024</b><span>Sample data</span></div>
     ${hbars([["Chennai main WH", 420, 80], ["Store 12", 64, 40], ["Store 27", 18, 40, 1], ["Store 33", 51, 40]], 440)}
     <div class="legend"><span><i style="background:#3b8fd6"></i>On hand</span><span><i style="background:#f59e0b"></i>Below reorder level</span><span><i style="background:#fca5a5;width:3px"></i>Reorder level</span></div>
     <p><b>Store 27 is below its reorder level.</b> Chennai main warehouse can cover it with a transfer of 40 units.</p>`,
    acts: [
      { l: "Create transfer request", pri: 1, done: T_DONE.transfer40 },
      {
        l: "Open in SAP B1",
        info: "Opened Item A-1024 in SAP Business One: Inventory Status report, all warehouses.",
      },
    ],
  },
  {
    icon: "i-rupee",
    chip: "Overdue invoices",
    q: "Show overdue invoices and who owes the most.",
    src: ["sec", "ar", "cust"],
    steps: [
      "Checking your SAP user permissions",
      "Pulling open A/R invoices past their due date",
      "Grouping by age: 0–30, 31–60, 61–90, 90+ days",
      "Ranking customers by overdue amount",
    ],
    ans: () => `<div class="ah"><b>Overdue receivables by age</b><span>Sample data</span></div>
     <div class="vb">${[
       ["₹4.2L", 58],
       ["₹2.9L", 40],
       ["₹1.6L", 22],
       ["₹2.1L", 30, 1],
     ]
       .map(
         (c) =>
           `<div class="c"><b>${c[0]}</b><i class="${c[2] ? "hot" : ""}" data-h="${Number(c[1]) * 1.7}"></i></div>`,
       )
       .join("")}</div>
     <div class="vbl"><span>0–30 d</span><span>31–60 d</span><span>61–90 d</span><span>90+ d</span></div>
     <table class="tbl"><tr><td>Customer A · 3 invoices<span class="tag">90+ d</span></td><td>₹1.4L</td></tr><tr><td>Customer B · 2 invoices</td><td>₹0.9L</td></tr><tr><td>Customer C · 4 invoices</td><td>₹0.7L</td></tr></table>`,
    acts: [
      {
        l: "Send reminders on WhatsApp",
        pri: 1,
        done: "Payment reminders sent on WhatsApp to 3 customers with invoice PDFs attached.",
      },
      {
        l: "Share invoice PDFs",
        done: "PDFs of all 9 overdue invoices shared to your WhatsApp.",
      },
    ],
  },
  {
    icon: "i-trend",
    chip: "Forecast demand",
    q: "Forecast demand for Item A-1024 for the next 4 weeks.",
    src: ["sec", "sales", "inv"],
    steps: [
      "Reading 12 weeks of sales history from SAP HANA",
      "Finding the weekly pattern and trend",
      "Projecting the next 4 weeks with a likely range",
      "Comparing the forecast with stock on hand",
    ],
    ans: () => {
      const act = [52, 48, 55, 60, 58, 63, 61, 66, 70, 68, 74, 78];
      const fut = [82, 88, 95, 90];
      const lo = [75, 78, 82, 76];
      const hi = [89, 98, 108, 104];
      const W = 560;
      const H = 170;
      const X = (i: number) => 24 + (i * (W - 48)) / 15;
      const Y = (v: number) => H - 10 - ((v - 30) * (H - 30)) / 90;
      const pa = act
        .map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`)
        .join(" ");
      const pf = [[11, act[11]], ...fut.map((v, i) => [12 + i, v])]
        .map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`)
        .join(" ");
      const band =
        `M${X(11)} ${Y(act[11])} ` +
        hi.map((v, i) => `L${X(12 + i)} ${Y(v)}`).join(" ") +
        " " +
        lo
          .slice()
          .reverse()
          .map((v, i) => `L${X(15 - i)} ${Y(v)}`)
          .join(" ") +
        "Z";
      return `<div class="ah"><b>Weekly demand · Item A-1024</b><span>Sample data</span></div>
      <div class="fc"><svg viewBox="0 0 ${W} ${H + 20}"><g class="grid">${[40, 70, 100]
        .map((v) => `<line x1="24" x2="${W - 24}" y1="${Y(v)}" y2="${Y(v)}"/>`)
        .join("")}</g>
       <path class="band fadein" style="animation-delay:1s" d="${band}"/>
       <line class="now" x1="${X(11)}" x2="${X(11)}" y1="6" y2="${H - 4}"/>
       <path class="act draw" d="${pa}" style="--len:700"/><path class="fut fadein" style="animation-delay:1.2s" d="${pf}"/>
       <circle class="fadein" style="animation-delay:1.3s" cx="${X(14)}" cy="${Y(95)}" r="5" fill="#7fd6f7"/>
       <text x="${X(0)}" y="${H + 16}">12 weeks ago</text><text x="${X(11)}" y="${H + 16}" text-anchor="middle">Today</text><text x="${X(15)}" y="${H + 16}" text-anchor="end">+4 weeks</text></svg></div>
      <div class="legend"><span><i style="background:#3b8fd6"></i>Actual sales</span><span><i style="background:#7fd6f7"></i>Forecast</span><span><i style="background:rgba(127,214,247,.3)"></i>Likely range</span></div>
      <div class="kpis"><div><b>355</b><span>Units forecast, 4 weeks</span></div><div><b>+22%</b><span>vs last 4 weeks</span></div><div><b>2.5 wks</b><span>Stock cover today</span></div></div>
      <p><b>Demand peaks in week 3.</b> Current stock runs out before then, so a purchase request now avoids a stockout.</p>`;
    },
    acts: [
      { l: "Draft purchase request", pri: 1, done: T_DONE.pr180 },
      { l: "See by store", follow: BYSTORE },
    ],
  },
  {
    icon: "i-stamp",
    chip: "Approve a request",
    q: "Any approvals waiting for me?",
    src: ["sec", "po", "inv"],
    steps: [
      "Checking your SAP user permissions",
      "Reading your approval queue in SAP B1",
      "Checking the request against this month’s budget",
      "Checking current stock of the requested items",
    ],
    ans: () => `<div class="ah"><b>Purchase request PR-0001 · Chennai store</b><span>Sample data</span></div>
     <div class="apv"><div class="row"><span>Items</span><b>3 lines · Item A-1024 and 2 others</b></div><div class="row"><span>Value</span><b>₹1,86,000</b></div>
     <div><div class="row"><span>Monthly purchase budget used after approval</span><b>72%</b></div><div class="budget"><i data-w="72"></i></div></div></div>
     <p><b>Within budget.</b> Item A-1024 is below reorder level at 2 stores, so this request is needed.</p>`,
    acts: [
      { l: "Approve", pri: 1, done: T_DONE.approve },
      { l: "Reject", info: T_DONE.reject },
      { l: "Ask a question", follow: WHYPR },
    ],
  },
];

const STORIES = [
  {
    c: "#1e40af",
    logo: "Naiduhall.png",
    name: "Naidu Hall Family Store",
    role: "Legacy apparel retailer & manufacturer · 20 branches, 2 factories, 1 warehouse",
    kpi: "86-year legacy",
    q: "Implementing SAP Business One HANA with Techative has been a game-changer. Inventory visibility, financial processes, and decision-making across our stores, warehouse, and back-office have improved significantly.",
  },
  {
    c: "#0284c7",
    logo: "Pai.png",
    name: "Pai International",
    role: "Retail electronics giant in Karnataka · 200+ stores",
    kpi: "200+ stores live",
    q: "Working with Techative across 200+ stores has been extremely smooth. Their industry knowledge and third-party API integrations helped us continuously improve our business processes.",
  },
  {
    c: "#b91c1c",
    logo: "Sathya.png",
    name: "Sathya Agencies",
    role: "Electronics retailer · 100+ stores",
    kpi: "100+ stores",
    q: "Verified multi-store retail & SAP Business One partner running billing, inventory, and finance seamlessly with Techative across outlets.",
  },
  {
    c: "#1d4ed8",
    logo: "digi1-logo.png",
    name: "Digi1 Electronics",
    role: "Leading electronics retailer in Maharashtra & Gujarat",
    kpi: "Zero pilferage",
    q: "We are extremely pleased with the way Techative has implemented SAP in our organization. The real-time reports and seamless third-party integrations have made the solution extremely useful. Our profitability has increased, and our pilferage is now zero.",
  },
  {
    c: "#0369a1",
    logo: "Nandilath.png",
    name: "Nandilath G-Mart",
    role: "Leading retail electronics giant in Kerala",
    kpi: "Multi-store sync",
    q: "Techative stood out because of their strong command over SAP Business One and multi-store retail environments. Post go-live, their support has been prompt and data flow across outlets, warehouse, and head office is completely reliable.",
  },
];

const SOURCES = [
  { s: "sec", icon: "i-shield", label: "User permissions" },
  { s: "inv", icon: "i-box", label: "Inventory & warehouses" },
  { s: "sales", icon: "i-trend", label: "Sales history (HANA)" },
  { s: "ar", icon: "i-rupee", label: "Invoices & receivables" },
  { s: "cust", icon: "i-users", label: "Customers & dealers" },
  { s: "po", icon: "i-cart", label: "Purchasing & approvals" },
];

export default function PublishAiAndStories() {
  const aiSecRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const routesSvgRef = useRef<SVGSVGElement>(null);
  const srcRefs = useRef<(HTMLDivElement | null)[]>([]);
  const logRef = useRef<HTMLDivElement>(null);
  const runTokRef = useRef(0);

  const [activeScn, setActiveScn] = useState(0);
  const [srcMode, setSrcMode] = useState<"on" | "done">("on");
  const [activeSrcKeys, setActiveSrcKeys] = useState<string[]>([]);

  // Compute SVG bezier curve paths connecting .src items to .chat
  const routeLayout = useCallback(() => {
    const grid = gridRef.current;
    const chat = chatRef.current;
    const svg = routesSvgRef.current;
    if (!grid || !chat || !svg) return;
    const r = grid.getBoundingClientRect();
    const cRect = chat.getBoundingClientRect();
    if (!r.width || !r.height) return;
    svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
    const gEls = Array.from(svg.querySelectorAll("g"));
    srcRefs.current.forEach((s, i) => {
      const g = gEls[i];
      if (!s || !g) return;
      const b = s.getBoundingClientRect();
      const x = b.right - r.left;
      const y = b.top - r.top + b.height / 2;
      const end = cRect.left - r.left;
      const mid = (end + x) / 2;
      const d = `M${x},${y} C${mid},${y} ${mid},64 ${end},64`;
      Array.from(g.children).forEach((path) => path.setAttribute("d", d));
    });
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const ro = new ResizeObserver(routeLayout);
    ro.observe(grid);
    const routeRaf = requestAnimationFrame(routeLayout);
    return () => {
      cancelAnimationFrame(routeRaf);
      ro.disconnect();
    };
  }, [routeLayout]);

  const turn = useCallback(async (scn: ScenarioItem, tok: number) => {
    const log = logRef.current;
    if (!log) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sleep = (ms: number) =>
      new Promise((r) => setTimeout(r, reduce ? 0 : ms));
    const toBottom = () =>
      log.scrollTo({
        top: log.scrollHeight,
        behavior: reduce ? "auto" : "smooth",
      });

    const add = (cls: string, html: string) => {
      const m = document.createElement("div");
      m.className = "m " + cls;
      m.innerHTML = html;
      log.appendChild(m);
      toBottom();
      return m;
    };

    add("u", scn.q);
    await sleep(450);
    if (tok !== runTokRef.current) return;

    const b = add(
      "b",
      `<div class="think"><div class="th"><span class="spin"></span><span>Reasoning</span></div><ol>${scn.steps.map((x) => `<li>${x}</li>`).join("")}</ol></div>`,
    );
    setActiveSrcKeys(scn.src);
    setSrcMode("on");

    const lis = Array.from(b.querySelectorAll("li"));
    for (const li of lis) {
      li.classList.add("on");
      await sleep(620);
      if (tok !== runTokRef.current) return;
      li.classList.replace("on", "ok");
    }

    b.querySelector(".think")?.classList.add("done");
    const thSpan = b.querySelector(".th span:last-child");
    if (thSpan) thSpan.textContent = `Reasoned over ${scn.src.length} SAP sources`;
    setActiveSrcKeys(scn.src);
    setSrcMode("done");

    const a = document.createElement("div");
    a.className = "ans";
    a.innerHTML = scn.ans();
    b.appendChild(a);

    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        a.querySelectorAll<HTMLElement>("[data-w]").forEach(
          (x) => (x.style.width = `${x.dataset.w}%`),
        );
        a.querySelectorAll<HTMLElement>("[data-h]").forEach(
          (x) => (x.style.height = `${x.dataset.h}px`),
        );
      }),
    );

    if (scn.acts) {
      const w = document.createElement("div");
      w.className = "acts";
      scn.acts.forEach((act) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = act.l;
        if (act.pri) btn.className = "pri";
        btn.addEventListener("click", () => {
          if (act.follow) {
            Array.from(w.querySelectorAll("button")).forEach(
              (y) => (y.disabled = true),
            );
            btn.classList.add("chosen");
            turn(act.follow, runTokRef.current);
          } else {
            const msg = act.done || act.info || "";
            const info = !act.done;
            w.outerHTML = `<div class="okmsg${info ? " info" : ""}"><svg><use href="#${info ? "i-arrow" : "i-check"}"/></svg><span>${msg}</span></div>`;
          }
          setTimeout(toBottom, 60);
        });
        w.appendChild(btn);
      });
      a.appendChild(w);
    }
    setTimeout(toBottom, 120);
  }, []);

  const runScn = useCallback(
    (i: number) => {
      const tok = ++runTokRef.current;
      setActiveScn(i);
      if (logRef.current) logRef.current.innerHTML = "";
      setActiveSrcKeys([]);
      setSrcMode("on");
      turn(SCN[i], tok);
    },
    [turn],
  );

  // Trigger initial scenario when log scrolls into view
  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    const io = new IntersectionObserver(
      ([e], o) => {
        if (e.isIntersecting) {
          o.disconnect();
          if (!runTokRef.current) runScn(0);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(log);
    return () => io.disconnect();
  }, [runScn]);

  // Grid --source-flow scroll progress + cornerObserver (.in-view)
  useEffect(() => {
    const aiSec = aiSecRef.current;
    const grid = gridRef.current;
    if (!aiSec || !grid) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;

    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      const p = motion.matches
        ? Math.max(
            0,
            Math.min(
              1,
              (vh * 0.98 - grid.getBoundingClientRect().top) / (vh * (0.98 - 0.4)),
            ),
          )
        : 1;
      grid.style.setProperty("--source-flow", p.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const io = new IntersectionObserver(([e]) =>
      aiSec.classList.toggle("in-view", e.isIntersecting),
    );
    io.observe(aiSec);
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  const activeSourceNames = SOURCES.filter((src) =>
    activeSrcKeys.includes(src.s),
  ).map((src) => src.label);

  // ================= SECTION 6: CLIENT TESTIMONIALS (VOICE RAIL) =================
  const storiesRef = useRef<HTMLElement>(null);
  const storiesWrapRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const accRef = useRef<HTMLDivElement>(null);
  const [storyIdx, setStoryIdx] = useState(0);
  const storyIdxRef = useRef(0);

  const selectStory = useCallback((i: number, syncScroll = false) => {
    const clamped = ((i % STORIES.length) + STORIES.length) % STORIES.length;
    storyIdxRef.current = clamped;
    setStoryIdx(clamped);
    const stories = storiesRef.current;
    const wrap = storiesWrapRef.current;
    if (syncScroll && stories && wrap && stories.classList.contains("hold")) {
      const r = stories.getBoundingClientRect();
      window.scrollTo({
        top: window.scrollY + r.top - 76 + (clamped * (r.height - wrap.offsetHeight)) / 4,
        behavior: "instant",
      });
    }
  }, []);

  // Keep inert & --story CSS variable synced
  useEffect(() => {
    if (railRef.current) {
      railRef.current.style.setProperty("--story", String(storyIdx));
    }
    if (accRef.current) {
      Array.from(accRef.current.children).forEach((el, i) => {
        (el as unknown as { inert: boolean }).inert = i !== storyIdx;
      });
    }
  }, [storyIdx]);

  // Listen for custom header mega-client selection event + URL hash query
  useEffect(() => {
    const onCustom = (e: Event) => {
      const idx = Number((e as CustomEvent).detail);
      if (!Number.isNaN(idx)) selectStory(idx, false);
    };
    window.addEventListener("techative:select-story", onCustom);
    return () => window.removeEventListener("techative:select-story", onCustom);
  }, [selectStory]);

  // Scroll hold + sticky sync for #stories (from tail.js)
  useEffect(() => {
    const stories = storiesRef.current;
    const wrap = storiesWrapRef.current;
    if (!stories || !wrap) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;

    const paint = () => {
      frame = 0;
      if (!stories.classList.contains("hold")) return;
      const sr = stories.getBoundingClientRect();
      const denom = Math.max(1, sr.height - wrap.offsetHeight);
      const p = Math.max(0, Math.min(1, (76 - sr.top) / denom));
      const n = Math.round(4 * p);
      if (n !== storyIdxRef.current) {
        storyIdxRef.current = n;
        setStoryIdx(n);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const setup = () => {
      stories.classList.toggle("hold", motion.matches && window.innerHeight > 710);
      if (wrap.scrollHeight > window.innerHeight - 74) {
        stories.classList.remove("hold");
      }
      schedule();
    };

    const rafSetup = requestAnimationFrame(setup);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", setup);
    motion.addEventListener("change", setup);
    document.fonts?.ready.then(setup);

    return () => {
      cancelAnimationFrame(rafSetup);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", setup);
      motion.removeEventListener("change", setup);
    };
  }, []);

  return (
    <>
      {/* 5. NEXATIV AI INTERACTIVE DEMO */}
      <section
        ref={aiSecRef}
        className="bot dark pad"
        id="ai-demo"
        aria-labelledby="bot-h"
      >
        <div className="wrap">
          <div className="center">
            <span className="eyebrow rv">Nexativ AI · interactive demo</span>
            <h2 id="bot-h" className="split">
              Ask a question about your business
            </h2>
            <p style={{ color: "#a8c1d8", marginTop: "12px" }}>
              Interactive preview with sample data
            </p>
            <p className="lead rv">
              Choose a sample question to see which SAP records Nexativ AI checks
              before it replies.
            </p>
          </div>

          <div className="bot-grid rv" ref={gridRef}>
            <aside className="srcs" aria-label="SAP data Nexativ AI reads">
              <h3>Connected SAP data</h3>
              {SOURCES.map((item, idx) => {
                const isActive = activeSrcKeys.includes(item.s);
                const cls =
                  "src" +
                  (isActive ? (srcMode === "done" ? " done" : " on") : "");
                return (
                  <div
                    key={item.s}
                    ref={(el) => {
                      srcRefs.current[idx] = el;
                    }}
                    className={cls}
                    data-s={item.s}
                  >
                    <span className="si">
                      <svg>
                        <use href={`#${item.icon}`} />
                      </svg>
                    </span>
                    {item.label}
                    <span className="st" />
                  </div>
                );
              })}
              <div className="chan">
                Same Nexativ AI on
                <div>
                  <span>WhatsApp</span>
                  <span>Web</span>
                  <span>Teams</span>
                </div>
              </div>
            </aside>

            <div className="chat" ref={chatRef}>
              <div className="chat-hd">
                <span className="ico">
                  <svg>
                    <use href="#i-chat" />
                  </svg>
                </span>
                <div>
                  <b>Nexativ AI</b>
                  <small>Connected to SAP Business One</small>
                </div>
                <span className="lbl">Illustrative · sample data</span>
              </div>

              <div
                className="prompts"
                role="group"
                aria-label="Try a question"
                id="prompts"
              >
                {SCN.map((s, i) => (
                  <button
                    key={s.chip}
                    type="button"
                    aria-pressed={activeScn === i}
                    onClick={() => runScn(i)}
                  >
                    <svg>
                      <use href={`#${s.icon}`} />
                    </svg>
                    {s.chip}
                  </button>
                ))}
              </div>

              <div
                className={`route-summary${srcMode === "done" ? " ready" : ""}`}
              >
                {activeSourceNames.join("  ·  ")}
              </div>

              <div className="log" id="log" ref={logRef} aria-live="polite" />

              <div className="chat-ft">
                Ask about stock, invoices, forecasts, approvals…
                <span>
                  <svg>
                    <use href="#i-send" />
                  </svg>
                </span>
              </div>
            </div>

            <svg
              ref={routesSvgRef}
              className="routes"
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              {SOURCES.map((item) => {
                const isActive = activeSrcKeys.includes(item.s);
                const gCls =
                  (isActive ? "moving" : "") +
                  (isActive && srcMode === "done" ? " answered" : "");
                return (
                  <g key={item.s} className={gCls || undefined}>
                    <path pathLength={1} />
                    <path />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </section>

      {/* 6. CLIENT TESTIMONIALS */}
      <section
        ref={storiesRef}
        className="stories pad"
        id="stories"
        aria-labelledby="stories-h"
      >
        <div className="wrap" ref={storiesWrapRef}>
          <span className="eyebrow rv">Client testimonials</span>
          <h2 id="stories-h" className="split">
            What our clients say
          </h2>

          <div className="voice-rail" ref={railRef}>
            {STORIES.map((s, i) => (
              <button
                key={s.name}
                type="button"
                className="voice-key"
                aria-pressed={storyIdx === i}
                aria-controls={`voice-${i}`}
                aria-label={`Show the ${s.name} story`}
                onClick={() => selectStory(i, true)}
              >
                <span className="lg">
                  <img
                    loading="lazy"
                    src={`/assets/clients/trim/${s.logo}`}
                    alt=""
                  />
                </span>
              </button>
            ))}
          </div>

          <div className="voices" id="acc" ref={accRef}>
            {STORIES.map((s, i) => (
              <article
                key={s.name}
                id={`voice-${i}`}
                className={`voice${storyIdx === i ? " now" : ""}`}
                style={{ ["--c" as string]: s.c }}
              >
                <div className="voice-body">
                  <div className="top">
                    <span className="voice-num">0{i + 1} / 05</span>
                    <span className="kpi">{s.kpi}</span>
                  </div>
                  <q>{s.q}</q>
                  <div className="who">
                    <span>
                      <b>{s.name}</b>
                      <span>{s.role}</span>
                    </span>
                    <span className="ver">
                      <svg>
                        <use href="#i-shield" />
                      </svg>
                      Verified SAP B1 client
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="flowlinks">
            <Link
              className="link"
              style={{ color: "#2463b7" }}
              href="/insights/case-studies"
            >
              Explore all case studies →
            </Link>
            <Link style={{ color: "#2463b7" }} href="/clients">
              Meet our clients →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
