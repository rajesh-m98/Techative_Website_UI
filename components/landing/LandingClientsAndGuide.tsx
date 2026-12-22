"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CLIENT_LOGOS,
  /* CLIENT_SECTORS, */
  GUIDE_VIDEOS,
} from "./LandingData";
import { startWireframeCube } from "./LandingCanvasHelpers";

function extractLogoGlow(
  src: string,
  cache: Record<string, Promise<string> | undefined>,
): Promise<string> {
  const cached = cache[src];
  if (cached) return cached;
  const promise = new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 48;
        canvas.height = 48;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return resolve("#2563eb");
        ctx.drawImage(img, 0, 0, 48, 48);
        const data = ctx.getImageData(0, 0, 48, 48).data;
        const buckets: Record<string, [number, number, number, number]> = {};
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          if (data[i + 3] < 200) continue;
          const mx = Math.max(r, g, b);
          const mn = Math.min(r, g, b);
          if (mx - mn < 45 || mx < 60) continue;
          const key = `${r >> 5},${g >> 5},${b >> 5}`;
          const bkt = buckets[key] || (buckets[key] = [0, 0, 0, 0]);
          bkt[0] += r;
          bkt[1] += g;
          bkt[2] += b;
          bkt[3] += 1;
        }
        let best: [number, number, number, number] | null = null;
        for (const k in buckets) {
          if (!best || buckets[k][3] > best[3]) best = buckets[k];
        }
        if (!best) return resolve("#2563eb");
        resolve(
          `rgb(${(best[0] / best[3]) | 0},${(best[1] / best[3]) | 0},${(best[2] / best[3]) | 0
          })`,
        );
      } catch {
        resolve("#2563eb");
      }
    };
    img.onerror = () => resolve("#2563eb");
    img.src = src;
  });
  return (cache[src] = promise);
}

