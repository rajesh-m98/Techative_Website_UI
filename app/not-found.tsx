import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found. Explore Techative Solutions SAP Business One, WMS, Power BI, and Nexativ products.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="pg-hero nf" aria-labelledby="nf-h1">
          <div className="wrap">
            <div className="pg-grid solo">
              <div>
                <span className="eyebrow">404 · Page Not Found</span>
                <h1 id="nf-h1">This page couldn&apos;t be found</h1>
                <p className="lead">
                  The link may have moved or been typed incorrectly. Jump
                  straight to one of our main sections below.
                </p>
                <div className="ctas">
                  <Link href="/" className="btn btn-primary">
                    Back to homepage{" "}
                    <svg className="arr" aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </Link>
                  <Link href="/contact" className="btn btn-ghost">
                    Book a free demo
                  </Link>
                </div>
              </div>
            </div>
            <div className="pstats" style={{ "--n": 4 } as React.CSSProperties}>
              <div className="pstat">
                <b>
                  <Link href="/services/sap-b1">SAP Business One</Link>
                </b>
                <span>Implementation and migration</span>
              </div>
              <div className="pstat">
                <b>
                  <Link href="/services/wms-integration">Nexativ WMS</Link>
                </b>
                <span>Warehouse execution</span>
              </div>
              <div className="pstat">
                <b>
                  <Link href="/products">Nexativ suite</Link>
                </b>
                <span>AI, POS, App and BI</span>
              </div>
              <div className="pstat">
                <b>
                  <Link href="/insights/case-studies">Case studies</Link>
                </b>
                <span>12 published client projects</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
