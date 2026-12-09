"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-brand-navy text-slate-200 border-t-4 border-brand-cyan">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* BRAND */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-4">
            <Link href="/" className="inline-block w-fit">
              <Image
                src="/images/TechativeLogo.png"
                alt="Techative Solutions"
                width={175}
                height={38}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Trusted SAP Business One & enterprise software partner in Chennai,
              delivering end-to-end ERP, automation, and digital engineering.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/techativesolutions/"
                target="_blank"
                rel="noreferrer"
                aria-label="Techative Instagram"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-cobalt hover:border-brand-cobalt transition"
              >
                <Image
                  alt="Instagram"
                  src="/icons/insta.svg"
                  height={18}
                  width={18}
                />
              </a>
              <a
                href="https://www.linkedin.com/company/techativesolutionspvtltd/"
                target="_blank"
                rel="noreferrer"
                aria-label="Techative LinkedIn"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-cobalt hover:border-brand-cobalt transition"
              >
                <Image
                  alt="LinkedIn"
                  src="/icons/linkedin.svg"
                  height={18}
                  width={18}
                />
              </a>
            </div>
          </div>

          {/* INDUSTRIES + COMPANY (2-col on mobile so it stays compact) */}
          <div className="grid grid-cols-2 gap-6 sm:col-span-2 lg:col-span-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-cyan mb-3.5">
                Industries
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm text-slate-300">
                <li>
                  <Link
                    href="/industries/retail-erp"
                    className="hover:text-white transition"
                  >
                    Retail ERP
                  </Link>
                </li>
                <li>
                  <Link
                    href="/industries/manufacturing-erp"
                    className="hover:text-white transition"
                  >
                    Manufacturing ERP
                  </Link>
                </li>
                <li>
                  <Link
                    href="/industries/apparel-erp"
                    className="hover:text-white transition"
                  >
                    Apparel ERP
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/sap-b1"
                    className="hover:text-white transition"
                  >
                    SAP Business One
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-cyan mb-3.5">
                Company
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm text-slate-300">
                <li>
                  <Link href="/about" className="hover:text-white transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/insights/case-studies"
                    className="hover:text-white transition"
                  >
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/insights/blog"
                    className="hover:text-white transition"
                  >
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-white transition">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* CONTACT */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-cyan mb-3.5">
              Reach Us
            </h3>
            <div className="flex flex-col gap-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  11/6, MKN Rd, Ramapuram, Thiruvalluvar Nagar, Alandur,
                  Chennai, Tamil Nadu 600016
                </span>
              </div>

              <a
                href="tel:+919788882076"
                className="flex items-center gap-2.5 hover:text-white transition w-fit"
              >
                <Phone className="w-4 h-4 text-brand-cyan shrink-0" />
                <span>+91 - 9788882076</span>
              </a>

              <a
                href="mailto:info@techative.in"
                className="flex items-center gap-2.5 hover:text-white transition w-fit"
              >
                <Mail className="w-4 h-4 text-brand-cyan shrink-0" />
                <span>info@techative.in</span>
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Techative Solutions Private Limited.
            All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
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
    </footer>
  );
}
