"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Database,
  FileText,
  Phone,
  Mail,
  Newspaper,
  Smartphone,
  Settings,
  Search,
  BarChart3,
  Bell,
  Boxes,
  Factory,
  Users,
  ClipboardCheck,
  Scissors,
  Shirt,
  ShoppingCart,
  Puzzle,
  ClipboardList,
  DoorOpen,
  BarChart4,
  Package,
  LayoutDashboard,
  Store,
  Wrench,
  Warehouse,
  MessageSquare,
  Menu,
  ChevronDown,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";

import { assets } from "@/app/assets";
import TablePaginations from "@/components/common/TablePagination";
import { FaqItem } from "@/services/models/faq.models";
import { getAllFaq } from "@/services/faq.service";
import { getAllCasestudy } from "@/services/casestudy.service";
import { CaseStudyItem } from "@/services/models/casestudy.models";
import localFont from "next/font/local";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import ScrollColorText from "@/components/animation/ScrollColorText";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const font = localFont({
  src: "../../fonts/PlusJakartaSans-Regular.ttf",
  display: "swap",
});

type CaseStudy = {
  _id: string;
  title: string;
  client?: string;
  slug: { current: string } | string;
  excerpt?: string;
  publishedAt?: string;
  mainImage?: { asset?: { _id?: string; url?: string } };
  industry?: { title?: string }[];
  metrics?: { label: string; value: string }[];
  challenge?: string;
  solution?: string;
};
const isExternalUrl = (url?: string) =>
  typeof url === "string" && /^https?:\/\//.test(url);

type LogoGroup = {
  title: string;
  logos: string[];
};

const logoGroups: LogoGroup[] = [
  {
    title: "Apparel Manufacturing",
    logos: [
      assets?.images?.naiduhall, // Naidu Hall Apparels
      assets?.images?.angel, // Angelform
    ],
  },
];

function ClientLogosGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    // HEADER ANIMATION
    gsap.fromTo(
      sectionRef.current.querySelector(".logos-header"),
      {
        y: 40,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );

    // LOGOS ANIMATION
    gsap.fromTo(
      logosRef.current,
      {
        opacity: 0,
        scale: 0.9,
        y: 20,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section ref={sectionRef} className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex justify-center mb-16 logos-header">
          <div className="rounded-full border border-blue-300 px-8 py-3">
            <span className="text-blue-700 font-semibold text-base md:text-lg">
              Trusted by Retail and Manufacturing{" "}
              <span className="line-through">Business</span> Leaders
            </span>
          </div>
        </div>

        <div className="space-y-20">
          {logoGroups.map((group, index) => (
            <div key={index}>
              {/* Category Title */}
              <h3 className="text-center text-lg font-semibold text-slate-700 mb-12">
                {group.title}
              </h3>

              {/* Logos Grid */}
              <div
                className="
                  grid
                  grid-cols-[repeat(auto-fit,minmax(180px,1fr))]
                  gap-x-16
                  gap-y-14
                  max-w-6xl
                  mx-auto
                  place-items-center
                "
              >
                {group.logos.map((logo, idx) => {
                  const isExternal = /^https?:\/\//.test(logo);

                  return (
                    <div
                      key={idx}
                      ref={(el) => {
                        if (el) logosRef.current.push(el);
                      }}
                      className="
                        w-[180px]
                        h-[90px]
                        flex
                        items-center
                        justify-center
                        bg-white
                        rounded-lg
                        border
                        border-slate-200
                        shadow-sm
                        hover:shadow-md
                        transition
                      "
                    >
                      <Image
                        src={logo}
                        alt={`${group.title}-logo-${idx}`}
                        width={180}
                        height={90}
                        className="object-contain max-h-[60px]"
                        unoptimized={isExternal}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const router = useRouter();

  return (
    <div id="talktoexpert" className="min-h-screen bg-blue-500 font-geist">
      <main>
        <section id="call" className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-8">
              <ScrollColorText
                text="Get answers to your questions"
                className="text-3xl lg:text-5xl font-bold mb-2"
                fromColor="#00000055"
                toColor="#2563eb"
              />
              <p className="text-slate-600 mt-4 max-w-2xl">
                Our clients turn to us to help them reimagine ways of working
                with technology.
              </p>
            </div>

            {/* Form card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <form className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Name*
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Name*"
                    className="h-14 bg-[#F5F6F4] placeholder:text-slate-500 rounded-xl border border-slate-300 px-6 text-sm focus:outline-none focus:ring-0"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Email*
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Email*"
                    className="h-14 bg-[#F5F6F4] placeholder:text-slate-500 rounded-xl border border-slate-300 px-6 text-sm focus:outline-none focus:ring-0"
                  />
                </div>

                {/* Organization */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Organization*
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Organization*"
                    className="h-14 bg-[#F5F6F4] placeholder:text-slate-500 rounded-xl border border-slate-300 px-6 text-sm focus:outline-none focus:ring-0"
                  />
                </div>

                {/* Contact Number */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Contact Number*
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 234 567 890"
                    className="h-14 bg-[#F5F6F4] placeholder:text-slate-500 rounded-xl border border-slate-300 px-6 text-sm focus:outline-none focus:ring-0"
                  />
                </div>

                {/* Region (select) */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Region*
                  </label>
                  <div className="relative">
                    <select
                      required
                      className="appearance-none h-14 w-full bg-[#F5F6F4] rounded-xl border border-slate-300 px-6 pr-12 text-sm focus:outline-none"
                    >
                      <option>Americas</option>
                      <option>EMEA</option>
                      <option>APAC</option>
                    </select>
                    <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#0B1140]">
                      ▾
                    </span>
                  </div>
                </div>

                {/* Inquiry Type (select) */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Inquiry Type*
                  </label>
                  <div className="relative">
                    <select
                      required
                      className="appearance-none h-14 w-full bg-[#F5F6F4] rounded-xl border border-slate-300 px-6 pr-12 text-sm focus:outline-none"
                    >
                      <option>General</option>
                      <option>Sales</option>
                      <option>Partnership</option>
                    </select>
                    <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#0B1140]">
                      ▾
                    </span>
                  </div>
                </div>

                {/* Message spanning two columns */}
                <div className="sm:col-span-2 flex flex-col gap-2">
                  <label className="text-sm font-medium text-[#0B1140]">
                    Message
                  </label>
                  <textarea
                    rows={8}
                    placeholder="Write your message..."
                    className="min-h-[160px] bg-[#F5F6F4] placeholder:text-slate-500 rounded-xl border border-slate-300 px-6 py-4 text-sm focus:outline-none resize-y"
                  />
                </div>

                {/* Checkbox + submit */}
                <div className="sm:col-span-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-1">
                  <label className="flex items-start gap-3 text-sm text-slate-600 md:max-w-3/4">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 rounded border-slate-300"
                    />
                    <span>
                      I would like Cognizant to contact me based on the
                      information provided above. I agree to the processing of
                      my personal data as described in the{" "}
                      <a href="#" className="underline text-[#0B6ED1]">
                        Privacy Notice
                      </a>
                      .
                    </span>
                  </label>

                  <div className="flex-shrink-0">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-3 bg-blue-200 hover:bg-blue-500 text-white font-medium rounded-full px-6 py-3 text-sm shadow"
                    >
                      <span>Submit</span>
                      <span className="text-white/90">▸</span>
                    </button>
                  </div>
                </div>

                {/* reCAPTCHA note */}
                <p className="sm:col-span-2 text-xs text-slate-500 mt-4">
                  This site is protected by reCAPTCHA and the Google{" "}
                  <a href="#" className="underline text-[#0B6ED1]">
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a href="#" className="underline text-[#0B6ED1]">
                    Terms of Service
                  </a>{" "}
                  apply.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

const MOCK_CASES: CaseStudy[] = [
  {
    _id: "c1",
    title: "Omnichannel retail transformation for Stellar Apparel",
    client: "Stellar Apparel",
    slug: { current: "stellar-apparel-omnichannel" },
    excerpt:
      "Rebuilt POS, inventory and analytics to reduce stockouts and increase same-store sales.",
    publishedAt: "2025-08-02",
    mainImage: {
      asset: {
        url: "https://images.unsplash.com/photo-1542831371-d531d36971e6?w=1400&q=80",
      },
    },
    industry: [{ title: "Retail" }],
    metrics: [
      { label: "Inventory accuracy", value: "+27%" },
      { label: "Stockouts", value: "-42%" },
      { label: "Checkout time", value: "-35%" },
    ],
    challenge:
      "Stellar Apparel had fragmented inventory across channels, causing frequent stockouts and lost sales.",
    solution:
      "Implemented SAP B1-based central inventory, modern POS, and nightly ETL to analytics.",
  },
  {
    _id: "c2",
    title: "Retail POS & inventory modernization for QuickMart",
    client: "QuickMart",
    slug: { current: "quickmart-pos-inventory" },
    excerpt:
      "Centralized POS and inventory for a fast-growing convenience-store chain.",
    publishedAt: "2025-06-10",
    mainImage: {
      asset: {
        url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1400&q=80",
      },
    },
    industry: [{ title: "Retail" }],
    metrics: [
      { label: "Shrinkage", value: "-18%" },
      { label: "Checkout speed", value: "+22%" },
    ],
    challenge:
      "Manual reconciliations and varying POS integrations across stores.",
    solution:
      "Unified POS platform, integrated with SAP B1 stock ledger and nightly syncs.",
  },
];

function ApparelERPTabs() {
  const sections = ["Pain Points We Solve", "Modules Included", "Capabilities"];

  const data: Record<
    string,
    { icon: any; title: string; description: string }[]
  > = {
    "Pain Points We Solve": [
      {
        icon: Shirt,
        title: "Lack of synchronization between design, production & retail",
        description:
          "Bridges gaps between design, production, and retail operations.",
      },
      {
        icon: Scissors,
        title: "Manual job work tracking and subcontract delays",
        description:
          "End-to-end visibility into stitching, dyeing, and finishing units.",
      },
      {
        icon: Search,
        title: "Difficulty tracing defects and returns",
        description:
          "Track defects, alterations, and returns with complete transparency.",
      },
      {
        icon: BarChart3,
        title: "Unclear costing due to fabric wastage and rework",
        description:
          "Reduce fabric wastage and rework with precise cost tracking.",
      },
      {
        icon: Users,
        title: "Manual payroll, approvals, and gate management",
        description: "Automate workforce, approval, and gate entry processes.",
      },
    ],

    "Modules Included": [
      {
        icon: BarChart3,
        title: "Sales Operations",
        description:
          "Visibility into distributor sales data and retail sell-through performance.",
      },
      {
        icon: ShoppingCart,
        title: "Purchase Operations",
        description:
          "Centralized procurement of fabrics, trims, and accessories.",
      },
      {
        icon: Boxes,
        title: "Inventory Management",
        description: "Automated stock monitoring and reorder alerts.",
      },
      {
        icon: Puzzle,
        title: "Material Requirement Planning (MRP)",
        description:
          "Accurate material calculation with automatic PO generation.",
      },
      {
        icon: Factory,
        title: "Production Planning",
        description: "Efficient allocation of machines and manpower.",
      },
      {
        icon: Scissors,
        title: "Job Work & Subcontracting",
        description: "Visibility into outsourced operations.",
      },
      {
        icon: ClipboardList,
        title: "Production Traceability",
        description: "Track garments from fabric roll to finished piece.",
      },
      {
        icon: ClipboardCheck,
        title: "Quality Control",
        description: "Automated inspections and rejection tracking.",
      },
      {
        icon: DoorOpen,
        title: "Gate Entry Management",
        description: "Real-time inward and outward goods tracking.",
      },
      {
        icon: Users,
        title: "HR & Payroll",
        description: "Attendance-linked payroll processing.",
      },
      {
        icon: BarChart4,
        title: "MIS & Reports",
        description: "Insights into cost, profitability, and timelines.",
      },
    ],

    Capabilities: [
      {
        icon: BarChart3,
        title: "Production Delay Forecasting",
        description: "Predict delays before they impact delivery.",
      },
      {
        icon: Package,
        title: "Material Shortage Prediction",
        description: "Anticipate shortages early.",
      },
      {
        icon: Settings,
        title: "Production Management System",
        description: "Increase productivity through structured management.",
      },
      {
        icon: Search,
        title: "Cost per Garment Tracking",
        description: "Identify profit leaks with detailed costing.",
      },
      {
        icon: Bell,
        title: "Automated WhatsApp Updates",
        description: "Send real-time updates to management.",
      },
      {
        icon: LayoutDashboard,
        title: "Visual Performance Dashboards",
        description: "Interactive dashboards by SKU and factory.",
      },
    ],
  };

  return (
    <section className="w-full bg-white">
      {sections.map((section) => (
        <div key={section} className="py-20">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
            {section}
          </h2>

          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {data[section].map((item, idx) => (
              <div
                key={idx}
                className="
                  group relative overflow-hidden
                  rounded-2xl border border-slate-200
                  bg-white shadow-sm
                  p-8 text-center
                  transition-all duration-300
                  hover:shadow-xl
                "
              >
                {/* 🔵 BLUE HOVER BG (CENTER → TOP & BOTTOM) */}
                <span
                  className="
                    absolute inset-0
                    bg-blue-600
                    scale-y-0
                    origin-center
                    transition-transform duration-500 ease-out
                    group-hover:scale-y-100
                    z-0
                  "
                />

                {/* CONTENT */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* ICON */}
                  <div className="flex justify-center mb-6">
                    <div
                      className="
                        w-14 h-14 rounded-xl
                        bg-blue-100 text-blue-600
                        flex items-center justify-center
                        transition-all duration-500
                        group-hover:bg-white/20
                        group-hover:scale-110
                        group-hover:rotate-6
                      "
                    >
                      <item.icon className="w-6 h-6 group-hover:text-white transition-colors" />
                    </div>
                  </div>

                  {/* TITLE */}
                  <h4 className="text-lg font-semibold mb-3 text-slate-900 transition-colors group-hover:text-white">
                    {item.title}
                  </h4>

                  {/* DESCRIPTION */}
                  <p className="text-sm text-slate-600 leading-relaxed transition-colors group-hover:text-blue-100">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
async function sanityQueryFetch<T = any>(query: string): Promise<T> {
  const projectId =
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;
  const dataset =
    process.env.NEXT_PUBLIC_SANITY_DATASET ??
    process.env.SANITY_DATASET ??
    "production";
  const apiVersion =
    process.env.NEXT_PUBLIC_SANITY_API_VERSION ??
    process.env.SANITY_API_VERSION ??
    "2024-11-01";

  if (!projectId) {
    throw new Error("SANITY_NOT_CONFIGURED");
  }

  const url = `https://${projectId}.api.sanity.io/v1/data/query/${dataset}?query=${encodeURIComponent(
    query
  )}&v=${apiVersion}`;

  const headers: Record<string, string> = {};
  const token =
    process.env.NEXT_PUBLIC_SANITY_READ_TOKEN || process.env.SANITY_READ_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, { headers, cache: "no-store" });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Sanity fetch failed: ${res.status} ${text}`);
  }
  const json = await res.json();
  return json.result;
}

export default function RetailIndustryPageClient(): JSX.Element {
  const router = useRouter();
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [openMenu, setOpenMenu] = useState<
    "about" | "services" | "industries" | "insights" | null
  >(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const [activeForm, setActiveForm] = useState("project");

  useEffect(() => {
    const query = `*[_type == "caseStudy" && defined(publishedAt) && "Retail" in industries[]->title] | order(publishedAt desc){
      _id,
      title,
      "slug": slug,
      client,
      excerpt,
      publishedAt,
      mainImage{asset->{_id, url}},
      industries[]->{title},
      metrics
    }`;

    (async () => {
      try {
        const result = await sanityQueryFetch<CaseStudy[]>(query);
        if (Array.isArray(result) && result.length > 0) {
          setCases(result);
        } else {
          setCases(
            MOCK_CASES.filter((c) => c.industry?.[0]?.title === "Retail")
          );
        }
      } catch (err) {
        console.error("Sanity fetch error (falling back to mock):", err);
        setCases(MOCK_CASES.filter((c) => c.industry?.[0]?.title === "Retail"));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    const threshold = 20;
    const onScroll = () => setIsScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = (menu: "about" | "services" | "industries" | "insights") =>
    setOpenMenu((prev) => (prev === menu ? null : menu));

  const heroStats = useMemo(() => {
    const all = cases.flatMap((c) => c.metrics ?? []);
    const unique = new Map<string, string>();
    all.forEach((m) => unique.set(m.label, m.value));
    return Array.from(unique)
      .slice(0, 3)
      .map(([label, value]) => ({ label, value }));
  }, [cases]);

  const capabilities = [
    {
      icon: <Factory className="text-blue-600 w-6 h-6" />,
      title: "Production Planning & Subcontracting",
      desc: "Track materials, vendors, and dispatch in real time.",
    },
    {
      icon: <Boxes className="text-blue-600 w-6 h-6" />,
      title: "Material Requirement & Inventory",
      desc: "Plan purchases precisely and avoid overstock.",
    },
    {
      icon: <ClipboardCheck className="text-blue-600 w-6 h-6" />,
      title: "Quality Control & Traceability",
      desc: "Validate every output and identify bottlenecks quickly.",
    },
    {
      icon: <MessageSquare className="text-blue-600 w-6 h-6" />,
      title: "Instant Updates",
      desc: "WhatsApp/SMS integration for supervisors and leadership.",
    },
    {
      icon: <BarChart3 className="text-blue-600 w-6 h-6" />,
      title: "MIS & Financial Reports",
      desc: "Keep profitability aligned with production data.",
    },
    {
      icon: <Warehouse className="text-blue-600 w-6 h-6" />,
      title: "Warehouse Management System",
      desc: "Real-time stock visibility and faster dispatch.",
    },
    {
      icon: <Settings className="text-blue-600 w-6 h-6" />,
      title: "Production Management System",
      desc: "Allocate, track, and optimize resources effortlessly.",
    },
    {
      icon: <Wrench className="text-blue-600 w-6 h-6" />,
      title: "Plant Maintenance",
      desc: "Schedule maintenance, reduce downtime, and extend machine life.",
    },
    {
      icon: <Store className="text-blue-600 w-6 h-6" />,
      title: "Dealer Management System",
      desc: "Manage pricing, orders, and performance across channels.",
    },
  ];

  function FAQSection() {
    const [faqs, setFaqs] = useState<FaqItem[]>([]);
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const [page, setPage] = useState(1);
    const [row, setRow] = useState(5);
    const [totalPage, setTotalPage] = useState(0);
    const [totalCount, setTotalCount] = useState(0);

    /* ---------------- Fetch FAQs ---------------- */
    useEffect(() => {
      loadFaqs();
    }, [page, row]);

    const loadFaqs = async () => {
      try {
        const res = await getAllFaq({
          page: page.toString(),
          size: row.toString(),
        });

        if (res?.data?.status) {
          setFaqs(res.data.data.items ?? []);
          setTotalPage(res.data.data.pages);
          setTotalCount(res.data.data.total);
        } else {
          setFaqs([]);
        }
      } catch (error) {
        console.error("Failed to load FAQs", error);
        setFaqs([]);
      }
    };

    /* ---------------- Pagination range ---------------- */
    let startPage = 1;
    let endPage = totalPage;

    if (totalPage > 5) {
      if (page <= 3) {
        startPage = 1;
        endPage = 5;
      } else if (page + 2 >= totalPage) {
        startPage = totalPage - 4;
        endPage = totalPage;
      } else {
        startPage = page - 2;
        endPage = page + 2;
      }
    }

    return (
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <ScrollColorText
            text="Frequently Asked Questions"
            className="text-3xl lg:text-4xl font-bold mb-12"
            fromColor="#00000055"
            toColor="#2563eb"
          />

          {/* FAQ LIST */}
          <div className="space-y-4">
            {faqs.length === 0 ? (
              <p className="text-center text-slate-500">No FAQs available.</p>
            ) : (
              faqs.map((faq, index) => (
                <div
                  key={faq.id ?? index}
                  className="border border-slate-200 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className="w-full flex justify-between items-center p-5 text-left font-semibold text-slate-900 hover:bg-slate-50"
                    aria-expanded={openIndex === index}
                  >
                    <span>{faq.question}</span>
                    <span className="text-xl">
                      {openIndex === index ? "−" : "+"}
                    </span>
                  </button>

                  {openIndex === index && (
                    <div className="p-5 pt-0 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* PAGINATION */}
          {totalPage > 1 && (
            <div className="mt-10">
              <TablePaginations
                startPage={startPage}
                endPage={endPage}
                page={page}
                row={row}
                setPage={setPage}
                setRow={setRow}
                totalPage={totalPage}
                totalCount={totalCount}
              />
            </div>
          )}
        </div>
      </section>
    );
  }

  function CaseStudiesSection() {
    const [items, setItems] = useState<CaseStudyItem[]>([]);
    const [loading, setLoading] = useState(true);

    const [page, setPage] = useState(1);
    const [row, setRow] = useState(6);
    const [totalPage, setTotalPage] = useState(0);
    const [totalCount, setTotalCount] = useState(0);
    useEffect(() => {
      loadCaseStudies();
    }, [page, row]);

    const loadCaseStudies = async () => {
      try {
        setLoading(true);
        const res = await getAllCasestudy({
          page: String(page),
          size: String(row),
        });

        if (res?.data?.status) {
          setItems(res.data.data.items ?? []);
          setTotalPage(res.data.data.pages);
          setTotalCount(res.data.data.total);
        } else {
          setItems([]);
        }
      } catch (error) {
        console.error("Failed to load case studies", error);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    let startPage = 1;
    let endPage = totalPage;

    if (totalPage > 5) {
      if (page <= 3) endPage = 5;
      else if (page >= totalPage - 2) startPage = totalPage - 4;
      else {
        startPage = page - 2;
        endPage = page + 2;
      }
    }

    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <ScrollColorText
              text=" Where intelligence meets real-world impact"
              className="text-3xl lg:text-5xl font-bold mb-2"
              fromColor="#00000055"
              toColor="#2563eb"
            />
            <p className="text-sm text-blue-600 font-medium">Case studies</p>
          </div>

          {loading ? (
            <p className="text-center text-slate-500">Loading...</p>
          ) : items.length === 0 ? (
            <p className="text-center text-slate-500">No case studies found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {items.map((c) => (
                <Card
                  key={c.id}
                  className="overflow-hidden hover:shadow-xl transition"
                >
                  <div className="relative h-56 w-full">
                    <Image
                      src={String(c.images)}
                      alt={c.heading}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <CardContent className="p-6">
                    <div className="text-sm text-blue-600 font-semibold mb-2">
                      {c.created_at
                        ? format(new Date(c.created_at), "MMM d, yyyy")
                        : ""}
                    </div>

                    <h3 className="text-xl font-semibold mb-2">{c.heading}</h3>

                    <p className="text-sm text-slate-600 line-clamp-3 mb-4">
                      {c.subheading}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="mt-10">
            <TablePaginations
              startPage={startPage}
              endPage={endPage}
              page={page}
              row={row}
              setPage={setPage}
              setRow={setRow}
              totalPage={totalPage}
              totalCount={totalCount}
            />
          </div>
        </div>
      </section>
    );
  }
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
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        headerWrapperRef.current &&
        !headerWrapperRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null); // 🔥 CLOSE DROPDOWN
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`${font.className} min-h-screen bg-white`}>
      <Head>
        <title>Manufacturing ERP — Techative Solutions</title>
        <meta
          name="description"
          content="Techative RManufacturing ERP  Suite (SAP Business One) — speed, accuracy and omnichannel control for retailers."
        />
      </Head>

      <header
        ref={headerWrapperRef}
        className="sticky top-0 z-50 bg-gradient-to-r from-[#0f172a] to-[#1e293b]"
      >
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between text-white">
          {/* LOGO */}
          <Link href="/">
            <Image
              src="/images/TechativeLogo.png"
              alt="Techative"
              width={140}
              height={40}
              priority
            />
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8 bg-white/10 backdrop-blur-md px-8 py-3 rounded-full text-sm">
            <Link href="/" className="hover:text-blue-400 transition">
              Home
            </Link>

            <Link href="/about" className="hover:text-blue-400 transition">
              About Techative
            </Link>

            <button
              onClick={() => toggle("industries")}
              className="hover:text-blue-400 transition flex items-center gap-1"
            >
              Industries <span className="text-xs">▾</span>
            </button>

            <Link
              href="/insights/blog"
              className="hover:text-blue-400 transition"
            >
              Blogs
            </Link>

            <Link
              href="/insights/case-studies"
              className="hover:text-blue-400 transition"
            >
              CaseStudy
            </Link>

            <Link href="/careers" className="hover:text-blue-400 transition">
              Careers
            </Link>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center gap-3">
            {/* Desktop */}
            <a
              href="tel:+919788882076"
              className="hidden md:flex w-10 h-10 border border-white/20 rounded-full items-center justify-center hover:bg-white/10 transition"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href="mailto:info@techative.in"
              className="hidden md:flex w-10 h-10 border border-white/20 rounded-full items-center justify-center hover:bg-white/10 transition"
            >
              <Mail className="w-4 h-4" />
            </a>

            <Link
              href="/contact"
              className="hidden md:inline-block px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 transition text-sm"
            >
              Contact us
            </Link>

            {/* MOBILE SLIDER */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <button className="p-2 rounded-md hover:bg-blue-500/10 transition">
                    <Menu className="w-6 h-6 text-white" />
                  </button>
                </SheetTrigger>

                <SheetContent
                  side="left"
                  className="bg-[#0f172a] text-white w-[280px]"
                >
                  <MobileMenu />
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>

        {/* DESKTOP DROPDOWNS */}
        {openMenu && (
          <div
            className="absolute left-0 top-full w-full bg-white border-t shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-7xl mx-auto px-6 py-8">
              {openMenu === "industries" && (
                <div className="grid md:grid-cols-3 gap-6">
                  <MenuCard
                    href="/industries/retail-erp"
                    icon={FileText}
                    title="Retail ERP"
                    desc="POS & omnichannel systems"
                  />
                  <MenuCard
                    href="/industries/manufacturing-erp"
                    icon={Database}
                    title="Manufacturing ERP"
                    desc="Production & planning"
                  />
                  <MenuCard
                    href="/industries/apparel-erp"
                    icon={Smartphone}
                    title="Apparel ERP"
                    desc="PLM & garment lifecycle"
                  />
                </div>
              )}

              {openMenu === "insights" && (
                <div className="grid md:grid-cols-2 gap-6">
                  <MenuCard
                    href="/insights/blog"
                    icon={Newspaper}
                    title="Blogs"
                    desc="ERP trends & insights"
                  />
                  <MenuCard
                    href="/insights/case-studies"
                    icon={FileText}
                    title="Case Studies"
                    desc="Real-world ERP impact"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="min-h-screen bg-white">
        {/* Hero - Retail ERP */}
        <section
          className="relative pt-20 pb-12 text-white overflow-hidden"
          style={{
            backgroundImage:
              "url('https://ex-coders.com/html/brevon/assets/img/home-1/hero/hero-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* CONTENT */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <div>
                <h1 className="text-xl lg:text-2xl font-bold leading-snug">
                  Apparel Manufacturing ERP — SAP Business One for Retailers
                </h1>

                <p className="mt-4 text-lg text-blue-100 max-w-2xl">
                  Modernize POS, inventory and omnichannel operations with SAP
                  Business One and Techative&apos;s retail accelerators.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-4">
                  <Link href="#talktoexpert">
                    <button className="px-6 py-3 rounded-md bg-white text-blue-700 font-semibold hover:bg-blue-50 transition">
                      Talk to an expert
                    </button>
                  </Link>

                  <Link
                    href="/insights/case-studies"
                    className="inline-flex items-center gap-2 text-white underline underline-offset-4 hover:text-blue-200 transition"
                  >
                    See retail case studies <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* STATS */}
                <div className="mt-8 grid grid-cols-3 gap-4">
                  {(heroStats?.length
                    ? heroStats
                    : [
                        { value: "+20%", label: "Inventory accuracy" },
                        { value: "-40%", label: "Stockouts" },
                        { value: "+25%", label: "Checkout speed" },
                      ]
                  ).map((s, i) => (
                    <div
                      key={i}
                      className="bg-white/10 backdrop-blur p-4 rounded-lg"
                    >
                      <div className="text-2xl font-bold">{s.value}</div>
                      <div className="text-sm opacity-90">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className="relative h-64 md:h-80 w-full rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="https://img.freepik.com/premium-photo/factory-worker-man-working-production-line_255667-36461.jpg"
                  alt="Apparel ERP"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </section>

        <ClientLogosGrid />

        <ApparelERPTabs />

        <CaseStudiesSection />
        <FAQSection />

        <Contact />

        <footer className="relative z-30">
          <div className="bg-blue-700 z-50 text-white mx-auto px-6 lg:px-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 py-12 border-b border-white/20">
            <div className="flex flex-col gap-6 col-span-2">
              <Image
                src="/images/TechativeLogo.png"
                alt="logo"
                width={270}
                height={48}
              />
              <p className="text-sm text-white">
                Techative Solutions delivers end-to-end ERP consulting,
                implementation and support for Retail, Manufacturing and Apparel
                businesses — with a focus on measurable outcomes.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <div>
                <h3 className="font-semibold text-lg mb-4 text-white">
                  Industry
                </h3>
                <ul className="flex flex-col gap-3 text-sm">
                  <li
                    onClick={() => router.push("/industries/retail-erp")}
                    className="hover:text-gray-300 cursor-pointer"
                  >
                    Retail
                  </li>
                  <li
                    onClick={() => router.push("/industries/apparel-erp")}
                    className="hover:text-gray-300 cursor-pointer"
                  >
                    Apparel
                  </li>
                  <li
                    onClick={() => router.push("/industries/manufacturing-erp")}
                    className="hover:text-gray-300 cursor-pointer"
                  >
                    Manufacturing
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col">
              <h3 className="font-semibold text-lg mb-4 text-white">
                Quick Links
              </h3>
              <ul className="flex flex-col gap-3 text-sm">
                <li
                  onClick={() => router.push("/about")}
                  className="hover:text-gray-300 cursor-pointer"
                >
                  About Us
                </li>
                <li
                  onClick={() => router.push("/contact")}
                  className="hover:text-gray-300 cursor-pointer"
                >
                  Contact Us
                </li>
              </ul>
            </div>

            <div className="flex flex-col col-span-2 lg:col-span-1">
              <h3 className="font-semibold text-lg mb-4 text-white">
                Contact Us
              </h3>
              <div className="flex flex-col gap-4 text-sm">
                <div className="flex items-start gap-3">
                  <Image
                    src="/icons/location.svg"
                    alt="location"
                    width={20}
                    height={20}
                  />
                  <span>
                    No: 4/608, V.O.C Street, Kottivakkam, Chennai-600041.
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Image
                    src="/icons/phone.svg"
                    alt="phone"
                    width={20}
                    height={20}
                  />
                  <span>+91 - 9788882076</span>
                </div>

                <div className="flex items-center gap-3">
                  <Image
                    src="/icons/mail.svg"
                    alt="mail"
                    width={20}
                    height={20}
                  />
                  <span>info@techative.in</span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full z-50 bg-blue-700 text-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-10 border-t border-white/20">
              <p className="text-sm">
                © Techative Solutions Private Limited 2025 All Rights Reserved
              </p>

              <div className="flex flex-row gap-2">
                <a
                  href="https://www.facebook.com/techativesolutionspvtltd/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    alt="Facebook"
                    src="/icons/fb.svg"
                    height={24}
                    width={24}
                    className="cursor-pointer"
                  />
                </a>
                <a
                  href="https://www.instagram.com/TechativeSolutionsPvtLtd/#"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    alt="Instagram"
                    src="/icons/insta.svg"
                    height={24}
                    width={24}
                    className="cursor-pointer"
                  />
                </a>
                <a
                  href="https://www.linkedin.com/company/techativesolutionspvtltd/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    alt="LinkedIn"
                    src="/icons/linkedin.svg"
                    height={24}
                    width={24}
                    className="cursor-pointer"
                  />
                </a>
                <a
                  href="https://www.youtube.com/@TechativeSolutionsPvtLtd"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    alt="YouTube"
                    src="/icons/yt.svg"
                    height={24}
                    width={24}
                    className="cursor-pointer"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 bg-white -z-10">
            <div className="bg-white h-60 md:h-72 flex items-end justify-center relative overflow-hidden ">
              <h1
                className="pointer-events-none select-none absolute left-1/2 top-6 md:top-1/2 transform -translate-x-1/2 md:-translate-y-1/2
  text-[4rem] md:text-[10rem] lg:text-[12rem] font-bold tracking-wider text-blue-700 whitespace-nowrap uppercase"
                aria-hidden
              >
                Techative
              </h1>
              <p className="z-10 text-sm text-blue-600/60 mb-4 text-center w-full">
                © 2025 Techative.INC.
              </p>
            </div>
          </div>
        </footer>
      </main>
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
