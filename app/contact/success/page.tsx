"use client";

import "@/app/landing.css";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import Link from "next/link";
import { useRef } from "react";
import Script from "next/script";
import { CheckCircle2 } from "lucide-react";

export default function ContactSuccess() {
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen flex flex-col bg-brand-ice">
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
              localStorage.removeItem("userEmail");
              localStorage.removeItem("userPhone");
            }
          }
        `}
      </Script>
      <Header headerWrapperRef={headerWrapperRef} />

      <main className="flex-1 flex items-center justify-center px-4 pt-24 pb-12">
        <div className="bg-white w-full max-w-md rounded-3xl border border-slate-200 px-8 py-10 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200">
            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Successfully Submitted
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Thank you for reaching out. Our team will contact you shortly.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-brand-cobalt hover:bg-brand-cobalt-dark px-6 py-2.5 text-sm font-semibold text-white btn-hover-lift"
            >
              Back to Contact
            </Link>
            <Link
              href="/"
              className="rounded-full border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-700 hover:border-brand-cobalt hover:text-brand-cobalt transition"
            >
              Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
