import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import {
  PublishCtaBand,
  PublishHeroViz,
} from "@/components/landing/PublishSubpageBlocks";

export const metadata: Metadata = {
  title: "Nexativ AI for SAP Business One | Techative Chennai",
  description:
    "A conversational copilot for live SAP stock, pricing, invoices, orders and approvals, on WhatsApp, Web and Teams, mapped to SAP user permissions.",
  alternates: { canonical: "/products/nexativ-ai" },
};

const FEATURES = [
  {
    icon: "i-box",
    t: "Live stock across warehouses",
    p: "Check stock, pricing and pending POs in plain language, synced live with SAP B1.",
  },
  {
    icon: "i-rupee",
    t: "Overdue invoices",
    p: "Field reps and dealers check overdue invoices and receivables without calling the office.",
  },
  {
    icon: "i-cart",
    t: "Repeat orders",
    p: "Authorised dealers place repeat orders straight from chat.",
  },
  {
    icon: "i-check",
    t: "Approvals on the move",
    p: "Approve documents and purchase requests from WhatsApp or Teams.",
  },
  {
    icon: "i-shield",
    t: "Secure by design",
    p: "Every query runs through authenticated, role-scoped SAP Service Layer endpoints, with audit logs.",
  },
  {
    icon: "i-chat",
    t: "Every channel your team uses",
    p: "WhatsApp Business, company websites, Microsoft Teams, Slack and custom internal portals.",
  },
];

export default function NexativAiPage() {
  return (
    <PublishSubpageShell page="nexativ-ai">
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
                    <span aria-current="page">Nexativ AI</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">
                Nexativ AI · a product by Techative
              </span>
              <h1 id="h1">Ask Nexativ AI about your SAP data</h1>
              <p className="lead rv d1">
                A conversational copilot for live SAP stock, pricing, invoices,
                orders and approvals, on WhatsApp, Web and Teams, and mapped to
                SAP user permissions.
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
              logoSrc="/assets/nexativ/nexativ-ai_on-dark.png"
              title="Nexativ AI"
              subtitle="Connected to SAP Business One"
              rows={[
                {
                  icon: "i-shield",
                  title: "User permissions",
                  subtitle: "Role-scoped",
                  delay: "0.0s",
                },
                {
                  icon: "i-box",
                  title: "Inventory & warehouses",
                  subtitle: "Live",
                  delay: "1.6s",
                },
                {
                  icon: "i-rupee",
                  title: "Invoices & receivables",
                  subtitle: "Live",
                  delay: "3.2s",
                },
                {
                  icon: "i-cart",
                  title: "Purchasing & approvals",
                  subtitle: "Live",
                  delay: "4.8s",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="ft-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Features</span>
            <h2 className="split" id="ft-h">
              What your team can ask Nexativ AI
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

      <section className="pad-s" aria-labelledby="us-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Use cases</span>
            <h2 className="split" id="us-h">
              Nexativ AI in each industry
            </h2>
          </div>
          <div className="rel-grid" data-stagger="">
            <Link className="rel" href="/industries/retail-erp">
              <span className="k">Retail</span>
              <h3>Instant store insights</h3>
              <p>Check outlet stock, rebates and approvals.</p>
              <span className="link">
                Retail ERP{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
            <Link className="rel" href="/industries/manufacturing-erp">
              <span className="k">Manufacturing</span>
              <h3>Live plant alerts</h3>
              <p>Instant shortage warnings and PO approvals.</p>
              <span className="link">
                Manufacturing ERP{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
            <Link className="rel" href="/industries/apparel-erp">
              <span className="k">Apparel</span>
              <h3>Merchandiser updates</h3>
              <p>Live WIP status and buyer order approvals over WhatsApp or Teams.</p>
              <span className="link">
                Apparel ERP{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
          </div>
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
                What can Nexativ AI do inside SAP Business One?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  Authorised staff, field reps or dealers can ask for live stock
                  across warehouses, check overdue invoices, place repeat
                  orders, or approve documents via WhatsApp, Web or Teams,
                  synced live with SAP B1.
                </p>
              </div>
            </details>
            <details>
              <summary>
                Does Nexativ AI connect securely to live SAP B1 / HANA data?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  Yes. Every query runs through authenticated, role-scoped SAP
                  Service Layer endpoints with strict access control, so users
                  only see data permitted for their role.
                </p>
              </div>
            </details>
            <details>
              <summary>
                Which channels does Nexativ AI support?
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="a">
                <p>
                  WhatsApp Business, company websites, Microsoft Teams, Slack
                  and custom internal portals.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <PublishCtaBand
        heading="See Nexativ AI on your SAP Business One"
        ctaLabel="Book a product demo"
      />
    </PublishSubpageShell>
  );
}
