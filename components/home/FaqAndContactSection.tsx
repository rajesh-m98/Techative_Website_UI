"use client";

import { FormEvent, MouseEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Tag,
  User,
} from "lucide-react";
import Reveal from "@/components/animation/Reveal";
import FaqAccordion from "@/components/common/FaqAccordion";
import { trackEvent } from "@/lib/analytics";
import { OFFICE_ADDRESS, OFFICE_MAP_URL } from "@/components/landing/LandingData";
import { submitContactTeam } from "@/lib/submitContact";
import { getAllFaq } from "@/services/faq.service";
import { FaqItem } from "@/services/models/faq.models";

export default function FaqAndContactSection() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inquiryType, setInquiryType] = useState<string>("Sales");
  const [copiedKey, setCopiedKey] = useState<"phone" | "email" | null>(null);

  useEffect(() => {
    async function loadFaqs() {
      try {
        const res = await getAllFaq({ page: "1", size: "5" });
        if (res?.data?.status) {
          setFaqs(res.data.data.items ?? []);
        }
      } catch {
        setFaqs([]);
      }
    }
    loadFaqs();
  }, []);

  function handleCopy(
    e: MouseEvent<HTMLButtonElement>,
    key: "phone" | "email",
    value: string,
  ) {
    e.preventDefault();
    e.stopPropagation();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => { });
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData(e.currentTarget);
      const res = await submitContactTeam(formData);

      if (!res.ok) throw new Error("Failed");

      const email = formData.get("email")?.toString() || "";
      const phone = formData.get("contactNumber")?.toString() || "";
      const submittedInquiryType =
        formData.get("inquiryType")?.toString() || inquiryType || "General";
      trackEvent("generate_lead", {
        form_location: "homepage_callback",
        inquiry_type: submittedInquiryType,
      });
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPhone", phone);
      router.push("/contact/success");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* LIGHT FAQ BAND */}
      {faqs.length > 0 && (
        <section className="relative z-10 py-10 sm:py-12 bg-gradient-to-b from-[#F4F8FF] to-white text-slate-900 border-t border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
            <Reveal className="text-center mb-6">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1">
                Common Questions
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Frequently Asked{" "}
                <span className="text-brand-cobalt">Questions</span>
              </h2>
            </Reveal>

            <FaqAccordion items={faqs} defaultOpenIndex={0} variant="light" />
          </div>
        </section>
      )}

      {/* WHITE-GRADIENT CONTACT US PRE-FOOTER BAND */}
      <section
        id="contact"
        className="relative z-10 scroll-mt-20 py-6 sm:py-10 lg:py-12 bg-gradient-to-b from-white via-[#F6FAFF] to-[#E8F1FF] text-slate-900 border-t border-slate-200/80 overflow-hidden"
      >
        <div className="relative z-10 max-w-[1480px] mx-auto px-3.5 sm:px-6 lg:px-10 xl:px-14">
          {/* EXECUTIVE SPLIT CONSULTATION CARD */}
          <div className="rounded-2xl sm:rounded-[24px] border border-blue-200/85 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12),0_10px_28px_-8px_rgba(29,78,216,0.16)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* STAGE 1: LEFT RICH ROYAL-COBALT & CYAN GLASS PANEL SLIDES IN FIRST */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -52 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-5 relative bg-gradient-to-br from-[#0B2B7E] via-[#1D4ED8] to-[#0284C7] text-white p-3.5 sm:p-6 lg:p-7 flex flex-col justify-between gap-2.5 sm:gap-4 lg:gap-5 overflow-hidden"
            >
              {/* Subtle Ambient Mesh & Dot Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:20px_20px] opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-cyan-300/30 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-20 w-56 h-56 rounded-full bg-indigo-950/35 blur-3xl"
              />

              <div className="relative z-10 space-y-2 sm:space-y-3.5">
                {/* Live Availability Pill */}
                <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold tracking-wide text-white">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-85" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-300" />
                  </span>
                  SAP Architects Online • Avg. Reply &lt; 2 hrs
                </div>

                <div>
                  <h2 className="text-lg sm:text-2xl xl:text-[26px] font-bold leading-snug text-white">
                    Book a Free SAP B1{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-white to-sky-200">
                      Demo &amp; Consultation
                    </span>
                  </h2>
                  <p className="hidden sm:block mt-1.5 text-xs sm:text-sm text-sky-100 leading-relaxed">
                    Tailored walkthroughs for Retail POS, Manufacturing, Apparel
                    &amp; WMS / AI Chatbot deployments.
                  </p>
                </div>

                {/* MOBILE COMPACT CALL / EMAIL QUICK ACTIONS */}
                <div className="grid grid-cols-2 gap-2 pt-0.5 sm:hidden">
                  <a
                    href="tel:+919788882076"
                    onClick={() =>
                      trackEvent("phone_call_click", {
                        location: "homepage_contact_mobile",
                      })
                    }
                    className="flex items-center gap-2 rounded-xl bg-white/15 border border-white/25 px-2.5 py-2 backdrop-blur-md"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-cyan-200 shrink-0" />
                    <span className="text-[11px] font-bold text-white truncate">
                      +91 97888 82076
                    </span>
                  </a>
                  <a
                    href="mailto:info@techative.in"
                    className="flex items-center gap-2 rounded-xl bg-white/15 border border-white/25 px-2.5 py-2 backdrop-blur-md"
                  >
                    <Mail className="w-3.5 h-3.5 text-cyan-200 shrink-0" />
                    <span className="text-[11px] font-bold text-white truncate">
                      info@techative.in
                    </span>
                  </a>
                </div>

                {/* DESKTOP Frosted Glass Contact Dock */}
                <div className="hidden sm:block space-y-2 pt-0.5">
                  <div className="group flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/15 hover:bg-white/20 border border-white/25 hover:border-white/45 backdrop-blur-md shadow-sm transition-all duration-200">
                    <a
                      href="tel:+919788882076"
                      onClick={() =>
                        trackEvent("phone_call_click", {
                          location: "homepage_contact",
                        })
                      }
                      className="flex items-center gap-2.5 min-w-0 flex-1"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
                        <PhoneCall className="w-4 h-4 text-white" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] text-sky-100/90 leading-tight">
                          Call for a Free Demo
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-white truncate">
                          +91 – 9788882076
                        </p>
                      </div>
                    </a>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, "phone", "+919788882076")}
                        aria-label="Copy phone number"
                        className="inline-flex items-center gap-1 rounded-lg bg-white/15 hover:bg-white/25 px-2 py-1 text-[11px] font-medium text-white transition cursor-pointer"
                      >
                        {copiedKey === "phone" ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-300" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            Copy
                          </>
                        )}
                      </button>
                      <a
                        href="tel:+919788882076"
                        aria-label="Call Techative"
                        className="p-1 text-sky-100 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="group flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/15 hover:bg-white/20 border border-white/25 hover:border-white/45 backdrop-blur-md shadow-sm transition-all duration-200">
                    <a
                      href="mailto:info@techative.in"
                      className="flex items-center gap-2.5 min-w-0 flex-1"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4 text-white" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] text-sky-100/90 leading-tight">
                          Email Us
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-white truncate">
                          info@techative.in
                        </p>
                      </div>
                    </a>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={(e) =>
                          handleCopy(e, "email", "info@techative.in")
                        }
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 rounded-lg bg-white/15 hover:bg-white/25 px-2 py-1 text-[11px] font-medium text-white transition cursor-pointer"
                      >
                        {copiedKey === "email" ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-300" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            Copy
                          </>
                        )}
                      </button>
                      <a
                        href="mailto:info@techative.in"
                        aria-label="Email Techative"
                        className="p-1 text-sky-100 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <a
                    href={OFFICE_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Navigate to Techative Solutions on Google Maps"
                    className="hidden sm:flex items-start gap-2.5 p-2.5 rounded-xl bg-white/[0.12] hover:bg-white/20 border border-white/20 backdrop-blur-md shadow-sm transition"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-[11px] text-sky-100/90 leading-tight">
                        Chennai HQ · View Map
                      </p>
                      <p className="text-xs font-medium text-white leading-snug">
                        {OFFICE_ADDRESS}
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Bottom Authority Strip */}
              <div className="hidden sm:flex relative z-10 pt-3 border-t border-white/20 flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[11px] font-semibold text-sky-50">
                <span className="inline-flex items-center gap-1.5 text-white">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
                  15+ Yrs SAP Partner
                </span>
                <span className="text-white/40">•</span>
                <span>400+ Live Rollouts</span>
                <span className="text-white/40">•</span>
                <span>NDA Protected</span>
              </div>
            </motion.div>

            {/* STAGE 2: RIGHT CONTENT EMERGES FROM BACKGROUND IN SLOW MOTION */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.91, y: 18, filter: "blur(6px)" }
              }
              whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 1.15,
                delay: 0.38,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-7 p-3.5 sm:p-6 lg:p-7 bg-white flex flex-col justify-between"
            >
              <div className="mb-2 sm:mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-brand-cobalt">
                  Ready to Collaborate?
                </span>
                <span className="hidden sm:inline text-[11px] font-medium text-slate-500">
                  100% Free Consultation • Direct Architect Callback
                </span>
              </div>

              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-2 gap-2.5 sm:gap-3.5"
              >
                <div className="order-1 sm:order-none">
                  <label className="text-xs font-semibold text-slate-700">
                    Name*
                  </label>
                  <div className="relative mt-1">
                    <User className="hidden sm:block w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      name="name"
                      required
                      placeholder="Full name"
                      className="w-full h-10 rounded-xl bg-slate-50/80 border border-slate-200 px-3 sm:pl-10 sm:pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt focus:bg-white transition"
                    />
                  </div>
                </div>

                <div className="order-3 sm:order-none col-span-2 sm:col-span-1">
                  <label className="text-xs font-semibold text-slate-700">
                    Email*
                  </label>
                  <div className="relative mt-1">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="w-full h-10 rounded-xl bg-slate-50/80 border border-slate-200 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt focus:bg-white transition"
                    />
                  </div>
                </div>

                <div className="order-4 sm:order-none">
                  <label className="text-xs font-semibold text-slate-700">
                    Organization*
                  </label>
                  <div className="relative mt-1">
                    <Building2 className="hidden sm:block w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      name="organization"
                      required
                      placeholder="Company name"
                      className="w-full h-10 rounded-xl bg-slate-50/80 border border-slate-200 px-3 sm:pl-10 sm:pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt focus:bg-white transition"
                    />
                  </div>
                </div>

                <div className="order-5 sm:order-none">
                  <label className="text-xs font-semibold text-slate-700">
                    Industry*
                  </label>
                  <div className="relative mt-1">
                    <Briefcase className="hidden sm:block w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      name="industry"
                      required
                      placeholder="Retail / Mfg"
                      className="w-full h-10 rounded-xl bg-slate-50/80 border border-slate-200 px-3 sm:pl-10 sm:pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt focus:bg-white transition"
                    />
                  </div>
                </div>

                <div className="order-2 sm:order-none">
                  <label className="text-xs font-semibold text-slate-700">
                    Phone*
                  </label>
                  <div className="relative mt-1">
                    <Phone className="hidden sm:block w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      name="contactNumber"
                      type="tel"
                      inputMode="numeric"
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
                      className="w-full h-10 rounded-xl bg-slate-50/80 border border-slate-200 px-3 sm:pl-10 sm:pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt focus:bg-white transition"
                    />
                  </div>
                </div>

                {/* MOBILE SEGMENTED INQUIRY PILLS */}
                <div className="sm:hidden order-6 col-span-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Inquiry Type*
                  </label>
                  <div className="mt-1 grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200/80">
                    {["Sales", "General", "Partnership"].map((option) => {
                      const active = inquiryType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setInquiryType(option)}
                          className={`py-2 rounded-lg text-xs font-semibold transition ${
                            active
                              ? "bg-brand-cobalt text-white shadow-sm"
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* DESKTOP INQUIRY SELECT (UNCHANGED ON SM+) */}
                <div className="hidden sm:block sm:order-none">
                  <label className="text-xs font-semibold text-slate-700">
                    Inquiry Type*
                  </label>
                  <div className="relative mt-1">
                    <Tag className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      name="inquiryType"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full h-10 rounded-xl bg-slate-50/80 border border-slate-200 pl-10 pr-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt focus:bg-white transition"
                    >
                      <option value="General">General</option>
                      <option value="Sales">Sales</option>
                      <option value="Partnership">Partnership</option>
                    </select>
                  </div>
                </div>

                <div className="order-7 sm:order-none col-span-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Project Details
                  </label>
                  <div className="relative mt-1">
                    <MessageSquareText className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5 pointer-events-none" />
                    <textarea
                      name="message"
                      rows={2}
                      placeholder="Briefly describe your SAP B1 / WMS / AI needs..."
                      className="w-full min-h-[58px] sm:min-h-[64px] rounded-xl bg-slate-50/80 border border-slate-200 pl-10 pr-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-brand-cobalt/20 focus:border-brand-cobalt focus:bg-white transition"
                    />
                  </div>
                </div>

                {error && (
                  <p className="order-8 sm:order-none col-span-2 text-xs text-red-600 font-medium">
                    {error}
                  </p>
                )}

                <div className="order-9 sm:order-none col-span-2 pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <p className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    Zero spam • Dedicated ERP architect response
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-cobalt via-blue-600 to-sky-500 hover:from-brand-cobalt-dark hover:to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 btn-hover-lift disabled:opacity-50"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    />
                    <span className="relative z-10 inline-flex items-center gap-2">
                      {loading ? "Sending..." : "Request Free Callback"}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
