import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import {
  PublishCtaBand,
  PublishDeliverySteps,
  PublishHeroViz,
} from "@/components/landing/PublishSubpageBlocks";

export const metadata: Metadata = {
  title: "Manufacturing ERP for SAP Business One | Techative Chennai",
  description:
    "Centralise BOMs, MRP, subcontracting, quality control and warehouse WMS integration on SAP Business One to cut downtime and protect margins.",
  alternates: { canonical: "/industries/manufacturing-erp" },
};

const PAIN_POINTS = [
  {
    n: "01",
    t: "Disconnected BOM & job tracking",
    was: "BOMs and production orders live in different places.",
    fix: "Link multi-level BOMs directly to production orders to eliminate cost overruns.",
  },
  {
    n: "02",
    t: "MRP & procurement delays",
    was: "Raw material shortages stop the line at the last minute.",
    fix: "Accurate material planning prevents last-minute raw material shortages and line stoppages.",
  },
  {
    n: "03",
    t: "Untracked subcontractor work",
    was: "No view of outsourced job work or vendor stock.",
    fix: "Gain end-to-end visibility into outsourced job work, vendor stock and turnarounds.",
  },
  {
    n: "04",
    t: "Scrap & material wastage",
    was: "Losses are spread across work centres and never traced.",
    fix: "Batch and consumption variance tracking pinpoints losses across every work centre.",
  },
  {
    n: "05",
    t: "Unclear production costing",
    was: "Planned and actual costs never meet.",
    fix: "Track planned vs actual overhead, labour and raw material costs per batch in real time.",
  },
  {
    n: "06",
    t: "Manual QC & dispatch gaps",
    was: "Inspections on paper, defects found by the customer.",
    fix: "Digitise incoming, in-process and final inspection checkpoints before customer dispatch.",
  },
];

export default function ManufacturingErpPage() {
  return (
    <PublishSubpageShell page="manufacturing-erp">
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
                    <span aria-current="page">Manufacturing ERP</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">
                Manufacturing industry accelerator
              </span>
              <h1 id="h1">Plan production from order to dispatch</h1>
              <p className="lead rv d1">
                Centralise BOMs, MRP, subcontracting, quality control and
                warehouse WMS integration on SAP Business One to cut downtime
                and protect margins.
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
              title="Plant · live"
              subtitle="From gate entry to dispatch"
              rows={[
                {
                  icon: "i-layers",
                  title: "BOM & production",
                  subtitle: "Multi-level BOMs",
                  delay: "0.0s",
                },
                {
                  icon: "i-box",
                  title: "MRP & capacity",
                  subtitle: "Material at the right machine",
                  delay: "1.6s",
                },
                {
                  icon: "i-check",
                  title: "QC gates",
                  subtitle: "Sign-off before dispatch",
                  delay: "3.2s",
                },
                {
                  icon: "i-chat",
                  title: "Plant alerts",
                  subtitle: "Nexativ AI",
                  delay: "4.8s",
                },
              ]}
            />
          </div>

          <div className="pstats" style={{ ["--n" as string]: 3 }}>
            <div className="pstat">
              <b>
                +<span className="count" data-to="18">18</span>
                <span className="u">%</span>
              </b>
              <span>Equipment effectiveness</span>
            </div>
            <div className="pstat">
              <b>
                −<span className="count" data-to="34">34</span>
                <span className="u">%</span>
              </b>
              <span>Unplanned downtime</span>
            </div>
            <div className="pstat">
              <b>
                +<span className="count" data-to="22">22</span>
                <span className="u">%</span>
              </b>
              <span>On-time delivery</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="pp-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Pain points solved</span>
            <h2 className="split" id="pp-h">
              Removing shop-floor &amp; supply chain blind spots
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
              Engineered for discrete &amp; process plants
            </h2>
            <p className="lead rv d1">
              Full visibility from raw material gate entry through finished
              goods dispatch.
            </p>
          </div>
          <div className="adv-grid" data-stagger="">
            <article className="adv">
              <span className="tag">Planning</span>
              <h3>MRP &amp; capacity sync</h3>
              <p>
                Right material at the right machine without excess carrying
                cost.
              </p>
            </article>
            <article className="adv">
              <Link className="tag" href="/services/wms-integration">
                WMS sync
              </Link>
              <h3>Batch &amp; bin traceability</h3>
              <p>
                Track lots from supplier GRN to shop-floor issue and final
                dispatch.
              </p>
            </article>
            <article className="adv">
              <span className="tag">Quality</span>
              <h3>Zero-defect gates</h3>
              <p>
                Enforced QC sign-offs before raw material intake or shipment.
              </p>
            </article>
            <article className="adv">
              <Link className="tag" href="/products/nexativ-ai">
                Nexativ AI
              </Link>
              <h3>Live plant alerts</h3>
              <p>
                Instant shortage warnings and PO approvals through Nexativ AI.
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
            <span>BOM &amp; Production</span>
            <span>MRP &amp; Capacity</span>
            <span>Subcontracting</span>
            <Link href="/services/wms-integration">
              Batch &amp; Bin Traceability{" "}
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </Link>
            <span>QC Gates</span>
            <span>Production Costing</span>
            <Link href="/products/nexativ-ai">
              Live Plant Alerts (Nexativ AI){" "}
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </Link>
          </div>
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
              href="/insights/case-studies/steel-sink-manufacturing-routing"
            >
              <span className="k">Steel manufacturing · Routing &amp; costing</span>
              <h3>Routing-Based Costing for a Steel Sink Maker</h3>
              <p>
                A stainless steel sink manufacturer supplying domestic and
                project markets revolutionised production costing, payroll and
                delivery planning on SAP B1.
              </p>
              <span className="kpis" />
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
                System.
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
              href="/insights/case-studies/steel-trading-profitability-sap-b1"
            >
              <span className="k">Steel trading · SAP B1 customisation</span>
              <h3>Precision Profitability for a Steel Trader on SAP B1</h3>
              <p>
                A steel products trader in Palladam, Tiruppur eliminated manual
                errors through Techative Solutions’ customised SAP Business One
                solution.
              </p>
              <span className="kpis">
                <span>+31% · Inventory Accuracy</span>
                <span>95% accuracy · Discount Calculation</span>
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
                How does your WMS integration connect with SAP Business One?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  We build resilient, bidirectional connectors using SAP Service
                  Layer and validated queue/retry pipelines, so every GRN,
                  putaway, transfer, pick and dispatch updates SAP Business One
                  inventory and accounting in real time.
                </p>
              </div>
            </details>
            <details>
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
          </div>
        </div>
      </section>

      <PublishCtaBand />
    </PublishSubpageShell>
  );
}
