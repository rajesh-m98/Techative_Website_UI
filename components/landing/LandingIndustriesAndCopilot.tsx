"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { INDUSTRY_SUITES } from "./LandingData";
// import IndustryCoreOrbit from "./IndustryCoreOrbit";

type SourceKey = "sec" | "inv" | "sales" | "ar" | "cust" | "po";
type ScenarioAction = {
  label: string;
  primary?: boolean;
  doneMessage?: string;
  infoMessage?: string;
  followUpKey?: "byStore" | "whyPr";
};

type ScenarioDef = {
  key: string;
  icon: string;
  chip: string;
  question: string;
  sources: SourceKey[];
  steps: string[];
  type: "stock" | "overdue" | "forecast" | "approval" | "byStore" | "whyPr";
  actions: ScenarioAction[];
};

const COPILOT_SCENARIOS: ScenarioDef[] = [
  {
    key: "stock",
    icon: "i-box",
    chip: "Live stock",
    question: "How much of Item A-1024 do we have across warehouses?",
    sources: ["sec", "inv", "sales"],
    steps: [
      "Checking your SAP user permissions",
      "Reading warehouse stock for Item A-1024 in SAP B1",
      "Comparing each location with its reorder level",
      "Checking open sales orders that will use this stock",
    ],
    type: "stock",
    actions: [
      {
        label: "Create transfer request",
        primary: true,
        doneMessage:
          "Transfer request created in SAP Business One for 40 units from Chennai main WH to Store 27.",
      },
      {
        label: "Open in SAP B1",
        infoMessage:
          "Opened Item A-1024 in SAP Business One: Inventory Status report, all warehouses.",
      },
    ],
  },
  {
    key: "overdue",
    icon: "i-rupee",
    chip: "Overdue invoices",
    question: "Show overdue invoices and who owes the most.",
    sources: ["sec", "ar", "cust"],
    steps: [
      "Checking your SAP user permissions",
      "Pulling open A/R invoices past their due date",
      "Grouping by age: 0–30, 31–60, 61–90, 90+ days",
      "Ranking customers by overdue amount",
    ],
    type: "overdue",
    actions: [
      {
        label: "Send reminders on WhatsApp",
        primary: true,
        doneMessage:
          "Payment reminders sent on WhatsApp to 3 customers with invoice PDFs attached.",
      },
      {
        label: "Share invoice PDFs",
        doneMessage: "PDFs of all 9 overdue invoices shared to your WhatsApp.",
      },
    ],
  },
  {
    key: "forecast",
    icon: "i-trend",
    chip: "Forecast demand",
    question: "Forecast demand for Item A-1024 for the next 4 weeks.",
    sources: ["sec", "sales", "inv"],
    steps: [
      "Reading 12 weeks of sales history from SAP HANA",
      "Finding the weekly pattern and trend",
      "Projecting the next 4 weeks with a likely range",
      "Comparing the forecast with stock on hand",
    ],
    type: "forecast",
    actions: [
      {
        label: "Draft purchase request",
        primary: true,
        doneMessage:
          "Draft purchase request for 180 units of Item A-1024 created in SAP Business One for your review.",
      },
      {
        label: "See by store",
        followUpKey: "byStore",
      },
    ],
  },
  {
    key: "approval",
    icon: "i-stamp",
    chip: "Approve a request",
    question: "Any approvals waiting for me?",
    sources: ["sec", "po", "inv"],
    steps: [
      "Checking your SAP user permissions",
      "Reading your approval queue in SAP B1",
      "Checking the request against this month’s budget",
      "Checking current stock of the requested items",
    ],
    type: "approval",
    actions: [
      {
        label: "Approve",
        primary: true,
        doneMessage:
          "Approved. PR-0001 is updated in SAP Business One and the Chennai store has been notified.",
      },
      {
        label: "Reject",
        infoMessage:
          "Rejected. PR-0001 has been sent back to the Chennai store for changes.",
      },
      {
        label: "Ask a question",
        followUpKey: "whyPr",
      },
    ],
  },
];

