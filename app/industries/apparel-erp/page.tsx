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
  title: "Apparel ERP for SAP Business One | Techative Chennai",
  description:
    "Unify PLM, style/colour/size matrices, cut-to-pack WIP, job work and warehouse WMS integration for garment exporters and fashion brands.",
  alternates: { canonical: "/industries/apparel-erp" },
};

const PAIN_POINTS = [
  {
    n: "01",
    t: "Design to production disconnect",
    was: "Tech-packs and buyer styles handed off in spreadsheets.",
    fix: "Connect tech-packs, buyer styles and floor execution without manual spreadsheet handoffs.",
  },
  {
    n: "02",
    t: "Delayed job-work tracking",
    was: "No view of knitting, dyeing, stitching and finishing.",
    fix: "Gain real-time visibility over knitting, dyeing, stitching and finishing subcontractors.",
  },
  {
    n: "03",
    t: "Defect & return blind spots",
    was: "Defects cannot be traced back to the fabric.",
    fix: "Batch-level lot traceability links finished garment defects straight back to fabric rolls.",
  },
  {
    n: "04",
    t: "Fabric wastage & margin leaks",
    was: "Marker yields and rework losses go unmeasured.",
    fix: "Monitor marker yields, cut-to-pack ratios and rework losses per buyer style.",
  },
  {
    n: "05",
    t: "Size / colour matrix complexity",
    was: "Hundreds of SKUs per style, managed by hand.",
    fix: "Handle hundreds of style-colour-size SKUs smoothly across purchase, production and sales.",
  },
  {
    n: "06",
    t: "Unclear buyer order costing",
    was: "Pre-costing and actual spend never compared.",
    fix: "Compare pre-costing estimates against real fabric, trim and job-work spend, live.",
  },
];

export default function ApparelErpPage() {
  return (
    <PublishSubpageShell page="apparel-erp">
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
                    <span aria-current="page">Apparel ERP</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">
                Apparel &amp; textile accelerator
              </span>
              <h1 id="h1">Track every style from fabric to dispatch</h1>
              <p className="lead rv d1">
                Unify PLM, style/colour/size matrices, cut-to-pack WIP, job work
                and warehouse WMS integration for garment exporters and domestic
                fashion brands.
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
              title="Garment floor · live"
              subtitle="Fabric roll to global dispatch"
              rows={[
                {
                  icon: "i-layers",
                  title: "Style / colour / size",
                  subtitle: "Variant matrix",
                  delay: "0.0s",
                },
                {
                  icon: "i-loop",
                  title: "Job work",
                  subtitle: "Subcontract control",
                  delay: "1.6s",
                },
                {
                  icon: "i-box",
                  title: "Carton & roll",
                  subtitle: "Barcode warehouse sync",
                  delay: "3.2s",
                },
                {
                  icon: "i-chat",
                  title: "Merchandiser updates",
                  subtitle: "Nexativ AI",
                  delay: "4.8s",
                },
              ]}
            />
          </div>

          <div className="pstats" style={{ ["--n" as string]: 3 }}>
            <div className="pstat">
              <b>
                +<span className="count" data-to="27">27</span>
                <span className="u">%</span>
              </b>
              <span>Inventory accuracy</span>
            </div>
            <div className="pstat">
              <b>
                −<span className="count" data-to="42">42</span>
                <span className="u">%</span>
              </b>
              <span>Fabric &amp; trim gaps</span>
            </div>
            <div className="pstat">
              <b>
                <span className="count" data-to="100">100</span>
                <span className="u">%</span>
              </b>
              <span>Lot traceability</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="pp-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Pain points solved</span>
            <h2 className="split" id="pp-h">
              Solving apparel &amp; textile supply chain gaps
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
              Designed for apparel exporters &amp; brands
            </h2>
            <p className="lead rv d1">
              From fabric roll inspection through global dispatch, with
              real-time unit costing.
            </p>
          </div>
          <div className="adv-grid" data-stagger="">
            <article className="adv">
              <span className="tag">Matrix</span>
              <h3>Style / colour / size</h3>
              <p>
                Zero-friction variant handling across procurement, BOM and
                invoicing.
              </p>
            </article>
            <article className="adv">
              <span className="tag">Job work</span>
              <h3>Subcontract control</h3>
              <p>
                Track issued fabric weights, wastage norms and vendor
                turnarounds, live.
              </p>
            </article>
            <article className="adv">
              <Link className="tag" href="/services/wms-integration">
                WMS sync
              </Link>
              <h3>Carton &amp; roll tracking</h3>
              <p>
                Barcode-level warehouse sync across raw stores and finished
                packing.
              </p>
            </article>
            <article className="adv">
              <Link className="tag" href="/products/nexativ-ai">
                Nexativ AI
              </Link>
              <h3>Merchandiser updates</h3>
              <p>
                Live WIP status and buyer order approvals over WhatsApp or
                Teams.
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
            <span>Style / Colour / Size Matrix</span>
            <span>Job Work Control</span>
            <Link href="/services/wms-integration">
              Carton &amp; Roll Tracking{" "}
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </Link>
            <span>Lot Traceability</span>
            <span>Buyer Order Costing</span>
            <Link href="/products/nexativ-ai">
              Merchandiser Updates (Nexativ AI){" "}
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
              href="/insights/case-studies/apparel-manufacturing-production-management"
            >
              <span className="k">
                Apparel manufacturing · Production management
              </span>
              <h3>Production Tracking for a 40,000-Garment-a-Day Plant</h3>
              <p>
                An Ambur-based apparel manufacturer producing 30,000–40,000
                garments daily implemented Techative’s Production Management
                System on SAP B1.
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
              href="/insights/case-studies/apparel-retail-capex-opex-automation"
            >
              <span className="k">Apparel retail · Budget control</span>
              <h3>CAPEX/OPEX Budget Control for an Apparel Retailer</h3>
              <p>
                An 85-year legacy apparel retailer with 20 outlets automated
                CAPEX and OPEX tracking using Techative Solutions’ SAP B1
                workflows.
              </p>
              <span className="kpis">
                <span>33% gain · Data Accuracy</span>
                <span>85% faster · Approval Process</span>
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
                Can you integrate third-party WMS platforms or custom warehouse
                apps?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  Yes. Whether you run an existing third-party WMS, RF/Android
                  barcode scanners or bespoke warehouse workflows, we unify them
                  with your SAP Business One SQL or HANA landscape.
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
