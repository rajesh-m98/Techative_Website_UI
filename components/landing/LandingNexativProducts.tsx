"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const NEXATIV_PRODUCTS = [
  {
    href: "/products/nexativ-pos",
    img: "/landing/nexativ-pos.webp",
    w: 460,
    h: 85,
    alt: "Nexativ POS logo",
    title: "Nexativ POS",
    badge: "1000+ stores",
    desc: "Online and hybrid retail billing with dynamic promotions and vendor rebates that writes straight into SAP Business One.",
    cta: "Explore Nexativ POS",
  },
  {
    href: "/products/nexativ-ai",
    img: "/landing/nexativ-ai.webp",
    w: 460,
    h: 97,
    alt: "Nexativ AI logo",
    title: "Nexativ AI",
    badge: "",
    desc: "Role-scoped SAP Business One copilot for live stock lookups, invoice reminders, order creation, and management approvals.",
    cta: "Explore Nexativ AI",
  },
  {
    href: "/products/nexativ-app",
    img: "/landing/nexativ-app.webp",
    w: 460,
    h: 96,
    alt: "Nexativ App logo",
    title: "Nexativ App",
    badge: "Android & Field Ops",
    desc: "Mobile warehouse scanning, field-sales order booking, delivery POD, and instant approval workflows synced with SAP B1.",
    cta: "Explore Nexativ App",
  },
];

export default function LandingNexativProducts() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".lp-prod"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (reduce || isMobile) {
      cards.forEach((c) => {
        c.style.transitionDelay = "0s";
        c.classList.add("in");
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.14 },
    );

    cards.forEach((c, idx) => {
      c.style.transitionDelay = `${idx * 0.09}s`;
      io.observe(c);
    });

    return () => io.disconnect();
  }, []);

  return (
    <section
      className="lp-pad lp-light"
      id="products"
      aria-labelledby="prod-h"
    >
      <div className="lp-wrap">
        <div className="lp-sec-h">
          <span className="lp-eyebrow lp-rv">
            Nexativ · products by Techative
          </span>
          <h2 id="prod-h" className="lp-split">
            Our own products for SAP Business One
          </h2>
          <p className="lp-lead lp-rv lp-d1">
            Nexativ is the product family Techative builds natively on SAP
            Business One: a retail &amp; hybrid point of sale, an enterprise AI
            copilot, and a mobile operations app.
          </p>
        </div>

        <div ref={gridRef} className="lp-prod-grid">
          {NEXATIV_PRODUCTS.map((item) => (
            <Link key={item.href} className="lp-prod lp-rv" href={item.href}>
              <span className="lp-prod-pl">
                {item.badge ? (
                  <span className="lp-prod-badge">{item.badge}</span>
                ) : null}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.img}
                  alt={item.alt}
                  width={item.w}
                  height={item.h}
                  loading="lazy"
                />
              </span>
              <span className="lp-prod-bd">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className="lp-link">
                  {item.cta}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
