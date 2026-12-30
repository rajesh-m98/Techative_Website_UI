import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";

export const metadata: Metadata = {
  title: "Chatbot Development for SAP Business One | Techative Chennai",
  description:
    "Give your team a way to check orders and approve requests on WhatsApp, Teams or Web using existing SAP Business One permissions.",
  alternates: { canonical: "/services/chatbot-development" },
};

export default function ChatbotDevelopmentPage() {
  return (
    <PublishSubpageShell page="chatbot-development">
      <section className="pg-hero" style={{ paddingBottom: "92px" }}>
        <div className="wrap">
          <span className="eyebrow">chatbot development</span>
          <h1>Connect your chat channels to SAP</h1>
          <p className="lead">
            Give your team a way to check orders and approve requests where they
            already communicate.
          </p>
          <div className="ctas">
            <Link className="btn btn-primary" href="/products/nexativ-ai">
              Explore Nexativ AI ↗
            </Link>
          </div>
        </div>
      </section>

      <section className="pad-s light">
        <div className="wrap">
          <div className="cap-grid">
            <article className="cap">
              <h3>Stock and order enquiries</h3>
              <p>
                Let staff look up available stock, order status and invoices
                from WhatsApp or the web.
              </p>
            </article>
            <article className="cap">
              <h3>Approvals</h3>
              <p>
                Route requests to the right manager and record their decision in
                SAP.
              </p>
            </article>
            <article className="cap">
              <h3>Access controls</h3>
              <p>
                Use existing SAP permissions to limit the data each person can
                see.
              </p>
            </article>
          </div>
        </div>
      </section>
    </PublishSubpageShell>
  );
}
