import type { Metadata } from "next";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";

export const metadata: Metadata = {
  title: "SAP Business One Careers in Chennai",
  description:
    "Explore work at Techative in Chennai and contact the team about current opportunities in SAP Business One and Nexativ integrations.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <PublishSubpageShell page="careers">
      <section className="pg-hero" style={{ paddingBottom: "92px" }}>
        <div className="wrap">
          <span className="eyebrow">careers</span>
          <h1>Join the Techative team</h1>
          <p className="lead">
            Explore the work we do. Email us about current openings and tell us
            where you would like to contribute.
          </p>
          <div className="ctas">
            <a
              className="btn btn-primary"
              href="mailto:info@techative.in?subject=Career%20enquiry"
            >
              Enquire about openings ↗
            </a>
          </div>
        </div>
      </section>

      <section className="pad-s light">
        <div className="wrap cap-grid">
          <article className="cap">
            <h3>SAP consulting</h3>
            <p>
              Work with retail and manufacturing teams to map processes,
              configure SAP Business One and guide users through rollout.
            </p>
          </article>
          <article className="cap">
            <h3>Engineering</h3>
            <p>
              Build integrations, mobile workflows and point-of-sale tools for
              businesses across India.
            </p>
          </article>
          <article className="cap">
            <h3>Technical support</h3>
            <p>
              Help teams resolve issues with billing, reporting and warehouse
              operations.
            </p>
          </article>
        </div>
      </section>
    </PublishSubpageShell>
  );
}
