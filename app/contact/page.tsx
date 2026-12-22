"use client";

import React, { useRef, useState } from "react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import PageTitleContent from "@/components/common/page-title-content";
import { useRouter } from "next/navigation";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import Reveal from "@/components/animation/Reveal";
import ProtectedEmailLink from "@/components/common/ProtectedEmailLink";
import ConvergingHandsCanvas from "@/components/landing/ConvergingHandsCanvas";
import { OFFICE_MAP_URL } from "@/components/landing/LandingData";

export default function Contact() {
  const headerWrapperRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData(e.currentTarget);

      const res = await fetch("/api/contactTeam", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed");

      const email = formData.get("email")?.toString() || "";
      const phone = formData.get("contactNumber")?.toString() || "";
      const inquiryType = formData.get("inquiryType")?.toString() || "General";
      trackEvent("generate_lead", {
        form_location: "contact_page",
        inquiry_type: inquiryType,
      });
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPhone", phone);
      router.push("/contact/success");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header headerWrapperRef={headerWrapperRef} />

      <main id="contact">
        <PageTitleContent
          title="Contact Us"
          subtitle="Speak directly with our SAP Business One & enterprise software team."
        />

        <section className="relative z-10 py-6 sm:py-14 bg-gradient-to-b from-white via-[#F6FAFF] to-[#E8F1FF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* INFO COLUMN (Obsidian frosted card with double real human finger Let's Connect visual) */}
            <Reveal variant="slide-left" immediate className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-[#070d1e]/95 border border-sky-400/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_30px_70px_-30px_rgba(14,165,233,0.45)] text-white p-6 space-y-5">
              <div className="relative h-44 -mx-6 -mt-6 mb-2 overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.22),#040917_78%)] flex items-end justify-center pb-3">
                <ConvergingHandsCanvas
                  className="absolute inset-0 w-full h-full"
                  opacity={0.98}
                />
                <span className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#060d1f]/75 border border-cyan-300/30 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                  Let&apos;s Connect
                </span>
              </div>
              <div className="relative z-10">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-200">
                  Free Demo &amp; Consultation
                </span>
                <h2 className="text-2xl font-bold text-white mt-1">
                  Let&apos;s Discuss Your ERP Roadmap
                </h2>
                <p className="text-sm text-sky-100 mt-2 leading-relaxed">
                  Share your requirements and our team will schedule a tailored
                  walkthrough.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href="tel:+919788882076"
                  onClick={() =>
                    trackEvent("phone_call_click", { location: "contact_page" })
                  }
                  className="group flex items-center gap-3 p-3.5 rounded-xl bg-white/15 border border-white/25 hover:bg-white/20 hover:-translate-y-0.5 hover:border-cyan-300/45 backdrop-blur-md transition-all duration-300"
                >
                  <PhoneCall className="w-5 h-5 text-cyan-300 shrink-0 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-xs text-sky-100">Phone</p>
                    <p className="text-sm font-bold text-white">
                      +91 – 9788882076
                    </p>
                  </div>
                </a>

                <ProtectedEmailLink
                  className="w-full group flex items-center gap-3 p-3.5 rounded-xl bg-white/15 border border-white/25 hover:bg-white/20 hover:-translate-y-0.5 hover:border-cyan-300/45 backdrop-blur-md transition-all duration-300"
                >
                  <Mail className="w-5 h-5 text-cyan-300 shrink-0 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-xs text-sky-100">Email</p>
                    <p className="text-sm font-bold text-white">
                      <span className="lp-mail-mask" data-u="info" data-d="techative.in" />
                    </p>
                  </div>
                </ProtectedEmailLink>

                <a
                  href={OFFICE_MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Navigate to Techative Solutions on Google Maps"
                  className="relative flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.12] border border-white/20 hover:bg-white/20 hover:border-cyan-300/40 backdrop-blur-md transition group"
                >
                  <MapPin className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
                  <div className="pr-5">
                    <p className="text-xs text-sky-100">Office · View on Map</p>
                    <p className="text-sm text-white leading-snug">
                      11/6, MKN Rd, Ramapuram, Thiruvalluvar Nagar, Alandur,
                      Chennai, Tamil Nadu 600016
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="sp-map-pin absolute right-3.5 top-4 w-2.5 h-2.5 rounded-full bg-cyan-300"
                  />
                </a>
              </div>
            </Reveal>

            {/* FORM COLUMN */}
            <Reveal variant="slide-right" immediate delay={0.1} className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-8 border border-blue-200/80 card-elevated sp-accent-card">
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {[
                  { name: "name", label: "Name" },
                  { name: "email", label: "Email", type: "email" },
                  { name: "organization", label: "Organization" },
                  { name: "industry", label: "Industry" },
                  { name: "contactNumber", label: "Contact Number", type: "tel" },
                ].map(({ name, label, type }) => (
                  <div key={name} className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      {label}*
                    </label>
                    <input
                      name={name}
                      type={type ?? "text"}
                      inputMode={type === "tel" ? "numeric" : undefined}
                      required
                      onInput={
                        type === "tel"
                          ? (e) => {
                            e.currentTarget.value = e.currentTarget.value
                              .replace(/[^0-9]/g, "")
                              .slice(0, 10);
                          }
                          : undefined
                      }
                      minLength={type === "tel" ? 10 : undefined}
                      maxLength={type === "tel" ? 10 : undefined}
                      pattern={type === "tel" ? "[0-9]{10}" : undefined}
                      title={
                        type === "tel"
                          ? "Please enter a 10-digit mobile number"
                          : undefined
                      }
                      placeholder={type === "tel" ? "10-digit mobile number" : undefined}
                      className="h-11 bg-brand-ice rounded-xl border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
                    />
                  </div>
                ))}

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Inquiry Type*
                  </label>
                  <select
                    name="inquiryType"
                    required
                    className="h-11 bg-brand-ice rounded-xl border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
                  >
                    <option>General</option>
                    <option>Sales</option>
                    <option>Partnership</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Write your message..."
                    className="mt-1.5 w-full bg-brand-ice rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-col sm:flex-row justify-end items-center gap-3">
                  {error && (
                    <span className="text-xs text-red-600 font-medium">
                      {error}
                    </span>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto bg-brand-cobalt hover:bg-brand-cobalt-dark text-white px-7 py-2.5 rounded-full text-sm font-semibold btn-hover-lift disabled:opacity-50"
                  >
                    {loading ? "Sending..." : "Submit ▸"}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
