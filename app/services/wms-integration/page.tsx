import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import {
  PublishCtaBand,
  PublishDeliverySteps,
  PublishHeroViz,
} from "@/components/landing/PublishSubpageBlocks";

export const metadata: Metadata = {
  title: "Nexativ WMS Integration for SAP Business One | Techative",
  description:
    "Unify your warehouse floor and SAP Business One in real time, automating GRN, barcode bin putaway, wave picking, batch traceability and dispatch.",
  alternates: { canonical: "/services/wms-integration" },
};

const CAPABILITIES = [
  {
    icon: "i-loop",
    t: "Bidirectional SAP B1 sync",
    p: "Real-time SAP Service Layer and DI API integration for POs, GRPO, stock transfers, deliveries and sales returns.",
  },
  {
    icon: "i-box",
    t: "Barcode, QR & bin putaway",
    p: "Directed putaway, rack/bin location tracking and handheld RF scanner validation that eliminate manual entry errors.",
  },
  {
    icon: "i-cart",
    t: "Wave picking & dispatch",
    p: "Automated pick-pack-ship workflows with carton labelling, ASN updates and instant SAP delivery note posting.",
  },
  {
    icon: "i-stamp",
    t: "Batch, serial & FIFO tracking",
    p: "End-to-end lot, expiry and serial traceability from inbound dock to retail store or B2B dispatch.",
  },
  {
    icon: "i-check",
    t: "Live cycle count & audit",
    p: "Paperless blind cycle counting on the warehouse floor with approval-driven variance posting to SAP Business One.",
  },
  {
    icon: "i-layers",
    t: "Multi-warehouse & 3PL sync",
    p: "Central inventory visibility across hub warehouses, cold storage, dark stores and third-party logistics.",
  },
];

export default function WmsIntegrationPage() {
  return (
    <PublishSubpageShell page="wms-integration">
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
                    <span aria-current="page">Nexativ WMS</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">
                Nexativ WMS · Warehouse management
              </span>
              <h1 id="h1">Know what’s in every bin</h1>
              <p className="lead rv d1">
                Unify your warehouse floor and SAP Business One in real time,
                automating GRN, barcode bin putaway, wave picking, batch
                traceability and dispatch reconciliation with zero stock
                mismatch.
              </p>
              <div className="ctas rv d2">
                <Link className="btn btn-primary" href="/contact">
                  See Nexativ WMS{" "}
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
              title="Warehouse ↔ SAP B1"
              subtitle="Every scan updates SAP"
              rows={[
                {
                  icon: "i-box",
                  title: "GRN & putaway",
                  subtitle: "Barcode, QR & bin",
                  delay: "0.0s",
                },
                {
                  icon: "i-cart",
                  title: "Wave picking",
                  subtitle: "Pick, pack, ship",
                  delay: "1.6s",
                },
                {
                  icon: "i-stamp",
                  title: "Batch & serial",
                  subtitle: "FIFO compliance",
                  delay: "3.2s",
                },
                {
                  icon: "i-erp",
                  title: "SAP B1 posting",
                  subtitle: "Service Layer, live",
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
              Core WMS integration modules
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

      <section className="pad-s light" aria-labelledby="rl-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Keep exploring</span>
            <h2 className="split" id="rl-h">
              Works best together
            </h2>
          </div>
          <div className="rel-grid" data-stagger="">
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
            <Link className="rel" href="/industries/manufacturing-erp">
              <span className="k">Industry</span>
              <h3>Manufacturing ERP</h3>
              <p>
                Centralise BOMs, MRP, subcontracting, quality control and
                warehouse WMS integration on SAP Business One to cut downtime
                and protect margins.
              </p>
              <span className="link">
                Explore{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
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
          </div>
        </div>
      </section>

      <PublishCtaBand />
    </PublishSubpageShell>
  );
}
