/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import {
  PublishCtaBand,
  PublishDeliverySteps,
  PublishHeroViz,
} from "@/components/landing/PublishSubpageBlocks";

export const metadata: Metadata = {
  title: "Retail ERP for SAP Business One | Techative Chennai",
  description:
    "Unify multi-store POS billing, central warehouse WMS, dynamic promotions and real-time profitability across your retail chain on SAP Business One.",
  alternates: { canonical: "/industries/retail-erp" },
};

const PAIN_POINTS = [
  {
    n: "01",
    t: "Fragmented POS & ERP data",
    was: "Manual end-of-day uploads from every store.",
    fix: "Live billing synced straight to SAP Business One.",
  },
  {
    n: "02",
    t: "Stockouts & overstocking",
    was: "No branch-wise view of what is selling where.",
    fix: "Live branch-wise visibility and automated reorder levels keep fast-moving SKUs in stock.",
  },
  {
    n: "03",
    t: "Promotional pricing errors",
    was: "Cashiers override combos and seasonal schemes.",
    fix: "Centralised rules for combos, happy hours and seasonal schemes prevent cashier overrides.",
  },
  {
    n: "04",
    t: "Missed vendor rebates",
    was: "Brand schemes and supplier payouts tracked in spreadsheets.",
    fix: "Track brand schemes and supplier target payouts accurately, with zero manual spreadsheets.",
  },
  {
    n: "05",
    t: "Slow inter-store transfers",
    was: "Stock sits in one outlet while another runs out.",
    fix: "Streamlined branch requests and barcode dispatch balance stock rapidly across outlets.",
  },
  {
    n: "06",
    t: "Shrinkage & pilferage gaps",
    was: "Gaps between what was billed and what left the shelf.",
    fix: "Serial/barcode validation and role-based POS controls protect margins across 200+ stores.",
  },
];

