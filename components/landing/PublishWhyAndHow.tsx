"use client";

import React, { useEffect, useRef } from "react";

const YEAR_BARS = Array.from({ length: 15 }, (_, i) => i);
const CLIENT_DOTS = [
  7, 22, 3, 15, 28, 11, 0, 19, 25, 6, 13, 1, 29, 9, 17, 24, 4, 21, 12, 27, 2,
  16, 8, 23, 10, 26, 5, 18, 14, 20,
];
const CREW_BADGES = [0, 1, 2, 3, 4];

const PEOPLE_GRID = Array.from({ length: 60 }, (_, i) => ({
  x: 12 + (i % 10) * 26,
  y: 10 + Math.floor(i / 10) * 26,
}));

const HOW_STEPS = [
  {
    num: "01",
    title: "Consultation",
    free: true,
    desc: "We study your operations and pain points with you.",
    icon: "i-target",
  },
  {
    num: "02",
    title: "Demo",
    free: true,
    desc: "See SAP Business One working on scenarios from your business.",
    icon: "i-play",
  },
  {
    num: "03",
    title: "Blueprint",
    free: false,
    desc: "We design the processes and the solution around how you work.",
    icon: "i-layers",
  },
  {
    num: "04",
    title: "Implementation",
    free: false,
    desc: "We configure, build the extensions you need, including mobile, and go live.",
    icon: "i-erp",
  },
  {
    num: "05",
    title: "Support and optimisation",
    free: false,
    desc: "Managed support after go-live, with ongoing improvements.",
    icon: "i-loop",
    loop: true,
  },
];

const BLUEPRINT_TIERS = [
  { id: "target", y: 220, label: "01" },
  { id: "play", y: 180, label: "02" },
  { id: "layers", y: 140, label: "03" },
  { id: "erp", y: 100, label: "04" },
  { id: "loop", y: 60, label: "05" },
];

