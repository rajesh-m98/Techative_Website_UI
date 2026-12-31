/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

const CARTONS = [
  { label: "A1", tx: 265, ty: 69, lag: "0.0s", pick: false },
  { label: "A2", tx: 329, ty: 101, lag: "0.08s", pick: false },
  { label: "A3", tx: 393, ty: 133, lag: "0.16s", pick: false },
  { label: "A4", tx: 457, ty: 165, lag: "0.24s", pick: false },
  { label: "B1", tx: 201, ty: 101, lag: "0.08s", pick: false },
  { label: "B2", tx: 265, ty: 133, lag: "0.16s", pick: false },
  { label: "B3", tx: 329, ty: 165, lag: "0.24s", pick: true },
  { label: "B4", tx: 393, ty: 197, lag: "0.32s", pick: false },
  { label: "C1", tx: 137, ty: 133, lag: "0.16s", pick: false },
  { label: "C2", tx: 201, ty: 165, lag: "0.24s", pick: false },
  { label: "C3", tx: 265, ty: 197, lag: "0.32s", pick: false },
  { label: "C4", tx: 329, ty: 229, lag: "0.4s", pick: false },
];

export default function PublishNexativWalkSection() {
  const walkRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef(-1);

  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);

  const stopAuto = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlaying(false);
  }, []);

  const selectSlide = useCallback(
    (index: number, manual = true) => {
      if (manual) stopAuto();
      const next = ((index % 5) + 5) % 5;
      const walk = walkRef.current;
      if (manual && walk && walk.classList.contains("pinned")) {
        const rect = walk.getBoundingClientRect();
        if (rect.top <= 77 && rect.bottom >= window.innerHeight - 1) {
          stepRef.current = next;
          const firstChild = walk.firstElementChild as HTMLElement | null;
          const boxH = firstChild ? firstChild.offsetHeight : 0;
          window.scrollTo({
            top: window.scrollY + rect.top - 76 + ((rect.height - boxH) * next) / 4,
            behavior: "instant",
          });
        }
      }
      setCurrent(next);
    },
    [stopAuto],
  );

  useEffect(() => {
    if (navRef.current) {
      navRef.current.style.setProperty("--step", String(current));
    }
    if (slidesRef.current) {
      const panels = Array.from(slidesRef.current.children) as HTMLElement[];
      panels.forEach((p, k) => {
        (p as unknown as { inert: boolean }).inert = k !== current;
      });
    }
  }, [current]);

  useEffect(() => {
    const walk = walkRef.current;
    if (!walk) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (x: number) => Math.min(1, Math.max(0, x));
    let frame = 0;
    let setupFrame = 0;

    function position(el: HTMLElement) {
      const rect = el.getBoundingClientRect();
      if (el.classList.contains("pinned")) {
        const firstChild = el.firstElementChild as HTMLElement | null;
        const boxH = firstChild ? firstChild.offsetHeight : 0;
        return clamp((76 - rect.top) / Math.max(1, rect.height - boxH));
      }
      return clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height));
    }

    function update() {
      frame = 0;
      walk!.style.setProperty(
        "--arrival",
        String(clamp((walk!.getBoundingClientRect().top - 95) / window.innerHeight)),
      );
      if (walk!.classList.contains("pinned")) {
        const i = Math.round(position(walk!) * 4);
        if (stepRef.current !== i) {
          stepRef.current = i;
          stopAuto();
          setCurrent(i);
        }
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function setup() {
      walk!.style.setProperty("--travel", "200svh");
      walk!.classList.add("pinned");
      if (setupFrame) cancelAnimationFrame(setupFrame);
      setupFrame = requestAnimationFrame(() => {
        setupFrame = 0;
        const box = walk!.firstElementChild as HTMLElement | null;
        if (
          !box ||
          getComputedStyle(box).position !== "sticky" ||
          Array.from(box.children).some(
            (child) =>
              (child as HTMLElement).offsetTop + (child as HTMLElement).offsetHeight >
              box.clientHeight + 1,
          )
        ) {
          walk!.classList.remove("pinned");
        }
        schedule();
      });
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        e.target.classList.toggle("nx-active", e.isIntersecting);
        if (e.isIntersecting) e.target.classList.add("nx-visible");
        else stopAuto();
      });
    });
    io.observe(walk);

    setup();
    document.fonts?.ready.then(setup);
    window.addEventListener("resize", setup);
    window.addEventListener("scroll", schedule, { passive: true });
    reduced.addEventListener("change", setup);

    return () => {
      if (setupFrame) cancelAnimationFrame(setupFrame);
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("resize", setup);
      window.removeEventListener("scroll", schedule);
      reduced.removeEventListener("change", setup);
    };
  }, [stopAuto]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const toggleAuto = () => {
    if (timerRef.current) {
      stopAuto();
      return;
    }
    setPlaying(true);
    setCurrent((prev) => (prev + 1) % 5);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % 5);
    }, 6400);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = ((i + (e.key === "ArrowRight" ? 1 : -1)) + 5) % 5;
    selectSlide(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section ref={walkRef} className="nx walk" id="products">
      <div className="wrap">
        <div className="walk-head">
          <h2>Nexativ integrations for SAP</h2>
          <img
            loading="lazy"
            width={960}
            height={246}
            decoding="async"
            src="/assets/nexativ/nexativ-logo_on-light.png"
            alt="Nexativ by Techative"
          />
        </div>

        <div className="nx-tabs" ref={navRef}>
          <button
            type="button"
            ref={(el) => {
              tabRefs.current[0] = el;
            }}
            aria-pressed={current === 0}
            aria-controls="nx-2"
            onClick={() => selectSlide(0)}
            onKeyDown={(e) => handleTabKeyDown(e, 0)}
          >
            <svg aria-hidden="true">
              <use href="#i-wms" />
            </svg>
            <span>Nexativ </span>WMS
          </button>

          <button
            type="button"
            ref={(el) => {
              tabRefs.current[1] = el;
            }}
            aria-pressed={current === 1}
            aria-controls="nx-4"
            onClick={() => selectSlide(1)}
            onKeyDown={(e) => handleTabKeyDown(e, 1)}
          >
            <svg aria-hidden="true">
              <use href="#i-trend" />
            </svg>
            <span>Nexativ </span>BI
          </button>

          <button
            type="button"
            ref={(el) => {
              tabRefs.current[2] = el;
            }}
            aria-pressed={current === 2}
            aria-controls="nx-0"
            onClick={() => selectSlide(2)}
            onKeyDown={(e) => handleTabKeyDown(e, 2)}
          >
            <svg aria-hidden="true">
              <use href="#i-chat" />
            </svg>
            <span>Nexativ </span>AI
          </button>

          <button
            type="button"
            ref={(el) => {
              tabRefs.current[3] = el;
            }}
            aria-pressed={current === 3}
            aria-controls="nx-3"
            onClick={() => selectSlide(3)}
            onKeyDown={(e) => handleTabKeyDown(e, 3)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              style={{
                stroke: "currentColor",
                strokeWidth: 1.8,
                fill: "none",
                width: "1.3em",
                height: "1.3em",
              }}
            >
              <rect x="6" y="2" width="12" height="20" rx="3" />
              <path d="M10 18H14" />
            </svg>
            <span>Nexativ </span>App
          </button>

          <button
            type="button"
            ref={(el) => {
              tabRefs.current[4] = el;
            }}
            aria-pressed={current === 4}
            aria-controls="nx-1"
            onClick={() => selectSlide(4)}
            onKeyDown={(e) => handleTabKeyDown(e, 4)}
          >
            <svg aria-hidden="true">
              <use href="#i-pos" />
            </svg>
            <span>Nexativ </span>POS
          </button>
        </div>

        <div className="walk-body">
          <div className="scene">
            <span>Illustrative data</span>
          </div>

          <div className="nx-slides" ref={slidesRef} aria-live="polite">
            <article id="nx-2">
              <div>
                <small>Nexativ WMS　 /　01</small>
                <h3>Pick a shipment</h3>
                <p>
                  A distributor needs 48 cartons for a customer order. Nexativ
                  WMS directs the picker to bin B3 and checks each scan against
                  the order.
                </p>
                <Link href="/services/wms-integration">
                  Explore Nexativ WMS{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
              <div className="sample">
                <svg
                  viewBox="0 0 600 410"
                  className="pick-map"
                  role="img"
                  aria-label="Order 1048, picking 48 cartons from bin B3"
                >
                  <path
                    d="M45 207L265 97L550 240V251L330 361L45 218Z"
                    fill="#112e65"
                    stroke="#4389ec"
                  />
                  <path
                    d="M45 207L265 97L550 240L330 350Z"
                    fill="#234880"
                    stroke="#6db4ff"
                  />
                  {CARTONS.map((c) => (
                    <g key={c.label} transform={`translate(${c.tx} ${c.ty})`}>
                      <g
                        className={c.pick ? "pick" : "carton"}
                        style={{ ["--lag" as string]: c.lag }}
                      >
                        <path
                          d="M-58 0L0 -29L58 0L0 29Z"
                          fill={c.pick ? "#ffce86" : "#f0faff"}
                        />
                        <path
                          d="M-58 0L0 29V86L-58 57Z"
                          fill={c.pick ? "#ff9849" : "#90c2f6"}
                        />
                        <path
                          d="M58 0L0 29V86L58 57Z"
                          fill={c.pick ? "#ed652a" : "#477dd3"}
                        />
                        <path
                          d="M-37 -11L-21 -19L37 10V29L21 37V18Z"
                          fill="#fff"
                          opacity=".58"
                        />
                        <text
                          x="0"
                          y="7"
                          textAnchor="middle"
                          fontSize="19"
                          fontWeight="700"
                          fill="#0c275a"
                        >
                          {c.label}
                        </text>
                        <path
                          d="M18 62L43 49"
                          stroke="white"
                          strokeWidth="7"
                          strokeDasharray="1 2 3 1"
                        />
                      </g>
                    </g>
                  ))}
                  <g className="sweep">
                    <path
                      d="M76 100L479 302"
                      stroke="#62faff"
                      strokeWidth="4"
                    />
                    <path
                      d="M76 100L479 302V259L76 57Z"
                      fill="#55ffff"
                      opacity=".15"
                    />
                  </g>
                  <g fill="#fff" fontSize="19" fontWeight="600">
                    <text x="30" y="38">
                      Order #1048
                    </text>
                    <text x="569" y="38" textAnchor="end" fill="#8ceaff">
                      48 cartons
                    </text>
                    <text
                      x="300"
                      y="387"
                      textAnchor="middle"
                      className="done"
                      fill="#83ffe1"
                    >
                      ✓ Bin B3 confirmed
                    </text>
                  </g>
                </svg>
              </div>
            </article>

            <article id="nx-4">
              <div>
                <small>Nexativ BI　 /　02</small>
                <h3>Check the margin</h3>
                <p>
                  A trader compares the order value with purchase and freight
                  costs before accepting a price.
                </p>
                <Link href="/services/power-bi">
                  Explore Nexativ BI{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
              <div className="sample">
                <svg
                  className="waterfall"
                  viewBox="0 0 600 400"
                  role="img"
                  aria-label="Sales ₹1,20,000 less purchases ₹98,000 and freight ₹4,000 leave a margin of ₹18,000 or 15%"
                >
                  <text x="30" y="37" fill="#fff" fontWeight="650">
                    Trading · Order margin
                  </text>
                  <path
                    d="M23 270H577M23 210H577M23 150H577M23 90H577"
                    stroke="#b7d8ff"
                    opacity=".22"
                  />
                  <g textAnchor="middle">
                    <g style={{ ["--delay" as string]: "0.0s" }} fill="#59b4ff">
                      <rect
                        className="delta"
                        x="42"
                        y="90"
                        width="80"
                        height="180"
                        rx="3"
                        style={{ transformOrigin: "82px 270px" }}
                      />
                      <text className="figure" x="82" y="77" fontWeight="700">
                        ₹1,20,000
                      </text>
                      <text x="82" y="300" fill="white">
                        Sales
                      </text>
                    </g>
                    <path
                      d="M122 90h66"
                      stroke="#98b9e7"
                      strokeDasharray="4 4"
                    />
                    <g
                      style={{ ["--delay" as string]: "0.52s" }}
                      fill="#ffac6a"
                    >
                      <rect
                        className="delta"
                        x="188"
                        y="90"
                        width="80"
                        height="147"
                        rx="3"
                        style={{ transformOrigin: "228px 90px" }}
                      />
                      <text className="figure" x="228" y="77" fontWeight="700">
                        −₹98,000
                      </text>
                      <text x="228" y="300" fill="white">
                        Purchase
                      </text>
                    </g>
                    <path
                      d="M268 237h66"
                      stroke="#98b9e7"
                      strokeDasharray="4 4"
                    />
                    <g
                      style={{ ["--delay" as string]: "1.04s" }}
                      fill="#ffac6a"
                    >
                      <rect
                        className="delta"
                        x="334"
                        y="237"
                        width="80"
                        height="6"
                        rx="3"
                        style={{ transformOrigin: "374px 237px" }}
                      />
                      <text className="figure" x="374" y="224" fontWeight="700">
                        −₹4,000
                      </text>
                      <text x="374" y="300" fill="white">
                        Freight
                      </text>
                    </g>
                    <path
                      d="M414 243h66"
                      stroke="#98b9e7"
                      strokeDasharray="4 4"
                    />
                    <g
                      style={{ ["--delay" as string]: "1.56s" }}
                      fill="#46ebc1"
                    >
                      <rect
                        className="delta"
                        x="480"
                        y="243"
                        width="80"
                        height="27"
                        rx="3"
                        style={{ transformOrigin: "520px 270px" }}
                      />
                      <text className="figure" x="520" y="230" fontWeight="700">
                        ₹18,000
                      </text>
                      <text x="520" y="300" fill="white">
                        Margin
                      </text>
                    </g>
                  </g>
                  <text
                    className="figure"
                    style={{ ["--delay" as string]: "2.15s" }}
                    x="300"
                    y="355"
                    textAnchor="middle"
                    fontSize="24"
                    fill="#63ffdb"
                    fontWeight="700"
                  >
                    15% margin after freight
                  </text>
                </svg>
              </div>
            </article>

            <article id="nx-0">
              <div>
                <small>Nexativ AI　 /　03</small>
                <h3>Check raw materials</h3>
                <p>
                  Before releasing a production order, a planner asks Nexativ AI
                  how much steel is available. The answer uses the stock records
                  they can access in SAP.
                </p>
                <Link href="/products/nexativ-ai">
                  Explore Nexativ AI{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
              <div className="sample">
                <div className="answer">
                  <small>Manufacturing · Materials</small>
                  <p>Do we have 800 kg of steel for the next batch?</p>
                  <i className="dots">•••</i>
                  <p>Yes. There are 950 kg available after reservations.</p>
                  <strong>150 kg remaining after this batch</strong>
                </div>
              </div>
            </article>

            <article id="nx-3">
              <div>
                <small>Nexativ App　 /　04</small>
                <h3>Find the right size</h3>
                <p>
                  Look up a style on a phone and check which branch has the size
                  a customer needs.
                </p>
                <Link href="/products/nexativ-app">
                  Explore Nexativ App{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
              <div className="sample">
                <div className="handset">
                  <small>Item availability</small>
                  <svg
                    className="shirt"
                    viewBox="0 0 120 78"
                    aria-hidden="true"
                  >
                    <path
                      fill="#203f77"
                      d="M44 4L20 18L30 36L39 31V74H81V31L90 36L100 18L76 4Q60 21 44 4"
                    />
                    <path
                      d="M44 4Q60 26 76 4M65 29H75V38L70 41L65 38Z"
                      stroke="#7395cc"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                  <b>Navy shirt</b>
                  <div>
                    Size M<b>₹1,200</b>
                  </div>
                  <div>
                    Chennai<b>5</b>
                  </div>
                  <div>
                    Coimbatore<b>4</b>
                  </div>
                  <strong>9 in stock</strong>
                </div>
              </div>
            </article>

            <article id="nx-1">
              <div>
                <small>Nexativ POS　 /　05</small>
                <h3>Apply a promotion</h3>
                <p>
                  At checkout, Nexativ POS applies the current offer, records
                  payment and updates stock in SAP Business One.
                </p>
                <Link href="/products/nexativ-pos">
                  Explore Nexativ POS{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
              <div className="sample">
                <div className="paper">
                  <small>Retail · Sales invoice</small>
                  <b>₹1,800 paid</b>
                  <div>
                    Headphones <b>₹2,000</b>
                  </div>
                  <div>
                    Offer · 10% <b>−₹200</b>
                  </div>
                  <i className="barcode" />
                  <strong>✓ Posted to SAP</strong>
                </div>
              </div>
            </article>
          </div>

          <div className="walk-controls">
            <button
              type="button"
              aria-label="Previous step"
              onClick={() => selectSlide(current - 1)}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next step"
              onClick={() => selectSlide(current + 1)}
            >
              →
            </button>
            <button type="button" className="auto" onClick={toggleAuto}>
              {playing ? "Pause" : "Play examples"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
