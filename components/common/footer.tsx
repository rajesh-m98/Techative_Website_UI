"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";

const SOLUTION_LINKS = [
  { label: "Retail ERP", href: "/industries/retail-erp" },
  { label: "Manufacturing ERP", href: "/industries/manufacturing-erp" },
  { label: "Apparel ERP", href: "/industries/apparel-erp" },
  { label: "SAP Business One", href: "/services/sap-b1" },
  { label: "AI Chatbot for SAP", href: "/services/chatbot-development" },
  { label: "WMS Integration", href: "/services/wms-integration" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Case Studies", href: "/insights/case-studies" },
  { label: "Blogs", href: "/insights/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  const [openMobileGroup, setOpenMobileGroup] = useState<
    "solutions" | "company" | null
  >(null);

  return (
    <footer className="relative z-10 bg-gradient-to-r from-[#030A1C] via-[#081A45] to-[#0B2A6B] text-slate-200 border-t border-white/20 overflow-hidden">
      {/* Ambient Orbs for Frosted Glass Refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/5 w-80 h-80 rounded-full bg-blue-500/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 w-80 h-80 rounded-full bg-cyan-400/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 rounded-full bg-sky-400/20 blur-3xl"
      />

      {/* Frosted Glassmorphism Layer */}
      <div className="relative z-10 bg-white/[0.08] backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.26)]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-5 pb-6 sm:py-6 lg:py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
            {/* BRAND */}
            <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-2.5 sm:gap-3">
              <div className="flex items-center justify-between sm:block">
                <Link href="/" className="inline-block w-fit">
                  <Image
                    src="/images/TechativeLogo.png"
                    alt="Techative Solutions"
                    width={156}
                    height={34}
                    className="h-6 sm:h-7 w-auto object-contain"
                  />
                </Link>
                <div className="flex sm:hidden items-center gap-2">
                  <a
                    href="https://www.instagram.com/techativesolutions/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Techative Instagram"
                    className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center"
                  >
                    <Image
                      alt="Instagram"
                      src="/icons/insta.svg"
                      height={14}
                      width={14}
                    />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/techativesolutionspvtltd/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Techative LinkedIn"
                    className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center"
                  >
                    <Image
                      alt="LinkedIn"
                      src="/icons/linkedin.svg"
                      height={14}
                      width={14}
                    />
                  </a>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
                Trusted SAP Business One, WMS Integration &amp; AI Chatbot
                partner in Chennai delivering scalable enterprise automation.
              </p>
              <div className="hidden sm:flex items-center gap-2.5">
                <a
                  href="https://www.instagram.com/techativesolutions/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Techative Instagram"
                  className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-sky-500/80 hover:border-sky-300 transition"
                >
                  <Image
                    alt="Instagram"
                    src="/icons/insta.svg"
                    height={16}
                    width={16}
                  />
                </a>
                <a
                  href="https://www.linkedin.com/company/techativesolutionspvtltd/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Techative LinkedIn"
                  className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-sky-500/80 hover:border-sky-300 transition"
                >
                  <Image
                    alt="LinkedIn"
                    src="/icons/linkedin.svg"
                    height={16}
                    width={16}
                  />
                </a>
              </div>
            </div>

            {/* MOBILE SIDE-BY-SIDE ACCORDIONS FOR SOLUTIONS & COMPANY */}
            <div className="sm:hidden space-y-2">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: "solutions" as const, title: "Solutions" },
                  { key: "company" as const, title: "Company" },
                ].map((group) => {
                  const isOpen = openMobileGroup === group.key;
                  return (
                    <button
                      key={group.key}
                      type="button"
                      onClick={() =>
                        setOpenMobileGroup(isOpen ? null : group.key)
                      }
                      className={`px-3 py-2 rounded-xl border flex items-center justify-between text-xs font-bold uppercase tracking-wider transition ${
                        isOpen
                          ? "bg-white/15 border-cyan-300/60 text-white"
                          : "bg-white/[0.06] border-white/15 text-cyan-300"
                      }`}
                    >
                      <span>{group.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {openMobileGroup && (
                <div className="rounded-xl bg-white/[0.07] border border-white/15 p-2.5 grid grid-cols-2 gap-1.5">
                  {(openMobileGroup === "solutions"
                    ? SOLUTION_LINKS
                    : COMPANY_LINKS
                  ).map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-lg bg-white/[0.07] px-2.5 py-1.5 text-xs text-slate-100 hover:bg-white/15 truncate"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* DESKTOP SOLUTIONS + COMPANY */}
            <div className="hidden sm:grid grid-cols-2 gap-6 sm:col-span-2 lg:col-span-4">
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-2.5">
                  Solutions
                </h3>
                <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-slate-200/90">
                  {SOLUTION_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-white transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-2.5">
                  Company
                </h3>
                <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-slate-200/90">
                  {COMPANY_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-white transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* REACH US (CENTERED & CORNER-SAFE ON MOBILE, FULL COLUMN ON DESKTOP) */}
            <div className="sm:col-span-2 lg:col-span-4">
              <div className="sm:hidden text-center space-y-2 pt-0.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                  Reach Us
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="tel:+919788882076"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-2.5 py-1.5 text-[11px] font-medium text-white min-w-0"
                  >
                    <Phone className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                    <span className="truncate">+91 97888 82076</span>
                  </a>
                  <a
                    href="mailto:karthick@techative.in"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-2.5 py-1.5 text-[11px] font-medium text-white min-w-0"
                  >
                    <Mail className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                    <span className="truncate">karthick@techative.in</span>
                  </a>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug inline-flex items-center justify-center gap-1 px-6">
                  <MapPin className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                  11/6, MKN Rd, Alandur, Chennai 600016
                </p>
              </div>

              <div className="hidden sm:block">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-2.5">
                  Reach Us
                </h3>
                <div className="flex flex-col gap-2 text-xs sm:text-sm text-slate-200/90">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                    <span className="leading-snug">
                      11/6, MKN Rd, Ramapuram, Alandur, Chennai, Tamil Nadu 600016
                    </span>
                  </div>

                  <a
                    href="tel:+919788882076"
                    className="flex items-center gap-2 hover:text-white transition w-fit"
                  >
                    <Phone className="w-4 h-4 text-cyan-300 shrink-0" />
                    <span>+91 - 9788882076</span>
                  </a>

                  <a
                    href="mailto:karthick@techative.in"
                    className="flex items-center gap-2 hover:text-white transition w-fit"
                  >
                    <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
                    <span>karthick@techative.in</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* SLIM GLASS BOTTOM BAR */}
          <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-300 text-center sm:text-left px-14 sm:px-0">
            <p>
              © {new Date().getFullYear()} Techative Solutions Private Limited.
              All Rights Reserved.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="http://support.techative.in:1762"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Client Support Portal
              </a>
              <span>•</span>
              <Link href="/contact" className="hover:text-white transition">
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