const FOLLOWUP_SCENARIOS: Record<"byStore" | "whyPr", ScenarioDef> = {
  byStore: {
    key: "byStore",
    icon: "i-trend",
    chip: "See by store",
    question: "Break that forecast down by store.",
    sources: ["sec", "sales", "inv"],
    steps: [
      "Reading store-level sales history from SAP HANA",
      "Splitting the 4-week forecast by each store’s share",
      "Comparing each store’s forecast with its stock on hand",
    ],
    type: "byStore",
    actions: [
      {
        label: "Create transfer request",
        primary: true,
        doneMessage:
          "Transfer request created in SAP Business One for 80 units from Chennai main WH to Store 27.",
      },
      {
        label: "Draft purchase request",
        doneMessage:
          "Draft purchase request for 180 units of Item A-1024 created in SAP Business One for your review.",
      },
    ],
  },
  whyPr: {
    key: "whyPr",
    icon: "i-stamp",
    chip: "Ask a question",
    question: "Why is this request higher than last month?",
    sources: ["sec", "po", "sales"],
    steps: [
      "Comparing PR-0001 with last month’s requests from this store",
      "Checking the demand forecast for each requested item",
    ],
    type: "whyPr",
    actions: [
      {
        label: "Approve",
        primary: true,
        doneMessage:
          "Approved. PR-0001 is updated in SAP Business One and the Chennai store has been notified.",
      },
      {
        label: "Reject",
        infoMessage:
          "Rejected. PR-0001 has been sent back to the Chennai store for changes.",
      },
    ],
  },
};

type ChatTurnState = {
  uid: string;
  scenario: ScenarioDef;
  completedSteps: number;
  activeStep: number;
  showAnswer: boolean;
  actionResult: { text: string; isInfo: boolean } | null;
  chosenFollowUp: boolean;
};

function HorizontalBars({
  rows,
  max,
  animate,
}: {
  rows: [string, number, number | null, boolean?][];
  max: number;
  animate: boolean;
}) {
  return (
    <div className="lp-hb">
      {rows.map(([label, val, threshold, low]) => {
        const wPct = Math.min(100, (val / max) * 100).toFixed(1);
        const rPct =
          threshold != null
            ? Math.min(100, (threshold / max) * 100).toFixed(1)
            : null;
        return (
          <div key={label} className="r">
            <span>{label}</span>
            <span className="tr">
              <i
                className={`fl${low ? " low" : ""}`}
                style={{ width: animate ? `${wPct}%` : "0%" }}
              />
              {rPct && <i className="ro" style={{ left: `${rPct}%` }} />}
            </span>
            <span className="v">{val}</span>
          </div>
        );
      })}
    </div>
  );
}

function ForecastChart() {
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
    .map(
      (p, i) =>
        `${i ? "L" : "M"}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`,
    )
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

  return (
    <div className="lp-fc">
      <svg viewBox={`0 0 ${W} ${H + 20}`}>
        <g className="grid">
          {[40, 70, 100].map((v) => (
            <line
              key={v}
              x1="24"
              x2={W - 24}
              y1={Y(v)}
              y2={Y(v)}
            />
          ))}
        </g>
        <path className="band" d={band} />
        <line
          className="now"
          x1={X(11)}
          x2={X(11)}
          y1="6"
          y2={H - 4}
        />
        <path className="act" d={pa} />
        <path className="fut" d={pf} />
        <circle cx={X(14)} cy={Y(95)} r="5" fill="#67e8f9" />
        <text x={X(0)} y={H + 16}>
          12 weeks ago
        </text>
        <text x={X(11)} y={H + 16} textAnchor="middle">
          Today
        </text>
        <text x={X(15)} y={H + 16} textAnchor="end">
          +4 weeks
        </text>
      </svg>
    </div>
  );
}

