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
  Boxes,
  BarChart3,
  Puzzle,
  Bell,
  Search,
  Factory,
  ClipboardCheck,
  ShoppingCart,
  Truck,
  Users,
  DoorClosed,
  BarChart,
  Wrench,
  TrendingUp,
  SearchCheck,
  DoorOpen,
  MessageSquare,
  ChevronDown,
  Menu,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { assets } from "@/app/assets";
import TablePaginations from "@/components/common/TablePagination";
import { getAllCasestudy } from "@/services/casestudy.service";
import { CaseStudyItem } from "@/services/models/casestudy.models";
import { FaqItem } from "@/services/models/faq.models";
import { getAllFaq } from "@/services/faq.service";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollColorText from "@/components/animation/ScrollColorText";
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

const MOCK_CASES: CaseStudy[] = [
  {
    _id: "m1",
    title: "Shopfloor optimization & MES integration for Valli Steels",
    client: "Valli Steels",
    slug: { current: "valli-steels-mes-integration" },
    excerpt:
      "Integrated MES, inventory and maintenance to improve throughput and reduce downtime.",
    publishedAt: "2025-07-15",
    mainImage: {
      asset: {
        url: "/images/manufacturing-shopfloor.jpg",
      },
    },
    industry: [{ title: "Manufacturing" }],
    metrics: [
      { label: "Overall equipment effectiveness", value: "+18%" },
      { label: "Unplanned downtime", value: "-34%" },
    ],
    challenge:
      "Frequent machine breakdowns, manual work orders and limited OEE visibility.",
    solution:
      "Implemented predictive maintenance, work-order automation and MES-to-ERP sync.",
  },
  {
    _id: "m2",
    title: "Production planning & subcontract management for Raghav Polymers",
    client: "Raghav Polymers",
    slug: { current: "raghav-polymers-production-planning" },
    excerpt:
      "Centralized production planning, vendor jobwork and raw material traceability.",
    publishedAt: "2025-05-22",
    mainImage: {
      asset: {
        url: "/images/manufacturing-planning.jpg",
      },
    },
    industry: [{ title: "Manufacturing" }],
    metrics: [
      { label: "On-time delivery", value: "+22%" },
      { label: "Material carrying cost", value: "-15%" },
    ],
    challenge: "Lack of centralized jobwork tracking and variable lead-times.",
    solution:
      "Introduced MRP-led planning, PO automation and subcontractor dashboards.",
  },
];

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

