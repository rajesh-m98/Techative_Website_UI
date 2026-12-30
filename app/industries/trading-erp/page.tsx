import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";

export const metadata: Metadata = {
  title: "Trading ERP for SAP Business One",
  description:
    "Check committed stock, lot costs, freight and sales margins for trading orders in SAP Business One. See a worked steel shipment example.",
  alternates: { canonical: "/industries/trading-erp" },
};

export default function TradingErpPage() {
  return (
    <PublishSubpageShell page="trading-erp">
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
                    <span aria-current="page">Trading ERP</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow">Trading ERP</span>
              <h1 id="h1">Check the margin before dispatch</h1>
              <p className="lead">
                Connect purchase costs, stock commitments, freight and invoicing
                for each trading order in SAP Business One.
              </p>
              <div className="ctas">
                <Link className="btn btn-primary" href="/contact">
                  Book a trading demo ↗
                </Link>
                <Link
                  className="link"
                  href="/insights/case-studies/steel-trading-profitability-sap-b1"
                >
                  Steel trading case study →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pad-s light">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow">Trading operations</span>
            <h2>What goes into a profitable order?</h2>
          </div>
          <div className="cap-grid">
            <article className="cap">
              <h3>Stock commitments</h3>
              <p>
                Check how much stock is already promised to other customers
                before confirming the delivery date.
              </p>
            </article>
            <article className="cap">
              <h3>Purchase cost</h3>
              <p>
                Match each item to the cost of the incoming lot. Different lots
                of the same grade can carry different prices.
              </p>
            </article>
            <article className="cap">
              <h3>Freight allocation</h3>
              <p>
                Allocate transport charges to the shipment so the sales team can
                see the effect on the order margin.
              </p>
            </article>
            <article className="cap">
              <h3>Dispatch and invoicing</h3>
              <p>
                Use the delivery record to prepare the invoice. Compare the
                invoiced value with the costs recorded against the order.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="pad-s">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow">Steel trading in Palladam</span>
            <h2>How a trader checked margin on each sale</h2>
            <p className="lead">
              Follow a steel order through purchase costing and freight
              allocation in SAP Business One.
            </p>
            <Link
              className="link"
              href="/insights/case-studies/steel-trading-profitability-sap-b1"
            >
              Read the case study →
            </Link>
          </div>
        </div>
      </section>

      <section className="pad-s light">
        <div className="wrap">
          <h2>Bring an order to your demo</h2>
          <p className="lead">
            Use sample figures for quantity, purchase cost, freight and selling
            price.
          </p>
          <Link className="btn btn-primary" href="/contact">
            Talk to Techative ↗
          </Link>
        </div>
      </section>
    </PublishSubpageShell>
  );
}
