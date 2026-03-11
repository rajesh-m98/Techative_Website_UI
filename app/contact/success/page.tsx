"use client";

import Header from "@/components/common/header";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef } from "react";

import Script from "next/script";

export default function ContactSuccess() {
  const headerWrapperRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-slate-50 ">
      <Script id="ms-enhanced-conversion" strategy="afterInteractive">
        {`
          if (typeof window !== 'undefined') {
            var em = localStorage.getItem("userEmail");
            var ph = localStorage.getItem("userPhone");
            if (em || ph) {
              window.uetq = window.uetq || [];
              window.uetq.push('set', { 'pid': { 
                 'em': em || '', 
                 'ph': ph || '', 
              } });
              // Clear after use
              localStorage.removeItem("userEmail");
              localStorage.removeItem("userPhone");
            }
          }
        `}
      </Script>
      <Header headerWrapperRef={headerWrapperRef} />
      <div className="min-h-[80svh] flex items-center">
        <div className="  bg-white w-full max-w-md rounded-2xl px-10 py-9 text-center shadow-xl">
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

          <a
            href="/contact"
            className="inline-block mt-7 rounded-full bg-blue-600 px-7 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
          >
            Back to Contact
          </a>
        </div>
      </div>
      <div className="relative z-30">
        <div className="bg-blue-700 z-50 text-white mx-auto px-6 lg:px-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 py-12 border-b border-white/20">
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
    </section>
  );
}
