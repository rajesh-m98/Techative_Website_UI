"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Compass,
  Layers,
  Sparkles,
  Users,
} from "lucide-react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import TiltGlassCard from "@/components/common/TiltGlassCard";
import { trackEvent } from "@/lib/analytics";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  track: "Team Lead" | "Employee Spotlight";
  focus: string;
  quote: string;
  photo: string;
  initials: string;
};

/**
 * Drop real portrait photos into `public/images/team/` matching the `photo` paths below
 * (e.g. `lead-erp.jpg`, `lead-tech.jpg`, `emp-wms.jpg`) — images load automatically once added.
 */
const TEAM_LEADS: TeamMember[] = [
  {
    id: "lead-sap",
    name: "SAP B1 Functional Practice Lead",
    role: "Team Lead · Enterprise ERP Implementation",
    track: "Team Lead",
    focus: "Multi-branch Retail, Finance & GST Architecture",
    quote:
      "We translate complex store, warehouse, and finance rules into clean SAP Business One blueprints that teams love using daily.",
    photo: "/images/team/lead-sap.jpg",
    initials: "SP",
  },
  {
    id: "lead-eng",
    name: "Engineering & Integration Lead",
    role: "Team Lead · SDK, WMS & Cloud APIs",
    track: "Team Lead",
    focus: "SAP Service Layer, Barcode WMS & Hybrid POS",
    quote:
      "Every integration runs on real production transactions — zero manual reconciliation, high throughput, and clean C# / TypeScript craft.",
    photo: "/images/team/lead-eng.jpg",
    initials: "EN",
  },
  {
    id: "lead-del",
    name: "Client Delivery & Support Lead",
    role: "Team Lead · SLA & Post-Go-Live Success",
    track: "Team Lead",
    focus: "Continuous Optimization across 400+ Live Outlets",
    quote:
      "Our relationship begins at go-live. We mentor engineers to solve live business challenges calmly and proactively.",
    photo: "/images/team/lead-delivery.jpg",
    initials: "DL",
  },
];

const EMPLOYEE_SPOTLIGHTS: TeamMember[] = [
  {
    id: "emp-wms",
    name: "Senior WMS Integration Engineer",
    role: "Warehouse Systems & RF Scanners",
    track: "Employee Spotlight",
    focus: "Bin-level Putaway & Wave Picking",
    quote:
      "Seeing barcode scans update SAP inventory instantly across client warehouses gives immediate meaning to every line of code we ship.",
    photo: "/images/team/emp-wms.jpg",
    initials: "WM",
  },
  {
    id: "emp-pos",
    name: "Retail POS Product Engineer",
    role: "Hybrid POS & Promotions Engine",
    track: "Employee Spotlight",
    focus: "High-Volume Store Billing & Rebates",
    quote:
      "From festive billing peaks to supplier scheme claims, working directly with South India's top retail brands accelerates your growth fast.",
    photo: "/images/team/emp-pos.jpg",
    initials: "PO",
  },
  {
    id: "emp-hana",
    name: "SAP HANA & Analytics Specialist",
    role: "Power BI & Executive Dashboards",
    track: "Employee Spotlight",
    focus: "Live Fill-Rate & Margin Visibility",
    quote:
      "Turning raw ERP tables into split-second leadership dashboards empowers fast operational calls across factories and retail chains.",
    photo: "/images/team/emp-hana.jpg",
    initials: "HA",
  },
  {
    id: "emp-support",
    name: "Functional ERP Consultant",
    role: "Manufacturing & Apparel Suites",
    track: "Employee Spotlight",
    focus: "BOMs, Subcontracting & Matrix SKUs",
    quote:
      "The mentorship culture here lets you own client workshops early while backed by senior architects who have seen every scenario.",
    photo: "/images/team/emp-erp.jpg",
    initials: "FC",
  },
];

function TeamPortrait({ member }: { member: TeamMember }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-sky-400/35 bg-gradient-to-br from-[#0e265c] via-[#071535] to-[#03091a] flex items-center justify-center shrink-0 shadow-[0_10px_25px_-10px_rgba(14,165,233,0.5)]">
      {!imgFailed ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={member.photo}
          alt={member.name}
          width={400}
          height={400}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-center px-1">
          <span className="text-base sm:text-lg font-extrabold tracking-tight bg-gradient-to-br from-white via-sky-200 to-cyan-400 bg-clip-text text-transparent">
            {member.initials}
          </span>
          <span className="text-[8px] font-semibold uppercase tracking-widest text-sky-300/75 mt-0.5">
            Photo Ready
          </span>
        </div>
      )}
    </div>
  );
}

