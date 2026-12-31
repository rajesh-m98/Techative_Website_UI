"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ensureThree, mountFilmStage } from "./publishStageEngine";

const HERO_SPANS = [
  ["From", "shop", "floor"],
  ["to", "storefront."],
  ["One", "system."],
];

function buildReelWords() {
  let wordIndex = 0;
  return HERO_SPANS.map((group, gi) => (
    <React.Fragment key={gi}>
      <span>
        {group.map((word) => {
          const idx = wordIndex++;
          return (
            <React.Fragment key={`${gi}-${idx}`}>
              <span
                className="reel-word"
                aria-hidden="true"
                style={{ ["--d" as string]: `${(idx * 0.075).toFixed(3)}s` }}
              >
                <i>{word}</i>
              </span>{" "}
            </React.Fragment>
          );
        })}
      </span>{" "}
    </React.Fragment>
  ));
}

export default function PublishFilmHero() {
  const filmRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const filmEl = filmRef.current;
    if (!filmEl) return;
    let cancelled = false;
    let started = false;
    let cleanup: (() => void) | undefined;
    let timerId: number | undefined;
    let idleId: number | undefined;

    const startStage = () => {
      if (started || cancelled) return;
      started = true;
      if (timerId !== undefined) window.clearTimeout(timerId);
      const ricCancel = (window as unknown as { cancelIdleCallback?: (id: number) => void })
        .cancelIdleCallback;
      if (idleId !== undefined && ricCancel) ricCancel(idleId);
      interactionEvents.forEach((ev) => window.removeEventListener(ev, startStage));

      ensureThree().then((THREE) => {
        if (cancelled || !filmEl) return;
        if (!THREE) {
          filmEl.classList.add("still");
          const explain = filmEl.querySelector<HTMLElement>(".explain");
          if (explain) (explain as unknown as { inert: boolean }).inert = false;
          return;
        }
        cleanup = mountFilmStage(filmEl, THREE);
      });
    };

    const watchBtn = filmEl.querySelector<HTMLButtonElement>("#watch");
    const onWatchEarly = () => {
      if (!started) {
        filmEl.dataset.autoplay = "1";
        startStage();
      }
    };
    watchBtn?.addEventListener("click", onWatchEarly);

    const interactionEvents = ["pointerdown", "touchstart", "wheel", "scroll", "keydown"] as const;
    interactionEvents.forEach((ev) =>
      window.addEventListener(ev, startStage, { passive: true, once: true }),
    );

    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const isNarrow = window.innerWidth <= 800;
    if (w.requestIdleCallback) {
      idleId = w.requestIdleCallback(startStage, { timeout: isNarrow ? 2800 : 2000 });
    } else {
      timerId = window.setTimeout(startStage, isNarrow ? 2400 : 1600);
    }

    return () => {
      cancelled = true;
      if (timerId !== undefined) window.clearTimeout(timerId);
      if (idleId !== undefined && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      watchBtn?.removeEventListener("click", onWatchEarly);
      interactionEvents.forEach((ev) => window.removeEventListener(ev, startStage));
      cleanup?.();
    };
  }, []);

  return (
    <section ref={filmRef} className="film" aria-labelledby="hero-h">
      <div id="guide">
        <span id="industries" />
      </div>
      <div className="screen">
        <div id="scene" aria-hidden="true" />
        <div className="wrap cin-wrap">
          <div className="opening">
            <span className="kicker">SAP Business One partner · Chennai</span>
            <h1
              id="hero-h"
              aria-label="From shop floor to storefront. One system."
            >
              {buildReelWords()}
            </h1>
            <p>
              Techative implements SAP Business One for manufacturing, apparel,
              trading and retail teams across India.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="#contact">
                Book a free demo　↗
              </a>
              <a href="#guide">Explore industries　↓</a>
            </div>
          </div>

          <div className="explain">
            <div className="sector-pages">
              <article id="sector0">
                <span className="kicker">
                  SAP Business One　/　Manufacturing
                </span>
                <h2>From parts to production</h2>
                <p>
                  Before a run, check the bill of materials against available
                  stock. As parts reach the line, record what the team uses and
                  how many units it completes in SAP Business One.
                </p>
                <Link className="link" href="/industries/manufacturing-erp">
                  Manufacturing ERP　↗
                </Link>
              </article>

              <article id="sector1">
                <span className="kicker">SAP Business One　/　Apparel</span>
                <h2>Track each style and size</h2>
                <p>
                  Follow one fabric lot from cutting to stitching. Match the
                  finished garments to the buyer’s order by style, colour and
                  size before dispatch.
                </p>
                <Link className="link" href="/industries/apparel-erp">
                  Apparel ERP　↗
                </Link>
              </article>

              <article id="sector2">
                <span className="kicker">SAP Business One　/　Trading</span>
                <h2>Know the margin before dispatch</h2>
                <p>
                  Reserve steel coils for a customer order. Subtract purchase
                  and freight costs from the selling price to check the margin
                  before the truck leaves.
                </p>
                <Link className="link" href="/industries/trading-erp">
                  Trading ERP　↗
                </Link>
              </article>

              <article id="sector3">
                <span className="kicker">SAP Business One　/　Retail</span>
                <h2>From checkout to restock</h2>
                <p>
                  A sale at the counter updates branch stock in SAP Business One.
                  Check other stores for available units before placing a
                  replenishment order.
                </p>
                <Link className="link" href="/industries/retail-erp">
                  Retail ERP　↗
                </Link>
              </article>
            </div>

            <nav className="sector-tabs" aria-label="Industry scenes">
              <button type="button" aria-controls="sector0">
                <span>01</span> Manufacturing
              </button>
              <button type="button" aria-controls="sector1">
                <span>02</span> Apparel
              </button>
              <button type="button" aria-controls="sector2">
                <span>03</span> Trading
              </button>
              <button type="button" aria-controls="sector3">
                <span>04</span> Retail
              </button>
            </nav>
          </div>
        </div>

        <div className="cin-bar wrap">
          <button type="button" id="watch">
            Play the journey　▷
          </button>
          <span>
            <i />
          </span>
          <a href="#clients">Skip　↓</a>
        </div>
      </div>
    </section>
  );
}