export default function RetailErpPage() {
  return (
    <PublishSubpageShell page="retail-erp">
      <section className="pg-hero" aria-labelledby="h1">
        <div className="wrap">
          <div className="pg-grid">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <Link href="/#industries">Industries</Link>
                  </li>
                  <li>
                    <span aria-current="page">Retail ERP</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">Retail industry accelerator</span>
              <h1 id="h1">One view of every store</h1>
              <p className="lead rv d1">
                Unify multi-store POS billing, central warehouse WMS, dynamic
                promotions and real-time profitability across your retail chain.
              </p>
              <div className="ctas rv d2">
                <Link className="btn btn-primary" href="/contact">
                  Talk to an expert{" "}
                  <svg className="arr" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
                <a className="btn btn-ghost" href="#cs-h">
                  See case studies
                </a>
              </div>
            </div>

            <PublishHeroViz
              title="Retail chain · live"
              subtitle="Every store on one SAP Business One"
              rows={[
                {
                  icon: "i-pos",
                  title: "Store billing",
                  subtitle: "Nexativ POS · online & hybrid",
                  delay: "0.0s",
                },
                {
                  icon: "i-wms",
                  title: "Central warehouse",
                  subtitle: "Barcode bin sync",
                  delay: "1.6s",
                },
                {
                  icon: "i-rupee",
                  title: "Promotions & rebates",
                  subtitle: "Central rules",
                  delay: "3.2s",
                },
                {
                  icon: "i-trend",
                  title: "Store profitability",
                  subtitle: "Live, branch-wise",
                  delay: "4.8s",
                },
              ]}
            />
          </div>

          <div className="pstats" style={{ ["--n" as string]: 3 }}>
            <div className="pstat">
              <b>
                +<span className="count" data-to="20">20</span>
                <span className="u">%</span>
              </b>
              <span>Inventory accuracy</span>
            </div>
            <div className="pstat">
              <b>
                −<span className="count" data-to="40">40</span>
                <span className="u">%</span>
              </b>
              <span>Stockout reduction</span>
            </div>
            <div className="pstat">
              <b>
                <span className="count" data-to="1000">1000</span>
                <span className="u">+</span>
              </b>
              <span>Live retail stores</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="pp-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Pain points solved</span>
            <h2 className="split" id="pp-h">
              Eliminating multi-store retail bottlenecks
            </h2>
          </div>
          <div className="pp-grid" data-stagger="">
            {PAIN_POINTS.map((p) => (
              <article className="pp" key={p.n}>
                <span className="n">{p.n}</span>
                <h3>{p.t}</h3>
                <p>{p.was}</p>
                <p className="fix">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  <span>{p.fix}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pad-s adv-sec" aria-labelledby="adv-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Techative advantage</span>
            <h2 className="split" id="adv-h">
              Built for fast-scaling retail chains
            </h2>
            <p className="lead rv d1">
              Proven across electronics, lifestyle and specialty retail leaders
              in India.
            </p>
          </div>
          <div className="adv-grid" data-stagger="">
            <article className="adv">
              <Link className="tag" href="/products/nexativ-pos">
                Nexativ POS
              </Link>
              <h3>Unified store billing</h3>
              <p>
                Online and hybrid POS engineered for zero downtime during peak
                weekend sales.
              </p>
            </article>
            <article className="adv">
              <Link className="tag" href="/services/wms-integration">
                WMS sync
              </Link>
              <h3>Zero stock mismatch</h3>
              <p>
                Real-time barcode bin tracking from central hub to branch
                delivery.
              </p>
            </article>
            <article className="adv">
              <Link className="tag" href="/products/nexativ-ai">
                Nexativ AI
              </Link>
              <h3>Instant store insights</h3>
              <p>
                Check outlet stock, rebates and approvals through Nexativ AI,
                our chatbot for SAP.
              </p>
            </article>
            <article className="adv">
              <span className="tag">Compliance</span>
              <h3>Auto GST &amp; rebates</h3>
              <p>
                Automated vendor claim tracking, e-invoicing and bank
                reconciliation.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="pad-s" aria-labelledby="mod-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Modules</span>
            <h2 className="split" id="mod-h">
              Core modules
            </h2>
            <p className="lead rv d1">
              Everything runs on one SAP Business One database, so every module
              sees the same live numbers.
            </p>
          </div>
          <div className="mods rv">
            <Link href="/products/nexativ-pos">
              Nexativ POS (online &amp; hybrid){" "}
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </Link>
            <Link href="/services/wms-integration">
              Nexativ WMS{" "}
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </Link>
            <span>Dynamic Promotions</span>
            <span>Vendor Rebate Automation</span>
            <span>ROL &amp; Inventory</span>
            <Link href="/services/power-bi">
              Nexativ BI Dashboards{" "}
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </Link>
            <Link href="/products/nexativ-ai">
              Nexativ AI{" "}
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="pad-s" aria-labelledby="tq-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Client story</span>
            <h2 className="split" id="tq-h">
              In their own words
            </h2>
          </div>
          <figure className="tq rv">
            <span className="lgb">
              <img
                src="/assets/clients/trim/Pai.png"
                alt="Pai International logo"
                width={160}
                height={100}
                loading="lazy"
              />
            </span>
            <div>
              <blockquote>
                <p>
                  “Working with Techative across 200+ stores has been extremely
                  smooth. Their industry knowledge and third-party API
                  integrations helped us continuously improve our business
                  processes.”
                </p>
              </blockquote>
              <figcaption>
                <b>Pai International</b>
                <span>Retail electronics giant in Karnataka · 200+ stores</span>
                <span className="ver">
                  <svg aria-hidden="true">
                    <use href="#i-shield" />
                  </svg>
                  Verified SAP B1 client
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="cs-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Case studies</span>
            <h2 className="split" id="cs-h">
              Related case studies
            </h2>
          </div>
          <div className="rel-grid" data-stagger="">
            <Link
              className="rel"
              href="/insights/case-studies/apparel-retail-festive-billing-nexativ-pos"
            >
              <span className="k">Apparel retail · Nexativ POS</span>
              <h3>Faster Festive Billing for a 20-Outlet Apparel Retailer</h3>
              <p>
                A legacy apparel retailer with 20 outlets across South India
                upgraded from Wondersoft POS to Nexativ POS on SAP Business One.
              </p>
              <span className="kpis">
                <span>~60% faster · Billing speed</span>
                <span>&gt;98% accurate HO visibility</span>
              </span>
              <span className="link">
                Read the case study{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
            <Link
              className="rel"
              href="/insights/case-studies/kerala-electronics-retail-promotions"
            >
              <span className="k">
                Electronics retail · Nexativ POS · promotions
              </span>
              <h3>Central Promotions Across 60 Electronics Outlets</h3>
              <p>
                Kerala’s electronics retail leader with 60 outlets automated
                promotional management using Nexativ POS on SAP Business One.
              </p>
              <span className="kpis">
                <span>63% gain · Discount Consistency</span>
                <span>100% faster · Error Detection Time</span>
              </span>
              <span className="link">
                Read the case study{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
            <Link
              className="rel"
              href="/insights/case-studies/karnataka-electronics-retail-vendor-rebates"
            >
              <span className="k">Electronics retail · Purchase schemes</span>
              <h3>Automated Vendor Rebates for a 250+ Outlet Retailer</h3>
              <p>
                A leading electronics retail giant in Karnataka with 250+
                outlets automated their purchase schemes and vendor discount
                calculations.
              </p>
              <span className="kpis">
                <span>29% accuracy gain · Scheme Calculation Accuracy</span>
                <span>90% reduction · Human Resource Requirement</span>
              </span>
              <span className="link">
                Read the case study{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
          </div>
          <p className="rv" style={{ marginTop: "28px" }}>
            <Link className="link" href="/insights/case-studies">
              All case studies{" "}
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </Link>
          </p>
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
                Do you provide custom SAP B1 solutions?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  Yes. We configure and customise workflows, add-ons and
                  dashboards based on your industry and growth goals.
                </p>
              </div>
            </details>
            <details>
              <summary>
                Does Nexativ POS need a separate sync with SAP Business One?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  No. Nexativ POS writes directly into the SAP Business One
                  database, so inwards, sales and stock levels update instantly
                  at every counter, without a separate sync step.
                </p>
              </div>
            </details>
            <details>
              <summary>
                Can you migrate data from our existing systems?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  Absolutely. We handle structured, validated data migration
                  with minimal downtime and full data integrity.
                </p>
              </div>
            </details>
            <details>
              <summary>
                What business impact have clients seen after WMS integration?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  Our retail and manufacturing clients eliminate stock
                  discrepancies, speed up dispatch turnaround, enforce strict
                  FIFO/serial compliance and gain live bin-level visibility
                  across hundreds of locations.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <PublishCtaBand />
    </PublishSubpageShell>
  );
}