function ScenarioAnswerContent({ type }: { type: ScenarioDef["type"] }) {
  const [anim, setAnim] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnim(true));
    return () => cancelAnimationFrame(id);
  }, []);

  if (type === "stock") {
    return (
      <>
        <div className="ah">
          <b>Stock by warehouse · Item A-1024</b>
          <span>Sample data</span>
        </div>
        <HorizontalBars
          rows={[
            ["Chennai main WH", 420, 80],
            ["Store 12", 64, 40],
            ["Store 27", 18, 40, true],
            ["Store 33", 51, 40],
          ]}
          max={440}
          animate={anim}
        />
        <div className="lp-legend">
          <span>
            <i className="lp-sw-blue" />
            On hand
          </span>
          <span>
            <i className="lp-sw-amber" />
            Below reorder level
          </span>
          <span>
            <i className="lp-sw-ro" />
            Reorder level
          </span>
        </div>
        <p>
          <b>Store 27 is below its reorder level.</b> Chennai main warehouse can
          cover it with a transfer of 40 units.
        </p>
      </>
    );
  }

  if (type === "overdue") {
    const cols: [string, number, boolean?][] = [
      ["₹4.2L", 58],
      ["₹2.9L", 40],
      ["₹1.6L", 22],
      ["₹2.1L", 30, true],
    ];
    return (
      <>
        <div className="ah">
          <b>Overdue receivables by age</b>
          <span>Sample data</span>
        </div>
        <div className="lp-vb">
          {cols.map(([lbl, h, hot], i) => (
            <div key={i} className="c">
              <b>{lbl}</b>
              <i
                className={hot ? "hot" : ""}
                style={{ height: anim ? `${h * 1.6}px` : "0px" }}
              />
            </div>
          ))}
        </div>
        <div className="lp-vbl">
          <span>0–30 d</span>
          <span>31–60 d</span>
          <span>61–90 d</span>
          <span>90+ d</span>
        </div>
        <table className="lp-tbl">
          <tbody>
            <tr>
              <td>
                Customer A · 3 invoices<span className="tag">90+ d</span>
              </td>
              <td>₹1.4L</td>
            </tr>
            <tr>
              <td>Customer B · 2 invoices</td>
              <td>₹0.9L</td>
            </tr>
            <tr>
              <td>Customer C · 4 invoices</td>
              <td>₹0.7L</td>
            </tr>
          </tbody>
        </table>
      </>
    );
  }

  if (type === "forecast") {
    return (
      <>
        <div className="ah">
          <b>Weekly demand · Item A-1024</b>
          <span>Sample data</span>
        </div>
        <ForecastChart />
        <div className="lp-legend">
          <span>
            <i className="lp-sw-blue" />
            Actual sales
          </span>
          <span>
            <i className="lp-sw-cyan" />
            Forecast
          </span>
          <span>
            <i className="lp-sw-range" />
            Likely range
          </span>
        </div>
        <div className="lp-kpis">
          <div>
            <b>355</b>
            <span>Units forecast, 4 weeks</span>
          </div>
          <div>
            <b>+22%</b>
            <span>vs last 4 weeks</span>
          </div>
          <div>
            <b>2.5 wks</b>
            <span>Stock cover today</span>
          </div>
        </div>
        <p>
          <b>Demand peaks in week 3.</b> Current stock runs out before then, so
          a purchase request now avoids a stockout.
        </p>
      </>
    );
  }

  if (type === "byStore") {
    return (
      <>
        <div className="ah">
          <b>4-week forecast by store · Item A-1024</b>
          <span>Sample data</span>
        </div>
        <HorizontalBars
          rows={[
            ["Store 12", 120, 64],
            ["Store 27", 95, 18, true],
            ["Store 33", 80, 51],
            ["Other stores", 60, 140],
          ]}
          max={160}
          animate={anim}
        />
        <div className="lp-legend">
          <span>
            <i className="lp-sw-blue" />
            Forecast, next 4 weeks
          </span>
          <span>
            <i className="lp-sw-amber" />
            Stock covers under 25%
          </span>
          <span>
            <i className="lp-sw-ro" />
            Stock on hand
          </span>
        </div>
        <p>
          <b>Store 27 needs stock first:</b> 95 units forecast against 18 on
          hand.
        </p>
      </>
    );
  }

  if (type === "whyPr") {
    return (
      <>
        <div className="ah">
          <b>PR-0001 · line items</b>
          <span>Sample data</span>
        </div>
        <table className="lp-tbl">
          <tbody>
            <tr>
              <td>
                Item A-1024 · 180 units
                <span className="tag up">Demand +22%</span>
              </td>
              <td>₹1,26,000</td>
            </tr>
            <tr>
              <td>Item B-2210 · 40 units</td>
              <td>₹38,000</td>
            </tr>
            <tr>
              <td>Item C-0875 · 25 units</td>
              <td>₹22,000</td>
            </tr>
          </tbody>
        </table>
        <p>
          <b>Item A-1024 is 68% of the value.</b> Its demand is forecast to rise
          22% over the next 4 weeks, and it is already below reorder level at 2
          stores.
        </p>
      </>
    );
  }

  return (
    <>
      <div className="ah">
        <b>Purchase request PR-0001 · Chennai store</b>
        <span>Sample data</span>
      </div>
      <div className="lp-apv">
        <div className="row">
          <span>Items</span>
          <b>3 lines · Item A-1024 and 2 others</b>
        </div>
        <div className="row">
          <span>Value</span>
          <b>₹1,86,000</b>
        </div>
        <div>
          <div className="row">
            <span>Monthly purchase budget used after approval</span>
            <b>72%</b>
          </div>
          <div className="lp-budget">
            <i style={{ width: anim ? "72%" : "0%" }} />
          </div>
        </div>
      </div>
      <p>
        <b>Within budget.</b> Item A-1024 is below reorder level at 2 stores, so
        this request is needed.
      </p>
    </>
  );
}

