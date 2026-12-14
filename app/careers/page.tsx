"use client";

import React, { useRef, useState } from "react";
import PageTitleContent from "@/components/common/page-title-content";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import { trackEvent } from "@/lib/analytics";

export default function HiringPage() {
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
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

      trackEvent("generate_lead", {
        form_location: "careers_page",
        inquiry_type: formData.get("careerType")?.toString() || "Career",
      });

      setShowSuccess(true);
      e.currentTarget.reset();

      setTimeout(() => setShowSuccess(false), 3000);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header headerWrapperRef={headerWrapperRef} />
      <PageTitleContent
        title="Careers at Techative"
        subtitle="Explore technical and functional ERP roles and grow with us."
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Apply for a Career{" "}
            <span className="text-brand-cobalt">With Us</span>
          </h2>
          <p className="text-sm text-slate-600 mt-1.5">
            Share your experience and our HR team will connect with you.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 sm:p-8 border border-blue-200/80 card-elevated">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {[
              { name: "fullName", label: "Full Name" },
              { name: "email", label: "Email", type: "email" },
              { name: "contactNumber", label: "Contact Number", type: "tel" },
              { name: "currentRole", label: "Current Role" },
              { name: "position", label: "Position Applying For" },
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
                Career Type*
              </label>
              <select
                name="careerType"
                required
                className="h-11 bg-brand-ice rounded-xl border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
              >
                <option value="">Select</option>
                <option>Technical</option>
                <option>Non-Technical</option>
              </select>
            </div>

            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Primary Skills
              </label>
              <input
                name="skills"
                className="h-11 bg-brand-ice rounded-xl border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-700">
                Cover Note
              </label>
              <textarea
                name="coverNote"
                rows={2}
                placeholder="Why would you like to join us?"
                className="mt-1.5 w-full bg-brand-ice rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
              />
            </div>

            <div className="sm:col-span-2 flex justify-end items-center gap-4">
              {error && <span className="text-red-600 text-xs">{error}</span>}
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto bg-brand-cobalt hover:bg-brand-cobalt-dark text-white px-7 py-2.5 rounded-full text-sm font-semibold btn-hover-lift disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Apply Now ▸"}
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />

      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-xl border border-slate-200">
            <div className="h-14 w-14 mx-auto flex items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-2xl">
              ✓
            </div>
            <h3 className="text-xl font-bold mt-4 text-slate-900">
              Application Submitted
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Our HR team will get in touch with you soon.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="mt-6 bg-brand-cobalt text-white px-6 py-2 rounded-full text-sm font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
