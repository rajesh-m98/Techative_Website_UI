"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  // BROCHURE_URL,
  SUPPORT_PORTAL_URL,
} from "@/components/landing/LandingData";

type HeaderProps = {
  headerWrapperRef?: React.RefObject<HTMLDivElement>;
};

type MenuKey = "industries" | "services" | "clients" | "insights" | null;

export default function Header({ headerWrapperRef }: HeaderProps) {
  const internalRef = useRef<HTMLDivElement>(null);
  const wrapperRef = headerWrapperRef ?? internalRef;
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedAtRef = useRef(0);

  const openMega = (menu: MenuKey) => {
    if (menu && openMenu !== menu) {
      openedAtRef.current = performance.now();
    }
    setOpenMenu(menu);
  };

  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20 || !isHome);
      const maxH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(maxH > 0 ? Math.min(1, Math.max(0, window.scrollY / maxH)) : 0);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setDrawerOpen(false);
      }
    };

    const onClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, [isHome, wrapperRef]);

  const handleEnter = (key: Exclude<MenuKey, null>) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    openMega(key);
  };

  const handleLeave = () => {
    closeTimerRef.current = setTimeout(() => setOpenMenu(null), 160);
  };

  const handleToggleClick = (key: Exclude<MenuKey, null>) => {
    if (openMenu === key && performance.now() - openedAtRef.current > 350) {
      setOpenMenu(null);
    } else {
      openMega(key);
    }
  };

  const closeAll = () => {
    setOpenMenu(null);
    setDrawerOpen(false);
  };

  const handleSelectStory = (index: number) => {
    closeAll();
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("techative:select-story", { detail: index }),
      );
    }
  };

  const contactHref = "/contact";

  return (
    <>
      <div
        className="lp-progress"
        style={{ "--sp": scrollPct } as React.CSSProperties}
        aria-hidden="true"
      />

      <header
        ref={wrapperRef}
        className={`lp-hdr${scrolled ? " scrolled" : ""}${
          openMenu || drawerOpen ? " open" : ""
        }`}
        id="hdr"
      >
        <div className="lp-wrap lp-hdr-row">
          <Link href="/" className="lp-logo" aria-label="Techative home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing/techative-logo-white.png"
              alt="Techative"
              width={760}
              height={100}
            />
          </Link>

          <nav aria-label="Main">
            <ul className="lp-nav">
              {/* INDUSTRIES */}
              <li
                className={openMenu === "industries" ? "on" : ""}
                onMouseEnter={() => handleEnter("industries")}
                onMouseLeave={handleLeave}
              >
                <button
                  type="button"
                  className="lp-nav-btn"
                  aria-expanded={openMenu === "industries"}
                  onClick={() => handleToggleClick("industries")}
                >
                  Industries
                  <svg>
                    <use href="#i-down" />
                  </svg>
                </button>
                <div className="lp-mega">
                  <div className="lp-wrap lp-mega-in">
                    <div className="lp-mega-intro">
                      <h3>Industries</h3>
                      <p>
                        Industry-ready SAP Business One accelerators for how
                        your business actually runs.
                      </p>
                      <Link
                        className="lp-link"
                        style={{ color: "var(--lp-cyan)" }}
                        href={isHome ? "#industries" : "/#industries"}
                        onClick={closeAll}
                      >
                        Compare industries
                        <svg>
                          <use href="#i-arrow" />
                        </svg>
                      </Link>
                    </div>
                    <div className="lp-mega-grid">
                      <Link
                        className="lp-mega-card"
                        href="/industries/retail-erp"
                        onClick={closeAll}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/landing/media/retail.jpg"
                          alt="Retail ERP"
                          loading="lazy"
                        />
                        <span className="t">
                          <b>Retail ERP</b>
                          <span>
                            Multi-store POS, inventory, promotions and vendor
                            rebates
                          </span>
                        </span>
                      </Link>
                      <Link
                        className="lp-mega-card"
                        href="/industries/manufacturing-erp"
                        onClick={closeAll}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/landing/media/Manufacturing.jpg"
                          alt="Manufacturing ERP"
                          loading="lazy"
                        />
                        <span className="t">
                          <b>Manufacturing ERP</b>
                          <span>
                            BOMs, MRP, subcontracting, QC and batch traceability
                          </span>
                        </span>
                      </Link>
                      <Link
                        className="lp-mega-card"
                        href="/industries/apparel-erp"
                        onClick={closeAll}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/landing/media/Textile.jpg"
                          alt="Apparel ERP"
                          loading="lazy"
                        />
                        <span className="t">
                          <b>Apparel ERP</b>
                          <span>
                            Style, colour and size matrix, job work and lot
                            traceability
                          </span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>

              {/* SERVICES */}
              <li
                className={openMenu === "services" ? "on" : ""}
                onMouseEnter={() => handleEnter("services")}
                onMouseLeave={handleLeave}
              >
                <button
                  type="button"
                  className="lp-nav-btn"
                  aria-expanded={openMenu === "services"}
                  onClick={() => handleToggleClick("services")}
                >
                  Services
                  <svg>
                    <use href="#i-down" />
                  </svg>
                </button>
                <div className="lp-mega">
                  <div className="lp-wrap lp-mega-in">
                    <div className="lp-mega-intro">
                      <h3>Services</h3>
                      <p>
                        One partner for ERP, warehouse integration and Power BI
                        analytics on SAP Business One.
                      </p>
                      <Link
                        className="lp-link"
                        style={{ color: "var(--lp-cyan)" }}
                        href={isHome ? "#platform" : "/#platform"}
                        onClick={closeAll}
                      >
                        See how they connect
                        <svg>
                          <use href="#i-arrow" />
                        </svg>
                      </Link>
                    </div>
                    <div className="lp-mega-list">
                      <Link
                        className="lp-mega-item"
                        href="/services/sap-b1"
                        onClick={closeAll}
                      >
                        <span className="lp-ico">
                          <svg>
                            <use href="#i-erp" />
                          </svg>
                        </span>
                        <span>
                          <b>SAP Business One</b>
                          <span>
                            Implementation, HANA analytics and custom add-ons
                          </span>
                        </span>
                      </Link>
                      <Link
                        className="lp-mega-item"
                        href="/services/wms-integration"
                        onClick={closeAll}
                      >
                        <span className="lp-ico">
                          <svg>
                            <use href="#i-wms" />
                          </svg>
                        </span>
                        <span>
                          <b>WMS Integration</b>
                          <span>
                            Barcode and bin sync between SAP B1 and your
                            warehouse
                          </span>
                        </span>
                      </Link>
                      {/* <Link
                        className="lp-mega-item"
                        href="/services/chatbot-development"
                        onClick={closeAll}
                      >
                        <span className="lp-ico">
                          <svg>
                            <use href="#i-chat" />
                          </svg>
                        </span>
                        <span>
                          <b>AI Chatbot for SAP</b>
                          <span>Live SAP data on WhatsApp, Web and Teams</span>
                        </span>
                      </Link> */}
                      {/* Commented out Retail & Hybrid POS link per request — replaced with Power BI Dashboard
                      <Link
                        className="lp-mega-item"
                        href="/industries/retail-erp"
                        onClick={closeAll}
                      >
                        <span className="lp-ico">
                          <svg>
                            <use href="#i-pos" />
                          </svg>
                        </span>
                        <span>
                          <b>Retail &amp; Hybrid POS</b>
                          <span>
                            Online and hybrid billing synced to SAP B1
                          </span>
                        </span>
                      </Link>
                      */}
                      <Link
                        className="lp-mega-item"
                        href="/services/power-bi"
                        onClick={closeAll}
                      >
                        <span className="lp-ico">
                          <svg>
                            <use href="#i-powerbi" />
                          </svg>
                        </span>
                        <span>
                          <b>Power BI Dashboard</b>
                          <span>
                            Live KPIs, margin trends &amp; stock analytics on SAP B1
                          </span>
                        </span>
                      </Link>
                      <a
                        className="lp-mega-item"
                        href={SUPPORT_PORTAL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeAll}
                      >
                        <span className="lp-ico">
                          <svg>
                            <use href="#i-support" />
                          </svg>
                        </span>
                        <span>
                          <b>Dedicated SAP Support</b>
                          <span>
                            SLA-backed functional and technical helpdesk
                          </span>
                        </span>
                      </a>
                      <Link
                        className="lp-mega-item"
                        href={isHome ? "#guide" : "/#guide"}
                        onClick={closeAll}
                      >
                        <span className="lp-ico">
                          <svg>
                            <use href="#i-layers" />
                          </svg>
                        </span>
                        <span>
                          <b>Platform guide</b>
                          <span>Explore the product suites</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>

              {/* CLIENTS */}
              <li
                className={openMenu === "clients" ? "on" : ""}
                onMouseEnter={() => handleEnter("clients")}
                onMouseLeave={handleLeave}
              >
                <button
                  type="button"
                  className="lp-nav-btn"
                  aria-expanded={openMenu === "clients"}
                  onClick={() => handleToggleClick("clients")}
                >
                  Clients
                  <svg>
                    <use href="#i-down" />
                  </svg>
                </button>
                <div className="lp-mega">
                  <div className="lp-wrap lp-mega-in">
                    <div className="lp-mega-intro">
                      <h3>Clients</h3>
                      <p>
                        30+ businesses across retail, apparel and manufacturing
                        run on SAP Business One with Techative.
                      </p>
                      <Link
                        className="lp-link"
                        style={{ color: "var(--lp-cyan)" }}
                        href={isHome ? "#clients" : "/#clients"}
                        onClick={closeAll}
                      >
                        See all clients
                        <svg>
                          <use href="#i-arrow" />
                        </svg>
                      </Link>
                    </div>
                    <div className="lp-mega-list">
                      {[
                        {
                          logo: "Naiduhall.png",
                          name: "Naidu Hall",
                          metric: "15–20% lower inventory",
                          idx: 0,
                        },
                        {
                          logo: "Pai.png",
                          name: "Pai International",
                          metric: "20% lower operating cost",
                          idx: 1,
                        },
                        {
                          logo: "Sathya.png",
                          name: "Sathya Agencies",
                          metric: "20% increase in sales",
                          idx: 2,
                        },
                        {
                          logo: "digi1-logo.png",
                          name: "Digi1 Electronics",
                          metric: "Zero pilferage",
                          idx: 3,
                        },
                        {
                          logo: "Nandilath.png",
                          name: "Nandilath G-Mart",
                          metric: "Multi-store sync",
                          idx: 4,
                        },
                      ].map((c) => (
                        <Link
                          key={c.name}
                          className="lp-mega-item lp-mega-client"
                          href={isHome ? "#stories" : "/#stories"}
                          onClick={() => handleSelectStory(c.idx)}
                        >
                          <span className="lg">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={`/landing/clients/${c.logo}`}
                              alt={c.name}
                            />
                          </span>
                          <span>
                            <b>{c.name}</b>
                            <span>{c.metric}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </li>

              {/* INSIGHTS (BLOGS + CASE STUDIES) */}
              <li
                className={openMenu === "insights" ? "on" : ""}
                onMouseEnter={() => handleEnter("insights")}
                onMouseLeave={handleLeave}
              >
                <button
                  type="button"
                  className="lp-nav-btn"
                  aria-expanded={openMenu === "insights"}
                  onClick={() => handleToggleClick("insights")}
                >
                  Insights
                  <svg>
                    <use href="#i-down" />
                  </svg>
                </button>
                <div className="lp-mega">
                  <div className="lp-wrap lp-mega-in">
                    <div className="lp-mega-intro">
                      <h3>Insights</h3>
                      <p>
                        Real SAP Business One case studies, client outcomes, and
                        practical ERP guides.
                      </p>
                      <Link
                        className="lp-link"
                        style={{ color: "var(--lp-cyan)" }}
                        href={isHome ? "#insights" : "/insights/case-studies"}
                        onClick={closeAll}
                      >
                        Explore insights
                        <svg>
                          <use href="#i-arrow" />
                        </svg>
                      </Link>
                    </div>
                    <div className="lp-mega-list lp-mega-list-2">
                      <Link
                        className="lp-mega-item"
                        href="/insights/case-studies"
                        onClick={closeAll}
                      >
                        <span className="lp-ico">
                          <svg>
                            <use href="#i-trend" />
                          </svg>
                        </span>
                        <span>
                          <b>Case Studies</b>
                          <span>
                            Measured outcomes from SAP B1, WMS &amp; POS rollouts
                          </span>
                        </span>
                      </Link>
                      <Link
                        className="lp-mega-item"
                        href="/insights/blog"
                        onClick={closeAll}
                      >
                        <span className="lp-ico">
                          <svg>
                            <use href="#i-book" />
                          </svg>
                        </span>
                        <span>
                          <b>Blogs &amp; Articles</b>
                          <span>
                            Implementation playbooks, HANA tips &amp; ERP updates
                          </span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>

              <li>
                <Link className="lp-nav-btn" href="/about" onClick={closeAll}>
                  About
                </Link>
              </li>

              {/* Commented out Careers nav link per request
              <li>
                <Link className="lp-nav-btn" href="/careers" onClick={closeAll}>
                  Careers
                </Link>
              </li>
              */}

              <li>
                <Link
                  className="lp-nav-btn"
                  href={contactHref}
                  onClick={closeAll}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* ACTIONS */}
          <div className="lp-hdr-cta">
            {/* Commented out Brochure download button per request
            <a
              href={BROCHURE_URL}
              download="Techative-Brochure.pdf"
              onClick={() =>
                trackEvent("cta_click", {
                  cta_name: "Download Brochure",
                  location: "navbar",
                })
              }
              className="lp-btn lp-btn-ghost lp-btn-desktop-only"
              title="Download Techative Company Brochure (PDF)"
            >
              <svg>
                <use href="#i-download" />
              </svg>
              Brochure
            </a>
            */}

            <a
              href={SUPPORT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("cta_click", {
                  cta_name: "Support",
                  location: "navbar",
                })
              }
              className="lp-btn lp-btn-ghost lp-btn-desktop-only"
            >
              Support
            </a>

            <Link
              href={contactHref}
              onClick={() =>
                trackEvent("cta_click", {
                  cta_name: "Book a free demo",
                  location: "navbar",
                })
              }
              className="lp-btn lp-btn-primary lp-btn-desktop-only"
            >
              Book a free demo
            </Link>

            <button
              type="button"
              className="lp-menu-btn"
              aria-expanded={drawerOpen}
              aria-controls="lp-mobile-drawer"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {drawerOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        <div
          id="lp-mobile-drawer"
          className={`lp-drawer${drawerOpen ? " open" : ""}`}
        >
          <details>
            <summary>
              Industries
              <svg width="14" height="14">
                <use href="#i-down" />
              </svg>
            </summary>
            <Link href="/industries/retail-erp" onClick={closeAll}>
              Retail ERP
            </Link>
            <Link href="/industries/manufacturing-erp" onClick={closeAll}>
              Manufacturing ERP
            </Link>
            <Link href="/industries/apparel-erp" onClick={closeAll}>
              Apparel ERP
            </Link>
          </details>

          <details>
            <summary>
              Services
              <svg width="14" height="14">
                <use href="#i-down" />
              </svg>
            </summary>
            <Link href="/services/sap-b1" onClick={closeAll}>
              SAP Business One
            </Link>
            <Link href="/services/wms-integration" onClick={closeAll}>
              WMS Integration
            </Link>
            {/* <Link href="/services/chatbot-development" onClick={closeAll}>
              AI Chatbot for SAP
            </Link> */}
            {/* <Link href="/industries/retail-erp" onClick={closeAll}>
              Retail &amp; Hybrid POS
            </Link> */}
            <Link href="/services/power-bi" onClick={closeAll}>
              Power BI Dashboard
            </Link>
            <Link href={isHome ? "#guide" : "/#guide"} onClick={closeAll}>
              Platform guide
            </Link>
          </details>

          <details>
            <summary>
              Clients
              <svg width="14" height="14">
                <use href="#i-down" />
              </svg>
            </summary>
            <Link href={isHome ? "#clients" : "/#clients"} onClick={closeAll}>
              All clients
            </Link>
            <Link href={isHome ? "#stories" : "/#stories"} onClick={closeAll}>
              Customer stories
            </Link>
          </details>

          <details>
            <summary>
              Insights
              <svg width="14" height="14">
                <use href="#i-down" />
              </svg>
            </summary>
            <Link href="/insights/case-studies" onClick={closeAll}>
              Case Studies
            </Link>
            <Link href="/insights/blog" onClick={closeAll}>
              Blogs
            </Link>
          </details>

          <Link href="/about" onClick={closeAll}>
            About
          </Link>
          {/* Commented out Careers drawer link per request
          <Link href="/careers" onClick={closeAll}>
            Careers
          </Link>
          */}
          <Link href={contactHref} onClick={closeAll}>
            Contact
          </Link>

          <div className="lp-drawer-actions">
            <a
              href={SUPPORT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeAll}
              className="lp-btn lp-btn-ghost"
            >
              Client Support Portal
            </a>
            {/* Commented out Brochure download button per request
            <a
              href={BROCHURE_URL}
              download="Techative-Brochure.pdf"
              onClick={closeAll}
              className="lp-btn lp-btn-ghost"
            >
              <svg>
                <use href="#i-download" />
              </svg>
              Download Brochure (PDF)
            </a>
            */}
            <Link
              href={contactHref}
              onClick={closeAll}
              className="lp-btn lp-btn-primary"
            >
              Book a free demo
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
