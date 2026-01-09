// app/hiring/page.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import PageTitleContent from "@/components/common/page-title-content";
import HiringForm from "@/components/contact/HiringForm";

import {
  Calendar,
  Code,
  Database,
  Smartphone,
  Settings,
  Phone,
  Mail,
  Newspaper,
  FileText,
  ChevronDown,
  Menu,
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import localFont from "next/font/local";
import ScrollColorText from "@/components/animation/ScrollColorText";
import Header from "@/components/common/header";

const font = localFont({
  src: "../fonts/PlusJakartaSans-Regular.ttf",
  display: "swap",
});

type OpenMenu = "about" | "services" | "industries" | "insights" | null;
function MenuCard({
  href,
  icon: Icon,
  title,
  desc,
}: {
  href: string;
  icon: any;
  title: string;
  desc: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-start gap-4 p-4 rounded-lg border border-slate-200 hover:shadow-md transition"
    >
      <div className="w-12 h-12 rounded-md bg-blue-50 flex items-center justify-center">
        <Icon className="w-6 h-6 text-blue-600" />
      </div>
      <div>
        <h4 className="font-semibold text-slate-900">{title}</h4>
        <p className="text-sm text-slate-600 mt-1">{desc}</p>
      </div>
    </Link>
  );
}

export default function HiringPage() {
  const router = useRouter();
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  return (
    <div className={`${font.className} min-h-screen bg-white`}>
      <Header headerWrapperRef={headerWrapperRef} />

      <PageTitleContent title="Careers at Techative" />

      <div className="max-w-5xl mx-auto px-6 py-16">
        <section id="call" className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-8">
              <ScrollColorText
                text="Apply for a Career With Us"
                className="text-3xl lg:text-5xl font-bold mb-2"
                fromColor="#00000055"
                toColor="#2563eb"
              />
              <p className="text-slate-600 mt-4 max-w-2xl">
                Explore technical and non-technical opportunities and grow your
                career with us.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <form className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Full Name*
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="h-14 bg-[#F5F6F4] rounded-xl border border-slate-300 px-6 text-sm"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Email*
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Email"
                    className="h-14 bg-[#F5F6F4] rounded-xl border border-slate-300 px-6 text-sm"
                  />
                </div>

                {/* Contact Number */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Contact Number*
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 234 567 890"
                    className="h-14 bg-[#F5F6F4] rounded-xl border border-slate-300 px-6 text-sm"
                  />
                </div>

                {/* Current Role */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Current Role*
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Software Engineer / HR Executive"
                    className="h-14 bg-[#F5F6F4] rounded-xl border border-slate-300 px-6 text-sm"
                  />
                </div>

                {/* Career Type */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Career Type*
                  </label>
                  <select
                    required
                    className="h-14 bg-[#F5F6F4] rounded-xl border border-slate-300 px-6 text-sm"
                  >
                    <option value="">Select career type</option>
                    <option>Technical</option>
                    <option>Non-Technical</option>
                  </select>
                </div>

                {/* Position Applying For */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Position Applying For*
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Frontend Developer / HR Manager"
                    className="h-14 bg-[#F5F6F4] rounded-xl border border-slate-300 px-6 text-sm"
                  />
                </div>

                {/* Primary Skills */}
                <div className="sm:col-span-2 flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Primary Skills
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. React, Node.js, Communication, Recruitment"
                    className="h-14 bg-[#F5F6F4] rounded-xl border border-slate-300 px-6 text-sm"
                  />
                </div>

                {/* Cover Note */}
                <div className="sm:col-span-2 flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Cover Note
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Briefly tell us why you'd like to join..."
                    className="bg-[#F5F6F4] rounded-xl border border-slate-300 px-6 py-4 text-sm resize-y"
                  />
                </div>

                {/* Submit */}
                <div className="sm:col-span-2 flex justify-end mt-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full px-6 py-3 text-sm shadow"
                  >
                    <span>Apply Now</span>
                    <span>▸</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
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
              We specialize in delivering comprehensive, customized SAP B1
              services that streamline operations, enhance efficiency, and drive
              growth.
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

function MobileAccordion({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between hover:text-blue-400 transition"
      >
        {title}
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="mt-3 ml-4 flex flex-col gap-3 text-white/80">
          {children}
        </div>
      )}
    </div>
  );
}
function MobileMenu() {
  return (
    <div className="mt-10 flex flex-col gap-6 text-sm">
      <Link href="/">Home</Link>
      <Link href="/about">About Techative</Link>

      <MobileAccordion title="Industries">
        <Link href="/industries/retail-erp">Retail ERP</Link>
        <Link href="/industries/manufacturing-erp">Manufacturing ERP</Link>
        <Link href="/industries/apparel-erp">Apparel ERP</Link>
      </MobileAccordion>

      <MobileAccordion title="Insights">
        <Link href="/insights/blog">Blogs</Link>
        <Link href="/insights/case-studies">Case Studies</Link>
      </MobileAccordion>

      <Link href="/careers">Careers</Link>

      <Link
        href="/contact"
        className="mt-4 text-center px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 transition"
      >
        Contact Us
      </Link>
    </div>
  );
}
