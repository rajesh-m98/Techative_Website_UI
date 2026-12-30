import React from "react";
import Link from "next/link";

export type VizRow = {
  icon: string;
  title: string;
  subtitle: string;
  delay: string;
};

export function PublishHeroViz({
  title,
  subtitle,
  rows,
  logoSrc,
}: {
  title: string;
  subtitle: string;
  rows: VizRow[];
  logoSrc?: string;
}) {
  return (
    <div className="pviz rv d2" aria-hidden="true">
      {logoSrc && (
        <div className="plogo-panel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="" width={600} height={111} />
        </div>
      )}
      <div className="pviz-hd">
        <span>
          <b>{title}</b>
          <small>{subtitle}</small>
        </span>
        <span className="live">Live</span>
      </div>
      {rows.map((r) => (
        <div
          key={r.title}
          className="prow"
          style={{ ["--d" as string]: r.delay }}
        >
          <span className="pi">
            <svg aria-hidden="true">
              <use href={`#${r.icon}`} />
            </svg>
          </span>
          <span>
            <b>{r.title}</b>
            <small>{r.subtitle}</small>
          </span>
          <span className="ok">
            <svg aria-hidden="true">
              <use href="#i-check" />
            </svg>
          </span>
        </div>
      ))}
      <div className="pviz-ft">
        <svg className="spark" viewBox="0 0 200 34" preserveAspectRatio="none">
          <defs>
            <linearGradient id="sg" x1="0" x2="1">
              <stop offset="0" stopColor="#3a5fb0" />
              <stop offset="1" stopColor="#7fd6f7" />
            </linearGradient>
            <linearGradient id="sa" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#3b8fd6" stopOpacity=".35" />
              <stop offset="1" stopColor="#3b8fd6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className="area"
            d="M2 30 C30 28 40 22 60 23 S95 14 115 16 S150 8 170 9 S190 4 198 3 V34 H2Z"
          />
          <path d="M2 30 C30 28 40 22 60 23 S95 14 115 16 S150 8 170 9 S190 4 198 3" />
        </svg>
        <span>Illustrative</span>
      </div>
    </div>
  );
}

export function PublishDeliverySteps() {
  return (
    <section className="pad-s" aria-labelledby="st-h">
      <div className="wrap">
        <div className="sec-h">
          <span className="eyebrow rv">How we deliver</span>
          <h2 className="split" id="st-h">
            How implementation works
          </h2>
          <p className="lead rv d1">
            Book a tailored walkthrough. We stay with you after go-live.
          </p>
        </div>
        <ol className="xsteps">
          <li className="xstep">
            <span className="num">01</span>
            <h3>Free consulting &amp; demo</h3>
            <p>
              Map pain points first and watch SAP B1 running scenarios from your
              business.
            </p>
          </li>
          <li className="xstep">
            <span className="num">02</span>
            <h3>Process blueprinting</h3>
            <p>
              Clean data migration plan, GST alignment and multi-branch approval
              architecture.
            </p>
          </li>
          <li className="xstep">
            <span className="num">03</span>
            <h3>Integration &amp; go-live</h3>
            <p>
              Real-time SAP Service Layer connectors, barcode WMS scanning and
              store rollout.
            </p>
          </li>
          <li className="xstep">
            <span className="num">04</span>
            <h3>Dedicated SLA support</h3>
            <p>
              Continuous add-ons, performance tuning and an L1/L2/L3 functional
              helpdesk.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function PublishCtaBand({
  heading = "What would you like to improve first?",
  ctaLabel = "Book a free demo",
}: {
  heading?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="pad-s" aria-labelledby="cta-h">
      <div className="wrap">
        <div className="cta-band rv">
          <div>
            <h2 id="cta-h">{heading}</h2>
            <p>
              Choose a task your team handles every day. We’ll walk through it
              together in SAP Business One.
            </p>
          </div>
          <div className="ctas">
            <Link className="btn btn-primary" href="/contact">
              {ctaLabel}{" "}
              <svg className="arr" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </Link>
            <a className="btn btn-ghost" href="tel:+919788882076">
              <svg aria-hidden="true">
                <use href="#i-phone" />
              </svg>
              +91 97888 82076
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
