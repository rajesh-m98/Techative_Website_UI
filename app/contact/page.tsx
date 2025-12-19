// Contact.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import PageTitleContent from "@/components/common/page-title-content";

import CollaborationForm from "@/components/contact/CollabForm";
import DonationForm from "@/components/contact/DonationForm";
import ProjectForm from "@/components/contact/ProjectForm";

import { cn } from "@/lib/utils";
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
} from "lucide-react";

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

export default function Contact() {
  const router = useRouter();

  const [activeForm, setActiveForm] = useState<
    "project" | "donation" | "collaboration"
  >("project");

  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<
    "about" | "services" | "industries" | "insights" | null
  >(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const threshold = 20;
    const onScroll = () => setIsScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = (menu: "about" | "services" | "industries" | "insights") =>
    setOpenMenu((prev) => (prev === menu ? null : menu));

  return (
    <div className="min-h-screen bg-white font-geist">
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 transition ${
          isScrolled ? "bg-[#26334e] shadow" : "bg-[#26334e]"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between text-white">
          {/* Logo */}
          <Link href="/">
            <Image
              src="/images/TechativeLogo.png"
              alt="Techative"
              width={140}
              height={40}
              priority
            />
          </Link>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-blue-300 text-sm">
              Home
            </Link>

            <Link href="/about">
              <button className="hover:text-blue-300 text-sm">
                About Techative
              </button>
            </Link>

            <button
              onClick={() => toggle("industries")}
              className="hover:text-blue-300 text-sm"
            >
              Industries ▾
            </button>

            <Link href="/insights/blog" className="hover:text-blue-300 text-sm">
              Blogs{" "}
            </Link>
            <Link
              href="/insights/case-studies"
              className="hover:text-blue-300 text-sm"
            >
              CaseStudy{" "}
            </Link>

            <Link href="/careers" className="hover:text-blue-300 text-sm">
              Careers
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+919788882076"
              className="hidden md:flex w-10 h-10 border border-white/10 rounded items-center justify-center"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href="mailto:info@techative.in"
              className="hidden md:flex w-10 h-10 border border-white/10 rounded items-center justify-center"
            >
              <Mail className="w-4 h-4" />
            </a>

            <Link
              href="/contact"
              className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-sm"
            >
              Contact us
            </Link>
          </div>
        </nav>

        {/* DROPDOWNS */}
        {openMenu && (
          <div
            className="absolute left-0 top-full w-full bg-white border-t shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-7xl mx-auto px-6 py-8">
              {openMenu === "about" && (
                <div className="grid md:grid-cols-3 gap-6">
                  <MenuCard
                    href="/about"
                    icon={FileText}
                    title="About Us"
                    desc="Company overview & mission"
                  />
                  <MenuCard
                    href="/contact"
                    icon={Mail}
                    title="Contact"
                    desc="Get in touch with our team"
                  />
                </div>
              )}

              {openMenu === "industries" && (
                <div className="grid md:grid-cols-3 gap-6">
                  <MenuCard
                    href="/industries/retail-erp"
                    icon={FileText}
                    title="Retail ERP"
                    desc="POS & omnichannel systems"
                  />
                  <MenuCard
                    href="/industries/manufacturing-erp"
                    icon={Database}
                    title="Manufacturing ERP"
                    desc="Production & planning"
                  />
                  <MenuCard
                    href="/industries/apparel-erp"
                    icon={Smartphone}
                    title="Apparel ERP"
                    desc="PLM & garment lifecycle"
                  />
                </div>
              )}

              {openMenu === "insights" && (
                <div className="grid md:grid-cols-2 gap-6">
                  <MenuCard
                    href="/insights/blog"
                    icon={Newspaper}
                    title="Blogs"
                    desc="ERP trends & insights"
                  />
                  <MenuCard
                    href="/insights/case-studies"
                    icon={FileText}
                    title="Case Studies"
                    desc="Real-world ERP impact"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </header>
      <main>
        <PageTitleContent
          title="Contact Us"
          subtitle={`Get in touch today if you're looking to launch a website, refine your existing site, or discuss a potential collaboration — let's find solutions together.`}
        />

        <section className="bg-white flex flex-col items-center py-8">
          <div className="px-6 sm:px-10 w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
            <div className="space-y-10 mt-6 md:mt-8 w-full md:w-[95%] lg:w-[90%]">
              <div className="p-8 rounded-2xl border border-gray-200 shadow-md hover:shadow-lg transition w-full">
                <h3 className="text-xl font-semibold text-blue-600">Address</h3>
                <p className="mt-3 text-slate-700 leading-relaxed text-base">
                  No: 4/608, V.O.C Street, Kottivakkam, Chennai - 600041,
                  Tamilnadu, India.
                </p>
              </div>

              <div className="p-8 rounded-2xl border border-gray-200 shadow-md hover:shadow-lg transition w-full">
                <h3 className="text-xl font-semibold text-blue-600">Email</h3>
                <p className="mt-3 text-slate-700 text-base">
                  info@techative.in
                </p>
              </div>

              <div className="p-8 rounded-2xl border border-gray-200 shadow-md hover:shadow-lg transition w-full">
                <h3 className="text-xl font-semibold text-blue-600">
                  Phone Number
                </h3>
                <p className="mt-3 text-slate-700 text-base">
                  +91 – 9788882076
                </p>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                <button
                  onClick={() => setActiveForm("project")}
                  className={cn(
                    "inline-flex items-center justify-center px-5 py-2 text-sm font-semibold rounded shadow-sm transition-colors duration-200",
                    activeForm === "project"
                      ? "bg-blue-600 text-white"
                      : "bg-blue-200 text-slate-800 hover:bg-blue-300"
                  )}
                >
                  Project Inquiry
                </button>

                <button
                  onClick={() => setActiveForm("donation")}
                  className={cn(
                    "inline-flex items-center justify-center px-5 py-2 text-sm font-semibold rounded shadow-sm transition-colors duration-200",
                    activeForm === "donation"
                      ? "bg-blue-600 text-white"
                      : "bg-blue-200 text-slate-800 hover:bg-blue-300"
                  )}
                >
                  Donation / Investment
                </button>

                <button
                  onClick={() => setActiveForm("collaboration")}
                  className={cn(
                    "inline-flex items-center justify-center px-5 py-2 text-sm font-semibold rounded shadow-sm transition-colors duration-200",
                    activeForm === "collaboration"
                      ? "bg-blue-600 text-white"
                      : "bg-blue-200 text-slate-800 hover:bg-blue-300"
                  )}
                >
                  Collaboration
                </button>
              </div>

              {/* FORM WRAPPER */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 w-full mx-auto md:max-w-[760px] lg:max-w-[880px]">
                <div className="mb-4">
                  <h2 className="text-lg font-semibold text-slate-800">
                    {activeForm === "project" && "Project Inquiry"}
                    {activeForm === "donation" && "Donation / Investment"}
                    {activeForm === "collaboration" && "Collaboration"}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Tell us briefly about your requirement and we’ll get back to
                    you.
                  </p>
                </div>

                <div className="mt-4">
                  {activeForm === "project" && <ProjectForm />}
                  {activeForm === "donation" && <DonationForm />}
                  {activeForm === "collaboration" && <CollaborationForm />}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-30">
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

          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-4 text-white">
                Industry
              </h3>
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
                <li
                  onClick={() => router.push("/industries/automotive")}
                  className="hover:text-gray-300 cursor-pointer"
                >
                  Automotive
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4 text-white">
                Solutions
              </h3>
              <ul className="flex flex-col gap-3 text-sm">
                <li
                  onClick={() => router.push("/solutions/sap-business-one")}
                  className="hover:text-gray-300 cursor-pointer"
                >
                  SAP Business One
                </li>
                <li
                  onClick={() =>
                    router.push("/solutions/sap-business-one-hana")
                  }
                  className="hover:text-gray-300 cursor-pointer"
                >
                  SAP Business One HANA
                </li>
              </ul>
            </div>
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
              <li className="hover:text-gray-300 cursor-pointer">Review Us</li>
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
                  No: 4/608, V.O.C Street, Kottivakkam, Chennai-600041.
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

        <div className="w-full z-50 bg-blue-700 text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-10 border-t border-white/20">
            <p className="text-sm">
              © Techative Solutions Private Limited 2025 All Rights Reserved
            </p>

            <div className="flex flex-row gap-5 text-sm">
              <span className="hover:text-gray-300 cursor-pointer">
                Sitemap
              </span>
              <span className="hover:text-gray-300 cursor-pointer">
                Privacy Policy
              </span>
            </div>

            <div className="flex flex-row gap-2">
              <a
                href="https://www.facebook.com/techativesolutionspvtltd/"
                target="_blank"
                rel="noreferrer"
              >
                <Image
                  alt="Facebook"
                  src="/icons/fb.svg"
                  height={24}
                  width={24}
                  className="cursor-pointer"
                />
              </a>
              <a
                href="https://www.instagram.com/TechativeSolutionsPvtLtd/#"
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
              <a
                href="https://www.youtube.com/@TechativeSolutionsPvtLtd"
                target="_blank"
                rel="noreferrer"
              >
                <Image
                  alt="YouTube"
                  src="/icons/yt.svg"
                  height={24}
                  width={24}
                  className="cursor-pointer"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white -z-10">
          <div className="bg-white h-60 md:h-72 flex items-end justify-center relative overflow-hidden">
            <h1
              className="pointer-events-none select-none absolute left-1/2 transform -translate-x-1/2 text-[4rem] md:text-[10rem] lg:text-[12rem] font-bold tracking-wider text-blue-700 whitespace-nowrap uppercase"
              aria-hidden
            >
              Techative
            </h1>

            <p className="z-10 text-sm text-blue-600/60 mb-4 text-center w-full">
              © 2025 Techative.INC.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
