import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import {
  PublishCtaBand,
  PublishDeliverySteps,
  PublishHeroViz,
} from "@/components/landing/PublishSubpageBlocks";

export const metadata: Metadata = {
  title: "Nexativ BI Dashboards for SAP Business One | Techative",
  description:
    "Turn live SAP Business One and HANA data into executive Nexativ BI dashboards covering branch sales, gross margins, inventory ageing and receivables.",
  alternates: { canonical: "/services/power-bi" },
};

const CAPABILITIES = [
  {
    icon: "i-trend",
    t: "Executive KPI & margin dashboards",
    p: "Live revenue, gross margin, store performance and regional profitability across every branch in one view.",
  },
  {
    icon: "i-erp",
    t: "Native SAP Business One & HANA sync",
    p: "Direct semantic models connected to SAP B1 SQL and HANA views, with zero manual Excel exports.",
  },
  {
    icon: "i-box",
    t: "Inventory ageing & fast/slow movers",
    p: "Track SKU stock turnover, dead stock alerts, reorder thresholds and warehouse-wise stock valuation.",
  },
  {
    icon: "i-rupee",
    t: "Finance, AR/AP & cash-flow BI",
    p: "Receivables ageing buckets, vendor rebates, branch P&L and GST reconciliation drill-downs.",
  },
  {
    icon: "i-loop",
    t: "Scheduled & near-real-time refresh",
    p: "Automated gateway pipelines keep management mobile and web dashboards up to date around the clock.",
  },
  {
    icon: "i-shield",
    t: "Role-based row-level security",
    p: "Branch managers, finance heads and directors see only the stores, departments and KPIs cleared for them.",
  },
];

export default function PowerBiPage() {
  return (
    <PublishSubpageShell page="power-bi">
      <section
        className="pg-hero"
        aria-labelledby="h1"
        style={{ paddingBottom: "96px" }}
      >
        <div className="wrap">
          <div className="pg-grid">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <Link href="/products">Products</Link>
                  </li>
                  <li>
                    <span aria-current="page">Nexativ BI</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">Nexativ BI · Analytics</span>
              <h1 id="h1">Turn SAP data into daily decisions</h1>
              <p className="lead rv d1">
                Turn live SAP Business One and HANA data into executive Nexativ
                BI dashboards covering branch sales, gross margins, inventory
                ageing, vendor rebates and receivables, without manual
                spreadsheets.
              </p>
              <div className="ctas rv d2">
                <Link className="btn btn-primary" href="/contact">
                  Book a Nexativ BI demo{" "}
                  <svg className="arr" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
                <a className="btn btn-ghost" href="#st-h">
                  How we deliver
                </a>
              </div>
            </div>

            <PublishHeroViz
              title="Leadership view"
              subtitle="Live from SAP B1 & HANA"
              rows={[
                {
                  icon: "i-trend",
                  title: "Branch sales & margin",
                  subtitle: "Every branch, one view",
                  delay: "0.0s",
                },
                {
                  icon: "i-box",
                  title: "Inventory ageing",
                  subtitle: "Fast & slow movers",
                  delay: "1.6s",
                },
                {
                  icon: "i-rupee",
                  title: "AR / AP & cash flow",
                  subtitle: "Ageing buckets",
                  delay: "3.2s",
                },
                {
                  icon: "i-shield",
                  title: "Row-level security",
                  subtitle: "Role-based",
                  delay: "4.8s",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="cap-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">What we deliver</span>
            <h2 className="split" id="cap-h">
              Core Nexativ BI analytics modules
            </h2>
          </div>
          <div className="cap-grid" data-stagger="">
            {CAPABILITIES.map((c) => (
              <article className="cap" key={c.t}>
                <span className="ico">
                  <svg aria-hidden="true">
                    <use href={`#${c.icon}`} />
                  </svg>
                </span>
                <h3>{c.t}</h3>
                <p>{c.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PublishDeliverySteps />

      <section className="pad-s light" aria-labelledby="faq-h">
        <div className="wrap qa-grid">
          <div>
            <span className="eyebrow rv">Common questions</span>
            <h2 className="split" id="faq-h">
              Frequently asked questions
            </h2>
            <p className="lead rv d1">
              Still unsure?{" "}
              <Link className="link" href="/contact">
                Ask our team{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </Link>
            </p>
          </div>
          <div className="faq-list rv d1">
            <details open>
              <summary>
                How does Nexativ BI connect with SAP Business One?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  We connect Nexativ BI directly to your SAP Business One HANA
                  or SQL Server database through curated, indexed views and
                  automated on-premise data gateways, so reports refresh cleanly
                  without slowing down daily SAP transactions.
                </p>
              </div>
            </details>
            <details>
              <summary>
                Can our management view Nexativ BI dashboards on mobile?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  Yes. Every dashboard is built with responsive mobile and
                  desktop layouts in Nexativ BI Service, so leadership can check
                  daily store sales, collections and stock alerts from anywhere.
                </p>
              </div>
            </details>
            <details>
              <summary>
                Do we need an internal IT team to maintain the reports?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  No. Once we model your SAP Business One data cleanly, business
                  users can slice, filter, export and build ad-hoc self-service
                  reports without writing SQL queries.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="rl-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Keep exploring</span>
            <h2 className="split" id="rl-h">
              Works best together
            </h2>
          </div>
          <div className="rel-grid" data-stagger="">
            <Link className="rel" href="/services/sap-b1">
              <span className="k">Service</span>
              <h3>SAP Business One</h3>
              <p>
                Build stronger operations and customer relationships with
                scalable, intelligent and fully integrated SAP Business One and
                CRM solutions.
              </p>
              <span className="link">
                Explore{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
            <Link className="rel" href="/industries/retail-erp">
              <span className="k">Industry</span>
              <h3>Retail ERP</h3>
              <p>
                Unify multi-store POS billing, central warehouse WMS, dynamic
                promotions and real-time profitability across your retail chain.
              </p>
              <span className="link">
                Explore{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
            <Link className="rel" href="/products/nexativ-ai">
              <span className="k">Nexativ</span>
              <h3>Nexativ AI</h3>
              <p>Live SAP Business One data on WhatsApp, Web and Teams.</p>
              <span className="link">
                Explore{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <PublishCtaBand />
    </PublishSubpageShell>
  );
}
