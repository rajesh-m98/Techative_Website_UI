"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import ProtectedEmailLink from "@/components/common/ProtectedEmailLink";
import { OFFICE_ADDRESS, OFFICE_MAP_URL } from "@/components/landing/LandingData";

const SEAL_ROWS = [0, 1, 2, 3].flatMap((row) =>
  Array.from({ length: 7 - row * 2 }, (_, col) => ({
    key: `${row}-${col}`,
    x: 15 + row * 13 + col * 13,
    y: 12 + row * 22,
    flip: col % 2 === 1,
    fill:
      row === 3
        ? "#ff9447"
        : ["#2e6cd7", "#5ac7fa", "#3088f6"][(col + row) % 3],
  })),
);

export default function Footer() {
  const ftrRef = useRef<HTMLElement>(null);
  const sealRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ftrEl = ftrRef.current;
    const sealEl = sealRef.current;
    if (!ftrEl || !sealEl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const facets = Array.from(sealEl.querySelectorAll<SVGGElement>(".seal g"));

    const io = new IntersectionObserver((items) => {
      items.forEach((e) => ftrEl.classList.toggle("in-view", e.isIntersecting));
    });
    io.observe(ftrEl);

    let frame = 0;
    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      const f = !reduce.matches
        ? Math.max(
            0,
            Math.min(
              1,
              (vh * 1 - sealEl.getBoundingClientRect().top) / (vh * (1 - 0.83)),
            ),
          )
        : 1;
      facets.forEach((el, i) => {
        const a = 1 - Math.max(0, Math.min(1, f * 2 - i / 16));
        el.style.translate = `${a * (i % 2 ? -130 : 130)}px ${-a * (i % 5) * 10}px`;
        el.style.opacity = String(1 - a);
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const handleReturnHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
    document.querySelector<HTMLElement>("header .logo")?.focus({
      preventScroll: true,
    });
  };

  return (
    <footer className="ftr" ref={ftrRef}>
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <Link href="/" className="logo" aria-label="Techative home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/techative-logo-white.png"
                alt="Techative"
                width={760}
                height={100}
              />
            </Link>
            <p className="about">
              SAP Business One partner in Chennai and creator of the Nexativ suite.
            </p>
            <div className="social">
              <a
                href="https://www.linkedin.com/company/techativesolutionspvtltd/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label="Techative on LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/techativesolutions/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label="Techative on Instagram"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          <nav aria-labelledby="f-sol">
            <h3 id="f-sol">Solutions</h3>
            <ul>
              <li>
                <Link href="/services/sap-b1">SAP Business One</Link>
              </li>
              <li>
                <Link href="/products/nexativ-ai">Nexativ AI</Link>
              </li>
              <li>
                <Link href="/products/nexativ-pos">Nexativ POS</Link>
              </li>
              <li>
                <Link href="/services/wms-integration">Nexativ WMS</Link>
              </li>
              <li>
                <Link href="/products/nexativ-app">Nexativ App</Link>
              </li>
              <li>
                <Link href="/services/power-bi">Nexativ BI</Link>
              </li>
              <li>
                <Link href="/services/chatbot-development">
                  Chatbot development
                </Link>
              </li>
              <li>
                <Link href="/support">SAP support</Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="f-co">
            <h3 id="f-co">Company</h3>
            <ul>
              <li>
                <Link href="/about">About us</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
              <li>
                <Link href="/insights/case-studies">Case studies</Link>
              </li>
              <li>
                <Link href="/insights/blog">Insights</Link>
              </li>
              <li>
                <Link href="/products">Nexativ products</Link>
              </li>
              <li>
                <Link href="/#faq">FAQ</Link>
              </li>
              <li>
                <Link href="/#stories">Customer stories</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="f-sup">
            <h3 id="f-sup">Support</h3>
            <ul>
              <li>
                <Link href="/support">Client support portal</Link>
              </li>
              <li>
                <a href="tel:+919788882076">+91 97888 82076</a>
              </li>
              <li>
                <ProtectedEmailLink />
              </li>
            </ul>
          </nav>
        </div>

        <a
          href="#hero-h"
          ref={sealRef}
          onClick={handleReturnHome}
          className="return-home"
          aria-label="Back to top"
        >
          <svg className="seal" viewBox="0 0 120 100" aria-hidden="true">
            {SEAL_ROWS.map((facet) => (
              <g key={facet.key} transform={`translate(${facet.x} ${facet.y})`}>
                <path
                  d="M-12 0H12L0 20Z"
                  transform={facet.flip ? "translate(0 20) rotate(180)" : undefined}
                  fill={facet.fill}
                />
              </g>
            ))}
          </svg>
          Back to top ↑
        </a>

        <div className="ftr-bot">
          <span>
            © {new Date().getFullYear()} Techative Solutions Private Limited. All
            rights reserved.
          </span>
          <a
            href={OFFICE_MAP_URL}
            target="_blank"
            rel="noopener noreferrer nofollow"
            title="Navigate to Techative Solutions on Google Maps"
          >
            {OFFICE_ADDRESS}
          </a>
        </div>
      </div>
    </footer>
  );
}
