"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import PublishNexativWalkSection from "./PublishNexativWalkSection";

const LOGOS: [string, string, number, number][] = [
  ["digi1-logo.png", "Digi1 Electronics", 2737, 1126],
  ["Naiduhall.png", "Naidu Hall", 217, 52],
  ["Nandilath.png", "Nandilath G-Mart", 222, 83],
  ["Pai.png", "Pai International", 225, 131],
  ["Malabar-Group-1.png", "Malabar Group", 600, 400],
  ["Sathya.png", "Sathya", 207, 120],
  ["Kitser.png", "Kitser", 225, 141],
  ["KICLLogo.png", "KICL", 758, 252],
  ["Valli.png", "Valli", 166, 132],
  ["A1-Steels-Logo.png", "A1 Steels", 250, 91],
  ["Angelform.png", "Angelform", 225, 58],
  ["krea.png", "Krea University", 134, 57],
  ["IMRF.png", "IFMR", 220, 61],
  [
    "Maharashtra-Electronics-Corporation.png",
    "Maharashtra Electronics Corporation",
    556,
    166,
  ],
  [
    "Giri-Trading-Agency-Private-Limited-Chennai.png",
    "Giri Trading Agency",
    535,
    196,
  ],
  ["NRE-Electronics-_-Manjeri.png", "NRE Electronics", 447, 447],
  ["kwalitycoil-logo.png", "Kwality Coil", 764, 82],
  ["VSL-India.png", "VSL India", 738, 210],
  ["Within-Logo.png", "Within", 240, 74],
  ["Naachiyars.png", "Naachiyars", 328, 208],
  ["Bondwell.png", "Bondwell", 360, 185],
  ["Patel-Retail.png", "Patel Retail", 335, 130],
  ["Megatrade.png", "Megatrade", 333, 157],
  ["Kalinga.png", "Kalinga", 334, 212],
  ["KCP.png", "KCP", 227, 158],
];

const TERMINAL_WIRES = [
  {
    d: "M134 83V162.60000000000002Q134 190 175.5 190H270Q300 190 300 282",
    delay: "-0.0s",
  },
  {
    d: "M466 83V162.60000000000002Q466 190 424.5 190H330Q300 190 300 282",
    delay: "-0.37s",
  },
  { d: "M82 282H300", delay: "-0.74s" },
  { d: "M518 282H300", delay: "-1.1099999999999999s" },
  {
    d: "M134 481V401.4Q134 374 175.5 374H270Q300 374 300 282",
    delay: "-1.48s",
  },
  {
    d: "M466 481V401.4Q466 374 424.5 374H330Q300 374 300 282",
    delay: "-1.85s",
  },
];

