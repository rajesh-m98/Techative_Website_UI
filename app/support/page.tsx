"use client";

import { useEffect } from "react";
import Link from "next/link";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import { SUPPORT_PORTAL_URL } from "@/components/landing/LandingData";

export default function SupportPortalHandoffPage() {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      window.location.assign(SUPPORT_PORTAL_URL);
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#040b1d] text-white">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-20">
        <div className="max-w-lg w-full rounded-3xl border border-sky-400/20 bg-white/[0.04] backdrop-blur-xl p-8 text-center shadow-[0_30px_90px_-30px_rgba(14,165,233,0.35)]">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-sky-500/15 text-cyan-300 border border-cyan-400/25">
            Client Support Desk
          </span>

          <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Opening Techative Support Portal
          </h1>

          <p className="mt-3 text-sm text-slate-300 leading-relaxed">
            Redirecting you to our SLA helpdesk portal. If your browser or
            network blocks the portal port, use the buttons or contact options
            below.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={SUPPORT_PORTAL_URL}
              rel="nofollow noopener noreferrer"
              className="lp-btn lp-btn-primary"
            >
              Open Support Portal
            </a>
            <a href="tel:+919788882076" className="lp-btn lp-btn-ghost">
              Call +91 97888 82076
            </a>
          </div>

          <p className="mt-5 text-xs text-slate-400">
            Need assistance immediately?{" "}
            <Link href="/contact" className="text-cyan-300 hover:underline">
              Submit a ticket via Contact Us
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
