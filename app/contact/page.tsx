import type { Metadata } from "next";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import PublishContactForm from "@/components/landing/PublishContactForm";
import ProtectedEmailLink from "@/components/common/ProtectedEmailLink";
import { WHATSAPP_URL } from "@/components/common/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Book a Free SAP Business One Demo | Contact Techative Chennai",
  description:
    "Call +91 97888 82076 or email info@techative.in to arrange a free SAP Business One or Nexativ demo with Techative in Chennai.",
  alternates: { canonical: "/contact" },
};

const CONTACT_BRIEF = JSON.stringify([
  "Your task|Your brief|Your demo",
  "Choose a task your team handles every day, such as receiving goods or reviewing an invoice.",
  "Tell us your industry, the tools you use and where the work slows down. Leave confidential records out.",
  "Ask our team to demonstrate the task in SAP Business One and explain where a Nexativ integration could help.",
]);

export default function ContactPage() {
  return (
    <PublishSubpageShell page="contact" brief={CONTACT_BRIEF}>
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
                    <span aria-current="page">Contact</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">Free demo &amp; consultation</span>
              <h1 id="h1">Show us how your business works</h1>
              <p className="lead rv d1">
                Call +91 97888 82076 or email info@techative.in to arrange a
                free SAP Business One or Nexativ demo with Techative in Chennai.
              </p>
              <div className="ctas">
                <a className="btn btn-primary" href="tel:+919788882076">
                  Call our team
                </a>
                <ProtectedEmailLink className="btn btn-ghost">
                  Email us
                </ProtectedEmailLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="ct-h">
        <div className="wrap ct-grid">
          <div>
            <div className="sec-h">
              <span className="eyebrow rv">Let’s connect</span>
              <h2 className="split" id="ct-h">
                Talk to our Chennai team
              </h2>
            </div>
            <div className="ct-list rv">
              <a className="ct-item" href="tel:+919788882076">
                <span className="ico">
                  <svg aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                </span>
                <span>
                  <small>Phone</small>
                  <b>+91 97888 82076</b>
                </span>
              </a>

              <ProtectedEmailLink className="ct-item">
                <span className="ico">
                  <svg aria-hidden="true">
                    <use href="#i-mail" />
                  </svg>
                </span>
                <span>
                  <small>Email</small>
                  <b>info@techative.in</b>
                </span>
              </ProtectedEmailLink>

              <a
                className="ct-item"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="ico">
                  <svg aria-hidden="true">
                    <use href="#i-chat" />
                  </svg>
                </span>
                <span>
                  <small>WhatsApp</small>
                  <b>Chat with our team</b>
                </span>
              </a>

              <a
                className="ct-item"
                href="https://support.techative.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="ico">
                  <svg aria-hidden="true">
                    <use href="#i-support" />
                  </svg>
                </span>
                <span>
                  <small>Existing clients</small>
                  <b>Client support portal</b>
                </span>
              </a>
            </div>

            <a
              className="map-link rv"
              href="https://www.google.com/maps/search/?api=1&query=Techative+Solutions+11%2F6+MKN+Rd+Ramapuram+Chennai+600016"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="grid" />
              <span className="pin" />
              <b>Office · view on map</b>
              <span>
                11/6, MKN Rd, Ramapuram, Thiruvalluvar Nagar, Alandur, Chennai,
                Tamil Nadu 600016
              </span>
            </a>
          </div>

          <PublishContactForm />
        </div>
      </section>

      <section className="brief-faq">
        <div className="wrap">
          <h2>Common questions</h2>
          <div>
            <details>
              <summary>How do I book a free SAP Business One demo?</summary>
              <div className="a">
                Fill in the demo request form, call +91 97888 82076 or email
                info@techative.in with your industry and one task you want to
                see.
              </div>
            </details>
            <details>
              <summary>How do existing clients get help?</summary>
              <div className="a">
                Use the client support portal linked above to raise a ticket or
                check an existing request.
              </div>
            </details>
          </div>
        </div>
      </section>
    </PublishSubpageShell>
  );
}
