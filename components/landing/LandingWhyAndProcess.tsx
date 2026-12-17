"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HOW_STEPS } from "./LandingData";

export default function LandingWhyAndProcess() {
  const whyRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  const [stepProgress, setStepProgress] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(-1);
  const [whyCounts, setWhyCounts] = useState([15, 30, 30]);

  // Bento card radial spotlight + count-up stats
  useEffect(() => {
    const el = whyRef.current;
    if (!el) return;

    const cards = Array.from(el.querySelectorAll<HTMLElement>(".lp-b-card"));
    const onMove = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    cards.forEach((c) => c.addEventListener("pointermove", onMove));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      return () => cards.forEach((c) => c.removeEventListener("pointermove", onMove));
    }

    let animated = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated) return;
        animated = true;
        io.disconnect();
        const targets = [15, 30, 30];
        const t0 = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setWhyCounts(targets.map((val) => Math.round(val * eased)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.15 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cards.forEach((c) => c.removeEventListener("pointermove", onMove));
    };
  }, []);

  // Scroll-driven "How We Work" progress ring and active step
  useEffect(() => {
    const el = stepsRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepEls = Array.from(el.querySelectorAll<HTMLElement>(".lp-step"));

    const update = () => {
      if (reduce) {
        setStepProgress(1);
        setActiveStepIdx(HOW_STEPS.length - 1);
        return;
      }
      const r = el.getBoundingClientRect();
      const raw =
        r.height > 0 ? (window.innerHeight * 0.62 - r.top) / r.height : 0;
      const p = Math.max(0, Math.min(1, raw));
      setStepProgress(p);

      let latest = -1;
      stepEls.forEach((s, i) => {
        const threshold = (s.offsetTop + s.offsetHeight * 0.35) / el.offsetHeight;
        if (threshold <= p) latest = i;
      });
      setActiveStepIdx(latest);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const currentIdx = Math.max(0, activeStepIdx);
  const ringOffset = 264 * (1 - (activeStepIdx + 1) / HOW_STEPS.length);

  return (
    <>
      {/* 8. WHY TECHATIVE */}
      <section
        ref={whyRef}
        className="lp-why-sec lp-pad"
        id="why"
        aria-labelledby="why-h"
      >
        <div className="lp-wrap">
          <div className="lp-why-head">
            <div>
              <span className="lp-eyebrow lp-rv">Why Techative</span>
              <h2 id="why-h" className="lp-rv">
                One partner for your ERP, your warehouse and the software around
                them
              </h2>
            </div>
            <p className="lp-lead lp-rv">
              We build intelligent business systems that connect people,
              processes and technology, then stay with you after go-live.
            </p>
          </div>

          <div className="lp-bento">
            {/* Commented out 2× SAP Top Selling Partner card per request
            <article className="lp-b-card lp-b-award lp-rv">
              <div className="lp-medal" aria-hidden="true">
                <svg viewBox="0 0 210 210">
                  <circle className="glow" cx="105" cy="105" r="70" />
                  <circle className="r1" cx="105" cy="105" r="100" />
                  <circle className="r2" cx="105" cy="105" r="80" />
                </svg>
                <b>2×</b>
              </div>
              <span className="k">Recognised by SAP</span>
              <h3>SAP Top Selling Partner, South Region</h3>
              <div className="lp-years">
                <span>2017</span>
                <span>2021</span>
              </div>
              <div className="lp-eco">
                <span className="lp-ico">
                  <svg>
                    <use href="#i-shield" />
                  </svg>
                </span>
                Open Ecosystem Partner of SAP, India
              </div>
            </article>
            */}

            <article className="lp-b-card lp-b-free lp-b-free-feat lp-rv">
              <div className="lp-free-rings" aria-hidden="true">
                <svg viewBox="0 0 210 210">
                  <circle className="glow" cx="105" cy="105" r="70" />
                  <circle className="r1" cx="105" cy="105" r="100" />
                  <circle className="r2" cx="105" cy="105" r="78" />
                </svg>
                <div className="lp-free-badge">
                  <b>1:1</b>
                  <span>Free Demo</span>
                </div>
              </div>
              <span className="k">Free to start</span>
              <h3>Free consulting and a free demo</h3>
              <p>
                Talk to a consultant about what to fix first, then see SAP B1
                running for a business like yours.
              </p>
              <div className="lp-free-chips" aria-hidden="true">
                <span>Process Audit</span>
                <span>Live SAP Walkthrough</span>
                <span>Custom Roadmap</span>
              </div>
              <Link className="lp-link" href="/contact">
                Book yours
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </Link>
            </article>

            <article className="lp-b-card lp-b-stat lp-s1 lp-rv lp-d1">
              <span className="k">Track record</span>
              <strong>{whyCounts[0]}+</strong>
              {/* Original: Years of experience */}
              <span>Excellence &amp; Expertise</span>
            </article>

            <article className="lp-b-card lp-b-stat lp-s2 lp-rv lp-d2">
              <span className="k">Clients</span>
              <strong>{whyCounts[1]}+</strong>
              <span>Clients across industries</span>
            </article>

            <article className="lp-b-card lp-b-stat lp-s3 lp-rv lp-d1">
              <span className="k">Team</span>
              <strong>{whyCounts[2]}+</strong>
              <span>Employees and consultants</span>
            </article>

            <article className="lp-b-card lp-b-e2e lp-rv">
              <span className="k">End to end</span>
              <h3>
                Your ERP, warehouse and custom software, running as one system
              </h3>
              <p>
                Enterprise ERP implementation, industry-specific products,
                mobile apps, automation and AI from one team. When standard
                software does not fit a process, we build around it.
              </p>
              <div className="lp-chain" aria-hidden="true">
                <span className="core">SAP B1</span>
                <i />
                <span>WMS</span>
                <i />
                <span>Mobile apps</span>
                <i />
                <span>Automation</span>
                <i />
                <span>AI</span>
              </div>
            </article>

            <article className="lp-b-card lp-b-bi lp-rv lp-d1">
              <span className="k">Analytics</span>
              <h3>Power BI on SAP B1</h3>
              <p>
                Real-time reports your business users build themselves, without
                heavy IT help.
              </p>
              <div className="lp-bars" aria-hidden="true">
                {[
                  ["30%", "55%", "0s"],
                  ["50%", "35%", ".3s"],
                  ["40%", "70%", ".6s"],
                  ["65%", "45%", ".9s"],
                  ["55%", "85%", "1.2s"],
                  ["75%", "100%", "1.5s"],
                ].map(([a, b, delay], idx) => (
                  <i
                    key={idx}
                    style={
                      {
                        "--a": a,
                        "--b": b,
                        animationDelay: delay,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            </article>

            <article className="lp-b-card lp-b-sup lp-rv lp-d2">
              <span className="k">Managed support</span>
              <h3>Always on, after go-live</h3>
              <div className="lp-ladder" aria-hidden="true">
                <div>
                  L3
                  <i />
                </div>
                <div>
                  L2
                  <i />
                </div>
                <div>
                  L1
                  <i />
                </div>
              </div>
              <div className="lp-mini">
                <span>Phone</span>
                <span>Email</span>
                <span>Chat</span>
                <span>SLA-based</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 9. HOW WE WORK */}
      <section className="lp-how lp-dark lp-pad" id="how" aria-labelledby="how-h">
        <div className="lp-wrap lp-how-grid">
          <div className="lp-how-side">
            <span className="lp-eyebrow lp-rv">How we work</span>
            <h2 id="how-h" className="lp-rv">
              From first conversation to long-term support
            </h2>
            <p className="lp-lead lp-rv">
              Five steps, and the first two are free.
            </p>

            <div className="lp-how-meter lp-rv" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <circle className="bg" cx="50" cy="50" r="42" />
                <circle
                  className="fg"
                  cx="50"
                  cy="50"
                  r="42"
                  style={{ strokeDashoffset: ringOffset }}
                />
              </svg>
              <div>
                <b>0{currentIdx + 1}</b>
                <small>of 05</small>
                <em>{HOW_STEPS[currentIdx].title}</em>
              </div>
            </div>

            <Link className="lp-btn lp-btn-primary lp-rv" href="/contact">
              Start with a free consultation
              <svg className="arr">
                <use href="#i-arrow" />
              </svg>
            </Link>
          </div>

          <div
            ref={stepsRef}
            className="lp-steps"
            style={{ "--p": stepProgress } as React.CSSProperties}
          >
            <span className="line" aria-hidden="true" />
            <span className="tip" aria-hidden="true" />
            <ol className="lp-steps-list">
              {HOW_STEPS.map((st, idx) => (
                <li
                  key={st.num}
                  className={`lp-step${idx <= activeStepIdx ? " on" : ""}`}
                >
                  <span className="num">{st.num}</span>
                  <div>
                    <h3>
                      {st.title}
                      {st.free && <em className="lp-free">FREE</em>}
                    </h3>
                    <p>{st.desc}</p>
                  </div>
                  <span className={`lp-step-ico sico${st.loop ? " loop" : ""}`}>
                    <svg>
                      <use href={`#${st.icon}`} />
                    </svg>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