export default function PublishWhyAndHow() {
  const bentoRef = useRef<HTMLDivElement>(null);
  const howSecRef = useRef<HTMLElement>(null);
  const howSideRef = useRef<HTMLDivElement>(null);
  const howMeterRef = useRef<HTMLDivElement>(null);
  const stageDockRef = useRef<HTMLDivElement>(null);
  const blueprintRef = useRef<SVGSVGElement>(null);
  const stepsElRef = useRef<HTMLDivElement>(null);
  const howRingRef = useRef<SVGCircleElement>(null);
  const howNumRef = useRef<HTMLElement>(null);
  const howNameRef = useRef<HTMLElement>(null);

  // Why Techative bento motion: parallax, cursor tilt, client-dot pings, medal landing, people fill
  useEffect(() => {
    const bento = bentoRef.current;
    if (!bento) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const cards = Array.from(bento.querySelectorAll<HTMLElement>(".b-card"));
    const peopleGroup = bento.querySelector<SVGSVGElement>(".people");
    const crowd = peopleGroup
      ? Array.from(peopleGroup.querySelectorAll<SVGGElement>("g"))
      : [];
    const dots = Array.from(bento.querySelectorAll<HTMLElement>(".cdots i"));
    const award = bento.querySelector<HTMLElement>(".b-award");
    const medalB = award?.querySelector<HTMLElement>(".medal b");

    const onTransEnd = (c: HTMLElement) => (e: TransitionEvent) => {
      if (e.propertyName === "clip-path" && c.classList.contains("in")) {
        c.classList.add("settled");
      }
    };
    const handlers = cards.map((c) => {
      const fn = onTransEnd(c);
      c.addEventListener("transitionend", fn);
      return { c, fn };
    });

    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    let tick = false;
    const par = () => {
      tick = false;
      const r = bento.getBoundingClientRect();
      const p = Math.max(
        -1,
        Math.min(
          1,
          (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight,
        ),
      );
      bento.style.setProperty("--wp", p.toFixed(3));
      if (peopleGroup) {
        const vh = window.innerHeight;
        const count = motion.matches
          ? clamp(
              (vh * 0.94 - peopleGroup.getBoundingClientRect().top) /
                (vh * (0.94 - 0.32)),
            )
          : 1;
        crowd.forEach((el, i) => {
          el.style.opacity = String(0.1 + 0.9 * clamp(count * 8 - i * 0.115));
        });
      }
    };
    const onScroll = () => {
      if (!tick) {
        tick = true;
        requestAnimationFrame(par);
      }
    };
    if (!reduce) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    } else {
      crowd.forEach((el) => (el.style.opacity = "1"));
    }

    const finePointer =
      !reduce &&
      window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    const ptrHandlers: {
      c: HTMLElement;
      move: (e: PointerEvent) => void;
      leave: () => void;
    }[] = [];
    if (finePointer) {
      cards.forEach((c) => {
        const move = (e: PointerEvent) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          c.style.setProperty("--mx", x * 100 + "%");
          c.style.setProperty("--my", y * 100 + "%");
          c.style.setProperty("--ry", ((x - 0.5) * 5).toFixed(2) + "deg");
          c.style.setProperty("--rx", ((0.5 - y) * 5).toFixed(2) + "deg");
        };
        const leave = () => {
          c.style.setProperty("--rx", "0deg");
          c.style.setProperty("--ry", "0deg");
        };
        c.addEventListener("pointermove", move);
        c.addEventListener("pointerleave", leave);
        ptrHandlers.push({ c, move, leave });
      });
    }

    let dv = false;
    const ioDv = new IntersectionObserver(([e]) => {
      dv = e.isIntersecting;
    });
    ioDv.observe(bento);

    const interval = setInterval(() => {
      if (reduce || !dv || document.hidden || !dots.length) return;
      const d = dots[Math.floor(Math.random() * dots.length)];
      d.classList.remove("ping");
      requestAnimationFrame(() => {
        if (!d.isConnected) return;
        d.classList.add("ping");
      });
    }, 700);

    let moMedal: MutationObserver | null = null;
    let medalTimeout: ReturnType<typeof setTimeout> | null = null;
    if (award && medalB && !reduce) {
      moMedal = new MutationObserver((_, o) => {
        if (award.classList.contains("in")) {
          o.disconnect();
          medalTimeout = setTimeout(
            () => medalB.classList.add("landed"),
            1450,
          );
        }
      });
      moMedal.observe(award, { attributes: true, attributeFilter: ["class"] });
    }

    return () => {
      handlers.forEach(({ c, fn }) =>
        c.removeEventListener("transitionend", fn),
      );
      window.removeEventListener("scroll", onScroll);
      ptrHandlers.forEach(({ c, move, leave }) => {
        c.removeEventListener("pointermove", move);
        c.removeEventListener("pointerleave", leave);
      });
      ioDv.disconnect();
      clearInterval(interval);
      moMedal?.disconnect();
      if (medalTimeout) clearTimeout(medalTimeout);
    };
  }, []);

  // How we work: scroll line, ring, blueprint isometric stack, stage-dock responsive swap
  useEffect(() => {
    const howSec = howSecRef.current;
    const stepsEl = stepsElRef.current;
    const howRing = howRingRef.current;
    const howNum = howNumRef.current;
    const howName = howNameRef.current;
    const blueprint = blueprintRef.current;
    const stageDock = stageDockRef.current;
    const howMeter = howMeterRef.current;
    if (!howSec || !stepsEl || !howRing || !howNum || !howName || !blueprint)
      return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepEls = Array.from(stepsEl.querySelectorAll<HTMLElement>(".step"));
    const tiers = Array.from(blueprint.querySelectorAll<SVGGElement>(".tier"));
    let howOn = -1;
    let frame = 0;

    const placeBlueprint = () => {
      if (window.innerWidth <= 1024 && stageDock) {
        if (blueprint.parentElement !== stageDock) stageDock.append(blueprint);
      } else if (howMeter) {
        if (blueprint.previousElementSibling !== howMeter.previousElementSibling || blueprint.parentElement !== howMeter.parentElement) {
          howMeter.before(blueprint);
        }
      }
    };

    const paint = () => {
      frame = 0;
      const r = stepsEl.getBoundingClientRect();
      const p = reduce
        ? 1
        : Math.max(0, Math.min(1, (window.innerHeight * 0.62 - r.top) / Math.max(1, r.height)));
      stepsEl.style.setProperty("--p", String(p));
      let n = -1;
      stepEls.forEach((s, i) => {
        const on =
          reduce ||
          (s.offsetTop + s.offsetHeight * 0.35) / Math.max(1, stepsEl.offsetHeight) <= p;
        s.classList.toggle("on", on);
        if (on) n = i;
      });
      if (n !== howOn) {
        howOn = n;
        const k = Math.max(0, n);
        howNum.textContent = "0" + (k + 1);
        howName.textContent = HOW_STEPS[k].title;
        howRing.style.strokeDashoffset = String(
          264 * (1 - (n + 1) / stepEls.length),
        );
      }
      const builtCount = stepEls.filter((s) => s.classList.contains("on")).length;
      tiers.forEach((g, i) =>
        g.classList.toggle("built", i < Math.max(1, builtCount)),
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const ioView = new IntersectionObserver(([e]) => {
      howSec.classList.toggle("in-view", e.isIntersecting);
    });
    ioView.observe(howSec);

    const rafInit = requestAnimationFrame(() => {
      placeBlueprint();
      paint();
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", placeBlueprint);
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(rafInit);
      if (frame) cancelAnimationFrame(frame);
      ioView.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", placeBlueprint);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      {/* 7. WHY TECHATIVE */}
      <section className="why-sec pad" id="why" aria-labelledby="why-h">
        <div className="wrap">
          <div className="why-head">
            <div>
              <span className="eyebrow rv">Why Techative</span>
              <h2 id="why-h" className="split">
                The team behind your rollout
              </h2>
            </div>
            <p className="lead rv">
              Our Chennai team helps you test real orders, train staff and resolve
              posting errors after launch.
            </p>
          </div>

          <div className="bento" ref={bentoRef}>
            <article className="b-card b-award rv" style={{ ["--o" as string]: 0 }}>
              <svg className="people" viewBox="0 0 260 160" aria-hidden="true">
                {PEOPLE_GRID.map((pt, i) => (
                  <g key={i} transform={`translate(${pt.x} ${pt.y})`}>
                    <circle r="4" />
                    <path d="M-8 13Q-8 5 0 5T8 13Z" />
                  </g>
                ))}
              </svg>
              <div className="medal" aria-hidden="true">
                <svg viewBox="0 0 210 210">
                  <circle className="glow" cx="105" cy="105" r="70" />
                  <circle className="r1" cx="105" cy="105" r="100" />
                  <circle className="r2" cx="105" cy="105" r="80" />
                  <g className="orb">
                    <circle cx="105" cy="5" r="4" />
                  </g>
                  <g className="orb o2">
                    <circle cx="105" cy="25" r="2.5" />
                  </g>
                </svg>
                <b>
                  <span className="count" data-to="2000">
                    2000
                  </span>
                  +
                </b>
              </div>
              <span className="k">SAP users</span>
              <h3>
                2000+ people use SAP Business One with Techative every day
              </h3>
              <div className="eco">
                <span className="ico">
                  <svg>
                    <use href="#i-shield" />
                  </svg>
                </span>
                Open Ecosystem Partner of SAP, India
              </div>
            </article>

            <article className="b-card b-stat s1 rv" style={{ ["--o" as string]: 1 }}>
              <span className="k">Experience</span>
              <span className="viz yrs" aria-hidden="true">
                {YEAR_BARS.map((n) => (
                  <i key={n} style={{ ["--n" as string]: n }} />
                ))}
              </span>
              <strong>
                <span className="count" data-to="15">
                  15
                </span>
                +
              </strong>
              <span>Years of experience</span>
            </article>

            <article className="b-card b-stat s2 rv" style={{ ["--o" as string]: 2 }}>
              <span className="k">Clients</span>
              <span className="viz cdots" aria-hidden="true">
                {CLIENT_DOTS.map((n, idx) => (
                  <i key={idx} style={{ ["--n" as string]: n }} />
                ))}
              </span>
              <strong>
                <span className="count" data-to="30">
                  30
                </span>
                +
              </strong>
              <span>Clients across industries</span>
            </article>

            <article className="b-card b-stat s3 rv" style={{ ["--o" as string]: 3 }}>
              <span className="k">Team</span>
              <span className="viz crew" aria-hidden="true">
                {CREW_BADGES.map((n) => (
                  <i key={n} style={{ ["--n" as string]: n }}>
                    <svg>
                      <use href="#i-users" />
                    </svg>
                  </i>
                ))}
              </span>
              <strong>
                <span className="count" data-to="30">
                  30
                </span>
                +
              </strong>
              <span>Employees and consultants</span>
            </article>

            <article className="b-card b-free rv" style={{ ["--o" as string]: 4 }}>
              <span className="sheen" aria-hidden="true" />
              <span className="k">Free to start</span>
              <h3>Free consulting and a free demo</h3>
              <p>
                Talk to a consultant about what to fix first, then see SAP B1
                running for a business like yours.
              </p>
              <a className="link" href="#contact">
                Book yours{" "}
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </a>
            </article>

            <article className="b-card b-sup rv" style={{ ["--o" as string]: 5 }}>
              <span className="k">Managed support</span>
              <h3>Always on, after go-live</h3>
              <div className="ladder" aria-hidden="true">
                <span className="rail">
                  <b />
                </span>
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
                <span className="tk">
                  <svg>
                    <use href="#i-check" />
                  </svg>
                </span>
              </div>
              <div className="mini">
                <span>Phone</span>
                <span>Email</span>
                <span>Chat</span>
                <span>SLA-based</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 8. HOW WE TAKE YOU LIVE */}
      <section className="how dark pad" id="how" ref={howSecRef} aria-labelledby="how-h">
        <div className="wrap how-grid">
          <div className="how-side" ref={howSideRef}>
            <span className="eyebrow rv">How we work</span>
            <h2 id="how-h" className="split">
              How we take you live
            </h2>
            <p className="lead rv">
              Start with a free consultation and a demo built around one of your
              workflows.
            </p>

            <svg
              ref={blueprintRef}
              className="blueprint"
              viewBox="0 0 400 300"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="layerBlue">
                  <stop stopColor="#1446a9" />
                  <stop offset="1" stopColor="#249aef" />
                </linearGradient>
              </defs>
              {BLUEPRINT_TIERS.map((tier) => (
                <g
                  key={tier.label}
                  className="tier"
                  transform={`translate(0 ${tier.y})`}
                >
                  <g>
                    <path
                      d="M28 0L166 53L304 0V10L166 64L28 10Z"
                      fill="#163b78"
                      stroke="#4389ea"
                    />
                    <path
                      d="M28 0L166 -54L304 0L166 54Z"
                      fill="url(#layerBlue)"
                      stroke="#72d8ff"
                      strokeWidth="2"
                    />
                    <path
                      d="M48 0L166 -46L284 0L166 46Z"
                      stroke="#b9efff"
                      opacity=".5"
                      fill="none"
                      strokeDasharray="3 5"
                    />
                    <use
                      href={`#i-${tier.id}`}
                      x="145"
                      y="-22"
                      width="42"
                      height="42"
                      fill="none"
                      stroke="white"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M284 8H350"
                      stroke="#72d8ff"
                      strokeDasharray="3 4"
                    />
                    <text x="360" y="14" fill="white" fontSize="18">
                      {tier.label}
                    </text>
                  </g>
                </g>
              ))}
            </svg>

            <div className="how-meter rv" ref={howMeterRef} aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <circle className="bg" cx="50" cy="50" r="42" />
                <circle
                  className="fg"
                  id="howRing"
                  ref={howRingRef}
                  cx="50"
                  cy="50"
                  r="42"
                />
              </svg>
              <div>
                <b id="howNum" ref={howNumRef}>
                  01
                </b>
                <small>of 05</small>
                <em id="howName" ref={howNameRef}>
                  Consultation
                </em>
              </div>
            </div>

            <a className="btn btn-primary rv" href="#contact">
              Start with a free consultation{" "}
              <svg className="arr">
                <use href="#i-arrow" />
              </svg>
            </a>
          </div>

          <div className="stage-dock" ref={stageDockRef} />

          <div className="steps" id="steps" ref={stepsElRef}>
            <span className="line" aria-hidden="true" />
            <span className="tip" aria-hidden="true" />
            <ol className="steps-list">
              {HOW_STEPS.map((st) => (
                <li className="step" key={st.num}>
                  <span className="num">{st.num}</span>
                  <div>
                    <h3>
                      {st.title}{" "}
                      {st.free && <em className="free">FREE</em>}
                    </h3>
                    <p>{st.desc}</p>
                  </div>
                  <span className={`sico${st.loop ? " loop" : ""}`}>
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
