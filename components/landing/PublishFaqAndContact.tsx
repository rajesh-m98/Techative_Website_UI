"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ProtectedEmailLink from "@/components/common/ProtectedEmailLink";
import { OFFICE_MAP_URL } from "@/components/landing/LandingData";
import { trackEvent } from "@/lib/analytics";

const TOPICS = [
  { num: "01", label: "SAP Business One", targetIdx: 0 },
  { num: "02", label: "Warehouse integration", targetIdx: 3 },
  { num: "03", label: "Nexativ AI", targetIdx: 5 },
];

const WORKFLOWS: Record<
  string,
  { steps: string[]; icons: string[] }
> = {
  Retail: {
    steps: ["Scan item", "Apply offer", "Post sale"],
    icons: ["box", "cart", "rupee"],
  },
  Manufacturing: {
    steps: ["Check stock", "Issue materials", "Record output"],
    icons: ["box", "layers", "erp"],
  },
  Apparel: {
    steps: ["Select style", "Check sizes", "Find stock"],
    icons: ["layers", "target", "pin"],
  },
  Trading: {
    steps: ["Purchase cost", "Add freight", "Check margin"],
    icons: ["cart", "box", "trend"],
  },
  Other: {
    steps: ["Sales order", "Delivery", "Invoice"],
    icons: ["cart", "box", "rupee"],
  },
};

const FAQ_ITEMS = [
  {
    q: "What does Techative do?",
    a: "Techative is an SAP Business One partner in Chennai. We implement ERP systems for manufacturers, apparel companies, traders and retailers across India. We also migrate data, connect existing software and support teams after launch.",
    linkHref: "/services/sap-b1",
    linkLabel: "SAP Business One services →",
    defaultOpen: true,
  },
  {
    q: "Can SAP Business One fit our industry?",
    a: "Yes. A factory can plan materials against production orders. An apparel team can trace a fabric lot by style and size. Traders can check margin after freight, while retailers can compare branch stock before reordering.",
    linkHref: "/insights/case-studies",
    linkLabel: "See industry case studies →",
  },
  {
    q: "How do you migrate existing business data?",
    a: "We map your items, customers, suppliers and opening balances to SAP Business One. Your team can check a sample order and reconcile stock and accounts before switching over.",
    linkHref: "/services/sap-b1",
    linkLabel: "Implementation and migration →",
  },
  {
    q: "How does Nexativ WMS connect to SAP Business One?",
    a: "Nexativ WMS checks barcode scans against SAP orders and warehouse locations. For example, a picker can confirm the bin and quantity before dispatching a shipment.",
    linkHref: "/services/wms-integration",
    linkLabel: "Warehouse management →",
  },
  {
    q: "Can we keep our existing warehouse software?",
    a: "We can assess your warehouse system and its integration options. Start with one goods receipt or dispatch so we can identify which item codes, quantities and locations need to match SAP.",
    linkHref: "/contact",
    linkLabel: "Discuss an integration →",
  },
  {
    q: "What can I ask Nexativ AI?",
    a: "You can ask which warehouse has stock, which invoices are overdue or which purchase requests need approval. Nexativ AI uses the SAP data your account can access.",
    linkHref: "/products/nexativ-ai",
    linkLabel: "Nexativ AI →",
  },
  {
    q: "How do SAP permissions affect an AI answer?",
    a: "The user’s permissions determine which records Nexativ AI can read. For example, access to inventory does not automatically grant access to customer balances.",
    linkHref: "/services/chatbot-development",
    linkLabel: "Chatbot development →",
  },
  {
    q: "Where can teams use Nexativ AI?",
    a: "Techative can connect Nexativ AI to WhatsApp, Microsoft Teams or a website. The right channel depends on who needs to ask questions and which SAP records they can access.",
    linkHref: "/products/nexativ-ai",
    linkLabel: "Explore chat channels →",
  },
];

const MAP_URL = OFFICE_MAP_URL;

