import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import {
  PublishCtaBand,
  PublishDeliverySteps,
  PublishHeroViz,
} from "@/components/landing/PublishSubpageBlocks";

export const metadata: Metadata = {
  title: "SAP Business One & CRM Implementation | Techative Chennai",
  description:
    "Build stronger operations and customer relationships with scalable, intelligent and fully integrated SAP Business One and CRM solutions.",
  alternates: { canonical: "/services/sap-b1" },
};

const CAPABILITIES = [
  {
    icon: "i-target",
    t: "CRM & ERP consulting",
    p: "Strategy, platform selection and SAP Business One roadmaps aligned to your business goals.",
  },
  {
    icon: "i-erp",
    t: "End-to-end implementation",
    p: "Tailored SAP B1 and CRM deployments across sales, finance, inventory and service teams.",
  },
  {
    icon: "i-loop",
    t: "Process automation",
    p: "Workflow automation to streamline sales pipelines, approvals and customer engagement.",
  },
  {
    icon: "i-layers",
    t: "Data migration & integration",
    p: "Secure data migration and seamless API integration with ERP, POS and third-party tools.",
  },
  {
    icon: "i-trend",
    t: "Analytics & reporting",
    p: "Real-time HANA dashboards, MIS insights and performance tracking for faster decisions.",
  },
  {
    icon: "i-shield",
    t: "Security & compliance",
    p: "Role-based access, audit governance and compliance-ready enterprise environments.",
  },
];

export default function SapB1ServicePage() {
  return (
    <PublishSubpageShell page="sap-b1">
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
                    <Link href="/#platform">Services</Link>
                  </li>
                  <li>
                    <span aria-current="page">SAP Business One</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">SAP Business One &amp; CRM</span>
              <h1 id="h1">Connect your teams with SAP Business One</h1>
              <p className="lead rv d1">
                Build stronger operations and customer relationships with
                scalable, intelligent and fully integrated SAP Business One and
                CRM solutions.
              </p>
              <div className="ctas rv d2">
                <Link className="btn btn-primary" href="/contact">
                  Talk to our experts{" "}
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
              title="SAP Business One"
              subtitle="One source of truth"
              rows={[
                {
                  icon: "i-rupee",
                  title: "Finance",
                  subtitle: "GST-aligned",
                  delay: "0.0s",
                },
                {
                  icon: "i-box",
                  title: "Inventory",
                  subtitle: "Multi-branch",
                  delay: "1.6s",
                },
                {
                  icon: "i-cart",
                  title: "Purchasing & sales",
                  subtitle: "Approvals built in",
                  delay: "3.2s",
                },
                {
                  icon: "i-users",
                  title: "CRM",
                  subtitle: "Leads and pipelines",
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
              Our SAP B1 &amp; CRM capabilities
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
                What is SAP Business One &amp; CRM integration?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  SAP Business One unifies finance, inventory, purchasing and
                  sales, while integrated CRM helps teams track leads, pipelines
                  and customer interactions in real time.
                </p>
              </div>
            </details>
            <details>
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
            <Link className="rel" href="/services/wms-integration">
              <span className="k">Integration</span>
              <h3>Nexativ WMS</h3>
              <p>
                Unify your warehouse floor and SAP Business One in real time,
                automating GRN, barcode bin putaway, wave picking and dispatch
                reconciliation with zero stock mismatch.
              </p>
              <span className="link">
                Explore{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
            <Link className="rel" href="/services/power-bi">
              <span className="k">Integration</span>
              <h3>Nexativ BI</h3>
              <p>
                Turn live SAP Business One and HANA data into executive Nexativ
                BI dashboards covering branch sales, gross margins, inventory
                ageing and receivables.
              </p>
              <span className="link">
                Explore{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
            <Link className="rel" href="/products/nexativ-pos">
              <span className="k">Nexativ</span>
              <h3>Nexativ POS</h3>
              <p>
                Online and hybrid billing that writes straight into SAP Business
                One.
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
