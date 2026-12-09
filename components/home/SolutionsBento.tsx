"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Code,
  Database,
  Settings,
  Smartphone,
} from "lucide-react";
import Reveal from "@/components/animation/Reveal";

const sapSolutions = [
  {
    badge: "Core ERP",
    title: "SAP Business One",
    description:
      "End-to-end, customized SAP B1 implementation that streamlines finance, sales, inventory, and purchasing for growing enterprises.",
    icon: "https://png.pngitem.com/pimgs/s/197-1977851_sap-business-one-logo-png-transparent-png.png",
    href: "/services/sap-b1",
  },
  {
    badge: "In-Memory Analytics",
    title: "SAP Business One HANA",
    description:
      "Real-time in-memory computing power on SAP HANA for instant dashboards, multi-store visibility, and rapid forecasting.",
    icon: "https://tse4.mm.bing.net/th/id/OIP.UOaf9M5r4EA7lJcJFdx5QwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    href: "/services/sap-b1",
  },
];

const capabilities = [
  {
    icon: Database,
    title: "ERP Consultation",
    desc: "Process mapping & SAP B1 roadmaps tailored to your workflows.",
    href: "/services/sap-b1",
  },
  {
    icon: Smartphone,
    title: "Mobile & Web Apps",
    desc: "Salesperson, POS & warehouse apps synced live with ERP.",
    href: "/services/mobile-app",
  },
  {
    icon: Code,
    title: "AI & Custom Products",
    desc: "Intelligent automation, chatbots & bespoke add-on modules.",
    href: "/services/ai-development",
  },
  {
    icon: Settings,
    title: "Support & Cloud",
    desc: "Continuous optimization, SLA support & AWS/Azure hosting.",
    href: "/services/cloud-platforms",
  },
];

export default function SolutionsBento() {
  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-white">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* SECTION HEADER */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 sm:mb-9">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1.5">
              Our Expertise
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
              Building Smarter{" "}
              <span className="text-brand-cobalt">ERP &amp; Software</span>{" "}
              Solutions
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            From SAP Business One rollouts to custom mobile apps and cloud
            engineering, built for measurable business impact.
          </p>
        </Reveal>

        {/* TOP 2 FEATURED SAP CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
          {sapSolutions.map((item, idx) => (
            <Reveal key={idx} variant="card-pop" delay={idx * 0.1} className="h-full">
              <Link
                href={item.href}
                className="group relative h-full rounded-2xl border border-blue-200/90 bg-gradient-to-br from-blue-50/90 via-white to-sky-100/75 p-5 sm:p-6 card-elevated card-elevated-hover card-hover-glow hover:border-brand-cobalt/60 flex items-start justify-between gap-4"
              >
                <div className="relative z-10 flex-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-brand-tint text-brand-cobalt text-[11px] font-bold mb-2.5 border border-blue-100 group-hover:bg-brand-cobalt group-hover:text-white group-hover:border-brand-cobalt transition-colors">
                    {item.badge}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-brand-cobalt transition-colors flex items-center gap-1.5">
                    {item.title}
                    <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl bg-white border border-blue-200 shadow-sm flex items-center justify-center p-2 group-hover:scale-110 group-hover:shadow-md group-hover:border-brand-cyan transition-all duration-300">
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

        {/* BOTTOM 4 CAPABILITY TILES (2x2 on mobile, 4-col on desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <Reveal key={idx} variant="card-pop" delay={idx * 0.08} className="h-full">
                <Link
                  href={cap.href}
                  className="group h-full rounded-2xl border border-blue-200/80 bg-white p-4 sm:p-5 card-elevated card-elevated-hover card-accent-bottom hover:bg-gradient-to-br hover:from-white hover:to-blue-50/90 hover:border-brand-cobalt/50 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-brand-tint border border-blue-100 flex items-center justify-center mb-3 group-hover:bg-brand-cobalt group-hover:border-brand-cobalt group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <Icon className="w-5 h-5 text-brand-cobalt group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-brand-cobalt transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-snug">
                      {cap.desc}
                    </p>
                  </div>

                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-cobalt">
                    Learn more
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
