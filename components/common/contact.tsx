"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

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

      const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.techative.in/api/v1";
      let res = await fetch(`${API_URL}/contacts/contactTeam`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        res = await fetch("/api/contactTeam", {
          method: "POST",
          body: formData,
        });
      }
      console.log(res);

      if (res.status !== 200) throw new Error("Failed");
      else {
        const email = formData.get("email")?.toString() || "";
        const phone = formData.get("contactNumber")?.toString() || "";
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPhone", phone);
        router.push("/contact/success");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-[40px] leading-tight font-bold text-blue-600">
            Call us for a Free Demo +91 – 9788882076
          </h2>
          <p className="text-xl text-slate-600 mt-2 font-medium">Let us call back</p>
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
                type="tel"
                required
                placeholder="Contact Number*"
                onInput={(e) => {
                  e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, "");
                }}
                maxLength={15}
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
    </section>
  );
}
