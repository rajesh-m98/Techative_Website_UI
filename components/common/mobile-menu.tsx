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
    <div className="border-b border-slate-100 pb-3">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-1.5 text-sm font-semibold text-slate-800 hover:text-brand-cobalt transition"
      >
        {title}
        <ChevronDown
          className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
            open ? "rotate-180 text-brand-cobalt" : ""
          }`}
        />
      </button>

      {open && (
        <div className="mt-2 ml-3 pl-3 border-l-2 border-brand-cyan/40 flex flex-col gap-2.5 text-sm text-slate-600">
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
    <div className="flex flex-col h-full justify-between p-6">
      <div>
        <div className="pb-5 mb-5 border-b border-slate-200">
          <Link href="/" onClick={close}>
            <Image
              src="/images/TechativelogoBlack.png"
              alt="Techative Solutions"
              width={136}
              height={32}
              className="h-7 w-auto object-contain"
            />
          </Link>
        </div>

        <nav className="flex flex-col gap-3.5 text-sm font-semibold text-slate-800">
          <Link
            href="/"
            onClick={close}
            className="py-1.5 border-b border-slate-100 hover:text-brand-cobalt transition"
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={close}
            className="py-1.5 border-b border-slate-100 hover:text-brand-cobalt transition"
          >
            About Techative
          </Link>

          <MobileAccordion title="Industries">
            <Link
              href="/industries/retail-erp"
              onClick={close}
              className="hover:text-brand-cobalt transition"
            >
              Retail Solution
            </Link>
            <Link
              href="/industries/manufacturing-erp"
              onClick={close}
              className="hover:text-brand-cobalt transition"
            >
              Manufacturing Solution
            </Link>
            <Link
              href="/industries/apparel-erp"
              onClick={close}
              className="hover:text-brand-cobalt transition"
            >
              Apparel Solution
            </Link>
          </MobileAccordion>

          <MobileAccordion title="Services">
            <Link
              href="/services/sap-b1"
              onClick={close}
              className="hover:text-brand-cobalt transition"
            >
              SAP Business One
            </Link>
            <Link
              href="/services/ai-development"
              onClick={close}
              className="hover:text-brand-cobalt transition"
            >
              AI Development
            </Link>
            <Link
              href="/services/mobile-app"
              onClick={close}
              className="hover:text-brand-cobalt transition"
            >
              Mobile App Development
            </Link>
            <Link
              href="/services/cloud-platforms"
              onClick={close}
              className="hover:text-brand-cobalt transition"
            >
              Cloud Platforms
            </Link>
            <Link
              href="/services/chatbot-development"
              onClick={close}
              className="hover:text-brand-cobalt transition"
            >
              Chatbot Development
            </Link>
            <Link
              href="/services/programme-mgmt"
              onClick={close}
              className="hover:text-brand-cobalt transition"
            >
              Programme Management
            </Link>
          </MobileAccordion>

          <Link
            href="/#clients"
            onClick={close}
            className="py-1.5 border-b border-slate-100 hover:text-brand-cobalt transition"
          >
            Clients
          </Link>

          <Link
            href="/#testimonials"
            onClick={close}
            className="py-1.5 border-b border-slate-100 hover:text-brand-cobalt transition"
          >
            Testimonials
          </Link>

          <Link
            href="/insights/blog"
            onClick={close}
            className="py-1.5 border-b border-slate-100 hover:text-brand-cobalt transition"
          >
            Blogs
          </Link>

          <Link
            href="/insights/case-studies"
            onClick={close}
            className="py-1.5 border-b border-slate-100 hover:text-brand-cobalt transition"
          >
            Case Studies
          </Link>

          <Link
            href="/careers"
            onClick={close}
            className="py-1.5 border-b border-slate-100 hover:text-brand-cobalt transition"
          >
            Careers
          </Link>
        </nav>
      </div>

      <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col gap-3">
        <a
          href="tel:+919788882076"
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-ice border border-slate-200 text-slate-800 text-sm font-semibold hover:border-brand-cobalt/40 transition"
        >
          <Phone className="w-4 h-4 text-brand-cobalt" />
          +91 97888 82076
        </a>

        <a
          href="http://support.techative.in:1762"
          target="_blank"
          rel="noopener noreferrer"
          onClick={close}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-300 text-slate-700 hover:border-brand-cobalt hover:text-brand-cobalt transition text-sm font-medium"
        >
          Support Portal
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <Link
          href="/contact"
          onClick={close}
          className="text-center px-4 py-2.5 rounded-full bg-brand-cobalt hover:bg-brand-cobalt-dark text-white transition text-sm font-semibold shadow-sm"
        >
          Book Free Demo
        </Link>
      </div>
    </div>
  );
}
