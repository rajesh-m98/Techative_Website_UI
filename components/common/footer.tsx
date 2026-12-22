"use client";

import Link from "next/link";
import ProtectedEmailLink from "@/components/common/ProtectedEmailLink";
import {
  // BROCHURE_URL,
  OFFICE_ADDRESS,
  OFFICE_MAP_URL,
  SUPPORT_PORTAL_URL,
} from "@/components/landing/LandingData";

export default function Footer() {
  return (
    <footer className="lp-ftr">
      <div className="lp-wrap">
        <div className="lp-ftr-grid">
          <div className="lp-ftr-brand">
            <Link href="/" className="lp-logo" aria-label="Techative home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/landing/techative-logo-white.png"
                alt="Techative"
                width={760}
                height={100}
              />
            </Link>
            <p className="about">
              {/* SAP Business One, WMS integration and AI chatbot partner */}
              SAP Business One and WMS integration partner in Chennai, and maker
              of Nexativ POS &amp; Nexativ AI, for retailers and manufacturers
              across India.
            </p>
            <div className="lp-social">
              <a
                href="https://www.linkedin.com/company/techativesolutionspvtltd/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Techative on LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/techativesolutions/"
                target="_blank"
                rel="noopener noreferrer"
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
                <Link href="/services/wms-integration">WMS Integration</Link>
              </li>
              <li>
                <Link href="/services/power-bi">Power BI Dashboard</Link>
              </li>
              <li>
                <Link href="/services/chatbot-development">
                  AI Chatbot for SAP
                </Link>
              </li>
              <li>
                <Link href="/industries/retail-erp">Retail ERP</Link>
              </li>
              <li>
                <Link href="/industries/manufacturing-erp">
                  Manufacturing ERP
                </Link>
              </li>
              <li>
                <Link href="/industries/apparel-erp">Apparel ERP</Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="f-co">
            <h3 id="f-co">Company</h3>
            <ul>
              <li>
                <Link href="/products">Nexativ Products</Link>
              </li>
              <li>
                <Link href="/products/nexativ-pos">Nexativ POS</Link>
              </li>
              <li>
                <Link href="/about">About us</Link>
              </li>
              <li>
                <Link href="/insights/case-studies">Case Studies</Link>
              </li>
              <li>
                <Link href="/insights/blog">Blogs</Link>
              </li>
              {/* Commented out Careers footer link per request
              <li>
                <Link href="/careers">Careers</Link>
              </li>
              */}
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="f-sup">
            <h3 id="f-sup">Support</h3>
            <ul>
              <li>
                <a
                  href={SUPPORT_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Client support portal
                </a>
              </li>
              {/* Commented out Brochure download per request
              <li>
                <a href={BROCHURE_URL} download="Techative-Brochure.pdf">
                  Download Brochure
                </a>
              </li>
              */}
              <li>
                <a href="tel:+919788882076">+91 97888 82076</a>
              </li>
              <li>
                <ProtectedEmailLink className="lp-ftr-mail" />
              </li>
            </ul>
          </nav>
        </div>

        <div className="lp-ftr-bot">
          <span>
            © {new Date().getFullYear()} Techative Solutions Private Limited.
            All rights reserved.
          </span>
          <a
            href={OFFICE_MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Navigate to Techative Solutions on Google Maps"
          >
            {OFFICE_ADDRESS}
          </a>
        </div>
      </div>
    </footer>
  );
}
