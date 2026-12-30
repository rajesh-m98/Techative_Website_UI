/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import PublishNexativWalkSection from "@/components/landing/PublishNexativWalkSection";
import { PublishCtaBand } from "@/components/landing/PublishSubpageBlocks";

export const metadata: Metadata = {
  title: "Nexativ Products for SAP Business One | Techative Chennai",
  description:
    "Techative implements and supports SAP Business One. Nexativ AI, Nexativ POS, Nexativ WMS, Nexativ App and Nexativ BI connect your teams to the same SAP data.",
  alternates: { canonical: "/products" },
};

export default function ProductsOverviewPage() {
  return (
    <PublishSubpageShell page="products">
      <section
        className="pg-hero"
        aria-labelledby="h1"
        style={{ paddingBottom: "96px" }}
      >
        <div className="wrap">
          <div className="pg-grid solo">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <span aria-current="page">Products</span>
                  </li>
                </ol>
              </nav>
              <img
                loading="lazy"
                className="pg-logo rv"
                src="/assets/nexativ/nexativ-logo_on-dark.png"
                alt="Nexativ, a product by Techative"
                width={1973}
                height={505}
              />
              <span className="eyebrow rv">
                Nexativ · products by Techative
              </span>
              <h1 id="h1">Nexativ for SAP Business One</h1>
              <p className="lead rv d1">
                Techative implements and supports SAP Business One. Nexativ AI,
                Nexativ POS, Nexativ WMS, Nexativ App and Nexativ BI connect
                your teams to the same SAP data.
              </p>
              <div className="ctas rv d2">
                <Link className="btn btn-primary" href="/contact">
                  Book a free demo{" "}
                  <svg className="arr" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PublishNexativWalkSection />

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
          </div>
        </div>
      </section>

      <PublishCtaBand
        heading="See Nexativ running on SAP Business One"
        ctaLabel="Book a product demo"
      />
    </PublishSubpageShell>
  );
}
