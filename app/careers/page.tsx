"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import PageTitleContent from "@/components/common/page-title-content";
import { ChevronDown } from "lucide-react";
import localFont from "next/font/local";
import ScrollColorText from "@/components/animation/ScrollColorText";
import Header from "@/components/common/header";

const font = localFont({
  src: "../fonts/PlusJakartaSans-Regular.ttf",
  display: "swap",
});

export default function HiringPage() {
  const router = useRouter();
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
    <div className={`${font.className} min-h-screen bg-white`}>
      <Header headerWrapperRef={headerWrapperRef} />
      <PageTitleContent title="Careers at Techative" />

      <div className="max-w-5xl mx-auto px-6 py-4">
        <section className="py-4">
          <ScrollColorText
            text="Apply for a Career With Us"
            className="text-3xl lg:text-5xl font-bold mb-4"
            fromColor="#00000055"
            toColor="#2563eb"
          />
          <p className="text-slate-600 max-w-2xl mb-8">
            Explore technical and non-technical opportunities and grow your
            career with us.
          </p>

          <div className="bg-white rounded-2xl p-8 border shadow-sm">
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {[
                { name: "fullName", label: "Full Name" },
                { name: "email", label: "Email", type: "email" },
                { name: "contactNumber", label: "Contact Number", type: "tel" },
                { name: "currentRole", label: "Current Role" },
                { name: "position", label: "Position Applying For" },
              ].map(({ name, label, type }) => (
                <div key={name} className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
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
                    className="h-14 bg-[#F5F6F4] rounded-xl border px-6 text-sm"
                  />
                </div>
              ))}

              <div className="flex flex-col gap-2">
                <label>Career Type*</label>
                <select
                  name="careerType"
                  required
                  className="h-14 bg-[#F5F6F4] rounded-xl border px-6"
                >
                  <option value="">Select</option>
                  <option>Technical</option>
                  <option>Non-Technical</option>
                </select>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-2">
                <label>Primary Skills</label>
                <input
                  name="skills"
                  className="h-14 bg-[#F5F6F4] rounded-xl border px-6 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <textarea
                  name="coverNote"
                  rows={6}
                  placeholder="Why would you like to join us?"
                  className="w-full bg-[#F5F6F4] rounded-xl border px-6 py-4"
                />
              </div>

              <div className="sm:col-span-2 flex justify-end gap-4">
                {error && <span className="text-red-600 text-sm">{error}</span>}
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full disabled:opacity-50"
                >
                  {loading ? "Submitting..." : "Apply Now ▸"}
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>

      {/* ✅ SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md text-center shadow-xl">
            <div className="h-14 w-14 mx-auto flex items-center justify-center rounded-full bg-green-100 text-green-600 text-2xl">
              ✓
            </div>
            <h3 className="text-xl font-semibold mt-4">
              Application Submitted
            </h3>
            <p className="text-slate-600 mt-2">
              Our HR team will get in touch with you soon.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
