import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import { PublishCtaBand } from "@/components/landing/PublishSubpageBlocks";

export const metadata: Metadata = {
  title: "Nexativ App for SAP Business One | Techative Chennai",
  description:
    "Look up an item on your phone, check its price and find the size a customer needs at another branch in real time.",
  alternates: { canonical: "/products/nexativ-app" },
};

export default function NexativAppPage() {
  return (
    <PublishSubpageShell page="nexativ-app">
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
                    <Link href="/products">Products</Link>
                  </li>
                  <li>
                    <span aria-current="page">Nexativ App</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">
                Nexativ App · a product by Techative
              </span>
              <h1 id="h1">SAP Business One on the move</h1>
              <p className="lead rv d1">
                <span>
                  Look up an item on your phone, check its price and find the
                  size a customer needs at another branch.
                </span>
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
          </div>
        </div>
      </section>

      <section className="pad-s">
        <div className="wrap">
          <div className="feat-grid" style={{ marginTop: "28px" }}>
            <article className="feat">
              <span className="ico">
                <svg aria-hidden="true">
                  <use href="#i-target" />
                </svg>
              </span>
              <div>
                <h2 style={{ fontSize: "18px", margin: "0 0 6px" }}>
                  <span>Item lookup</span>
                </h2>
                <p>
                  <span>Scan a barcode to find the item and check its price.</span>
                </p>
              </div>
            </article>
            <article className="feat">
              <span className="ico">
                <svg aria-hidden="true">
                  <use href="#i-target" />
                </svg>
              </span>
              <div>
                <h2 style={{ fontSize: "18px", margin: "0 0 6px" }}>
                  <span>Sizes and colours</span>
                </h2>
                <p>
                  <span>
                    Check which variants are available while you’re with a
                    customer.
                  </span>
                </p>
              </div>
            </article>
            <article className="feat">
              <span className="ico">
                <svg aria-hidden="true">
                  <use href="#i-target" />
                </svg>
              </span>
              <div>
                <h2 style={{ fontSize: "18px", margin: "0 0 6px" }}>
                  <span>Branch availability</span>
                </h2>
                <p>
                  <span>
                    Find a nearby branch with the right size in stock.
                  </span>
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <PublishCtaBand
        heading="See Nexativ App on your SAP Business One"
        ctaLabel="Book a product demo"
      />
    </PublishSubpageShell>
  );
}
