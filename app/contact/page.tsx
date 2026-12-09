"use client";

import React, { useRef, useState } from "react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import PageTitleContent from "@/components/common/page-title-content";
import { useRouter } from "next/navigation";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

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

        <section className="py-10 sm:py-14 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* INFO COLUMN */}
            <div className="lg:col-span-5 rounded-2xl bg-blue-band border border-blue-200/80 card-elevated p-6 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">
                  Free Demo &amp; Consultation
                </span>
                <h2 className="text-2xl font-bold text-slate-900 mt-1">
                  Let&apos;s Discuss Your ERP Roadmap
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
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
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-cobalt/40 transition"
                >
                  <PhoneCall className="w-5 h-5 text-brand-cobalt shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Phone</p>
                    <p className="text-sm font-bold text-slate-900">
                      +91 – 9788882076
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@techative.in"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-cobalt/40 transition"
                >
                  <Mail className="w-5 h-5 text-brand-cobalt shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Email</p>
                    <p className="text-sm font-bold text-slate-900">
                      info@techative.in
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200">
                  <MapPin className="w-5 h-5 text-brand-cobalt shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500">Office</p>
                    <p className="text-sm text-slate-700 leading-snug">
                      11/6, MKN Rd, Ramapuram, Thiruvalluvar Nagar, Alandur,
                      Chennai, Tamil Nadu 600016
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FORM COLUMN */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-8 border border-blue-200/80 card-elevated">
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
                      required
                      onInput={
                        type === "tel"
                          ? (e) => {
                              e.currentTarget.value =
                                e.currentTarget.value.replace(/[^0-9]/g, "");
                            }
                          : undefined
                      }
                      maxLength={type === "tel" ? 15 : undefined}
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
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
