"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { submitContactTeam } from "@/lib/submitContact";

export default function Contact() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData(e.currentTarget);
      const res = await submitContactTeam(formData);

      if (!res.ok) throw new Error("Failed");
      else {
        const email = formData.get("email")?.toString() || "";
        const phone = formData.get("contactNumber")?.toString() || "";
        const inquiryType = formData.get("inquiryType")?.toString() || "General";
        trackEvent("generate_lead", {
          form_location: "shared_contact_section",
          inquiry_type: inquiryType,
        });
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPhone", phone);
        router.push("/contact/success");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 py-10 sm:py-14 bg-gradient-to-b from-white via-[#F6FAFF] to-[#E8F1FF] text-slate-900 border-t border-slate-200/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-8">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1.5">
            Get In Touch
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl leading-tight font-bold text-slate-900">
            Call us for a Free Demo{" "}
            <span className="text-brand-cobalt">+91 – 9788882076</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium">
            Let us call you back
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-blue-200/80 bg-white p-5 sm:p-8 card-elevated">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
          >
            {/* Name */}
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Name*
              </label>
              <input
                name="name"
                required
                placeholder="Name*"
                className="mt-1.5 w-full h-11 rounded-xl bg-brand-ice border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Email*
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="Email*"
                className="mt-1.5 w-full h-11 rounded-xl bg-brand-ice border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
              />
            </div>

            {/* Organization */}
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Organization*
              </label>
              <input
                name="organization"
                required
                placeholder="Organization*"
                className="mt-1.5 w-full h-11 rounded-xl bg-brand-ice border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
              />
            </div>

            {/* Industry */}
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Industry*
              </label>
              <input
                name="industry"
                required
                placeholder="Industry*"
                className="mt-1.5 w-full h-11 rounded-xl bg-brand-ice border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
              />
            </div>

            {/* Contact */}
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Contact Number*
              </label>
              <input
                name="contactNumber"
                type="tel"
                inputMode="numeric"
                required
                placeholder="10-digit Mobile Number*"
                onInput={(e) => {
                  e.currentTarget.value = e.currentTarget.value
                    .replace(/[^0-9]/g, "")
                    .slice(0, 10);
                }}
                minLength={10}
                maxLength={10}
                pattern="[0-9]{10}"
                title="Please enter a 10-digit mobile number"
                className="mt-1.5 w-full h-11 rounded-xl bg-brand-ice border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
              />
            </div>

            {/* Inquiry Type */}
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Inquiry Type*
              </label>
              <select
                name="inquiryType"
                className="mt-1.5 w-full h-11 rounded-xl bg-brand-ice border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
              >
                <option>General</option>
                <option>Sales</option>
                <option>Partnership</option>
              </select>
            </div>

            {/* Company Turnover */}
            {/* <div className="md:col-span-2">
              <label className="text-sm font-medium text-slate-900">
                Company Turnover*
              </label>
              <select
                name="companyTurnover"
                required
                className="mt-2 w-full h-12 rounded-xl bg-[#F3F6FF] border border-blue-200 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>15Cr – 25Cr</option>
                <option>25Cr – 50Cr</option>
                <option>50Cr+</option>
              </select>
            </div> */}

            {/* Message */}
            <div className="md:col-span-2">
              <textarea
                name="message"
                rows={4}
                placeholder="Write your message..."
                className="mt-1.5 w-full rounded-xl bg-brand-ice border border-slate-200 px-3.5 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
              />
            </div>

            {/* Submit */}
            <div className="md:col-span-2 flex justify-end">
              <button
                disabled={loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-cobalt px-7 py-2.5 text-sm font-semibold text-white hover:bg-brand-cobalt-dark btn-hover-lift disabled:opacity-50"
              >
                {loading ? "Sending..." : "Submit"} ▸
              </button>
            </div>

            {error && (
              <p className="md:col-span-2 text-sm text-red-600">{error}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
