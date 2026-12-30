"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  // Bot,
  Boxes,
  Database,
  Headphones,
  Store,
} from "lucide-react";
import Reveal from "@/components/animation/Reveal";

const sapSolutions = [
  {
    badge: "Core ERP",
    title: "SAP Business One",
    description:
      "End-to-end, customized SAP B1 implementation unifying finance, multi-branch retail sales, purchasing, GST compliance, and live inventory.",
    icon: "https://png.pngitem.com/pimgs/s/197-1977851_sap-business-one-logo-png-transparent-png.png",
    href: "/services/sap-b1",
  },
  {
    badge: "In-Memory Analytics",
    title: "SAP Business One HANA",
    description:
      "High-speed in-memory computing on SAP HANA delivering instant executive dashboards, multi-store visibility, and real-time forecasting.",
    icon: "https://tse4.mm.bing.net/th/id/OIP.UOaf9M5r4EA7lJcJFdx5QwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    href: "/services/sap-b1",
  },
];

const capabilities = [
  {
    icon: Boxes,
    title: "WMS Integration",
    desc: "Bidirectional SAP B1 ↔ WMS sync covering GRN, barcode bin putaway, wave picking, FIFO & dispatch.",
    href: "/services/wms-integration",
  },
  // {
  //   icon: Bot,
  //   title: "AI Chatbot for SAP",
  //   desc: "Conversational WhatsApp, Web & Teams copilot for live SAP stock, invoices, orders & approvals.",
  //   href: "/services/chatbot-development",
  // },
  {
    icon: Store,
    title: "Omnichannel Retail POS",
    desc: "Online & hybrid POS billing with dynamic promotions and supplier rebate automation.",
    href: "/industries/retail-erp",
  },
  {
    icon: Headphones,
    title: "Dedicated SAP Support",
    desc: "Continuous optimization, custom B1 add-ons, and responsive SLA-backed functional & technical helpdesk.",
    href: "/services/sap-b1",
  },
];

export default function SolutionsBento() {
  return (
    <section className="relative z-10 py-10 sm:py-14 lg:py-16 bg-dark-band text-white border-b border-sky-400/15 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-10 w-80 h-80 rounded-full bg-sky-500/15 blur-3xl"
      />

      <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* SECTION HEADER */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 sm:mb-9">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1.5">
              <Database className="w-3.5 h-3.5" />
              Our Core Modules
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Intelligent{" "}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
                SAP, WMS &amp; AI
              </span>{" "}
              Solutions
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md">
            Purpose-built around SAP Business One, proven warehouse WMS
            integrations, and enterprise conversational AI chatbots.
          </p>
        </Reveal>

        {/* MOBILE COMPACT 2x2 MODULES (ZERO SCROLL BLOAT) */}
        <div className="md:hidden grid grid-cols-2 gap-2.5">
          {[
            {
              icon: Database,
              title: "SAP Business One",
              sub: "Core ERP & HANA",
              href: "/services/sap-b1",
            },
            {
              icon: Boxes,
              title: "WMS Integration",
              sub: "Barcode & Bin Sync",
              href: "/services/wms-integration",
            },
            /* {
              icon: Bot,
              title: "AI Chatbot for SAP",
              sub: "WhatsApp & Teams",
              href: "/services/chatbot-development",
            }, */
            {
              icon: Store,
              title: "Retail & Hybrid POS",
              sub: "1000+ Live Outlets",
              href: "/industries/retail-erp",
            },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <Link
                key={m.title}
                href={m.href}
                className="rounded-xl border border-sky-400/25 bg-white/[0.07] p-3.5 flex flex-col justify-between gap-2 hover:bg-white/[0.12] transition"
              >
                <div className="w-8 h-8 rounded-lg bg-sky-400/15 border border-sky-300/30 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-sky-300" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white leading-snug">
                    {m.title}
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-0.5">{m.sub}</p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* DESKTOP BENTO LAYOUT (UNCHANGED) */}
        <div className="hidden md:block">
          {/* TOP 2 FEATURED SAP CARDS */}
          <div className="grid grid-cols-2 gap-5 mb-5">
            {sapSolutions.map((item, idx) => (
              <Reveal
                key={idx}
                variant="card-pop"
                delay={idx * 0.1}
                className="h-full"
              >
                <Link
                  href={item.href}
                  className="group relative h-full rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#0B1E4B]/90 via-[#08173B]/95 to-[#0D2B6B]/85 backdrop-blur-xl p-6 shadow-[0_18px_40px_-10px_rgba(2,8,23,0.65)] hover:-translate-y-1 hover:border-sky-300/60 hover:shadow-[0_22px_48px_-10px_rgba(14,165,233,0.35)] transition-all duration-300 flex items-start justify-between gap-4"
                >
                  <div className="relative z-10 flex-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-sky-400/15 text-sky-200 text-[11px] font-bold mb-2.5 border border-sky-400/30 group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-400 transition-colors">
                      {item.badge}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors flex items-center gap-1.5">
                      {item.title}
                      <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl bg-white border border-sky-300/40 shadow-md flex items-center justify-center p-2 group-hover:scale-110 transition-all duration-300">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={36}
                      height={36}
                      className="object-contain"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* BOTTOM 4 CAPABILITY TILES */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal
                  key={idx}
                  variant="card-pop"
                  delay={idx * 0.08}
                  className="h-full"
                >
                  <Link
                    href={cap.href}
                    className="group h-full rounded-2xl border border-blue-400/20 bg-white/[0.06] backdrop-blur-lg p-5 shadow-[0_14px_32px_-8px_rgba(2,8,23,0.55)] hover:-translate-y-1 hover:bg-white/[0.1] hover:border-sky-300/55 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-sky-400/15 border border-sky-300/30 flex items-center justify-center mb-3 group-hover:bg-sky-500 group-hover:border-sky-400 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <Icon className="w-5 h-5 text-sky-300 group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                        {cap.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-snug">
                        {cap.desc}
                      </p>
                    </div>

                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 group-hover:text-white transition-colors">
                      Explore module
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
