import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found. Explore Techative Solutions SAP Business One, WMS, Power BI, and Nexativ products.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#040b1d] text-white">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-20">
        <div className="max-w-xl w-full rounded-3xl border border-sky-400/20 bg-white/[0.04] backdrop-blur-xl p-8 sm:p-10 text-center shadow-[0_30px_90px_-30px_rgba(14,165,233,0.35)]">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-sky-500/15 text-cyan-300 border border-cyan-400/25">
            404 · Page Not Found
          </span>

          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            This page couldn&apos;t be found
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            The link may have moved or been typed incorrectly. Jump straight to
            one of our main sections below.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="lp-btn lp-btn-primary">
              Back to Homepage
            </Link>
            <Link href="/contact" className="lp-btn lp-btn-ghost">
              Book a Free Demo
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs sm:text-sm font-medium text-sky-200">
            <Link
              href="/services/sap-b1"
              className="py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/10 transition"
            >
              SAP Business One
            </Link>
            <Link
              href="/services/wms-integration"
              className="py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/10 transition"
            >
              WMS Integration
            </Link>
            <Link
              href="/products"
              className="py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/10 transition"
            >
              Nexativ Suite
            </Link>
            <Link
              href="/insights/case-studies"
              className="py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/10 transition"
            >
              Case Studies
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
