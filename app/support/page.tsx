import type { Metadata } from "next";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";

export const metadata: Metadata = {
  title: "SAP Business One Support | Techative Chennai",
  description:
    "Get help with SAP Business One and Nexativ. Open a support ticket, track an existing request or reach the Techative team by phone or email.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <PublishSubpageShell page="support">
      <section className="pg-hero" style={{ paddingBottom: "92px" }}>
        <div className="wrap">
          <span className="eyebrow">support</span>
          <h1>Get help with your SAP system</h1>
          <p className="lead">
            Already working with Techative? Sign in to raise a request or check
            an existing ticket.
          </p>
          <div className="ctas">
            <a
              className="btn btn-primary"
              href="https://support.techative.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open client portal ↗
            </a>
          </div>
        </div>
      </section>

      <section className="pad-s light">
        <div className="wrap">
          <div className="cap-grid">
            <article className="cap">
              <h3>Open a ticket</h3>
              <p>
                Include the SAP module, the steps you took and any error message.
                Leave out passwords and sensitive data.
              </p>
            </article>
            <article className="cap">
              <h3>Check a request</h3>
              <p>
                Use the support portal to follow an existing issue and share an
                update.
              </p>
            </article>
            <article className="cap">
              <h3>Talk to the team</h3>
              <p>
                Call +91 97888 82076 or email info@techative.in if you need help
                accessing the portal.
              </p>
            </article>
          </div>
        </div>
      </section>
    </PublishSubpageShell>
  );
}
