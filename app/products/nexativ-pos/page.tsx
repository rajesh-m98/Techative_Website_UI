import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import {
  PublishCtaBand,
  PublishHeroViz,
} from "@/components/landing/PublishSubpageBlocks";

export const metadata: Metadata = {
  title: "Nexativ POS for SAP Business One | Techative Chennai",
  description:
    "Online and hybrid billing that writes directly into SAP Business One, engineered for high-speed billing under peak festive load.",
  alternates: { canonical: "/products/nexativ-pos" },
};

const FEATURES = [
  {
    icon: "i-erp",
    t: "No separate sync step",
    p: "A real-time online POS that writes directly into the SAP B1 database, so inwards, sales and stock levels update instantly.",
  },
  {
    icon: "i-pos",
    t: "Fast billing at peak load",
    p: "Engineered for high-speed billing during festive rush, with error scenarios designed out using retail domain expertise.",
  },
  {
    icon: "i-box",
    t: "Live stock across outlets",
    p: "Store staff see stock in every outlet, so they can guide a customer to another store or arrange an inter-store transfer in the same conversation.",
  },
  {
    icon: "i-rupee",
    t: "Central promotions",
    p: "Centralised rules for combos, happy hours and seasonal schemes prevent cashier overrides and favouritism.",
  },
  {
    icon: "i-shield",
    t: "Shrinkage control",
    p: "Serial/barcode validation and role-based POS controls protect margins.",
  },
  {
    icon: "i-trend",
    t: "Reports head office can trust",
    p: "Reconciliation becomes a review of reliable system-generated reports instead of heavy manual effort.",
  },
];

export default function NexativPosPage() {
  return (
    <PublishSubpageShell page="nexativ-pos">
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
                    <Link href="/products">Products</Link>
                  </li>
                  <li>
                    <span aria-current="page">Nexativ POS</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">
                Nexativ POS · a product by Techative
              </span>
              <h1 id="h1">Keep checkout moving with Nexativ POS</h1>
              <p className="lead rv d1">
                Online and hybrid billing that writes directly into SAP Business
                One, engineered for high-speed billing under peak festive load
                and zero downtime during weekend sales.
              </p>
              <div className="ctas rv d2">
                <Link className="btn btn-primary" href="/contact">
                  Book a product demo{" "}
                  <svg className="arr" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
                <a className="btn btn-ghost" href="https://wa.me/919788882076">
                  Talk to us on WhatsApp
                </a>
              </div>
            </div>

            <PublishHeroViz
              logoSrc="/assets/nexativ/nexativ-pos_on-dark.png"
              title="Nexativ POS"
              subtitle="Connected to SAP Business One"
              rows={[
                {
                  icon: "i-pos",
                  title: "Billing counter",
                  subtitle: "Online & hybrid",
                  delay: "0.0s",
                },
                {
                  icon: "i-erp",
                  title: "SAP B1 database",
                  subtitle: "Written directly",
                  delay: "1.6s",
                },
                {
                  icon: "i-box",
                  title: "Stock, all outlets",
                  subtitle: "Live",
                  delay: "3.2s",
                },
                {
                  icon: "i-rupee",
                  title: "Promotions",
                  subtitle: "Central rules",
                  delay: "4.8s",
                },
              ]}
            />
          </div>

          <div className="pstats" style={{ ["--n" as string]: 3 }}>
            <div className="pstat">
              <b>
                ~<span className="count" data-to="60">60</span>
                <span className="u">%</span>
              </b>
              <span>Faster billing per customer</span>
            </div>
            <div className="pstat">
              <b>
                ~<span className="count" data-to="70">70</span>
                <span className="u">%</span>
              </b>
              <span>Shorter peak queues</span>
            </div>
            <div className="pstat">
              <b>
                <span className="count" data-to="2">2</span>
                <span className="u"> months</span>
              </b>
              <span>Live across 20 outlets</span>
            </div>
          </div>
          <p
            className="lead"
            style={{
              fontSize: "15px",
              color: "var(--mute)",
              margin: "-18px 0 0",
              paddingBottom: "28px",
            }}
          >
            From an apparel retailer with 20 outlets across South India.
          </p>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="ft-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Features</span>
            <h2 className="split" id="ft-h">
              What Nexativ POS does
            </h2>
          </div>
          <div className="feat-grid" data-stagger="">
            {FEATURES.map((f) => (
              <article className="feat" key={f.t}>
                <span className="ico">
                  <svg aria-hidden="true">
                    <use href={`#${f.icon}`} />
                  </svg>
                </span>
                <div>
                  <h3>{f.t}</h3>
                  <p>{f.p}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pad-s" aria-labelledby="rs-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Measured outcomes</span>
            <h2 className="split" id="rs-h">
              Results from Nexativ POS rollouts
            </h2>
            <p className="lead rv d1">
              From an apparel retailer with 20 outlets across South India, after
              a 2-month rollout.
            </p>
          </div>
          <div
            className="res-grid"
            style={{ ["--n" as string]: 4 }}
            data-stagger=""
          >
            <div className="res" style={{ ["--w" as string]: 0.6 }}>
              <b>~60%</b>
              <span>Faster average billing time per customer</span>
              <i />
            </div>
            <div className="res" style={{ ["--w" as string]: 0.7 }}>
              <b>~70%</b>
              <span>Shorter peak queues</span>
              <i />
            </div>
            <div className="res" style={{ ["--w" as string]: 0.8 }}>
              <b>~80%</b>
              <span>Fewer manual bills</span>
              <i />
            </div>
            <div className="res" style={{ ["--w" as string]: 0.9 }}>
              <b>~90%</b>
              <span>Less reconciliation effort</span>
              <i />
            </div>
          </div>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="cs-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Case studies</span>
            <h2 className="split" id="cs-h">
              Nexativ POS in the field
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
              href="/insights/case-studies/kerala-electronics-retail-fast-pos"
            >
              <span className="k">Electronics retail · Nexativ POS</span>
              <h3>Fast POS for Seasonal Rush Across 60 Outlets</h3>
              <p>
                Kerala’s electronics retail powerhouse with 60 outlets
                transformed peak-season billing into seamless operations using
                Nexativ POS.
              </p>
              <span className="kpis">
                <span>85% faster · Billing Time / Transaction</span>
                <span>52% gain · Data Accuracy</span>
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
                Kerala’s electronics retail leader automated promotional
                management across 60 outlets using Nexativ POS on SAP Business
                One.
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
                Can Nexativ POS handle festive and peak-season rush?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  Yes. It is engineered for high-speed billing under peak load.
                  One apparel retailer with 20 outlets cut average billing time
                  per customer by about 60% and peak queue lengths by around
                  70% after going live.
                </p>
              </div>
            </details>
            <details>
              <summary>
                How long does a Nexativ POS rollout take?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  It depends on the size of the chain. A 20-outlet apparel
                  retailer went live across all outlets in about 2 months; a
                  60-outlet electronics retailer went live in 45 days.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <PublishCtaBand
        heading="See Nexativ POS on your SAP Business One"
        ctaLabel="Book a product demo"
      />
    </PublishSubpageShell>
  );
}
