"use client";

import React, { useEffect, useRef, useState } from "react";
import Header from "@/components/common/header";
import PageTitleContent from "@/components/common/page-title-content";
import ScrollColorText from "@/components/animation/ScrollColorText";
import localFont from "next/font/local";
import Image from "next/image";
import { useRouter } from "next/navigation";

const font = localFont({
  src: "../fonts/PlusJakartaSans-Regular.ttf",
  display: "swap",
});

export default function Contact() {
  const headerWrapperRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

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

      // auto close popup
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

      <main id="contact">
        <PageTitleContent title="Contact Us" />

        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <ScrollColorText
              text="Get answers to your questions"
              className="text-3xl lg:text-5xl font-bold"
              fromColor="#00000055"
              toColor="#2563eb"
            />

            <div className="bg-white rounded-2xl p-8 border shadow-sm mt-8">
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                {[
                  { name: "name", label: "Name" },
                  { name: "email", label: "Email", type: "email" },
                  { name: "organization", label: "Organization" },
                  { name: "industry", label: "Industry" },
                  { name: "contactNumber", label: "Contact Number" },
                ].map(({ name, label, type }) => (
                  <div key={name} className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-[#0B1140]">
                      {label}*
                    </label>
                    <input
                      name={name}
                      type={type ?? "text"}
                      required
                      className="h-14 bg-[#F5F6F4] rounded-xl border px-6 text-sm"
                    />
                  </div>
                ))}

                <div className="flex flex-col gap-2">
                  <label>Inquiry Type*</label>
                  <select
                    name="inquiryType"
                    required
                    className="h-14 bg-[#F5F6F4] rounded-xl px-6"
                  >
                    <option>General</option>
                    <option>Sales</option>
                    <option>Partnership</option>
                  </select>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-2">
                  <label>Company Turnover*</label>
                  <select
                    name="companyTurnover"
                    required
                    className="h-14 bg-[#F5F6F4] rounded-xl px-6"
                  >
                    <option>15Cr – 25Cr</option>
                    <option>25Cr – 50Cr</option>
                    <option>50Cr+</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <textarea
                    name="message"
                    rows={6}
                    placeholder="Write your message..."
                    className="w-full bg-[#F5F6F4] rounded-xl border px-6 py-4"
                  />
                </div>

                <div className="sm:col-span-2 flex justify-end items-center gap-4">
                  {error && (
                    <span className="text-sm text-red-600">{error}</span>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-8 py-3 rounded-full disabled:opacity-50"
                  >
                    {loading ? "Sending..." : "Submit ▸"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ✅ SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md text-center shadow-xl">
            <div className="h-14 w-14 mx-auto flex items-center justify-center rounded-full bg-green-100 text-green-600 text-2xl">
              ✓
            </div>
            <h3 className="text-xl font-semibold mt-4">
              Successfully Submitted
            </h3>
            <p className="text-slate-600 mt-2">
              Our team will contact you shortly.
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
      <div className="relative z-30">
        <div className="bg-blue-700 z-50 text-white mx-auto px-6 lg:px-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 py-12 border-b border-white/20">
          {/* BRAND */}
          <div className="flex flex-col gap-6 col-span-2">
            <Image
              src="/images/TechativeLogo.png"
              alt="logo"
              width={270}
              height={48}
            />
            <p className="text-sm text-white">
              We specialize in delivering end-to-end, customized SAP Business
              One solutions that streamline operations, improve efficiency, and
              enable sustainable business growth.
            </p>
          </div>

          {/* INDUSTRY */}
          <div className="flex flex-col gap-8">
            <h3 className="font-semibold text-lg mb-4 text-white">Industry</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li
                onClick={() => router.push("/industries/retail-erp")}
                className="hover:text-gray-300 cursor-pointer"
              >
                Retail
              </li>
              <li
                onClick={() => router.push("/industries/apparel-erp")}
                className="hover:text-gray-300 cursor-pointer"
              >
                Apparel
              </li>
              <li
                onClick={() => router.push("/industries/manufacturing-erp")}
                className="hover:text-gray-300 cursor-pointer"
              >
                Manufacturing
              </li>
            </ul>
          </div>

          {/* QUICK LINKS */}
          <div className="flex flex-col">
            <h3 className="font-semibold text-lg mb-4 text-white">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li
                onClick={() => router.push("/about")}
                className="hover:text-gray-300 cursor-pointer"
              >
                About Us
              </li>
              <li
                onClick={() => router.push("/contact")}
                className="hover:text-gray-300 cursor-pointer"
              >
                Contact Us
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="flex flex-col col-span-2 lg:col-span-1">
            <h3 className="font-semibold text-lg mb-4 text-white">
              Contact Us
            </h3>
            <div className="flex flex-col gap-4 text-sm">
              <div className="flex items-start gap-3">
                <Image
                  src="/icons/location.svg"
                  alt="location"
                  width={20}
                  height={20}
                />
                <span>
                  11/6, MKN Rd, Ramapuram, Thiruvalluvar Nagar, Alandur,
                  Chennai, Tamil Nadu 600016
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Image
                  src="/icons/phone.svg"
                  alt="phone"
                  width={20}
                  height={20}
                />
                <span>+91 - 9788882076</span>
              </div>

              <div className="flex items-center gap-3">
                <Image
                  src="/icons/mail.svg"
                  alt="mail"
                  width={20}
                  height={20}
                />
                <span>info@techative.in</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="w-full z-50 bg-blue-700 text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-10 border-t border-white/20">
            <p className="text-sm">
              © Techative Solutions Private Limited 2025 All Rights Reserved
            </p>

            {/* SOCIAL LINKS */}
            <div className="flex flex-row gap-4">
              <a
                href="https://www.instagram.com/techativesolutions/"
                target="_blank"
                rel="noreferrer"
              >
                <Image
                  alt="Instagram"
                  src="/icons/insta.svg"
                  height={24}
                  width={24}
                  className="cursor-pointer"
                />
              </a>

              <a
                href="https://www.linkedin.com/company/techativesolutionspvtltd/"
                target="_blank"
                rel="noreferrer"
              >
                <Image
                  alt="LinkedIn"
                  src="/icons/linkedin.svg"
                  height={24}
                  width={24}
                  className="cursor-pointer"
                />
              </a>
            </div>
          </div>
        </div>

        {/* STICKY BRAND WATERMARK */}
        <div className="sticky bottom-0 bg-white -z-10">
          <div className="bg-white h-60 md:h-72 flex items-end justify-center relative overflow-hidden">
            <h1
              className="pointer-events-none select-none absolute left-1/2 top-6 md:top-1/2 transform -translate-x-1/2 md:-translate-y-1/2
                        text-[4rem] md:text-[10rem] lg:text-[12rem] font-bold tracking-wider text-blue-700 whitespace-nowrap uppercase"
              aria-hidden
            >
              Techative
            </h1>

            <p className="z-10 text-sm text-blue-600/60 mb-4 text-center w-full">
              © 2025 Techative.INC.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