export default function LandingIndustriesAndCopilot() {
  const [indIdx, setIndIdx] = useState(0);
  const [indAuto, setIndAuto] = useState(true);
  const [indInView, setIndInView] = useState(false);
  // const [scrollProgress, setScrollProgress] = useState(0);
  const indPinRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  const [activePromptIdx, setActivePromptIdx] = useState(0);
  const [turns, setTurns] = useState<ChatTurnState[]>(() => [
    {
      uid: "initial-stock",
      scenario: COPILOT_SCENARIOS[0],
      completedSteps: COPILOT_SCENARIOS[0].steps.length,
      activeStep: -1,
      showAnswer: true,
      actionResult: null,
      chosenFollowUp: false,
    },
  ]);
  const [sourceState, setSourceState] = useState<{
    list: SourceKey[];
    status: "on" | "done";
  }>({ list: COPILOT_SCENARIOS[0].sources, status: "done" });
  const logRef = useRef<HTMLDivElement>(null);
  const botRef = useRef<HTMLElement>(null);
  const runTokenRef = useRef(0);

  // Scroll-pinned industry progression + background hand rotation synced to scroll
  useEffect(() => {
    const pinEl = indPinRef.current;
    if (!pinEl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = pinEl.getBoundingClientRect();
      const isDesktop = window.innerWidth > 1020 && !reduce;

      if (isDesktop) {
        const denom = rect.height - window.innerHeight;
        const p =
          denom > 0 ? Math.max(0, Math.min(1, -rect.top / denom)) : 0;
        // setScrollProgress(p);

        if (rect.top <= 40 && rect.bottom >= window.innerHeight * 0.4) {
          const nextIdx = Math.min(
            INDUSTRY_SUITES.length - 1,
            Math.floor(p * INDUSTRY_SUITES.length),
          );
          setIndIdx((prev) => (prev === nextIdx ? prev : nextIdx));
          setIndAuto(false);
        }
      } /* else {
        const total = rect.height + window.innerHeight;
        const p =
          total > 0
            ? Math.max(0, Math.min(1, (window.innerHeight - rect.top) / total))
            : 0;
        setScrollProgress(p);
      } */
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Mobile/fallback auto-cycle when not actively scrolled via desktop pin
  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIndInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.innerWidth > 1020;
    if (!indInView || !indAuto || reduce || isDesktop) return;
    const id = setTimeout(() => {
      setIndIdx((prev) => (prev + 1) % INDUSTRY_SUITES.length);
    }, 9000);
    return () => clearTimeout(id);
  }, [indIdx, indAuto, indInView]);

  const handleSelectIndustry = (i: number) => {
    setIndAuto(false);
    setIndIdx(i);
    if (window.innerWidth > 1020 && indPinRef.current) {
      const rect = indPinRef.current.getBoundingClientRect();
      const pinTop = window.scrollY + rect.top;
      const travel = indPinRef.current.offsetHeight - window.innerHeight;
      if (travel > 0) {
        window.scrollTo({
          top: pinTop + ((i + 0.32) / INDUSTRY_SUITES.length) * travel,
          behavior: "smooth",
        });
      }
    }
  };

  const scrollChatBottom = () => {
    if (!logRef.current) return;
    logRef.current.scrollTo({
      top: logRef.current.scrollHeight,
      behavior: "smooth",
    });
  };

  const playTurn = (scenario: ScenarioDef, resetLog: boolean) => {
    const tok = ++runTokenRef.current;
    const uid = `${scenario.key}-${Date.now()}-${Math.random()}`;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const newTurn: ChatTurnState = {
      uid,
      scenario,
      completedSteps: reduce ? scenario.steps.length : 0,
      activeStep: reduce ? -1 : 0,
      showAnswer: reduce,
      actionResult: null,
      chosenFollowUp: false,
    };

    setTurns((prev) => (resetLog ? [newTurn] : [...prev, newTurn]));
    setSourceState({
      list: scenario.sources,
      status: reduce ? "done" : "on",
    });

    if (reduce) {
      setTimeout(scrollChatBottom, 50);
      return;
    }

    const stepDelay = 520;
    scenario.steps.forEach((_, sIdx) => {
      setTimeout(() => {
        if (runTokenRef.current !== tok) return;
        setTurns((prev) =>
          prev.map((t) =>
            t.uid === uid
              ? { ...t, activeStep: sIdx, completedSteps: sIdx }
              : t,
          ),
        );
        scrollChatBottom();
      }, 320 + sIdx * stepDelay);
    });

    const finishDelay = 320 + scenario.steps.length * stepDelay + 120;
    setTimeout(() => {
      if (runTokenRef.current !== tok) return;
      setSourceState({ list: scenario.sources, status: "done" });
      setTurns((prev) =>
        prev.map((t) =>
          t.uid === uid
            ? {
              ...t,
              activeStep: -1,
              completedSteps: scenario.steps.length,
              showAnswer: true,
            }
            : t,
        ),
      );
      setTimeout(scrollChatBottom, 80);
    }, finishDelay);
  };

  // Start animated first copilot reasoning trace on desktop when scrolled into view
  useEffect(() => {
    const el = botRef.current;
    if (!el) return;
    if (window.matchMedia("(max-width: 767px)").matches) return;
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          io.disconnect();
          playTurn(COPILOT_SCENARIOS[0], true);
        }
      },
      { threshold: 0.28 },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentInd = INDUSTRY_SUITES[indIdx];

  return (
    <>
      {/* 6. INDUSTRIES (SCROLL-PINNED ATMOSPHERIC COBALT SHOWCASE) */}
      <section
        className="lp-ind-sec lp-dark"
        id="industries"
        aria-labelledby="ind-h"
      >
        <div ref={indPinRef} className="lp-ind-pin">
          <div className="lp-ind-sticky">
            {/* Commented out rotating hand with orb animation per request
            <IndustryCoreOrbit scrollProgress={scrollProgress} />
            */}

            <div className="lp-wrap lp-ind-wrap">
              <div className="lp-ind-top">
                <div>
                  <span className="lp-eyebrow lp-rv">Industries</span>
                  <h2 id="ind-h" className="lp-split">
                    Built around how your industry works
                  </h2>
                </div>

              </div>

              <div className="lp-ind">
                <div className="lp-ind-side">
                  <div
                    ref={tabsRef}
                    className="lp-tabs lp-rv"
                    role="tablist"
                    aria-label="Industries"
                  >
                    {INDUSTRY_SUITES.map((d, i) => {
                      const selected = i === indIdx;
                      return (
                        <button
                          key={d.k}
                          type="button"
                          className="lp-tab"
                          role="tab"
                          aria-selected={selected}
                          tabIndex={selected ? 0 : -1}
                          onClick={() => handleSelectIndustry(i)}
                        >
                          <span className="n">0{i + 1}</span>
                          <span className="t">{d.name}</span>
                          <span className="d">
                            <span>{d.d}</span>
                          </span>
                          <span
                            className="bar"
                            style={{
                              transition:
                                selected && indAuto && indInView
                                  ? "transform 9s linear"
                                  : "none",
                              transform: selected ? "scaleX(1)" : "scaleX(0)",
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="lp-ipanel lp-rv lp-d2"
                  role="tabpanel"
                  aria-live="polite"
                >
                  <div key={currentInd.k} className="lp-swap">
                    <div className="lp-ip-hero">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/landing/media/${currentInd.img}`}
                        alt={`${currentInd.name} business running on SAP Business One`}
                        width={1080}
                        height={715}
                      />
                      <div className="cap">
                        <span>{currentInd.kick}</span>
                        <h3>{currentInd.h}</h3>
                      </div>
                    </div>

                    <div className="lp-ip-body">
                      <div>
                        <h4>Pain points solved</h4>
                        <ul className="lp-pp">
                          {currentInd.pp.map(([title, desc]) => (
                            <li key={title}>
                              <span className="ck">
                                <svg>
                                  <use href="#i-check" />
                                </svg>
                              </span>
                              <span>
                                <b>{title}</b>
                                <span>{desc}</span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4>Modules</h4>
                        <div className="lp-chips2">
                          {currentInd.mods.map((m) => (
                            <span key={m}>{m}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="lp-ip-foot">
                      <Link
                        className="lp-btn lp-btn-primary"
                        href={currentInd.link}
                      >
                        Explore {currentInd.kick}
                        <svg className="arr">
                          <use href="#i-arrow" />
                        </svg>
                      </Link>
                      {/* Commented out video play button per request
                      <button
                        className="lp-btn lp-btn-ghost"
                        type="button"
                        onClick={() =>
                          window.dispatchEvent(
                            new CustomEvent("techative:play-guide", {
                              detail: currentInd.v,
                            }),
                          )
                        }
                      >
                        <span
                          className="play"
                          style={{ background: "rgba(56, 189, 248, 0.16)" }}
                        >
                          <svg>
                            <use href="#i-play" />
                          </svg>
                        </span>
                        Watch the {currentInd.name.toLowerCase()} video
                      </button>
                      */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. NEXATIV AI COPILOT LIVE DEMO */}
      {/* <section
        ref={botRef}
        className="lp-bot lp-dark lp-pad"
        id="ai-demo"
        aria-labelledby="bot-h"
      >
        <div className="lp-wrap">
          <div className="lp-center">
            <span className="lp-eyebrow lp-rv">
              Nexativ AI · live demo
            </span>
            <h2 id="bot-h" className="lp-rv">
              Ask SAP a question. Get the reasoning, the dashboard and the
              forecast.
            </h2>
            <p className="lp-lead lp-rv">
              Nexativ AI reads live SAP Business One and HANA data, shows how it
              got the answer, and lets you act on it in the same chat.
            </p>
          </div>

          <div className="lp-bot-grid lp-rv">
            <aside className="lp-srcs" aria-label="SAP data Nexativ AI reads">
              <h3>Connected SAP data</h3>
              {[
                { key: "sec" as SourceKey, label: "User permissions", ic: "i-shield" },
                { key: "inv" as SourceKey, label: "Inventory & warehouses", ic: "i-box" },
                { key: "sales" as SourceKey, label: "Sales history (HANA)", ic: "i-trend" },
                { key: "ar" as SourceKey, label: "Invoices & receivables", ic: "i-rupee" },
                { key: "cust" as SourceKey, label: "Customers & dealers", ic: "i-users" },
                { key: "po" as SourceKey, label: "Purchasing & approvals", ic: "i-cart" },
              ].map((src) => {
                const active = sourceState.list.includes(src.key);
                const cls = active
                  ? sourceState.status === "done"
                    ? "done"
                    : "on"
                  : "";
                return (
                  <div key={src.key} className={`lp-src ${cls}`}>
                    <span className="si">
                      <svg>
                        <use href={`#${src.ic}`} />
                      </svg>
                    </span>
                    {src.label}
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

            <div className="lp-chat">
              <div className="lp-chat-hd">
                <span className="lp-ico">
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

              <div className="lp-prompts" role="group" aria-label="Try a question">
                {COPILOT_SCENARIOS.map((s, idx) => (
                  <button
                    key={s.key}
                    type="button"
                    aria-pressed={activePromptIdx === idx}
                    onClick={() => {
                      setActivePromptIdx(idx);
                      playTurn(s, true);
                    }}
                  >
                    <svg>
                      <use href={`#${s.icon}`} />
                    </svg>
                    {s.chip}
                  </button>
                ))}
              </div>

              <div ref={logRef} className="lp-log" aria-live="polite">
                {turns.map((turn) => (
                  <div key={turn.uid} className="lp-turn-wrap">
                    <div className="lp-m u">{turn.scenario.question}</div>
                    <div className="lp-m b">
                      <div
                        className={`lp-think${turn.showAnswer ? " done" : ""}`}
                      >
                        <div className="th">
                          <span className="spin" />
                          <span>
                            {turn.showAnswer
                              ? `Reasoned over ${turn.scenario.sources.length} SAP sources`
                              : "Reasoning"}
                          </span>
                        </div>
                        <ol>
                          {turn.scenario.steps.map((step, sIdx) => {
                            const cls =
                              sIdx < turn.completedSteps || turn.showAnswer
                                ? "ok"
                                : sIdx === turn.activeStep
                                ? "on"
                                : "";
                            return (
                              <li key={step} className={cls}>
                                {step}
                              </li>
                            );
                          })}
                        </ol>
                      </div>

                      {turn.showAnswer && (
                        <div className="lp-ans">
                          <ScenarioAnswerContent type={turn.scenario.type} />
                          {turn.actionResult ? (
                            <div
                              className={`lp-okmsg${
                                turn.actionResult.isInfo ? " info" : ""
                              }`}
                            >
                              <svg>
                                <use
                                  href={
                                    turn.actionResult.isInfo
                                      ? "#i-arrow"
                                      : "#i-check"
                                  }
                                />
                              </svg>
                              <span>{turn.actionResult.text}</span>
                            </div>
                          ) : (
                            <div className="lp-acts">
                              {turn.scenario.actions.map((act) => (
                                <button
                                  key={act.label}
                                  type="button"
                                  disabled={turn.chosenFollowUp}
                                  className={act.primary ? "pri" : ""}
                                  onClick={() => {
                                    if (act.followUpKey) {
                                      setTurns((prev) =>
                                        prev.map((t) =>
                                          t.uid === turn.uid
                                            ? { ...t, chosenFollowUp: true }
                                            : t,
                                        ),
                                      );
                                      playTurn(
                                        FOLLOWUP_SCENARIOS[act.followUpKey],
                                        false,
                                      );
                                    } else {
                                      setTurns((prev) =>
                                        prev.map((t) =>
                                          t.uid === turn.uid
                                            ? {
                                                ...t,
                                                actionResult: {
                                                  text:
                                                    act.doneMessage ||
                                                    act.infoMessage ||
                                                    "",
                                                  isInfo: Boolean(
                                                    act.infoMessage,
                                                  ),
                                                },
                                              }
                                            : t,
                                        ),
                                      );
                                      setTimeout(scrollChatBottom, 60);
                                    }
                                  }}
                                >
                                  {act.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="lp-chat-ft">
                Ask about stock, invoices, forecasts, approvals…
                <span>
                  <svg>
                    <use href="#i-send" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </>
  );
}
