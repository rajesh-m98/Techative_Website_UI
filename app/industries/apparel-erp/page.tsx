"use client";

import React, { FormEvent, useEffect, useMemo, useRef, useState } from "react";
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

import { assets } from "@/app/assets";
import TablePaginations from "@/components/common/TablePagination";
import { FaqItem } from "@/services/models/faq.models";
import { getAllFaq } from "@/services/faq.service";
import ScrollColorText from "@/components/animation/ScrollColorText";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import Contact from "@/components/common/contact";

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
      },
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
      },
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
        url: "/images/retail-omnichannel.jpg",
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
        url: "/images/retail-pos.jpg",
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
          "Siloed teams cause delays, rework, and missed market demand.",
      },
      {
        icon: Scissors,
        title: "Manual job work tracking and subcontract delays",
        description:
          "Manual tracking leads to missed follow-ups, delays, and cost overruns.",
      },
      {
        icon: Search,
        title: "Difficulty tracing defects and returns",
        description:
          "No end-to-end traceability makes root cause analysis slow and costly.",
      },
      {
        icon: BarChart3,
        title: "Unclear costing due to fabric wastage and rework",
        description:
          "Fabric losses and rework inflate costs without clear visibility.",
      },
      {
        icon: Users,
        title: "Manual payroll, approvals, and gate management",
        description:
          "Paper-based processes cause errors, delays, and compliance risks.",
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
    query,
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
            MOCK_CASES.filter((c) => c.industry?.[0]?.title === "Retail"),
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

  // function CaseStudiesSection() {
  //   const [items, setItems] = useState<CaseStudyItem[]>([]);
  //   const [loading, setLoading] = useState(true);

  //   const [page, setPage] = useState(1);
  //   const [row, setRow] = useState(6);
  //   const [totalPage, setTotalPage] = useState(0);
  //   const [totalCount, setTotalCount] = useState(0);
  //   useEffect(() => {
  //     loadCaseStudies();
  //   }, [page, row]);

  //   const loadCaseStudies = async () => {
  //     try {
  //       setLoading(true);
  //       const res = await getAllCasestudy({
  //         page: String(page),
  //         size: String(row),
  //       });

  //       if (res?.data?.status) {
  //         setItems(res.data.data.items ?? []);
  //         setTotalPage(res.data.data.pages);
  //         setTotalCount(res.data.data.total);
  //       } else {
  //         setItems([]);
  //       }
  //     } catch (error) {
  //       console.error("Failed to load case studies", error);
  //       setItems([]);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   let startPage = 1;
  //   let endPage = totalPage;

  //   if (totalPage > 5) {
  //     if (page <= 3) endPage = 5;
  //     else if (page >= totalPage - 2) startPage = totalPage - 4;
  //     else {
  //       startPage = page - 2;
  //       endPage = page + 2;
  //     }
  //   }

  //   return (
  //     <section id="casestudy" className="py-20 bg-white">
  //       <div className="max-w-7xl mx-auto px-6">
  //         <div className="mb-10">
  //           <ScrollColorText
  //             text=" Where intelligence meets real-world impact"
  //             className="text-3xl lg:text-5xl font-bold mb-2"
  //             fromColor="#00000055"
  //             toColor="#2563eb"
  //           />
  //           <p className="text-sm text-blue-600 font-medium">Case studies</p>
  //         </div>

  //         {loading ? (
  //           <p className="text-center text-slate-500">Loading...</p>
  //         ) : items.length === 0 ? (
  //           <p className="text-center text-slate-500">No case studies found.</p>
  //         ) : (
  //           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  //             {items.map((c) => (
  //               <Card
  //                 key={c.id}
  //                 className="overflow-hidden hover:shadow-xl transition"
  //               >
  //                 <div className="relative h-56 w-full">
  //                   <Image
  //                     src={String(c.images)}
  //                     alt={c.heading}
  //                     fill
  //                     className="object-cover"
  //                   />
  //                 </div>

  //                 <CardContent className="p-6">
  //                   <div className="text-sm text-blue-600 font-semibold mb-2">
  //                     {c.created_at
  //                       ? format(new Date(c.created_at), "MMM d, yyyy")
  //                       : ""}
  //                   </div>

  //                   <h3 className="text-xl font-semibold mb-2">{c.heading}</h3>

  //                   <p className="text-sm text-slate-600 line-clamp-3 mb-4">
  //                     {c.subheading}
  //                   </p>
  //                 </CardContent>
  //               </Card>
  //             ))}
  //           </div>
  //         )}

  //         <div className="mt-10">
  //           <TablePaginations
  //             startPage={startPage}
  //             endPage={endPage}
  //             page={page}
  //             row={row}
  //             setPage={setPage}
  //             setRow={setRow}
  //             totalPage={totalPage}
  //             totalCount={totalCount}
  //           />
  //         </div>
  //       </div>
  //     </section>
  //   );
  // }

  const headerWrapperRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Manufacturing ERP — Techative Solutions</title>
        <meta
          name="description"
          content="Techative RManufacturing ERP  Suite (SAP Business One) — speed, accuracy and omnichannel control for retailers."
        />
      </Head>

      <Header headerWrapperRef={headerWrapperRef} />

      <main className="min-h-screen bg-white">
        {/* Hero - Apparel ERP */}
        <section className="bg-ice-mesh border-b border-slate-200/80 pt-24 pb-10 sm:pt-28 sm:pb-12">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* LEFT CONTENT */}
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan mb-2">
                  Apparel &amp; Textile Accelerator
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
                  Apparel Manufacturing{" "}
                  <span className="text-brand-cobalt">Accuracy with SAP B1</span>
                </h1>

                <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                  Centralized PLM, MRP, maintenance and shopfloor intelligence,
                  from sourcing fabric and managing job work to tracking
                  production timelines and deliveries.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="px-6 py-2.5 rounded-full bg-brand-cobalt hover:bg-brand-cobalt-dark text-white text-sm font-semibold btn-hover-lift"
                  >
                    Talk to an expert
                  </Link>

                  <Link
                    href="/insights/case-studies"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cobalt hover:underline"
                  >
                    See apparel case studies <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className="relative h-60 sm:h-72 md:h-80 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                <Image
                  src="https://img.freepik.com/free-vector/people-analyzing-growth-charts_23-2148866843.jpg"
                  alt="Apparel ERP"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </section>

        <ApparelERPTabs />
        <div id="talktoexpert">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
