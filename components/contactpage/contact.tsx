import { FormEvent, useState } from "react";
import { submitContactTeam } from "@/lib/submitContact";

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
      const res = await submitContactTeam(formData);

      if (!res.ok) throw new Error("Failed");

      setSuccess(true);
      e.currentTarget.reset();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-600">
            Get answers to your questions
          </h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Our clients turn to us to help them reimagine ways of working with
            technology.
          </p>
        </div>

        {/* Card */}
        <div className="border border-slate-200 rounded-2xl p-8 shadow-sm">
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
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Contact Number */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Contact Number*
              </label>
              <input
                name="contactNumber"
                type="tel"
                inputMode="numeric"
                required
                minLength={10}
                maxLength={10}
                pattern="[0-9]{10}"
                title="Please enter a 10-digit mobile number"
                placeholder="10-digit Mobile Number*"
                onInput={(e) => {
                  e.currentTarget.value = e.currentTarget.value
                    .replace(/[^0-9]/g, "")
                    .slice(0, 10);
                }}
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Inquiry Type */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Inquiry Type*
              </label>
              <select
                name="inquiryType"
                required
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select turnover range</option>
                <option>15Cr – 25Cr</option>
                <option>25Cr – 50Cr</option>
                <option>50Cr+</option>
              </select>
            </div> */}

            {/* Message */}
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-slate-900">
                Message
              </label>
              <textarea
                name="message"
                rows={7}
                placeholder="Write your message..."
                className="mt-2 w-full rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 py-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Submit */}
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full px-8 py-3 text-sm shadow transition disabled:opacity-50"
              >
                {loading ? "Sending..." : "Submit"} <span>▸</span>
              </button>
            </div>

            {/* Status */}
            {success && (
              <p className="md:col-span-2 text-green-600 text-sm">
                Message sent successfully!
              </p>
            )}
            {error && (
              <p className="md:col-span-2 text-red-600 text-sm">{error}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
