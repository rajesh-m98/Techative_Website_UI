// Contact.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import PageTitleContent from "@/components/common/page-title-content";

import {
  Database,
  Smartphone,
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

const font = localFont({
  src: "../fonts/PlusJakartaSans-Regular.ttf",
  display: "swap",
});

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

  const [showSuccess, setShowSuccess] = useState(false);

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

  /* ---------- FORM SUBMIT ---------- */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 👉 API call can be added here

    setShowSuccess(true);

    // Auto-close popup
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className={`${font.className} min-h-screen bg-white`}>
      {/* ================= HEADER ================= */}
      <header
        ref={headerRef}
        className="fixed top-0 z-50 bg-gradient-to-r from-[#0f172a] to-[#1e293b] w-screen"
      >
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between text-white">
          <Link href="/">
            <Image
              src="/images/TechativeLogo.png"
              alt="Techative"
              width={140}
              height={40}
              priority
            />
          </Link>

          <div className="hidden md:flex items-center gap-8 bg-white/10 backdrop-blur-md px-8 py-3 rounded-full text-sm">
            <Link href="/">Home</Link>
            <Link href="/about">About Techative</Link>
            <button onClick={() => toggle("industries")}>Industries ▾</button>
            <Link href="/insights/blog">Blogs</Link>
            <Link href="/insights/case-studies">CaseStudy</Link>
            <Link href="/careers">Careers</Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:+919788882076"
              className="hidden md:flex w-10 h-10 border border-white/20 rounded-full items-center justify-center"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href="mailto:info@techative.in"
              className="hidden md:flex w-10 h-10 border border-white/20 rounded-full items-center justify-center"
            >
              <Mail className="w-4 h-4" />
            </a>

            <Link
              href="/contact"
              className="hidden md:inline-block px-5 py-2 rounded-full bg-blue-600"
            >
              Contact us
            </Link>

            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <button>
                    <Menu className="w-6 h-6 text-white" />
                  </button>
                </SheetTrigger>
                <SheetContent side="left" className="bg-[#0f172a] text-white">
                  <MobileMenu />
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>
      </header>

      {/* ================= MAIN ================= */}
      <main>
        <PageTitleContent title="Contact Us" />

        <section className="py-20 bg-white">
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
                  "Name",
                  "Email",
                  "Organization",
                  "Industry",
                  "Contact Number",
                ].map((label) => (
                  <div key={label} className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-[#0B1140]">
                      {label}*
                    </label>
                    <input
                      required
                      className="h-14 bg-[#F5F6F4] rounded-xl border px-6 text-sm"
                    />
                  </div>
                ))}

                <div className="flex flex-col gap-2">
                  <label>Inquiry Type*</label>
                  <select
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
                    rows={6}
                    placeholder="Write your message..."
                    className="w-full bg-[#F5F6F4] rounded-xl border px-6 py-4"
                  />
                </div>

                <div className="sm:col-span-2 flex justify-end">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-8 py-3 rounded-full"
                  >
                    Submit ▸
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ================= SUCCESS POPUP ================= */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl p-8 max-w-md text-center shadow-xl animate-scaleIn">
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
