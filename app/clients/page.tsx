/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";

export const metadata: Metadata = {
  title: "SAP Business One Clients in India",
  description:
    "Techative supports more than 30 businesses in India, including retailers, apparel companies, manufacturers and steel traders.",
  alternates: { canonical: "/clients" },
};

const CLIENTS = [
  ["digi1-logo.png", "Digi1 Electronics", "Electronics Retail"],
  ["Nandilath.png", "Nandilath G-Mart", "Appliance Chain"],
  ["Malabar-Group-1.png", "Malabar Group", "Enterprise Retail"],
  ["Kitser.png", "Kitser", "Modular Kitchens"],
  ["Valli.png", "Valli", "Steel Manufacturing"],
  ["Angelform.png", "Angelform", "Apparel & Comfort"],
  ["IMRF.png", "IFMR", "Research Institute"],
  [
    "Giri-Trading-Agency-Private-Limited-Chennai.png",
    "Giri Trading Agency",
    "Speciality Trade",
  ],
  ["kwalitycoil-logo.png", "Kwality Coil", "Coil Manufacturing"],
  ["Within-Logo.png", "Within", "Consumer Goods"],
  ["Bondwell.png", "Bondwell", "Industrial Adhesives"],
  ["Megatrade.png", "Megatrade", "Trade & Distribution"],
  ["KCP.png", "KCP", "Engineering & Infra"],
  ["Naiduhall.png", "Naidu Hall", "Apparel & Retail"],
  ["Pai.png", "Pai International", "Consumer Durables"],
  ["Sathya.png", "Sathya", "Electronics & Home"],
  ["KICLLogo.png", "KICL", "Industrial Group"],
  ["A1-Steels-Logo.png", "A1 Steels", "Steel & Building"],
  ["krea.png", "Krea University", "Education & Campus"],
  [
    "Maharashtra-Electronics-Corporation.png",
    "Maharashtra Electronics Corporation",
    "Electronics Distribution",
  ],
  ["NRE-Electronics-_-Manjeri.png", "NRE Electronics", "Retail Electronics"],
  ["VSL-India.png", "VSL India", "Logistics & Trade"],
  ["Naachiyars.png", "Naachiyars", "Apparel Retail"],
  ["Patel-Retail.png", "Patel Retail", "Multi-Store Retail"],
  ["Kalinga.png", "Kalinga", "Consumer Brand"],
];

const CLIENTS_BRIEF = JSON.stringify([
  "Retail|Apparel|Manufacturing",
  "A retail chain connects checkout and stock across stores. A sale changes what the next branch can promise.",
  "Apparel teams track a buyer order from the cutting table through stitching and inspection.",
  "Manufacturers link parts and labour to production orders. Steel traders can trace purchase costs and freight to each sale.",
]);