const CULTURE_PILLARS = [
  {
    icon: Layers,
    title: "Production-Scale ERP Craft",
    desc: "Build mission-critical SAP Business One, WMS, and POS systems running live across 400+ retail stores and factories.",
  },
  {
    icon: Compass,
    title: "Ownership From Spec to Go-Live",
    desc: "Work directly with architects and enterprise stakeholders rather than getting siloed into ticket queues.",
  },
  {
    icon: Code2,
    title: "Full-Stack + ERP Mastery",
    desc: "Bridge SAP HANA, Service Layer APIs, .NET/C# B1 SDK add-ons, React/TypeScript portals, and warehouse RF mobility.",
  },
  {
    icon: Award,
    title: "15+ Years of Mentorship",
    desc: "Learn beside seasoned functional and technical leads who invest deeply in precision, growth, and long-term career progression.",
  },
];

const OPEN_TRACKS = [
  {
    title: "SAP Business One Functional Consultant",
    tag: "Functional",
    exp: "Chennai · Full-time",
    summary: "Own business blueprinting, finance/inventory configuration, Retail/Manufacturing workflows, and user UAT.",
  },
  {
    title: "SAP B1 SDK & Integration Developer",
    tag: "Technical",
    exp: "Chennai · Full-time",
    summary: "Build C#/.NET add-ons, SAP Service Layer REST bridges, WMS queue workers, and e-invoicing connectors.",
  },
  {
    title: "WMS & Hybrid POS Engineer",
    tag: "Product Engineering",
    exp: "Chennai · Full-time",
    summary: "Ship low-latency retail billing sync, barcode scanner flows, and automated rebate calculation engines.",
  },
];

