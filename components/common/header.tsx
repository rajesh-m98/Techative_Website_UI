"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type HeaderProps = {
  headerWrapperRef?: React.RefObject<HTMLDivElement>;
};

type MenuKey = "ind" | "svc" | "cli" | "prod" | null;

const CLIENTS = [
  { logo: "Naiduhall.png", name: "Naidu Hall", metric: "15–20% lower inventory", idx: 0 },
  { logo: "Pai.png", name: "Pai International", metric: "20% lower operating cost", idx: 1 },
  { logo: "Sathya.png", name: "Sathya Agencies", metric: "20% increase in sales", idx: 2 },
  { logo: "digi1-logo.png", name: "Digi1 Electronics", metric: "Zero pilferage", idx: 3 },
  { logo: "Nandilath.png", name: "Nandilath G-Mart", metric: "Multi-store sync", idx: 4 },
];

export default function Header({ headerWrapperRef }: HeaderProps) {
  const internalRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const wrapperRef = headerWrapperRef ?? internalRef;
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [hasOpenedMenu, setHasOpenedMenu] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedAtRef = useRef(0);

  const openMega = (menu: MenuKey) => {
    if (menu) setHasOpenedMenu(true);
    if (menu && openMenu !== menu) {
      openedAtRef.current = performance.now();
    }
    setOpenMenu(menu);
  };

  useEffect(() => {
    document.body.classList.toggle("sub", !isHome);
    return () => {
      document.body.classList.remove("sub");
    };
  }, [isHome]);

  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.setProperty("--sp", String(h > 0 ? y / h : 0));
      }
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

    const onRouteClosing = () => {
      setOpenMenu(null);
      setDrawerOpen(false);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("techative:route-closing", onRouteClosing);
    document.addEventListener("mousedown", onClickOutside);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("techative:route-closing", onRouteClosing);
      document.removeEventListener("mousedown", onClickOutside);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, [wrapperRef]);

  const handleEnter = (key: Exclude<MenuKey, null>) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    openMega(key);
  };

  const handleLeave = () => {
    closeTimerRef.current = setTimeout(() => setOpenMenu(null), 160);
  };

  const handleToggleClick = (key: Exclude<MenuKey, null>) => {
    if (openMenu === key && performance.now() - openedAtRef.current > 400) {
      setOpenMenu(null);
    } else {
      openMega(key);
    }
  };

  const closeAll = () => {
    setOpenMenu(null);
    setDrawerOpen(false);
  };

  const handleSelectStory = (idx: number) => {
    closeAll();
    if (isHome) {
      window.dispatchEvent(new CustomEvent("techative:select-story", { detail: idx }));
    }
  };

  const isHeaderOpen = Boolean(openMenu) || drawerOpen;

  return (
    <>
      <div
        className="progress"
        id="progress"
        ref={progressRef}
        aria-hidden="true"
      />

      <header
        ref={wrapperRef}
        className={`hdr${scrolled ? " scrolled" : ""}${isHeaderOpen ? " open" : ""}`}
        id="hdr"
      >
        <div className="wrap hdr-row">
          <Link href="/" className="logo" aria-label="Techative home" onClick={closeAll}>
            <Image
              className="night"
              src="/assets/techative-logo-white.png"
              alt="Techative"
              width={760}
              height={100}
              sizes="180px"
              priority
            />
            <Image
              className="day"
              src="/assets/techative-logo.png"
              alt="Techative"
              width={760}
              height={100}
              sizes="180px"
            />
          </Link>

          <nav aria-label="Main">
            <ul className="nav" id="nav">
              <li
                className={openMenu === "ind" ? "on" : ""}
                onMouseEnter={() => handleEnter("ind")}
                onMouseLeave={handleLeave}
              >
                <button
                  type="button"
                  className="nav-btn"
                  aria-expanded={openMenu === "ind"}
                  aria-controls="m-ind"
                  onClick={() => handleToggleClick("ind")}
                >
                  Industries{" "}
                  <svg>
                    <use href="#i-down" />
                  </svg>
                </button>
                <div className="mega" id="m-ind">
                  <div className="wrap mega-in">
                    <div className="mega-intro">
                      <h3>Industries</h3>
                      <p>Explore how SAP fits your operations.</p>
                      <Link
                        className="link"
                        href="/industries/trading-erp"
                        onClick={closeAll}
                      >
                        Trading · Order margins ↗
                      </Link>
                      <p />
                      <Link
                        className="link"
                        href={isHome ? "#industries" : "/#industries"}
                        onClick={closeAll}
                      >
                        Compare industries{" "}
                        <svg>
                          <use href="#i-arrow" />
                        </svg>
                      </Link>
                    </div>
                    <div className="mega-grid">
                      <Link
                        className="mega-card"
                        href="/industries/retail-erp"
                        onClick={closeAll}
                      >
                        {hasOpenedMenu && (
                          <Image
                            src="/assets/media/retail.jpg"
                            alt=""
                            width={400}
                            height={220}
                            sizes="240px"
                          />
                        )}
                        <span className="t">
                          <b>Retail ERP</b>
                          <span>
                            Multi-store POS, inventory, promotions and vendor rebates
                          </span>
                        </span>
                      </Link>
                      <Link
                        className="mega-card"
                        href="/industries/manufacturing-erp"
                        onClick={closeAll}
                      >
                        {hasOpenedMenu && (
                          <Image
                            src="/assets/media/Manufacturing.jpg"
                            alt=""
                            width={400}
                            height={220}
                            sizes="240px"
                          />
                        )}
                        <span className="t">
                          <b>Manufacturing ERP</b>
                          <span>
                            BOMs, MRP, subcontracting, QC and batch traceability
                          </span>
                        </span>
                      </Link>
                      <Link
                        className="mega-card"
                        href="/industries/apparel-erp"
                        onClick={closeAll}
                      >
                        {hasOpenedMenu && (
                          <Image
                            src="/assets/media/Textile.jpg"
                            alt=""
                            width={400}
                            height={220}
                            sizes="240px"
                          />
                        )}
                        <span className="t">
                          <b>Apparel ERP</b>
                          <span>
                            Style, colour and size matrix, job work and lot traceability
                          </span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>

              <li
                className={openMenu === "svc" ? "on" : ""}
                onMouseEnter={() => handleEnter("svc")}
                onMouseLeave={handleLeave}
              >
                <button
                  type="button"
                  className="nav-btn"
                  aria-expanded={openMenu === "svc"}
                  aria-controls="m-svc"
                  onClick={() => handleToggleClick("svc")}
                >
                  Services{" "}
                  <svg>
                    <use href="#i-down" />
                  </svg>
                </button>
                <div className="mega" id="m-svc">
                  <div className="wrap mega-in">
                    <div className="mega-intro">
                      <h3>Services</h3>
                      <p>
                        Plan your SAP implementation, connect your tools and get
                        support after launch.
                      </p>
                      <Link
                        className="link"
                        href={isHome ? "#platform" : "/#platform"}
                        onClick={closeAll}
                      >
                        Our approach{" "}
                        <svg aria-hidden="true">
                          <use href="#i-arrow" />
                        </svg>
                      </Link>
                    </div>
                    <div className="mega-list">
                      <Link
                        className="mega-item"
                        href="/services/sap-b1"
                        onClick={closeAll}
                      >
                        <span className="ico">
                          <svg aria-hidden="true">
                            <use href="#i-erp" />
                          </svg>
                        </span>
                        <span>
                          <b>SAP Business One</b>
                          <span>Implementation and migration</span>
                        </span>
                      </Link>
                      <Link
                        className="mega-item"
                        href="/products"
                        onClick={closeAll}
                      >
                        <span className="ico">
                          <svg aria-hidden="true">
                            <use href="#i-layers" />
                          </svg>
                        </span>
                        <span>
                          <b>Nexativ integrations</b>
                          <span>Connect five tools to SAP</span>
                        </span>
                      </Link>
                      <Link
                        className="mega-item"
                        href="/services/chatbot-development"
                        onClick={closeAll}
                      >
                        <span className="ico">
                          <svg aria-hidden="true">
                            <use href="#i-chat" />
                          </svg>
                        </span>
                        <span>
                          <b>Chatbot development</b>
                          <span>Custom conversations for your team</span>
                        </span>
                      </Link>
                      <Link
                        className="mega-item"
                        href="/support"
                        onClick={closeAll}
                      >
                        <span className="ico">
                          <svg aria-hidden="true">
                            <use href="#i-support" />
                          </svg>
                        </span>
                        <span>
                          <b>SAP support</b>
                          <span>Help after launch</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>

              <li
                className={openMenu === "cli" ? "on" : ""}
                onMouseEnter={() => handleEnter("cli")}
                onMouseLeave={handleLeave}
              >
                <button
                  type="button"
                  className="nav-btn"
                  aria-expanded={openMenu === "cli"}
                  aria-controls="m-cli"
                  onClick={() => handleToggleClick("cli")}
                >
                  Clients{" "}
                  <svg>
                    <use href="#i-down" />
                  </svg>
                </button>
                <div className="mega" id="m-cli">
                  <div className="wrap mega-in">
                    <div className="mega-intro">
                      <h3>Clients</h3>
                      <p>
                        30+ businesses across retail, apparel and manufacturing run on
                        SAP Business One with Techative.
                      </p>
                      <Link className="link" href="/clients" onClick={closeAll}>
                        See all clients{" "}
                        <svg>
                          <use href="#i-arrow" />
                        </svg>
                      </Link>
                    </div>
                    <div className="mega-list">
                      {CLIENTS.map((c) => (
                        <Link
                          key={c.name}
                          className="mega-item mega-client"
                          href={isHome ? "#stories" : "/clients#stories"}
                          data-story={c.idx}
                          onClick={() => handleSelectStory(c.idx)}
                        >
                          <span className="lg">
                            {hasOpenedMenu && (
                              <Image
                                width={120}
                                height={60}
                                sizes="60px"
                                src={`/assets/clients/trim/${c.logo}`}
                                alt=""
                              />
                            )}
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

              <li
                className={openMenu === "prod" ? "on" : ""}
                onMouseEnter={() => handleEnter("prod")}
                onMouseLeave={handleLeave}
              >
                <button
                  type="button"
                  className="nav-btn"
                  aria-expanded={openMenu === "prod"}
                  aria-controls="m-prod"
                  onClick={() => handleToggleClick("prod")}
                >
                  Products{" "}
                  <svg>
                    <use href="#i-down" />
                  </svg>
                </button>
                <div className="mega" id="m-prod">
                  <div className="wrap mega-in">
                    <div className="mega-intro">
                      <h3>Products</h3>
                      <p>Five Nexativ integrations for SAP Business One.</p>
                      <Link className="link" href="/products" onClick={closeAll}>
                        All products{" "}
                        <svg aria-hidden="true">
                          <use href="#i-arrow" />
                        </svg>
                      </Link>
                    </div>
                    <div className="mega-list">
                      <Link
                        className="mega-item"
                        href="/products/nexativ-ai"
                        onClick={closeAll}
                      >
                        <span className="ico">
                          <svg aria-hidden="true">
                            <use href="#i-chat" />
                          </svg>
                        </span>
                        <span>
                          <b>Nexativ AI</b>
                          <span>Ask a question about SAP data</span>
                        </span>
                      </Link>
                      <Link
                        className="mega-item"
                        href="/products/nexativ-pos"
                        onClick={closeAll}
                      >
                        <span className="ico">
                          <svg aria-hidden="true">
                            <use href="#i-pos" />
                          </svg>
                        </span>
                        <span>
                          <b>Nexativ POS</b>
                          <span>Bill and update stock at checkout</span>
                        </span>
                      </Link>
                      <Link
                        className="mega-item"
                        href="/services/wms-integration"
                        onClick={closeAll}
                      >
                        <span className="ico">
                          <svg aria-hidden="true">
                            <use href="#i-wms" />
                          </svg>
                        </span>
                        <span>
                          <b>Nexativ WMS</b>
                          <span>Track goods from receipt to dispatch</span>
                        </span>
                      </Link>
                      <Link
                        className="mega-item"
                        href="/products/nexativ-app"
                        onClick={closeAll}
                      >
                        <span className="ico">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            style={{
                              stroke: "currentColor",
                              strokeWidth: 1.8,
                              fill: "none",
                              width: "1.3em",
                              height: "1.3em",
                            }}
                          >
                            <rect x="6" y="2" width="12" height="20" rx="3" />
                            <path d="M10 18H14" />
                          </svg>
                        </span>
                        <span>
                          <b>Nexativ App</b>
                          <span>Check prices and availability on the go</span>
                        </span>
                      </Link>
                      <Link
                        className="mega-item"
                        href="/services/power-bi"
                        onClick={closeAll}
                      >
                        <span className="ico">
                          <svg aria-hidden="true">
                            <use href="#i-trend" />
                          </svg>
                        </span>
                        <span>
                          <b>Nexativ BI</b>
                          <span>Analyse sales, margins and stock</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>

              <li>
                <Link
                  className="nav-btn"
                  href="/insights/case-studies"
                  onClick={closeAll}
                >
                  Case studies
                </Link>
              </li>
              <li>
                <Link className="nav-btn" href="/about" onClick={closeAll}>
                  About
                </Link>
              </li>
              <li>
                <Link className="nav-btn" href="/contact" onClick={closeAll}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="hdr-cta">
            <Link
              href={isHome ? "#contact" : "/contact"}
              onClick={() => {
                closeAll();
                trackEvent("cta_click", {
                  cta_name: "Book a free demo",
                  location: "navbar",
                });
              }}
              className="btn btn-primary"
            >
              Book a free demo
            </Link>
            <button
              type="button"
              className="menu-btn"
              id="menuBtn"
              aria-expanded={drawerOpen}
              aria-controls="drawer"
              aria-label="Open menu"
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
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>

        <div className={`drawer${drawerOpen ? " open" : ""}`} id="drawer">
          <details>
            <summary>
              Industries{" "}
              <svg width="14" height="14">
                <use href="#i-down" />
              </svg>
            </summary>
            <Link href="/industries/trading-erp" onClick={closeAll}>
              Trading · Order margins
            </Link>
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
              Services{" "}
              <svg aria-hidden="true">
                <use href="#i-down" />
              </svg>
            </summary>
            <Link href="/services/sap-b1" onClick={closeAll}>
              SAP Business One
            </Link>
            <Link href="/products" onClick={closeAll}>
              Nexativ integrations
            </Link>
            <Link href="/services/chatbot-development" onClick={closeAll}>
              Chatbot development
            </Link>
            <Link href="/support" onClick={closeAll}>
              SAP support
            </Link>
            <Link href={isHome ? "#platform" : "/#platform"} onClick={closeAll}>
              Our approach
            </Link>
          </details>
          <details>
            <summary>
              Products{" "}
              <svg aria-hidden="true">
                <use href="#i-down" />
              </svg>
            </summary>
            <Link href="/products/nexativ-ai" onClick={closeAll}>
              Nexativ AI
            </Link>
            <Link href="/products/nexativ-pos" onClick={closeAll}>
              Nexativ POS
            </Link>
            <Link href="/services/wms-integration" onClick={closeAll}>
              Nexativ WMS
            </Link>
            <Link href="/products/nexativ-app" onClick={closeAll}>
              Nexativ App
            </Link>
            <Link href="/services/power-bi" onClick={closeAll}>
              Nexativ BI
            </Link>
            <Link href="/products" onClick={closeAll}>
              All products
            </Link>
          </details>
          <details>
            <summary>
              Clients{" "}
              <svg width="14" height="14">
                <use href="#i-down" />
              </svg>
            </summary>
            <Link href="/insights/case-studies" onClick={closeAll}>
              Case studies
            </Link>
            <Link href="/clients" onClick={closeAll}>
              All clients
            </Link>
            <Link
              href={isHome ? "#stories" : "/clients#stories"}
              onClick={closeAll}
            >
              Customer stories
            </Link>
          </details>
          <Link href={isHome ? "#faq" : "/#faq"} onClick={closeAll}>
            FAQ
          </Link>
          <Link href="/about" onClick={closeAll}>
            About
          </Link>
          <Link href="/contact" onClick={closeAll}>
            Contact
          </Link>
          <Link
            href={isHome ? "#contact" : "/contact"}
            className="btn btn-primary"
            onClick={closeAll}
          >
            Book a free demo
          </Link>
        </div>
      </header>
    </>
  );
}