export default function PublishFaqAndContact() {
  const faqSecRef = useRef<HTMLElement>(null);
  const faqListRef = useRef<HTMLDivElement>(null);
  const leafRef = useRef<SVGGElement>(null);
  const lastReadRef = useRef(-1);

  const contactSecRef = useRef<HTMLElement>(null);
  const waveRef = useRef<HTMLCanvasElement>(null);
  const routeRef = useRef<HTMLDivElement>(null);

  const [readIdx, setReadIdx] = useState(0);
  const [industry, setIndustry] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // FAQ reading progress, leaf flip animation, and cornerObserver
  useEffect(() => {
    const faqSec = faqSecRef.current;
    const faqList = faqListRef.current;
    if (!faqSec || !faqList) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const questions = Array.from(
      faqList.querySelectorAll<HTMLDetailsElement>("details"),
    );
    let frame = 0;

    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      const idx = questions.reduce(
        (n, q, i) => (q.getBoundingClientRect().top < vh * 0.48 ? i : n),
        0,
      );
      if (idx !== lastReadRef.current) {
        if (
          lastReadRef.current >= 0 &&
          motion.matches &&
          window.innerWidth > 1024 &&
          leafRef.current
        ) {
          leafRef.current.getAnimations().forEach((a) => a.cancel());
          leafRef.current.animate(
            [
              { transform: "perspective(520px) rotateY(180deg)", opacity: 0 },
              { opacity: 1, offset: 0.18 },
              { opacity: 1, offset: 0.78 },
              { transform: "perspective(520px) rotateY(0deg)", opacity: 0 },
            ],
            {
              duration: 570,
              direction: idx > lastReadRef.current ? "normal" : "reverse",
              easing: "ease-in-out",
            },
          );
        }
        lastReadRef.current = idx;
        setReadIdx(idx);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    questions.forEach((item) => item.addEventListener("toggle", schedule));
    const io = new IntersectionObserver(([e]) =>
      faqSec.classList.toggle("in-view", e.isIntersecting),
    );
    io.observe(faqSec);

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      questions.forEach((item) => item.removeEventListener("toggle", schedule));
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const jumpFaq = (targetIdx: number) => {
    const faqList = faqListRef.current;
    if (!faqList) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const questions = Array.from(
      faqList.querySelectorAll<HTMLDetailsElement>("details"),
    );
    const item = questions[targetIdx];
    if (!item) return;
    item.open = true;
    item.scrollIntoView({
      behavior: motion.matches ? "smooth" : "instant",
      block: "center",
    });
    item.querySelector("summary")?.focus({ preventScroll: true });
  };

  // Contact particle wave canvas & scroll progress
  useEffect(() => {
    const canvas = waveRef.current;
    const sec = contactSecRef.current;
    const route = routeRef.current;
    if (!canvas || !sec || !route) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 720px)").matches;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const ctx = canvas.getContext("2d");

    let w = 0;
    let h = 0;
    let sized = false;
    let vis = false;
    let raf = 0;
    let t = 0;

    const size = () => {
      if (!ctx) return;
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * d;
      canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      sized = true;
    };

    const COLS = small ? 44 : 96;
    const ROWS = small ? 14 : 26;
    const drawWave = () => {
      if (!ctx || !w || !h) return;
      ctx.clearRect(0, 0, w, h);
      for (let j = 0; j < ROWS; j++) {
        const z = j / (ROWS - 1);
        const ps = 0.35 + z * 0.9;
        for (let i = 0; i < COLS; i++) {
          const x0 = i / (COLS - 1) - 0.5;
          const y =
            Math.sin(x0 * 6 + t * 0.6 + j * 0.35) * 0.5 +
            Math.sin(x0 * 11 - t * 0.4 + j * 0.2) * 0.25 +
            Math.cos(j * 0.5 + t * 0.3) * 0.3;
          const a = (0.08 + z * 0.5) * (1 - Math.abs(x0) * 1.2);
          if (a <= 0) continue;
          ctx.fillStyle = `rgba(${z > 0.6 ? "103,232,249" : "14,165,233"},${a * 0.8})`;
          const s = 1.2 + z * 1.4;
          ctx.fillRect(
            w / 2 + x0 * w * 1.25 * ps,
            h * (0.25 + z * 0.7) - y * 60 * ps,
            s,
            s,
          );
        }
      }
    };

    const loop = () => {
      t += 0.012;
      drawWave();
      raf = vis ? requestAnimationFrame(loop) : 0;
    };

    const onResize = () => {
      if (!vis) return;
      size();
      drawWave();
    };
    window.addEventListener("resize", onResize);

    const ioWave = new IntersectionObserver(
      ([e]) => {
        vis = e.isIntersecting;
        if (vis) {
          if (!sized) {
            size();
            drawWave();
          }
          if (!reduce && !raf) raf = requestAnimationFrame(loop);
        }
      },
      { rootMargin: "250px 0px" },
    );
    ioWave.observe(canvas);

    let rFrame = 0;
    const paintJoin = () => {
      rFrame = 0;
      const vh = window.innerHeight;
      const p = motion.matches
        ? Math.max(
            0,
            Math.min(
              1,
              (vh * 0.94 - route.getBoundingClientRect().top) / (vh * (0.94 - 0.47)),
            ),
          )
        : 1;
      route.style.setProperty("--joined", String(p));
    };
    const scheduleJoin = () => {
      if (!rFrame) rFrame = requestAnimationFrame(paintJoin);
    };
    scheduleJoin();
    window.addEventListener("scroll", scheduleJoin, { passive: true });

    const ioView = new IntersectionObserver(([e]) =>
      sec.classList.toggle("in-view", e.isIntersecting),
    );
    ioView.observe(sec);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (rFrame) cancelAnimationFrame(rFrame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", scheduleJoin);
      ioWave.disconnect();
      ioView.disconnect();
    };
  }, []);

  // Animate demo-route children when industry changes
  useEffect(() => {
    const route = routeRef.current;
    if (!route) return;
    if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      Array.from(route.children).forEach((el, i) => {
        el.animate(
          [
            { opacity: 0.2, transform: "translateY(12px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 520, delay: i * 110, fill: "backwards" },
        );
      });
    }
  }, [industry]);

  const activeWorkflow = WORKFLOWS[industry || "Other"] || WORKFLOWS.Other;
  const activeTopicIndex = readIdx < 3 ? 0 : readIdx < 5 ? 1 : 2;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg("");
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("contactNumber", phone.trim());
      formData.append("industry", industry || "Other");
      formData.append("inquiryType", "Demo Request");
      formData.append(
        "message",
        `Homepage callback request for ${industry || "SAP Business One"}.`,
      );

      const res = await fetch("/api/contactTeam", {
        method: "POST",
        body: formData,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(
          data.error || "Unable to send request right now. Please try again.",
        );
        return;
      }

      setSubmitted(true);
      trackEvent("generate_lead", {
        source: "homepage_callback",
        industry: industry || "Other",
      });
    } catch {
      setErrorMsg("Network error. Please call +91 97888 82076 or retry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 9. FAQ */}
      <section className="faq pad" id="faq" ref={faqSecRef} aria-labelledby="faq-h">
        <div className="wrap faq-grid">
          <div>
            <span className="eyebrow rv">FAQ</span>
            <h2 id="faq-h" className="split">
              SAP Business One FAQs
            </h2>
            <p className="lead rv">
              Still unsure?{" "}
              <a href="#contact" className="link">
                Talk to an SAP architect
              </a>
            </p>

            <nav className="chapters" aria-label="Question topics">
              {TOPICS.map((t, i) => (
                <button
                  key={t.num}
                  type="button"
                  className={activeTopicIndex === i ? "reading" : undefined}
                  onClick={() => jumpFaq(t.targetIdx)}
                >
                  <span>{t.num}</span>
                  {t.label}
                  <svg aria-hidden="true">
                    <use href="#i-down" />
                  </svg>
                </button>
              ))}

              <svg
                className="reading-track"
                viewBox="0 0 338 32"
                aria-hidden="true"
              >
                {FAQ_ITEMS.map((_, i) => (
                  <rect
                    key={i}
                    x={14 + i * 39}
                    y="14"
                    width="32"
                    height="5"
                    rx="2.5"
                    className={i <= readIdx ? "read" : undefined}
                  />
                ))}
              </svg>

              <svg
                className="handbook"
                viewBox="0 0 320 176"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="sheet">
                    <stop stopColor="#fff" />
                    <stop offset=".87" stopColor="#f5faff" />
                    <stop offset="1" stopColor="#d5e5fa" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 35Q90 21 160 51Q230 21 308 35V151Q239 138 160 165Q81 138 12 151Z"
                  fill="#1a54bb"
                />
                <path
                  d="M18 30Q90 17 160 45Q230 17 302 30V144Q239 131 160 159Q81 131 18 144Z"
                  fill="#b0cdf4"
                />
                <path
                  d="M160 40Q102 13 24 25V137Q104 125 160 152Z"
                  fill="url(#sheet)"
                  stroke="#bfd3ec"
                />
                {[74, 87, 100, 113].map((y, i) => (
                  <path
                    key={y}
                    d={`M46 ${y}q35 -5 ${i === 3 ? 52 : 87} 4`}
                    stroke="#b1c9e6"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                ))}
                <path
                  d="M46 56q30 -4 54 0"
                  stroke="#1766d3"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <g transform="translate(320 0) scale(-1 1)">
                  <path
                    d="M160 40Q102 13 24 25V137Q104 125 160 152Z"
                    fill="url(#sheet)"
                    stroke="#bfd3ec"
                  />
                  {[74, 87, 100, 113].map((y, i) => (
                    <path
                      key={y}
                      d={`M46 ${y}q35 -5 ${i === 3 ? 52 : 87} 4`}
                      stroke="#b1c9e6"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  ))}
                </g>
                <path d="M261 24V68L270 61L280 68V24Z" fill="#ff9047" />
                <g className="leaf" ref={leafRef}>
                  <path
                    d="M160 40Q102 13 24 25V137Q104 125 160 152Z"
                    fill="url(#sheet)"
                    stroke="#bfd3ec"
                  />
                  {[74, 87, 100, 113].map((y, i) => (
                    <path
                      key={y}
                      d={`M46 ${y}q35 -5 ${i === 3 ? 52 : 87} 4`}
                      stroke="#b1c9e6"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  ))}
                </g>
              </svg>
            </nav>
          </div>

          <div className="faq-list rv d1" id="faqList" ref={faqListRef}>
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} open={item.defaultOpen}>
                <summary>
                  {item.q}
                  <span className="pm" aria-hidden="true">
                    <svg>
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="a">
                  {item.a}{" "}
                  <Link className="link" href={item.linkHref}>
                    {item.linkLabel}
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. BOOK A FREE DEMO / CONTACT */}
      <section
        className="contact dark"
        id="contact"
        ref={contactSecRef}
        aria-labelledby="contact-h"
      >
        <canvas id="wave2" ref={waveRef} aria-hidden="true" />
        <div className="wrap contact-grid">
          <div>
            <span className="eyebrow rv">Book a free demo</span>
            <h2 id="contact-h" className="split">
              Bring a workflow to your demo
            </h2>
            <div className="demo-route" ref={routeRef}>
              {activeWorkflow.steps.map((step, i) => (
                <span key={step}>
                  <svg aria-hidden="true">
                    <use href={`#i-${activeWorkflow.icons[i]}`} />
                  </svg>
                  {step}
                </span>
              ))}
            </div>
            <p className="lead rv">
              Choose your industry and bring a task your team handles every day.
              We’ll show you how it works in SAP Business One.
            </p>
            <div className="reach rv">
              <a href="tel:+919788882076">
                <span className="ico">
                  <svg>
                    <use href="#i-phone" />
                  </svg>
                </span>
                +91 97888 82076
              </a>
              <ProtectedEmailLink>
                <span className="ico">
                  <svg>
                    <use href="#i-mail" />
                  </svg>
                </span>
                info@techative.in
              </ProtectedEmailLink>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title="Navigate to Techative Solutions on Google Maps"
              >
                <span className="ico">
                  <svg>
                    <use href="#i-pin" />
                  </svg>
                </span>
                11/6, MKN Rd, Ramapuram, Alandur, Chennai 600016
              </a>
            </div>
          </div>

          <form className="form rv d2" id="form" onSubmit={handleSubmit}>
            <h3>Request a callback</h3>
            <p>Free consultation. An SAP architect calls you back.</p>
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input
                id="f-name"
                name="name"
                autoComplete="name"
                required
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={submitted}
              />
            </div>
            <div className="field">
              <label htmlFor="f-email">Work email</label>
              <input
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitted}
              />
            </div>
            <div className="row2">
              <div className="field">
                <label htmlFor="f-phone">Phone</label>
                <input
                  id="f-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="+91 97888 82076"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={submitted}
                />
              </div>
              <div className="field">
                <label htmlFor="f-ind">Industry</label>
                <select
                  id="f-ind"
                  name="industry"
                  required
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  disabled={submitted}
                >
                  <option value="">Select</option>
                  <option value="Retail">Retail</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Apparel">Apparel</option>
                  <option value="Trading">Trading</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <small className="selected-workflow" aria-live="polite">
              {industry ? activeWorkflow.steps.join(" → ") : ""}
            </small>

            {errorMsg && (
              <p
                role="alert"
                style={{
                  color: "#fda4af",
                  fontSize: "14px",
                  marginTop: "6px",
                }}
              >
                {errorMsg}
              </p>
            )}

            {submitted ? (
              <div
                style={{
                  marginTop: "10px",
                  padding: "14px 16px",
                  borderRadius: "12px",
                  background: "rgba(34, 197, 94, 0.14)",
                  border: "1px solid rgba(134, 239, 172, 0.35)",
                  color: "#bbf7d0",
                  fontSize: "14px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontWeight: 700,
                  }}
                >
                  <svg width="18" height="18">
                    <use href="#i-check" />
                  </svg>
                  Callback request received
                </div>
                <p style={{ marginTop: "4px", opacity: 0.9 }}>
                  Our SAP Solutions team will call you back shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    setIndustry("");
                  }}
                  style={{
                    marginTop: "8px",
                    color: "#7fd6f7",
                    fontWeight: 600,
                    fontSize: "13px",
                    textDecoration: "underline",
                  }}
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <button
                className="btn btn-primary"
                type="submit"
                disabled={submitting}
              >
                {submitting ? (
                  "Sending request…"
                ) : (
                  <>
                    Request free callback{" "}
                    <svg className="arr">
                      <use href="#i-arrow" />
                    </svg>
                  </>
                )}
              </button>
            )}

            <p className="fine">
              We use your details only to schedule your SAP demo or callback.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