function ManufacturingTabs() {
  const sections = ["Pain Points We Solve", "Modules Included", "Capabilities"];

  const data: Record<
    string,
    { icon: any; title: string; description: string }[]
  > = {
    "Pain Points We Solve": [
      {
        icon: Factory,
        title: "Project Based BOM and job tracking",
        description:
          "BOMs and jobs aren’t linked, causing cost overruns and tracking gaps.",
      },
      {
        icon: Boxes,
        title: "Delayed procurement and MRP errors",
        description:
          "Inaccurate MRP leads to late purchases, shortages, and production delays.",
      },
      {
        icon: BarChart3,
        title: "Untracked subcontractor work",
        description:
          "Outsourced jobs lack visibility, causing delays, rework, and billing issues.",
      },
      {
        icon: Search,
        title: "Production delays and material wastages",
        description:
          "Poor planning and control increase downtime, scrap, and excess usage.",
      },
      {
        icon: Search,
        title:
          "Lack of visibility in production costing and delivery timelines",
        description:
          "Unclear production costs and timelines impact margins and customer trust.",
      },
    ],

    "Modules Included": [
      {
        icon: ShoppingCart,
        title: "Purchase Operations",
        description:
          "Manage supplier agreements, purchase orders, and transactions with full visibility and control.",
      },
      {
        icon: Boxes,
        title: "Inventory Management",
        description:
          "Automated reorder levels (ROL) and just-in-time inventory to reduce carrying costs.",
      },
      {
        icon: Puzzle,
        title: "Material Requirement Planning (MRP)",
        description:
          "Auto-calculates material needs and generates purchase orders based on production demand.",
      },
      {
        icon: Settings,
        title: "Production Planning & Scheduling",
        description:
          "Efficient allocation of machines, manpower, and materials to maximize throughput.",
      },
      {
        icon: Truck,
        title: "Subcontract & Jobwork Management",
        description:
          "End-to-end tracking of outsourced production, job work status, and logistics.",
      },
      {
        icon: ClipboardCheck,
        title: "Quality Control & Traceability",
        description:
          "Track material flow, validate input vs output, and automate quality inspections.",
      },
      {
        icon: DoorClosed,
        title: "Gate Entry & Logistics",
        description:
          "Digitally monitor inward and outward movement of goods with gate entry tracking.",
      },
      {
        icon: Users,
        title: "HR & Payroll",
        description:
          "Integrated workforce management with attendance, payroll, and compliance automation.",
      },
      {
        icon: BarChart,
        title: "MIS & Analytical Reports",
        description:
          "Real-time financial, operational, and predictive insights for faster decision-making.",
      },
      {
        icon: Wrench,
        title: "Plant Maintenance",
        description:
          "Plan preventive maintenance, reduce downtime, and extend machine life.",
      },
    ],

    Capabilities: [
      {
        icon: BarChart3,
        title: "Predictive Analytics",
        description:
          "Anticipate material shortages, production delays, and operational bottlenecks before they occur.",
      },
      {
        icon: Settings,
        title: "Prescriptive Intelligence",
        description:
          "AI-driven system recommendations to optimize processes and improve overall efficiency.",
      },
      {
        icon: Bell,
        title: "WhatsApp & SMS Reporting",
        description:
          "Automated real-time reports and alerts delivered directly to executives.",
      },
      {
        icon: Search,
        title: "Capex & Opex Analysis",
        description:
          "Automated tracking and comparison of capital and operational expenditures.",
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
export default function ManufacturingERPPageClient(): JSX.Element {
  const router = useRouter();
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [openMenu, setOpenMenu] = useState<
    "about" | "services" | "industries" | "insights" | null
  >(null);

  useEffect(() => {
    const query = `*[_type == "caseStudy" && defined(publishedAt) && "Manufacturing" in industries[]->title] | order(publishedAt desc){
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
            MOCK_CASES.filter(
              (c) => c.industry?.[0]?.title === "Manufacturing",
            ),
          );
        }
      } catch (err) {
        console.error("Sanity fetch error (falling back to mock):", err);
        setCases(
          MOCK_CASES.filter((c) => c.industry?.[0]?.title === "Manufacturing"),
        );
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

  type LogoGroup = {
    title: string;
    logos: string[];
  };

  const logoGroups: LogoGroup[] = [
    {
      title: "Manufacturing",
      logos: [
        assets?.images?.malabar, // Malabar Group
        assets?.images?.kothari, // Kothari Group
        assets?.images?.valli, // Valli Steels
        assets?.images?.a1, // A1 Steels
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

  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Manufacturing ERP — Techative Solutions</title>
        <meta
          name="description"
          content="Techative Manufacturing ERP Suite (SAP Business One) — precision planning, predictive maintenance and shopfloor intelligence."
        />
      </Head>

      <Header headerWrapperRef={headerWrapperRef} />

      <main className="min-h-screen bg-white">
        <section className="bg-ice-mesh border-b border-slate-200/80 pt-24 pb-10 sm:pt-28 sm:pb-12">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* LEFT CONTENT */}
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-cyan mb-2">
                  Manufacturing Industry Accelerator
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
                  Precision-Driven{" "}
                  <span className="text-brand-cobalt">Manufacturing ERP</span>
                </h1>

                <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                  Centralize production planning, MRP, maintenance and shopfloor
                  intelligence to reduce costs and hit delivery timelines.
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
                    See manufacturing case studies{" "}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* STATS */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {(heroStats?.length
                    ? heroStats
                    : [
                        {
                          value: "+18%",
                          label: "Overall equipment effectiveness",
                        },
                        {
                          value: "-34%",
                          label: "Unplanned downtime",
                        },
                        {
                          value: "+22%",
                          label: "On-time delivery",
                        },
                      ]
                  ).map((s, i) => (
                    <div
                      key={i}
                      className="bg-white border border-slate-200 p-3 sm:p-4 rounded-xl shadow-sm"
                    >
                      <div className="text-lg sm:text-2xl font-bold text-brand-cobalt">
                        {s.value}
                      </div>
                      <div className="text-xs text-slate-600">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className="relative h-60 sm:h-72 md:h-80 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                <Image
                  src="https://static.vecteezy.com/system/resources/previews/000/663/855/original/vector-business-meeting-in-company-office.jpg"
                  alt="Manufacturing ERP"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </section>

        <ManufacturingTabs />
        <div id="talktoexpert">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
