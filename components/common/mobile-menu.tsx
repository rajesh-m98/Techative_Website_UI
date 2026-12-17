"use client";

import { ChevronDown, ExternalLink, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function MobileAccordion({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10 pb-3">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-1.5 text-sm font-semibold text-white hover:text-sky-300 transition"
      >
        {title}
        <ChevronDown
          className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
            open ? "rotate-180 text-cyan-300" : ""
          }`}
        />
      </button>

      {open && (
        <div className="mt-2 ml-3 pl-3 border-l-2 border-cyan-400/50 flex flex-col gap-2.5 text-sm text-slate-300">
          {children}
        </div>
      )}
    </div>
  );
}

type MobileMenuProps = {
  onNavigate?: () => void;
};

export default function MobileMenu({ onNavigate }: MobileMenuProps) {
  const close = () => onNavigate?.();

  return (
    <div className="flex flex-col h-full justify-between p-6 text-white">
      <div>
        <div className="pb-5 mb-5 border-b border-white/15">
          <Link href="/" onClick={close}>
            <Image
              src="/images/TechativeLogo.png"
              alt="Techative Solutions"
              width={136}
              height={32}
              className="h-7 w-auto object-contain"
            />
          </Link>
        </div>

        <nav className="flex flex-col gap-3.5 text-sm font-semibold text-slate-100">
          <Link
            href="/"
            onClick={close}
            className="py-1.5 border-b border-white/10 hover:text-sky-300 transition"
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={close}
            className="py-1.5 border-b border-white/10 hover:text-sky-300 transition"
          >
            About Techative
          </Link>

          <MobileAccordion title="Industries">
            <Link
              href="/industries/retail-erp"
              onClick={close}
              className="hover:text-sky-300 transition"
            >
              Retail Solution
            </Link>
            <Link
              href="/industries/manufacturing-erp"
              onClick={close}
              className="hover:text-sky-300 transition"
            >
              Manufacturing Solution
            </Link>
            <Link
              href="/industries/apparel-erp"
              onClick={close}
              className="hover:text-sky-300 transition"
            >
              Apparel Solution
            </Link>
          </MobileAccordion>

          <MobileAccordion title="Services">
            <Link
              href="/services/sap-b1"
              onClick={close}
              className="hover:text-sky-300 transition"
            >
              SAP Business One
            </Link>
            {/* <Link
              href="/services/chatbot-development"
              onClick={close}
              className="hover:text-sky-300 transition"
            >
              AI Chatbot for SAP
            </Link> */}
            <Link
              href="/services/wms-integration"
              onClick={close}
              className="hover:text-sky-300 transition"
            >
              WMS Integration
            </Link>
          </MobileAccordion>

          <Link
            href="/#clients"
            onClick={close}
            className="py-1.5 border-b border-white/10 hover:text-sky-300 transition"
          >
            Clients
          </Link>

          <Link
            href="/#testimonials"
            onClick={close}
            className="py-1.5 border-b border-white/10 hover:text-sky-300 transition"
          >
            Testimonials
          </Link>

          <Link
            href="/insights/blog"
            onClick={close}
            className="py-1.5 border-b border-white/10 hover:text-sky-300 transition"
          >
            Blogs
          </Link>

          <Link
            href="/insights/case-studies"
            onClick={close}
            className="py-1.5 border-b border-white/10 hover:text-sky-300 transition"
          >
            Case Studies
          </Link>

          {/* Commented out Careers mobile menu link per request
          <Link
            href="/careers"
            onClick={close}
            className="py-1.5 border-b border-white/10 hover:text-sky-300 transition"
          >
            Careers
          </Link>
          */}
        </nav>
      </div>

      <div className="mt-6 pt-5 border-t border-white/15 flex flex-col gap-3">
        <a
          href="tel:+919788882076"
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-semibold hover:border-sky-300/50 transition"
        >
          <Phone className="w-4 h-4 text-cyan-300" />
          +91 97888 82076
        </a>

        <a
          href="http://support.techative.in:1762"
          target="_blank"
          rel="noopener noreferrer"
          onClick={close}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-sky-400/40 text-sky-100 hover:bg-white/10 hover:text-white transition text-sm font-medium"
        >
          Support Portal
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <Link
          href="/contact"
          onClick={close}
          className="text-center px-4 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-cyan-500 text-white transition text-sm font-semibold shadow-sm"
        >
          Book Free Demo
        </Link>
      </div>
    </div>
  );
}