export default function LandingClientsAndGuide() {
  const router = useRouter();
  const trustRef = useRef<HTMLElement>(null);
  const guideStageRef = useRef<HTMLDivElement>(null);
  const wireRef = useRef<HTMLCanvasElement>(null);
  const smapSvgRef = useRef<SVGSVGElement>(null);
  const smapMapRef = useRef<HTMLDivElement>(null);
  const smapListRef = useRef<HTMLUListElement>(null);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const glowCacheRef = useRef<Record<string, Promise<string>>>({});

  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [inViewGuide, setInViewGuide] = useState(false);
  const [previewPaused, setPreviewPaused] = useState(false);
  /* Commented out placeholderNotice state (play button overlay removed per request)
  const [placeholderNotice, setPlaceholderNotice] = useState<
    Record<number, boolean>
  >({});
  */
  const [counts, setCounts] = useState([30, 400, 15]);

  const row1 = CLIENT_LOGOS.filter((_, i) => i % 2 === 0);
  const row2 = CLIENT_LOGOS.filter((_, i) => i % 2 === 1);

  // Dynamic hover glow color from each client logo + count-up stats
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    if (!isMobile && !reduce && wireRef.current) {
      cleanups.push(startWireframeCube(wireRef.current));
    }

    const el = trustRef.current;
    if (!el) return () => cleanups.forEach((fn) => fn());

    const cards = isMobile
      ? []
      : Array.from(el.querySelectorAll<HTMLElement>(".lp-lg-card"));
    const onCardMove = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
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

    if (!isMobile) {
      cards.forEach((card) => {
        const img = card.querySelector("img");
        const src = img?.getAttribute("src");
        if (src) {
          extractLogoGlow(src, glowCacheRef.current).then((color) => {
            card.style.setProperty("--g", color);
          });
        }
        card.addEventListener("pointermove", onCardMove);
        card.addEventListener("pointerleave", onCardLeave);
      });
    }

    if (reduce) {
      return () => {
        cleanups.forEach((fn) => fn());
        cards.forEach((card) => {
          card.removeEventListener("pointermove", onCardMove);
          card.removeEventListener("pointerleave", onCardLeave);
        });
      };
    }

    const statsEl = el.querySelector<HTMLElement>(".lp-stats") ?? el;
    let animated = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated) return;
        animated = true;
        io.disconnect();
        const targets = [30, 400, 15];
        const t0 = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setCounts(targets.map((val) => Math.round(val * eased)));
          if (p < 1) requestAnimationFrame(tick);
        };
        setCounts([0, 0, 0]);
        requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );
    io.observe(statsEl);
    return () => {
      io.disconnect();
      cleanups.forEach((fn) => fn());
      cards.forEach((card) => {
        card.removeEventListener("pointermove", onCardMove);
        card.removeEventListener("pointerleave", onCardLeave);
      });
    };
  }, []);

  // Dotted India presence map lighting up South & West states on scroll
  useEffect(() => {
    const svg = smapSvgRef.current;
    if (!svg) return;
    if (window.matchMedia("(max-width: 767px)").matches) {
      svg.innerHTML = "";
      return;
    }

    svg.innerHTML = "";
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

    const INDIA: [number, number][] = [
      [68.2, 23.7], [68.8, 22.3], [70, 20.9], [72.6, 21.3], [72.8, 19],
      [73.4, 16], [74.1, 14.8], [74.8, 12.9], [75.8, 11.3], [76.3, 9.5],
      [77.5, 8.1], [78.2, 8.9], [79.3, 10.3], [79.9, 11.9], [80.3, 13.1],
      [80.1, 15.5], [81.3, 16.4], [82.3, 17], [84, 18.3], [85.8, 19.8],
      [86.9, 21], [87.9, 21.8], [88.8, 21.6], [89, 22.5], [88.7, 24.2],
      [88.1, 24.8], [88.4, 26.2], [89.8, 25.9], [92, 25.1], [92.3, 24],
      [92.5, 22.6], [93.2, 22.4], [93.4, 24], [94.6, 25.5], [95.2, 26.6],
      [97, 27.8], [96, 29], [94.4, 29.3], [92, 27.8], [89.8, 26.8],
      [88.8, 27.3], [88.1, 27.9], [88, 26.6], [85.5, 26.7], [84.1, 27.4],
      [83, 27.4], [81.8, 27.9], [80.1, 28.8], [81, 30.2], [79.3, 31],
      [78.8, 32.4], [79.5, 32.8], [79.2, 35], [77.8, 35.5], [76, 35.8],
      [74.6, 35], [73.9, 34.5], [74.2, 33.1], [74.6, 32.5], [75.3, 32.2],
      [74.6, 31], [73.9, 30], [73.3, 29], [72.3, 28], [70.8, 27.7],
      [70, 27], [70.6, 25.7], [71.1, 24.6], [69.3, 24.3],
    ];
    const STATES: Record<string, { n: string; c: [number, number]; p: [number, number][] }> = {
      kl: {
        n: "Kerala",
        c: [76.2, 10.4],
        p: [[74.9, 12.7], [75.9, 12.4], [76.4, 11.6], [76.9, 10.8], [77.3, 9.6], [77.5, 8.2], [76.9, 8.3], [76.2, 9.6], [75.7, 11], [75.2, 11.9]],
      },
      tn: {
        n: "Tamil Nadu",
        c: [78.4, 11],
        p: [[77.5, 8.1], [78.2, 8.9], [79.3, 10.3], [79.9, 11.9], [80.3, 13.5], [79, 13.3], [78.2, 12.6], [77.4, 12], [76.6, 11.6], [76.9, 10.8], [77.3, 9.6]],
      },
      ka: {
        n: "Karnataka",
        c: [76, 14.6],
        p: [[74.6, 12.7], [74.1, 14.9], [74.3, 15.8], [74.8, 16.6], [75.5, 17.2], [76.5, 17.9], [77.5, 18.4], [77.6, 17], [77.2, 16], [77.6, 15], [78.3, 13.8], [78.4, 12.8], [77.6, 12.2], [76.6, 11.6], [75.9, 12.4]],
      },
      ap: {
        n: "Andhra Pradesh",
        c: [79.6, 15.6],
        p: [[80.3, 13.5], [80.1, 15.5], [81.3, 16.4], [82.3, 17], [84, 18.3], [84.7, 19.1], [83.4, 19], [82.3, 18.4], [81, 17.6], [80, 17], [78.6, 16], [77.3, 15.9], [77.6, 15], [78.3, 13.8], [78.4, 12.8], [79, 13.3]],
      },
      mh: {
        n: "Maharashtra",
        c: [76.2, 19.4],
        p: [[72.7, 20.2], [72.8, 19], [73.4, 16], [74, 15.7], [74.3, 15.8], [74.8, 16.6], [75.5, 17.2], [76.5, 17.9], [77.5, 18.4], [78.4, 19.1], [79.8, 19.5], [80.5, 19], [80.8, 20.4], [80.3, 21.5], [78.5, 21.6], [76.5, 21.8], [74.5, 21.9], [73.5, 21.2]],
      },
    };
    const ORDER = ["tn", "kl", "ka", "ap", "mh"];
    const PX = (lo: number, la: number): [number, number] => [(lo - 68) * 20, (37.2 - la) * 21];
    const pip = (x: number, y: number, P: [number, number][]) => {
      let inside = false;
      for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
        const [xi, yi] = P[i];
        const [xj, yj] = P[j];
        if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
          inside = !inside;
        }
      }
      return inside;
    };

    const smG: Record<string, SVGGElement> = {};
    const smArcs: Record<string, SVGPathElement> = {};
    const smDots: Record<string, { e: SVGCircleElement; d: number; on: boolean }[]> = {};
    const bg = mk("g", {}, svg);
    const arcsLayer = mk("g", { class: "arcs" }, svg);
    ORDER.forEach((k) => {
      smG[k] = mk("g", { class: "st", "data-st": k }, svg);
      smDots[k] = [];
    });

    for (let la = 36; la >= 7.8; la -= 0.88) {
      for (let lo = 68.2; lo <= 97.4; lo += 0.88) {
        if (!pip(lo, la, INDIA)) continue;
        const [x, y] = PX(lo, la);
        const k = ORDER.find((s) => pip(lo, la, STATES[s].p));
        if (!k) {
          mk("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 4.4, class: "bd" }, bg);
          continue;
        }
        const c = PX(...STATES[k].c);
        smDots[k].push({
          e: mk("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 4.9, class: "sd" }, smG[k]),
          d: Math.hypot(x - c[0], y - c[1]),
          on: false,
        });
      }
    }

    const [tnX, tnY] = PX(...STATES.tn.c);
    ORDER.forEach((k) => {
      const s = STATES[k];
      const [cx, cy] = PX(...s.c);
      const maxD = Math.max(...smDots[k].map((o) => o.d), 1);
      smDots[k].forEach((o) => {
        o.d /= maxD;
      });
      if (k !== "tn") {
        const mx = (tnX + cx) / 2 + (cx < tnX ? -28 : 26);
        const my = (tnY + cy) / 2 - 22;
        const arc = mk(
          "path",
          {
            d: `M${tnX.toFixed(1)} ${tnY.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)}`,
            class: "arc",
            "data-st": k,
          },
          arcsLayer,
        );
        smArcs[k] = arc;
      }
      mk("circle", { cx, cy, r: 24, class: "ping" }, smG[k]);
      mk("circle", { cx, cy, r: 24, class: "ping ping2" }, smG[k]);
      mk("circle", { cx, cy, r: 5.5, class: "beacon" }, smG[k]);
      const isLeft = ["kl", "ka", "mh"].includes(k);
      const row = smDots[k]
        .map((o) => Number(o.e.getAttribute("cx")))
        .filter((x, j) => Math.abs(Number(smDots[k][j].e.getAttribute("cy")) - cy) < 12);
      const edge = row.length ? (isLeft ? Math.min(...row) : Math.max(...row)) : cx;
      const lx = isLeft ? -14 : edge + 70;
      mk("line", { x1: isLeft ? lx + 8 : lx - 8, y1: cy, x2: isLeft ? edge - 7 : edge + 7, y2: cy, class: "ldr" }, smG[k]);
      const t = mk("text", { x: lx, y: cy + 6, class: "lab", "text-anchor": isLeft ? "end" : "start" }, smG[k]);
      t.textContent = s.n;
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastKey = -2;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = svg.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = reduce
        ? 1
        : Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.62)));
      const mapEl = smapMapRef.current;
      if (mapEl) {
        mapEl.style.setProperty("--map-p", p.toFixed(3));
      }
      const key = Math.round(p * 300);
      if (key === lastKey) return;
      lastKey = key;

      ORDER.forEach((k, i) => {
        const q = Math.min(1, Math.max(0, p * ORDER.length - i));
        smG[k].classList.toggle("on", q > 0);
        smG[k].classList.toggle("now", q > 0 && q < 1);
        if (smArcs[k]) {
          smArcs[k].classList.toggle("on", q > 0);
        }
        const listEl = smapListRef.current;
        const pill = listEl?.children[i] as HTMLElement | undefined;
        if (pill) {
          pill.classList.toggle("on", q > 0);
          pill.classList.toggle(
            "now",
            q > 0 && (q < 1 || (p >= 1 && i === ORDER.length - 1)),
          );
        }
        smDots[k].forEach((o) => {
          const on = q >= Math.min(1, o.d * 0.9 + 0.02);
          if (on !== o.on) {
            o.on = on;
            o.e.classList.toggle("on", on);
          }
        });
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Platform guide visibility observer + cross-section play listener
  useEffect(() => {
    const stageEl = guideStageRef.current;
    if (stageEl) {
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInViewGuide(true);
            io.disconnect();
          }
        },
        { threshold: 0.35 },
      );
      io.observe(stageEl);
      const onPlayGuide = (e: Event) => {
        const idx = (e as CustomEvent<number>).detail ?? 0;
        setActiveVideoIdx(idx);
        setAutoAdvance(false);
        document.getElementById("guide")?.scrollIntoView({ behavior: "smooth" });
      };
      window.addEventListener("techative:play-guide", onPlayGuide);
      return () => {
        io.disconnect();
        window.removeEventListener("techative:play-guide", onPlayGuide);
      };
    }
  }, []);

  // Auto-play active muted preview video (unless stopped) and pause non-active videos
  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === activeVideoIdx && !previewPaused && inViewGuide) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeVideoIdx, previewPaused, inViewGuide]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!inViewGuide || !autoAdvance || reduce) return;
    const timer = setTimeout(() => {
      setActiveVideoIdx((prev) => (prev + 1) % GUIDE_VIDEOS.length);
    }, 7000);
    return () => clearTimeout(timer);
  }, [activeVideoIdx, autoAdvance, inViewGuide]);

  const handleSelectVideo = useCallback((idx: number) => {
    setAutoAdvance(false);
    setPreviewPaused(false);
    setActiveVideoIdx(idx);
  }, []);

  const currentGuide = GUIDE_VIDEOS[activeVideoIdx];

  return (
    <>
      {/* 2. CLIENTS + STATS */}
      <section
        ref={trustRef}
        className="lp-trust"
        id="clients"
        aria-labelledby="clients-h"
      >
        <div className="lp-wrap">
          <h2 id="clients-h" className="lp-trust-head lp-rv">
            Delivering{" "}
            <b>visibility, productivity &amp; profitability</b> for industry
            leaders across India
          </h2>
        </div>

        <div className="lp-marquee-desktop">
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
                      {/* Commented out client name & subtitle per request (logo-only marquee)
                      <span className="lp-lg-text">
                        <b>{name}</b>
                        <small>{CLIENT_SECTORS[file] || "SAP B1 Client"}</small>
                      </span>
                      */}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Single-line seamless animated marquee for mobile viewports */}
        <div className="lp-marquee lp-marquee-mobile">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="lp-track"
              style={{ "--dur": "70s" } as React.CSSProperties}
              aria-hidden={dup === 1}
            >
              {CLIENT_LOGOS.map(([file, name]) => (
                <div key={`m-${dup}-${file}`} className="lp-lg-card">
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
                  {/* Commented out client name & subtitle per request (logo-only marquee)
                  <span className="lp-lg-text">
                    <b>{name}</b>
                    <small>{CLIENT_SECTORS[file] || "SAP B1 Client"}</small>
                  </span>
                  */}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* <div className="lp-wrap lp-smap" id="smap">
          <div className="lp-smap-copy lp-rv">
            <span className="lp-eyebrow">Footprint across India</span>
            <h3>Powering multi-branch enterprises across 5 major states</h3>
            <p>
              Real-time SAP Business One, WMS, and Nexativ POS rollouts across
              Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Maharashtra.
            </p>
            <ul
              ref={smapListRef}
              className="lp-smap-states"
              onMouseLeave={() => setHoveredState(null)}
            >
              {[
                ["tn", "Tamil Nadu", "Chennai HQ & Retail"],
                ["kl", "Kerala", "Electronics & Trade"],
                ["ka", "Karnataka", "200+ Live Stores"],
                ["ap", "Andhra Pradesh", "Distribution & Hub"],
                ["mh", "Maharashtra", "Omnichannel Retail"],
              ].map(([code, state, tag]) => (
                <li
                  key={code}
                  className={hoveredState === code ? "focus" : undefined}
                  onMouseEnter={() => setHoveredState(code)}
                >
                  <span className="nm">
                    <i />
                    {state}
                  </span>
                  <span className="st-tag">{tag}</span>
                </li>
              ))}
            </ul>
          </div>
          <div
            ref={smapMapRef}
            className="lp-smap-map"
            data-focus={hoveredState || ""}
          >
            <svg
              ref={smapSvgRef}
              viewBox="-150 -10 760 650"
              role="img"
              aria-label="Map of India highlighting Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Maharashtra"
            />
          </div>
        </div> */}

        <div className="lp-wrap">
          <ul className="lp-stats">
            <li className="lp-stat lp-rv">
              <strong>{counts[0]}+</strong>
              <span>Clients across industries</span>
            </li>
            <li className="lp-stat lp-rv lp-d1">
              <strong>{counts[1]}+</strong>
              <span>Live retail stores</span>
            </li>
            <li className="lp-stat lp-rv lp-d2">
              <strong>{counts[2]}+</strong>
              {/* Original: Years of experience */}
              <span>Excellence &amp; Expertise</span>
            </li>
            {/* Commented out 2× Partner stat per request
            <li className="lp-stat lp-rv lp-d3">
              <strong>2×</strong>
              <span>SAP Top Selling Partner, South</span>
            </li>
            */}
          </ul>
        </div>
      </section>

      {/* 3. PLATFORM GUIDE VIDEOS */}
      <section
        className="lp-show lp-dark lp-pad"
        id="guide"
        aria-labelledby="guide-h"
      >
        <canvas ref={wireRef} className="lp-wire-bg" aria-hidden="true" />
        <div className="lp-wrap">
          <div className="lp-center">
            <span className="lp-eyebrow lp-rv">Platform guide</span>
            <h2 id="guide-h" className="lp-split">
              See Techative running on SAP Business One
            </h2>
            <p className="lp-lead lp-rv">
              Interactive overview of each suite running on SAP Business One.
            </p>
          </div>

          <div
            className="lp-seg lp-rv"
            role="tablist"
            aria-label="Platform videos"
          >
            {GUIDE_VIDEOS.map((v, idx) => {
              const selected = idx === activeVideoIdx;
              return (
                <button
                  key={v.k}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleSelectVideo(idx)}
                >
                  {v.tab}
                  <span
                    className="prog"
                    style={{
                      transition:
                        selected && autoAdvance && inViewGuide
                          ? "transform 7s linear"
                          : "none",
                      transform:
                        selected && autoAdvance && inViewGuide
                          ? "scaleX(1)"
                          : "scaleX(0)",
                    }}
                  />
                </button>
              );
            })}
          </div>

          <div className="lp-show-grid lp-rv">
            <div className="lp-frame">
              <div className="lp-frame-bar">
                <i />
                <i />
                <i />
                <span>techative.in / {currentGuide.url}</span>
              </div>

              <div ref={guideStageRef} className="lp-stage">
                {GUIDE_VIDEOS.map((v, idx) => {
                  const isOn = idx === activeVideoIdx;
                  return (
                    <div
                      key={v.k}
                      className={`lp-slot${isOn ? " on" : ""}`}
                    >
                      {v.video ? (
                        <div
                          role="link"
                          tabIndex={0}
                          aria-label={`Open ${v.tab} full walkthrough`}
                          className={`lp-preview-stage${previewPaused ? " paused" : ""}`}
                          onClick={() => router.push(v.link[0])}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              router.push(v.link[0]);
                            }
                          }}
                        >
                          <video
                            ref={(el) => {
                              videoRefs.current[idx] = el;
                            }}
                            src={v.video}
                            poster={
                              v.img ? `/landing/media/${v.img}` : undefined
                            }
                            preload="metadata"
                            autoPlay
                            muted
                            loop
                            playsInline
                            aria-label={`${v.kick} preview`}
                          />
                          {previewPaused && (
                            <span className="lp-preview-paused-mark" aria-hidden="true">
                              <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5.14v14l11-7-11-7Z" />
                              </svg>
                            </span>
                          )}
                          <button
                            type="button"
                            className="lp-preview-stop"
                            aria-label={
                              previewPaused
                                ? `Play ${v.tab} preview`
                                : `Pause ${v.tab} preview`
                            }
                            title={previewPaused ? "Play preview" : "Pause preview"}
                            onClick={(e) => {
                              e.stopPropagation();
                              setAutoAdvance(false);
                              const vid = videoRefs.current[idx];
                              setPreviewPaused((prev) => {
                                const next = !prev;
                                if (vid) {
                                  if (next) vid.pause();
                                  else vid.play().catch(() => {});
                                }
                                return next;
                              });
                            }}
                          >
                            {previewPaused ? (
                              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M8 5.14v14l11-7-11-7Z" />
                              </svg>
                            ) : (
                              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <rect x="6" y="5" width="4" height="14" rx="1" />
                                <rect x="14" y="5" width="4" height="14" rx="1" />
                              </svg>
                            )}
                          </button>
                        </div>
                      ) : (
                        <>
                          {v.img ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={`/landing/media/${v.img}`}
                              alt={v.kick}
                              width={1080}
                              height={715}
                              loading="lazy"
                            />
                          ) : (
                            <div className="gen">
                              <svg>
                                <use href="#i-wms" />
                              </svg>
                            </div>
                          )}
                          {/* Live Suite Telemetry Strip */}
                          <div className="lp-stage-hud">
                            <span className="hud-live">
                              <i />
                              Live on SAP B1
                            </span>
                            <span className="hud-title">{v.kick}</span>
                            <span className="hud-metric">{v.pts[0]}</span>
                          </div>
                          {/* Commented out video play button overlay in Platform Guide per request
                          <div className="over">
                            <button
                              type="button"
                              className="lp-bigplay"
                              aria-label={`Play the ${v.tab.toLowerCase()} preview`}
                              onClick={() => {
                                setAutoAdvance(false);
                                setPlaceholderNotice((prev) => ({
                                  ...prev,
                                  [idx]: true,
                                }));
                              }}
                            >
                              <svg>
                                <use href="#i-play" />
                              </svg>
                            </button>
                            <span className="note">
                              {placeholderNotice[idx]
                                ? "Walkthrough video available in live demo"
                                : `${v.tab} suite preview`}
                            </span>
                          </div>
                          */}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lp-show-copy" role="tabpanel" aria-live="polite">
              <div key={currentGuide.k} className="lp-swap">
                <span className="k">{currentGuide.kick}</span>
                <h3>{currentGuide.h}</h3>
                <p>{currentGuide.p}</p>
                <ul>
                  {currentGuide.pts.map((pt) => (
                    <li key={pt}>
                      <svg>
                        <use href="#i-check" />
                      </svg>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <Link className="lp-link" href={currentGuide.link[0]}>
                  {currentGuide.link[1]}
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
