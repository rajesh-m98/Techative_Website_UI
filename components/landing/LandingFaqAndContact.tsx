"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import ProtectedEmailLink from "@/components/common/ProtectedEmailLink";
import { trackEvent } from "@/lib/analytics";
import { submitContactTeam } from "@/lib/submitContact";
import { getAllFaq } from "@/services/faq.service";
import {
  // BROCHURE_URL,
  DEFAULT_FAQS,
  OFFICE_ADDRESS,
  OFFICE_MAP_URL,
  // SUPPORT_PORTAL_URL,
} from "./LandingData";
import { startWave } from "./LandingCanvasHelpers";
import ConvergingHandsCanvas from "./ConvergingHandsCanvas";

export default function LandingFaqAndContact() {
  const wave2Ref = useRef<HTMLCanvasElement>(null);

  const [faqs, setFaqs] = useState<{ question: string; answer: string }[]>(
    DEFAULT_FAQS,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    name: string;
    email: string;
    phone: string;
  } | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (!isMobile && !reduce && wave2Ref.current) {
      return startWave(wave2Ref.current, 60, 0.8);
    }
  }, []);

  // Load FAQs from existing API while keeping draft FAQs as immediate fallback
  useEffect(() => {
    let active = true;
    async function loadFaqs() {
      try {
        const res = await getAllFaq({ page: "1", size: "8" });
        const items = res?.data?.data?.items;
        if (active && res?.data?.status && items && items.length > 0) {
          setFaqs(
            items.map((item) => ({
              question: item.question,
              answer: item.answer,
            })),
          );
        }
      } catch {
        // Keep fallback FAQs cleanly
      }
    }
    loadFaqs();
    return () => {
      active = false;
    };
  }, []);

  const faqSchema = useMemo(
    () =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }),
    [faqs],
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData(formEl);
      const res = await submitContactTeam(formData);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Failed");
      }

      const name = formData.get("name")?.toString().trim() || "";
      const email = formData.get("email")?.toString().trim() || "";
      const phone = formData.get("contactNumber")?.toString().trim() || "";
      const inquiryType =
        formData.get("inquiryType")?.toString() || "General";

      trackEvent("generate_lead", {
        form_location: "homepage_callback",
        inquiry_type: inquiryType,
      });

      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPhone", phone);
      formEl.reset();
      setSubmitted({ name, email, phone });
    } catch (err) {
      setError(
        err instanceof Error && err.message !== "Failed"
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqSchema }}
      />

      {/* 11. FAQ */}
      <section className="lp-faq lp-pad" id="faq" aria-labelledby="faq-h">
        <div className="lp-wrap lp-faq-grid">
          <div>
            <span className="lp-eyebrow lp-rv">FAQ</span>
            <h2 id="faq-h" className="lp-split">
              Questions about SAP Business One with Techative
            </h2>
            <p className="lp-lead lp-rv">
              Still unsure?{" "}
              <a href="#contact" className="lp-link">
                Talk to an SAP architect
              </a>
            </p>
          </div>

          <div className="lp-faq-list lp-rv lp-d1">
            {faqs.map((item, idx) => (
              <details key={item.question} open={idx === 0}>
                <summary>
                  {item.question}
                  <span className="pm" aria-hidden="true">
                    <svg>
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="a">{item.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CONTACT */}
      <section
        className="lp-contact lp-dark"
        id="contact"
        aria-labelledby="contact-h"
      >
        <canvas ref={wave2Ref} aria-hidden="true" />
        <div className="lp-wrap lp-contact-grid">
          <div className="lp-contact-left">
            <ConvergingHandsCanvas
              className="lp-contact-left-hands"
              opacity={0.56}
            />
            <div className="lp-contact-left-in">
              <span className="lp-eyebrow lp-rv">Book a free demo</span>
              <h2 id="contact-h" className="lp-split">
                See SAP Business One running your business
              </h2>
              {/* Original: Tailored walkthroughs for Retail POS, Manufacturing, Apparel and WMS / AI chatbot deployments. */}
              <p className="lp-lead lp-rv">
                Tailored walkthroughs for Retail POS, Manufacturing, Apparel and
                WMS deployments.
              </p>

              <div className="lp-reach lp-rv">
                <a
                  href="tel:+919788882076"
                  onClick={() =>
                    trackEvent("phone_call_click", {
                      location: "homepage_contact",
                    })
                  }
                >
                  <span className="lp-ico">
                    <svg>
                      <use href="#i-phone" />
                    </svg>
                  </span>
                  +91 97888 82076
                </a>
                <ProtectedEmailLink className="lp-reach-mail">
                  <span className="lp-ico">
                    <svg>
                      <use href="#i-mail" />
                    </svg>
                  </span>
                  <span className="lp-mail-mask" data-u="info" data-d="techative.in" />
                </ProtectedEmailLink>
                <a
                  href={OFFICE_MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open in Google Maps"
                >
                  <span className="lp-ico">
                    <svg>
                      <use href="#i-pin" />
                    </svg>
                  </span>
                  {OFFICE_ADDRESS}
                </a>
              </div>

              {/* Commented out Client Support Portal & Brochure buttons from Book a free demo per request
              <div className="lp-contact-actions lp-rv">
                <a
                  href={SUPPORT_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("cta_click", {
                      cta_name: "Support",
                      location: "homepage_contact",
                    })
                  }
                  className="lp-btn lp-btn-ghost"
                >
                  Client Support Portal
                </a>
                <a
                  href={BROCHURE_URL}
                  download="Techative-Brochure.pdf"
                  onClick={() =>
                    trackEvent("cta_click", {
                      cta_name: "Download Brochure",
                      location: "homepage_contact",
                    })
                  }
                  className="lp-btn lp-btn-ghost"
                >
                  <svg>
                    <use href="#i-download" />
                  </svg>
                  Download Brochure
                </a>
              </div>
              */}
            </div>
          </div>

          <div className="lp-rv lp-d2">
            {submitted ? (
            <div className="lp-form lp-form-done" role="status" aria-live="polite">
              <div className="lp-done-stage" aria-hidden="true">
                <span className="lp-done-ring" />
                <span className="lp-done-ring r2" />
                <div className="lp-done-sparks">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="lp-done-thumb">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 10v12" />
                    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
                  </svg>
                </div>
              </div>

              <span className="lp-done-pill">
                <span className="dot" />
                Request Sent · Done
              </span>

              <h3>
                Thank you{submitted.name ? `, ${submitted.name}` : ""}!
              </h3>
              <p>
                Your callback request has been delivered to our team. An SAP
                Business One architect will connect with you shortly.
              </p>

              {(submitted.phone || submitted.email) && (
                <div className="lp-done-meta">
                  {submitted.phone && <span>Phone: {submitted.phone}</span>}
                  {submitted.email && <span>Email: {submitted.email}</span>}
                </div>
              )}

              <div className="lp-done-actions">
                <button
                  type="button"
                  className="lp-btn lp-btn-primary"
                  onClick={() => setSubmitted(null)}
                >
                  Send another request
                  <svg className="arr">
                    <use href="#i-arrow" />
                  </svg>
                </button>
                <Link className="lp-btn lp-btn-ghost" href="/contact">
                  Open Contact Page
                </Link>
              </div>
            </div>
            ) : (
              <form className="lp-form" onSubmit={handleSubmit}>
            <h3>Request a callback</h3>
            <p>Free consultation. An SAP architect calls you back.</p>

            <div className="lp-row2">
              <div className="lp-field">
                <label htmlFor="f-name">Name*</label>
                <input
                  id="f-name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                />
              </div>

              <div className="lp-field">
                <label htmlFor="f-email">Work email*</label>
                <input
                  id="f-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                />
              </div>
            </div>

            <div className="lp-row2">
              <div className="lp-field">
                <label htmlFor="f-org">Organization*</label>
                <input
                  id="f-org"
                  name="organization"
                  autoComplete="organization"
                  required
                  placeholder="Company name"
                />
              </div>

              <div className="lp-field">
                <label htmlFor="f-phone">Phone (10 digits)*</label>
                <input
                  id="f-phone"
                  name="contactNumber"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  minLength={10}
                  maxLength={10}
                  pattern="[0-9]{10}"
                  title="Please enter a 10-digit mobile number"
                  placeholder="10-digit mobile"
                  onInput={(e) => {
                    e.currentTarget.value = e.currentTarget.value
                      .replace(/[^0-9]/g, "")
                      .slice(0, 10);
                  }}
                />
              </div>
            </div>

            <div className="lp-row2">
              <div className="lp-field">
                <label htmlFor="f-ind">Industry*</label>
                <select id="f-ind" name="industry" required defaultValue="">
                  <option value="" disabled>
                    Select industry
                  </option>
                  <option value="Retail">Retail</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Apparel">Apparel</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="lp-field">
                <label htmlFor="f-type">Inquiry Type*</label>
                <select
                  id="f-type"
                  name="inquiryType"
                  required
                  defaultValue="Sales"
                >
                  <option value="Sales">Sales</option>
                  <option value="General">General</option>
                  <option value="Partnership">Partnership</option>
                </select>
              </div>
            </div>

            <div className="lp-field">
              <label htmlFor="f-msg">Project Details</label>
              <textarea
                id="f-msg"
                name="message"
                rows={2}
                placeholder="Tell us briefly about your SAP B1, WMS, or POS needs..."
              />
            </div>

            {error && (
              <p
                style={{
                  color: "#fca5a5",
                  fontSize: 13,
                  marginBottom: 8,
                }}
              >
                {error}
              </p>
            )}

            <button
              className="lp-btn lp-btn-primary"
              type="submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Request free callback"}
              <svg className="arr">
                <use href="#i-arrow" />
              </svg>
            </button>

            <p className="fine">
              No spam. Your details are only used to contact you about this
              request.
            </p>
            </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
