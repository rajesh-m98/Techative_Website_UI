import { FormEvent, useEffect, useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const formData = new FormData(e.currentTarget);

      const res = await fetch("/api/contactTeam", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed");

      setSuccess(true);
      e.currentTarget.reset();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Close modal on ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSuccess(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* ✅ Heading (matches image) */}
        <div className="text-center mb-12">
          <h2 className="text-[44px] leading-tight font-semibold text-blue-600">
            Get answers to your questions
          </h2>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-10">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Name */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Name*
              </label>
              <input
                name="name"
                required
                placeholder="Name*"
                className="mt-2 w-full h-12 rounded-xl bg-[#F3F6FF] border border-blue-200 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Email*
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="Email*"
                className="mt-2 w-full h-12 rounded-xl bg-[#F3F6FF] border border-blue-200 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Organization */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Organization*
              </label>
              <input
                name="organization"
                required
                placeholder="Organization*"
                className="mt-2 w-full h-12 rounded-xl bg-[#F3F6FF] border border-blue-200 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Industry */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Industry*
              </label>
              <input
                name="industry"
                required
                placeholder="Industry*"
                className="mt-2 w-full h-12 rounded-xl bg-[#F3F6FF] border border-blue-200 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Contact */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Contact Number*
              </label>
              <input
                name="contactNumber"
                required
                placeholder="Contact Number*"
                className="mt-2 w-full h-12 rounded-xl bg-[#F3F6FF] border border-blue-200 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Inquiry Type */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Inquiry Type*
              </label>
              <select
                name="inquiryType"
                className="mt-2 w-full h-12 rounded-xl bg-[#F3F6FF] border border-blue-200 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>General</option>
                <option>Sales</option>
                <option>Partnership</option>
              </select>
            </div>

            {/* Company Turnover */}
            <div className="md:col-span-2">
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
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <textarea
                name="message"
                rows={6}
                placeholder="Write your message..."
                className="mt-2 w-full rounded-xl bg-[#F3F6FF] border border-blue-200 px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Submit */}
            <div className="md:col-span-2 flex justify-end">
              <button
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3 text-sm font-medium text-white hover:bg-blue-700 transition disabled:opacity-50"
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

      {/* Success Popup (unchanged, already correct) */}
      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
          <div className="bg-white w-full max-w-md rounded-2xl px-10 py-9 text-center shadow-xl">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <svg
                className="h-8 w-8 text-green-600"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h3 className="text-xl font-semibold text-slate-900">
              Successfully Submitted
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Our team will contact you shortly.
            </p>

            <button
              onClick={() => setSuccess(false)}
              className="mt-7 rounded-full bg-blue-600 px-7 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