export default function PublishTrustAndServices() {
  const storyRef = useRef<HTMLElement>(null);

  // Port motion.js scroll-driven SAP assembly
  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (x: number) => Math.min(1, Math.max(0, x));
    const cards = Array.from(story.querySelectorAll<SVGGElement>(".terminal")).map(
      (node) => {
        const nums = (node.dataset.pos || "0 0 0 0 0").split(" ").map(Number);
        return {
          node,
          x: nums[0],
          y: nums[1],
          dx: nums[2],
          dy: nums[3],
          r: nums[4],
        };
      },
    );
    const wires = Array.from(story.querySelectorAll<SVGGElement>(".wire"));
    const rows = Array.from(story.querySelectorAll<HTMLAnchorElement>(".service-list a"));
    const chip = story.querySelector<SVGGElement>(".processor");

    function assemble(p: number) {
      const stage = Math.round(p * 3);
      rows.forEach((a, i) => a.classList.toggle("lit", stage === i));
      const offsets = [0, 0, 0.55, 0.55, 1.45, 2.2];
      cards.forEach(({ node, x, y, dx, dy, r }, i) => {
        const t = clamp((p * 3 - offsets[i] + 0.2) / 0.91);
        const loose = 1 - t * t * (3 - 2 * t);
        node.setAttribute(
          "transform",
          `translate(${x + dx * loose} ${y + dy * loose}) rotate(${r * loose})`,
        );
        const dot = node.lastElementChild as SVGElement | null;
        if (dot) dot.style.opacity = String(t);
        const w = wires[i];
        if (w) {
          const [base, line, pulse] = Array.from(w.children) as SVGElement[];
          if (base) base.style.opacity = String(t);
          if (line) line.style.strokeDashoffset = String(1 - t);
          if (pulse) pulse.style.opacity = String(clamp(5 * t - 4));
        }
      });
      if (chip) {
        chip.style.transform = `scale(${0.65 + 0.35 * clamp(p * 3)})`;
      }
    }

    let frame = 0;
    let progress = -1;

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
      const target = reduced.matches ? 1 : position(story!);
      progress =
        progress < 0 || Math.abs(target - progress) < 0.0005
          ? target
          : progress + 0.14 * (target - progress);
      assemble(progress);
      if (progress !== target) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function setup() {
      if (!rows.some((a) => a.classList.contains("lit"))) assemble(0);
      story!.style.setProperty("--travel", "155svh");
      story!.classList.add("pinned");
      const box = story!.firstElementChild as HTMLElement | null;
      if (
        !box ||
        getComputedStyle(box).position !== "sticky" ||
        Array.from(box.children).some(
          (child) =>
            (child as HTMLElement).offsetTop + (child as HTMLElement).offsetHeight >
            box.clientHeight + 1,
        )
      ) {
        story!.classList.remove("pinned");
      }
      schedule();
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        e.target.classList.toggle("nx-active", e.isIntersecting);
        if (e.isIntersecting) e.target.classList.add("nx-visible");
      });
    });
    io.observe(story);

    setup();
    document.fonts?.ready.then(setup);
    window.addEventListener("resize", setup);
    window.addEventListener("scroll", schedule, { passive: true });
    reduced.addEventListener("change", setup);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("resize", setup);
      window.removeEventListener("scroll", schedule);
      reduced.removeEventListener("change", setup);
    };
  }, []);

  return (
    <>
      {/* 2. TRUST / CLIENTS MARQUEE + STATS */}
      <section className="trust" id="clients" aria-labelledby="clients-h">
        <div className="wrap">
          <h2 id="clients-h" className="trust-head rv">
            Trusted by <b>businesses</b> across India
          </h2>
        </div>

        <div className="marquee" id="mq1">
          <div className="track" style={{ ["--dur" as string]: "85s" }}>
            {LOGOS.map(([file, name, w, h]) => (
              <div className="lg-card" key={name}>
                <Image
                  src={`/assets/clients/trim/${file}`}
                  alt={name}
                  width={w}
                  height={h}
                  sizes="140px"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <div
            className="track"
            style={{ ["--dur" as string]: "85s" }}
            aria-hidden="true"
          >
            {LOGOS.map(([file, name, w, h]) => (
              <div className="lg-card" key={`dup-${name}`}>
                <Image
                  src={`/assets/clients/trim/${file}`}
                  alt=""
                  width={w}
                  height={h}
                  sizes="140px"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="wrap">
          <ul className="stats">
            <li className="stat rv">
              <strong>
                <span className="count" data-to="30">
                  30
                </span>
                +
              </strong>
              <span>Clients across industries</span>
            </li>
            <li className="stat rv d1">
              <strong>
                <span className="count" data-to="1000">
                  1000
                </span>
                +
              </strong>
              <span>Live retail stores</span>
            </li>
            <li className="stat rv d2">
              <strong>
                <span className="count" data-to="15">
                  15
                </span>
                +
              </strong>
              <span>Years of experience</span>
            </li>
            <li className="stat rv d3">
              <strong>
                <span className="count" data-to="2000">
                  2000
                </span>
                +
              </strong>
              <span>SAP users</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 3. CONNECT YOUR BUSINESS WITH SAP BUSINESS ONE */}
      <section ref={storyRef} id="problem" className="nx service-story">
        <div className="wrap" id="platform">
          <div className="service-title">
            <small>Techative services</small>
            <h2>
              Connect your business
              <br />
              with <em>SAP Business One</em>
            </h2>
            <div className="service-list">
              <Link href="/services/sap-b1">
                <div>
                  <h3>Implementation</h3>
                  <p>
                    We move your data, configure purchasing, production and
                    finance, then test a full order with your team.
                  </p>
                </div>
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </Link>
              <a href="#products">
                <div>
                  <h3>Integrations and add-ons</h3>
                  <p>
                    Connect checkout, warehouse scanners, GST invoicing and
                    reporting to SAP. We can also link your existing software.
                  </p>
                </div>
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>
              <Link href="/services/chatbot-development">
                <div>
                  <h3>Custom chatbots</h3>
                  <p>
                    Let staff look up orders and approve requests in WhatsApp or
                    Teams, using their SAP permissions.
                  </p>
                </div>
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </Link>
              <Link href="/support">
                <div>
                  <h3>Training and support</h3>
                  <p>
                    Get help with posting errors, train new staff and adapt
                    workflows as you open branches.
                  </p>
                </div>
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </Link>
            </div>
            <a href="#contact">
              Talk to a consultant{" "}
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
          </div>

          <svg
            className="assembly"
            aria-hidden="true"
            viewBox="0 0 600 570"
            textAnchor="middle"
          >
            <defs>
              <linearGradient id="coreFace" x2=".9" y2="1">
                <stop stopColor="#40c6ff" />
                <stop offset=".48" stopColor="#216bef" />
                <stop offset="1" stopColor="#122e92" />
              </linearGradient>
              <linearGradient id="tileFace" x2="0" y2="1">
                <stop stopColor="white" />
                <stop offset="1" stopColor="#edf5ff" />
              </linearGradient>
            </defs>

            <g fill="none" stroke="#b0d5ff" opacity=".55">
              <circle cx="300" cy="282" r="158" />
              <circle cx="300" cy="282" r="213" strokeDasharray="2 8" />
              <circle cx="300" cy="282" r="269" />
            </g>

            <g fill="none" strokeWidth="2" strokeLinecap="round">
              {TERMINAL_WIRES.map((wire, idx) => (
                <g className="wire" key={idx}>
                  <path d={wire.d} stroke="#c6daf6" />
                  <path
                    d={wire.d}
                    pathLength={1}
                    stroke="#328aff"
                    strokeDasharray="1"
                  />
                  <path
                    className="signal"
                    d={wire.d}
                    stroke="#00d2ff"
                    strokeWidth="5"
                    strokeDasharray="15 310"
                    style={{ animationDelay: wire.delay }}
                  />
                </g>
              ))}
            </g>

            <g
              className="terminal"
              data-pos="134 83 -38 45 -13"
              transform="translate(134 83)"
            >
              <rect x="-69" y="-54" width="138" height="116" rx="21" fill="#cfdef2" />
              <rect
                x="-69"
                y="-59"
                width="138"
                height="116"
                rx="21"
                fill="url(#tileFace)"
                stroke="white"
                strokeWidth="2"
              />
              <g
                transform="translate(0 -14) scale(.86)"
                stroke="#235bc0"
                strokeWidth="3.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M-27 -23H27V27L19 22L10 27L0 22L-10 27L-19 22L-27 27Z"
                  fill="#eff6ff"
                />
                <path d="M-16 -11H14M-16 0H3M-16 11H16" />
              </g>
              <text y="37">Purchasing</text>
              <circle cx="52" cy="-42" r="5" fill="#0ab89a" />
            </g>

            <g
              className="terminal"
              data-pos="466 83 33 54 12"
              transform="translate(466 83)"
            >
              <rect x="-69" y="-54" width="138" height="116" rx="21" fill="#cfdef2" />
              <rect
                x="-69"
                y="-59"
                width="138"
                height="116"
                rx="21"
                fill="url(#tileFace)"
                stroke="white"
                strokeWidth="2"
              />
              <g
                transform="translate(0 -14) scale(.86)"
                stroke="#235bc0"
                strokeWidth="3.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M-30 22V-6L-8 -19V-6L10 -17V-6H18V-25H28V22Z"
                  fill="#d7ebff"
                />
                <path d="M-19 6H-15M-4 6H0M11 6H15" />
              </g>
              <text y="37">Production</text>
              <circle cx="52" cy="-42" r="5" fill="#0ab89a" />
            </g>

            <g
              className="terminal"
              data-pos="82 282 43 -4 11"
              transform="translate(82 282)"
            >
              <rect x="-69" y="-54" width="138" height="116" rx="21" fill="#cfdef2" />
              <rect
                x="-69"
                y="-59"
                width="138"
                height="116"
                rx="21"
                fill="url(#tileFace)"
                stroke="white"
                strokeWidth="2"
              />
              <g
                transform="translate(0 -14) scale(.86)"
                stroke="#235bc0"
                strokeWidth="3.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M-27 -17L0 -29L27 -17V13L0 29L-27 13Z" fill="#d7ebff" />
                <path d="M-27 -17L0 -3L27 -17M0 -3V29M-14 -23L14 -10V0" />
              </g>
              <text y="37">Warehouse</text>
              <circle cx="52" cy="-42" r="5" fill="#0ab89a" />
            </g>

            <g
              className="terminal"
              data-pos="518 282 -38 14 -9"
              transform="translate(518 282)"
            >
              <rect x="-69" y="-54" width="138" height="116" rx="21" fill="#cfdef2" />
              <rect
                x="-69"
                y="-59"
                width="138"
                height="116"
                rx="21"
                fill="url(#tileFace)"
                stroke="white"
                strokeWidth="2"
              />
              <g
                transform="translate(0 -14) scale(.86)"
                stroke="#235bc0"
                strokeWidth="3.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M-28 23H29M-21 12V1M-3 12V-10M15 12V-19"
                  strokeWidth="7"
                />
                <path d="M-29 -11L-12 -25L-5 -21L8 -30" stroke="#00a58c" />
              </g>
              <text y="37">Finance</text>
              <circle cx="52" cy="-42" r="5" fill="#0ab89a" />
            </g>

            <g
              className="terminal"
              data-pos="134 481 48 -31 9"
              transform="translate(134 481)"
            >
              <rect x="-69" y="-54" width="138" height="116" rx="21" fill="#cfdef2" />
              <rect
                x="-69"
                y="-59"
                width="138"
                height="116"
                rx="21"
                fill="url(#tileFace)"
                stroke="white"
                strokeWidth="2"
              />
              <g
                transform="translate(0 -14) scale(.86)"
                stroke="#235bc0"
                strokeWidth="3.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M-28 28V-13Q-28 -23 -17 -23H16Q28 -23 28 -11V7Q28 17 17 17H-13Z"
                  fill="#cbf7ed"
                  stroke="#079c85"
                />
                <path d="M-15 -8H14M-15 3H4" stroke="#079c85" />
              </g>
              <text y="37">Approvals</text>
              <circle cx="52" cy="-42" r="5" fill="#0ab89a" />
            </g>

            <g
              className="terminal"
              data-pos="466 481 -42 -30 -14"
              transform="translate(466 481)"
            >
              <rect x="-69" y="-54" width="138" height="116" rx="21" fill="#cfdef2" />
              <rect
                x="-69"
                y="-59"
                width="138"
                height="116"
                rx="21"
                fill="url(#tileFace)"
                stroke="white"
                strokeWidth="2"
              />
              <g
                transform="translate(0 -14) scale(.86)"
                stroke="#235bc0"
                strokeWidth="3.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M-25 8V-3A25 25 0 0 1 25 -3V9Q25 25 6 25M-25 -4H-16V13H-25ZM25 -4H16V13H25Z" />
                <path d="M-9 0L-3 6L8 -6" stroke="#00a58c" />
              </g>
              <text y="37">Support</text>
              <circle cx="52" cy="-42" r="5" fill="#0ab89a" />
            </g>

            <g transform="translate(300 282)">
              <g className="processor">
                <rect
                  x="-105"
                  y="-67"
                  width="210"
                  height="155"
                  rx="36"
                  fill="#87b9fd"
                  opacity=".5"
                />
                <rect
                  x="-100"
                  y="-71"
                  width="200"
                  height="150"
                  rx="34"
                  fill="#173eb6"
                  stroke="#71deff"
                  strokeWidth="3"
                />
                <rect
                  x="-100"
                  y="-78"
                  width="200"
                  height="148"
                  rx="34"
                  fill="url(#coreFace)"
                  stroke="#a3eaff"
                  strokeWidth="2"
                />
                <path d="M-23 -51H23L0 -13Z" fill="white" />
                <path d="M0 -13V-51H23Z" fill="#9feeff" />
                <text fill="white" fontSize="29" y="19">
                  SAP
                </text>
                <text fill="white" y="46" fontSize="20">
                  Business One
                </text>
              </g>
            </g>
          </svg>
        </div>
      </section>

      {/* 4. NEXATIV INTEGRATIONS WALKTHROUGH */}
      <PublishNexativWalkSection />
    </>
  );
}
