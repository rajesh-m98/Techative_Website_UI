"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CLIENT_LOGOS, CLIENT_SECTORS, GUIDE_VIDEOS } from "./LandingData";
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
          `rgb(${(best[0] / best[3]) | 0},${(best[1] / best[3]) | 0},${
            (best[2] / best[3]) | 0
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
  const trustRef = useRef<HTMLElement>(null);
  const guideStageRef = useRef<HTMLDivElement>(null);
  const wireRef = useRef<HTMLCanvasElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const glowCacheRef = useRef<Record<string, Promise<string>>>({});

  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [inViewGuide, setInViewGuide] = useState(false);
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
    if (wireRef.current) cleanups.push(startWireframeCube(wireRef.current));

    const el = trustRef.current;
    if (!el) return () => cleanups.forEach((fn) => fn());

    const cards = Array.from(el.querySelectorAll<HTMLElement>(".lp-lg-card"));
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

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      return () => {
        cleanups.forEach((fn) => fn());
        cards.forEach((card) => {
          card.removeEventListener("pointermove", onCardMove);
          card.removeEventListener("pointerleave", onCardLeave);
        });
      };
    }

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
        requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cleanups.forEach((fn) => fn());
      cards.forEach((card) => {
        card.removeEventListener("pointermove", onCardMove);
        card.removeEventListener("pointerleave", onCardLeave);
      });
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

  // Pause non-active videos & auto-advance slides
  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (vid && i !== activeVideoIdx) vid.pause();
    });
  }, [activeVideoIdx]);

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
                        alt={dup === 0 ? name : ""}
                        loading="lazy"
                      />
                    </span>
                    <span className="lp-lg-text">
                      <b>{name}</b>
                      <small>{CLIENT_SECTORS[file] || "SAP B1 Client"}</small>
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}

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
            <h2 id="guide-h" className="lp-rv">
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
                        <video
                          ref={(el) => {
                            videoRefs.current[idx] = el;
                          }}
                          src={v.video}
                          poster={
                            v.img ? `/landing/media/${v.img}` : undefined
                          }
                          preload="none"
                          playsInline
                          controls
                          onPlay={() => setAutoAdvance(false)}
                          aria-label={`${v.kick} video`}
                        />
                      ) : (
                        <>
                          {v.img ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={`/landing/media/${v.img}`}
                              alt={v.kick}
                              loading="lazy"
                            />
                          ) : (
                            <div className="gen">
                              <svg>
                                <use href="#i-wms" />
                              </svg>
                            </div>
                          )}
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