export default function HiringPage() {
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData(e.currentTarget);

      const res = await fetch("/api/contactTeam", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed");

      trackEvent("generate_lead", {
        form_location: "careers_page",
        inquiry_type: formData.get("careerType")?.toString() || "Career",
      });

      setShowSuccess(true);
      e.currentTarget.reset();

      setTimeout(() => setShowSuccess(false), 3000);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header headerWrapperRef={headerWrapperRef} />

      <main className="flex-1">
        {/* DARK OBSIDIAN HERO */}
        <section className="relative z-10 bg-[radial-gradient(ellipse_at_top,#0b1738,#040917_75%)] text-white border-b border-sky-400/20 pt-24 pb-10 sm:pt-32 sm:pb-16 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-72 rounded-full bg-sky-500/20 blur-3xl"
          />
          <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Careers at Techative Solutions
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-[1.12]">
              Build ERP Systems That Power{" "}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
                India&apos;s Leading Enterprises
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mt-4 leading-relaxed">
              Join a collaborative 30+ member team in Chennai architecting SAP
              Business One landscapes, real-time WMS pipelines, and omnichannel
              retail operations.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
              <a
                href="#apply"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 via-brand-cobalt to-sky-500 hover:from-blue-500 hover:to-cyan-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 transition"
              >
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#team"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.06] border border-white/15 hover:bg-white/[0.12] backdrop-blur-md text-white text-sm font-semibold transition"
              >
                Meet Our Team
              </a>
            </div>
          </div>
        </section>

        {/* LIGHT CULTURE & GROWTH PILLARS */}
        <section className="relative z-10 py-10 sm:py-16 bg-white border-b border-slate-200/80">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
            <div className="max-w-2xl mb-8 sm:mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cobalt">
                Life at Techative
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Why Engineers &amp; Consultants Grow Here
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Real client impact, hands-on architecture ownership, and steady
                learning across SAP B1, warehouse mobility, and enterprise APIs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CULTURE_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <TiltGlassCard
                    key={item.title}
                    variant="light"
                    className="rounded-2xl p-6"
                  >
                    <div className="w-11 h-11 rounded-xl bg-brand-tint border border-blue-100 text-brand-cobalt flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </TiltGlassCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* DARK OBSIDIAN GLASSMORPHISM — TEAM LEADS & EMPLOYEE SPOTLIGHTS */}
        <section
          id="team"
          className="relative z-10 py-12 sm:py-16 bg-[radial-gradient(ellipse_at_top,#0a1430,#040814_78%)] text-white border-b border-white/10 overflow-hidden"
        >
          <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 space-y-12">
            {/* Team Leads */}
            <div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
                    <Users className="w-3.5 h-3.5" />
                    Team Leads &amp; Mentors
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                    Guidance Backed by 15+ Years of Excellence &amp; Expertise
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                  Dedicated portrait slots ready for our Team Lead &amp; Practice
                  Head spotlights.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {TEAM_LEADS.map((lead) => (
                  <TiltGlassCard
                    key={lead.id}
                    variant="obsidian"
                    className="rounded-2xl p-6"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <TeamPortrait member={lead} />
                      <div className="min-w-0">
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-400/10 border border-cyan-400/25 px-2.5 py-0.5 rounded-full mb-1">
                          {lead.track}
                        </span>
                        <h3 className="text-base font-bold text-white leading-snug">
                          {lead.name}
                        </h3>
                        <p className="text-xs text-sky-200/85 mt-0.5">
                          {lead.role}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-cyan-200/90 mb-2">
                      Focus: {lead.focus}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      “{lead.quote}”
                    </p>
                  </TiltGlassCard>
                ))}
              </div>
            </div>

            {/* Employee Spotlights */}
            <div>
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Inside the Team
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  Employee Spotlights Across ERP, WMS &amp; POS
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {EMPLOYEE_SPOTLIGHTS.map((emp) => (
                  <TiltGlassCard
                    key={emp.id}
                    variant="obsidian"
                    className="rounded-2xl p-5"
                  >
                    <div className="flex items-center gap-3.5 mb-3.5">
                      <TeamPortrait member={emp} />
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-white leading-snug">
                          {emp.name}
                        </h3>
                        <p className="text-[11px] text-cyan-200/85 mt-0.5">
                          {emp.role}
                        </p>
                      </div>
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      {emp.focus}
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      “{emp.quote}”
                    </p>
                  </TiltGlassCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* LIGHT OPEN TRACKS + APPLICATION FORM */}
        <section
          id="apply"
          className="relative z-10 py-10 sm:py-16 bg-gradient-to-b from-white via-[#F6FAFF] to-[#EBF3FF]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Hiring Tracks Column */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-cobalt">
                  <Briefcase className="w-3.5 h-3.5" />
                  Open Career Tracks
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                  Apply to Join{" "}
                  <span className="text-brand-cobalt">Techative</span>
                </h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Whether you specialise in SAP Business One consulting, C#
                  add-on development, WMS APIs, or enterprise support, we want
                  to hear from you.
                </p>
              </div>

              <div className="space-y-3">
                {OPEN_TRACKS.map((role) => (
                  <TiltGlassCard
                    key={role.title}
                    variant="light"
                    className="rounded-2xl p-4"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-cobalt bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                        {role.tag}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">
                        {role.exp}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {role.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {role.summary}
                    </p>
                  </TiltGlassCard>
                ))}
              </div>

              <div className="pt-1 text-xs text-slate-600">
                Prefer exploring our work first?{" "}
                <Link
                  href="/about"
                  className="font-semibold text-brand-cobalt hover:underline"
                >
                  Read Our Story →
                </Link>
              </div>
            </div>

            {/* Application Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-8 border border-blue-200/80 card-elevated">
              <div className="mb-5">
                <h3 className="text-xl font-bold text-slate-900">
                  Submit Your Application
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Share your experience and our HR team will connect with you.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {[
                  { name: "fullName", label: "Full Name" },
                  { name: "email", label: "Email", type: "email" },
                  { name: "contactNumber", label: "Contact Number", type: "tel" },
                  { name: "currentRole", label: "Current Role" },
                  { name: "position", label: "Position Applying For" },
                ].map(({ name, label, type }) => (
                  <div key={name} className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      {label}*
                    </label>
                    <input
                      name={name}
                      type={type ?? "text"}
                      inputMode={type === "tel" ? "numeric" : undefined}
                      required
                      onInput={
                        type === "tel"
                          ? (e) => {
                              e.currentTarget.value = e.currentTarget.value
                                .replace(/[^0-9]/g, "")
                                .slice(0, 10);
                            }
                          : undefined
                      }
                      minLength={type === "tel" ? 10 : undefined}
                      maxLength={type === "tel" ? 10 : undefined}
                      pattern={type === "tel" ? "[0-9]{10}" : undefined}
                      title={
                        type === "tel"
                          ? "Please enter a 10-digit mobile number"
                          : undefined
                      }
                      placeholder={
                        type === "tel" ? "10-digit mobile number" : undefined
                      }
                      className="h-11 bg-brand-ice rounded-xl border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
                    />
                  </div>
                ))}

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Career Type*
                  </label>
                  <select
                    name="careerType"
                    required
                    className="h-11 bg-brand-ice rounded-xl border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
                  >
                    <option value="">Select</option>
                    <option>Technical</option>
                    <option>Non-Technical</option>
                  </select>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Primary Skills
                  </label>
                  <input
                    name="skills"
                    placeholder="e.g. SAP Business One, SQL/HANA, WMS, C#, React"
                    className="h-11 bg-brand-ice rounded-xl border border-slate-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Cover Note
                  </label>
                  <textarea
                    name="coverNote"
                    rows={3}
                    placeholder="Tell us about your ERP / software projects and why you want to join Techative..."
                    className="mt-1.5 w-full bg-brand-ice rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-cobalt focus:bg-white transition"
                  />
                </div>

                <div className="sm:col-span-2 flex justify-end items-center gap-4">
                  {error && <span className="text-red-600 text-xs">{error}</span>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto bg-brand-cobalt hover:bg-brand-cobalt-dark text-white px-7 py-2.5 rounded-full text-sm font-semibold btn-hover-lift disabled:opacity-50"
                  >
                    {loading ? "Submitting..." : "Apply Now ▸"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-xl border border-slate-200">
            <div className="h-14 w-14 mx-auto flex items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-2xl">
              ✓
            </div>
            <h3 className="text-xl font-bold mt-4 text-slate-900">
              Application Submitted
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Our HR team will get in touch with you soon.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="mt-6 bg-brand-cobalt text-white px-6 py-2 rounded-full text-sm font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