export default function ClientsPage() {
  return (
    <PublishSubpageShell page="clients" brief={CLIENTS_BRIEF}>
      <section className="pg-hero" aria-labelledby="h1">
        <div className="wrap">
          <div className="pg-grid solo">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <span aria-current="page">Clients</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">Clients</span>
              <h1 id="h1">The businesses we work with</h1>
              <p className="lead rv d1">
                Techative supports more than 30 businesses in India, including
                retailers, apparel companies, manufacturers and steel traders.
              </p>
              <div className="ctas rv d2">
                <Link className="btn btn-primary" href="/contact">
                  Become our next story{" "}
                  <svg className="arr" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
                <Link className="btn btn-ghost" href="/insights/case-studies">
                  Read case studies
                </Link>
              </div>
            </div>
          </div>

          <div className="pstats" style={{ ["--n" as string]: 3 }}>
            <div className="pstat">
              <b>
                <span className="count" data-to="30">
                  30
                </span>
                <span className="u">+</span>
              </b>
              <span>Clients</span>
            </div>
            <div className="pstat">
              <b>
                <span className="count" data-to="1000">
                  1000
                </span>
                <span className="u">+</span>
              </b>
              <span>Live retail stores</span>
            </div>
            <div className="pstat">
              <b>
                <span className="count" data-to="2000">
                  2000
                </span>
                <span className="u">+</span>
              </b>
              <span>SAP users</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="lw-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Who we work with</span>
            <h2 className="split" id="lw-h">
              Retail, apparel, manufacturing and more
            </h2>
          </div>
          <div className="lw-grid" data-stagger="">
            {CLIENTS.map(([logo, name, sector]) => (
              <div className="lw" key={name}>
                <span className="lb">
                  <img
                    src={`/assets/clients/trim/${logo}`}
                    alt={`${name} logo`}
                    width={160}
                    height={80}
                    loading="lazy"
                  />
                </span>
                <b>{name}</b>
                <span>{sector}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pad-s" id="stories" aria-labelledby="st2-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Client testimonials</span>
            <h2 className="split" id="st2-h">
              What clients say about working with us
            </h2>
            <p className="lead rv d1">
              In their own words: real results achieved on SAP Business One with
              Techative.
            </p>
          </div>

          <figure
            className="tq rv"
            id="story-0"
            style={{ marginTop: "18px" }}
          >
            <span className="lgb">
              <img
                src="/assets/clients/trim/Naiduhall.png"
                alt="Naidu Hall Family Store logo"
                width={160}
                height={100}
                loading="lazy"
              />
            </span>
            <div>
              <blockquote>
                <p>
                  “Implementing SAP Business One HANA with Techative has been a
                  game-changer. Inventory visibility, financial processes, and
                  decision-making across our stores, warehouse, and back-office
                  have improved significantly.”
                </p>
              </blockquote>
              <figcaption>
                <b>Naidu Hall Family Store</b>
                <span>
                  Legacy apparel retailer &amp; manufacturer · 20 branches, 2
                  factories, 1 warehouse
                </span>
                <span className="ver">
                  <svg aria-hidden="true">
                    <use href="#i-shield" />
                  </svg>
                  Verified SAP B1 client
                </span>
              </figcaption>
            </div>
          </figure>
          <div
            className="res-grid"
            style={{ ["--n" as string]: 3, marginTop: "16px" }}
          >
            <div className="res" style={{ ["--w" as string]: 0.2 }}>
              <b>15–20%</b>
              <span>Lower inventory levels</span>
              <i />
            </div>
            <div className="res" style={{ ["--w" as string]: 0.3 }}>
              <b>30%</b>
              <span>Higher fill-rate efficiency in sales order processing</span>
              <i />
            </div>
            <div className="res" style={{ ["--w" as string]: 0.1 }}>
              <b>10%</b>
              <span>Saving on the purchase budget through MRP</span>
              <i />
            </div>
          </div>

          <figure
            className="tq rv"
            id="story-1"
            style={{ marginTop: "18px" }}
          >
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
          <div
            className="res-grid"
            style={{ ["--n" as string]: 1, marginTop: "16px" }}
          >
            <div className="res" style={{ ["--w" as string]: 0.2 }}>
              <b>20%</b>
              <span>Lower operational and inventory cost</span>
              <i />
            </div>
          </div>

          <figure
            className="tq rv"
            id="story-2"
            style={{ marginTop: "18px" }}
          >
            <span className="lgb">
              <img
                src="/assets/clients/trim/Sathya.png"
                alt="Sathya Agencies logo"
                width={160}
                height={100}
                loading="lazy"
              />
            </span>
            <div>
              <blockquote>
                <p>
                  “Verified multi-store retail &amp; SAP Business One partner
                  running billing, inventory, and finance seamlessly with
                  Techative across outlets.”
                </p>
              </blockquote>
              <figcaption>
                <b>Sathya Agencies</b>
                <span>Electronics retailer · 100+ stores</span>
                <span className="ver">
                  <svg aria-hidden="true">
                    <use href="#i-shield" />
                  </svg>
                  Verified SAP B1 client
                </span>
              </figcaption>
            </div>
          </figure>
          <div
            className="res-grid"
            style={{ ["--n" as string]: 2, marginTop: "16px" }}
          >
            <div className="res" style={{ ["--w" as string]: 0.2 }}>
              <b>20%</b>
              <span>Increase in sales</span>
              <i />
            </div>
            <div className="res" style={{ ["--w" as string]: 0.2 }}>
              <b>20%</b>
              <span>Lower operational and inventory cost</span>
              <i />
            </div>
          </div>

          <figure
            className="tq rv"
            id="story-3"
            style={{ marginTop: "18px" }}
          >
            <span className="lgb">
              <img
                src="/assets/clients/trim/digi1-logo.png"
                alt="Digi1 Electronics logo"
                width={160}
                height={100}
                loading="lazy"
              />
            </span>
            <div>
              <blockquote>
                <p>
                  “We are extremely pleased with the way Techative has
                  implemented SAP in our organization. The real-time reports and
                  seamless third-party integrations have made the solution
                  extremely useful. Our profitability has increased, and our
                  pilferage is now zero.”
                </p>
              </blockquote>
              <figcaption>
                <b>Digi1 Electronics</b>
                <span>
                  Leading electronics retailer in Maharashtra &amp; Gujarat
                </span>
                <span className="ver">
                  <svg aria-hidden="true">
                    <use href="#i-shield" />
                  </svg>
                  Verified SAP B1 client
                </span>
              </figcaption>
            </div>
          </figure>
          <div
            className="res-grid"
            style={{ ["--n" as string]: 1, marginTop: "16px" }}
          >
            <div className="res" style={{ ["--w" as string]: 1 }}>
              <b>0</b>
              <span>Pilferage after go-live</span>
              <i />
            </div>
          </div>

          <figure
            className="tq rv"
            id="story-4"
            style={{ marginTop: "18px" }}
          >
            <span className="lgb">
              <img
                src="/assets/clients/trim/Nandilath.png"
                alt="Nandilath G-Mart logo"
                width={160}
                height={100}
                loading="lazy"
              />
            </span>
            <div>
              <blockquote>
                <p>
                  “Techative stood out because of their strong command over SAP
                  Business One and multi-store retail environments. Post
                  go-live, their support has been prompt and data flow across
                  outlets, warehouse, and head office is completely reliable.”
                </p>
              </blockquote>
              <figcaption>
                <b>Nandilath G-Mart</b>
                <span>Leading retail electronics giant in Kerala</span>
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
              Measured outcomes from our rollouts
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
                A legacy apparel retailer with 20 outlets across South India and
                approx ₹300 Cr turnover, upgraded from Wondersoft POS to Nexativ
                POS on SAP Business One.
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
              href="/insights/case-studies/karnataka-electronics-retail-rol-automation"
            >
              <span className="k">Electronics retail · ROL &amp; inventory</span>
              <h3>ROL Automation Across 250+ Electronics Outlets</h3>
              <p>
                Karnataka’s electronics retail giant with 250+ outlets and
                ₹2500 Cr turnover eliminated inventory chaos using Techative
                Solutions’ ROL automation in SAP Business One.
              </p>
              <span className="kpis">
                <span>80% reduction · Stockout Incidents</span>
                <span>67% freed · Overstock Capital Tie-up</span>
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
              href="/insights/case-studies/apparel-manufacturing-production-management"
            >
              <span className="k">
                Apparel manufacturing · Production management
              </span>
              <h3>Production Tracking for a 40,000-Garment-a-Day Plant</h3>
              <p>
                An Ambur-based apparel manufacturer producing 30,000–40,000
                garments daily implemented Techative’s Production Management
                System on SAP Business One.
              </p>
              <span className="kpis">
                <span>~15% reduction · Defects / Rework</span>
                <span>~25% improvement · Overall line efficiency</span>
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

      <section className="pad-s" aria-labelledby="cta-h">
        <div className="wrap">
          <div className="cta-band rv">
            <div>
              <h2 id="cta-h">What would you like to improve first?</h2>
              <p>
                Choose a task your team handles every day. We’ll walk through it
                together in SAP Business One.
              </p>
            </div>
            <div className="ctas">
              <Link className="btn btn-primary" href="/contact">
                Book a free demo{" "}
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

      <section className="brief-faq">
        <div className="wrap">
          <h2>Common questions</h2>
          <div>
            <details>
              <summary>Which industries does Techative serve?</summary>
              <div className="a">
                Techative works with retail chains, apparel businesses,
                manufacturers and trading companies. Projects range from store
                billing to production costing and supplier management.
              </div>
            </details>
            <details>
              <summary>Where can I find project results?</summary>
              <div className="a">
                The case studies describe the original problem, the changes made
                and the reported results for each business. Results depend on
                the workflow and rollout.
              </div>
            </details>
          </div>
        </div>
      </section>
    </PublishSubpageShell>
  );
}
