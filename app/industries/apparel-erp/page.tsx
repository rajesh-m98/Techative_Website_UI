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
  Code,
  Calendar,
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
} from "lucide-react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";

import { assets } from "@/app/assets";
import ProjectForm from "@/components/contact/ProjectForm";
import { cn } from "@/lib/utils";
import PageTitleContent from "@/components/common/page-title-content";
import TablePaginations from "@/components/common/TablePagination";
import { FaqItem } from "@/services/models/faq.models";
import { getAllFaq } from "@/services/faq.service";
import { getAllCasestudy } from "@/services/casestudy.service";
import { CaseStudyItem } from "@/services/models/casestudy.models";
import localFont from "next/font/local";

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
  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex justify-center mb-16">
          <div className="rounded-full border border-blue-300 px-8 py-3">
            <span className="text-blue-700 font-semibold text-base md:text-lg">
              Trusted by Apparel <span className="line-through">Business</span>{" "}
              Leaders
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

              {/* Logos */}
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
                      className="
                w-[180px]
                h-[90px]
                flex
                items-center
                justify-center
              "
                    >
                      <Image
                        src={logo}
                        alt={`${group.title}-logo-${idx}`}
                        width={180}
                        height={90}
                        className="object-contain"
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

  const [activeForm, setActiveForm] = useState<"project">("project");

  return (
    <div className="min-h-screen bg-blue-500 font-geist">
      <main>
        <PageTitleContent title="Contact Us" />

        <section className="bg-white py-10">
          <div className="px-6 sm:px-10 w-full max-w-7xl mx-auto">
            {/* FORM TOGGLE */}
            <div className="flex justify-center mb-8">
              <button
                onClick={() => setActiveForm("project")}
                className={cn(
                  "inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold rounded-md shadow-sm transition-colors duration-200",
                  activeForm === "project"
                    ? "bg-blue-600 text-white"
                    : "bg-blue-200 text-slate-800 hover:bg-blue-300"
                )}
              >
                Project Inquiry
              </button>
            </div>

            {/* FORM CARD */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-10 w-full mx-auto max-w-6xl">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-slate-800">
                  Project Inquiry
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Tell us briefly about your requirement and we’ll get back to
                  you.
                </p>
              </div>

              {activeForm === "project" && <ProjectForm />}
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
  const tabs = ["Pain Points We Solve", "Modules Included", "Capabilities"];
  const [activeTab, setActiveTab] = useState(tabs[0]);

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
        title: "Manual job work tracking and subcontract delays ",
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
        title: "Unclear costing due to fabric wastage and rework ",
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
          "Centralized procurement of fabrics, trims, and accessories with supplier contract management.",
      },
      {
        icon: Boxes,
        title: "Inventory Management",
        description:
          "Automated stock monitoring, reorder alerts, and inventory optimization to avoid production delays.",
      },
      {
        icon: Puzzle,
        title: "Material Requirement Planning (MRP)",
        description:
          "Accurate calculation of fabric and raw material needs with automatic purchase order generation.",
      },
      {
        icon: Factory,
        title: "Production Planning",
        description:
          "Design-driven allocation of machines, manpower, and capacity for efficient production.",
      },
      {
        icon: Scissors,
        title: "Job Work & Subcontracting",
        description:
          "Complete visibility into outsourced stitching, dyeing, and finishing operations.",
      },
      {
        icon: ClipboardList,
        title: "Production Traceability",
        description:
          "Track garments from fabric roll to finished piece, ensuring full accountability.",
      },
      {
        icon: ClipboardCheck,
        title: "Quality Control",
        description:
          "Automated quality inspections, rejection tracking, and inspection reporting.",
      },
      {
        icon: DoorOpen,
        title: "Gate Entry Management",
        description:
          "Real-time tracking of inward and outward goods and delivery movements.",
      },
      {
        icon: Users,
        title: "HR & Payroll",
        description:
          "Centralized employee records with attendance-linked payroll processing.",
      },
      {
        icon: BarChart4,
        title: "MIS & Analytical Reports",
        description:
          "Insights into fabric cost, order profitability, and delivery timelines.",
      },
    ],

    Capabilities: [
      {
        icon: BarChart3,
        title: "Production Delay Forecasting",
        description:
          "Predict potential production delays before they impact delivery timelines.",
      },
      {
        icon: Package,
        title: "Material Shortage Prediction",
        description:
          "Anticipate fabric and trim shortages early to avoid production stoppages.",
      },
      {
        icon: Settings,
        title: "Production Management System",
        description:
          "Increase machine and manpower productivity through structured production management.",
      },
      {
        icon: Search,
        title: "Cost per Garment Tracking",
        description:
          "Identify profit leaks with detailed cost tracking at the garment and order level.",
      },
      {
        icon: Bell,
        title: "Automated WhatsApp Updates",
        description:
          "Send real-time production and performance updates directly to management.",
      },
      {
        icon: LayoutDashboard,
        title: "Visual Performance Dashboards",
        description:
          "Interactive dashboards showing performance by SKU, order, and factory.",
      },
    ],
  };

  return (
    <section className="w-full py-20 bg-white">
      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-14">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-full font-semibold transition
              ${
                activeTab === tab
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {data[activeTab].map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center hover:shadow-md transition"
          >
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <item.icon className="w-6 h-6" />
              </div>
            </div>

            {/* Title */}
            <h4 className="text-lg font-semibold text-slate-900 mb-3">
              {item.title}
            </h4>

            {/* Description */}
            <p className="text-sm text-slate-600 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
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
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Frequently Asked Questions
          </h2>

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
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
              Where intelligence meets real-world impact
            </h2>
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
        ref={headerRef}
        className={`sticky top-0 z-50 transition ${
          isScrolled ? "bg-[#26334e] shadow" : "bg-[#26334e]"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between text-white">
          {/* Logo */}
          <Link href="/">
            <Image
              src="/images/TechativeLogo.png"
              alt="Techative"
              width={140}
              height={40}
              priority
            />
          </Link>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-blue-300 text-sm">
              Home
            </Link>

            <Link href="/about">
              <button className="hover:text-blue-300 text-sm">
                About Techative
              </button>
            </Link>

            <button
              onClick={() => toggle("industries")}
              className="hover:text-blue-300 text-sm"
            >
              Industries ▾
            </button>

            <Link href="/insights/blog" className="hover:text-blue-300 text-sm">
              Blogs{" "}
            </Link>
            <Link
              href="/insights/case-studies"
              className="hover:text-blue-300 text-sm"
            >
              CaseStudy{" "}
            </Link>

            <Link href="/careers" className="hover:text-blue-300 text-sm">
              Careers
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+919788882076"
              className="hidden md:flex w-10 h-10 border border-white/10 rounded items-center justify-center"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href="mailto:info@techative.in"
              className="hidden md:flex w-10 h-10 border border-white/10 rounded items-center justify-center"
            >
              <Mail className="w-4 h-4" />
            </a>

            <Link
              href="/contact"
              className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-sm"
            >
              Contact us
            </Link>
          </div>
        </nav>

        {/* DROPDOWNS */}
        {openMenu && (
          <div
            className="absolute left-0 top-full w-full bg-white border-t shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-7xl mx-auto px-6 py-8">
              {openMenu === "about" && (
                <div className="grid md:grid-cols-3 gap-6">
                  <MenuCard
                    href="/about"
                    icon={FileText}
                    title="About Us"
                    desc="Company overview & mission"
                  />
                  <MenuCard
                    href="/contact"
                    icon={Mail}
                    title="Contact"
                    desc="Get in touch with our team"
                  />
                </div>
              )}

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
        <section className="pt-20 pb-12 bg-black text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-xl lg:text-2xl font-bold">
                  Apparel Manufacturing ERP— SAP Business One for Retailers
                </h1>
                <p className="mt-4 text-lg text-blue-100 max-w-2xl">
                  Modernize POS, inventory and omnichannel operations with SAP
                  Business One and Techative&apos;s retail accelerators.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => router.push("/contact")}
                    className="px-6 py-3 rounded-md bg-white text-blue-700 font-semibold"
                  >
                    Talk to an expert
                  </button>

                  <Link
                    href="/insights/case-studies"
                    className="inline-flex items-center gap-2 text-white underline"
                  >
                    See retail case studies <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-4">
                  {heroStats.length > 0 ? (
                    heroStats.map((s, i) => (
                      <div key={i} className="bg-white/10 p-4 rounded">
                        <div className="text-2xl font-bold">{s.value}</div>
                        <div className="text-sm opacity-90">{s.label}</div>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="bg-white/10 p-4 rounded">
                        <div className="text-2xl font-bold">+20%</div>
                        <div className="text-sm opacity-90">
                          Inventory accuracy
                        </div>
                      </div>
                      <div className="bg-white/10 p-4 rounded">
                        <div className="text-2xl font-bold">-40%</div>
                        <div className="text-sm opacity-90">Stockouts</div>
                      </div>
                      <div className="bg-white/10 p-4 rounded">
                        <div className="text-2xl font-bold">+25%</div>
                        <div className="text-sm opacity-90">Checkout speed</div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="relative h-64 md:h-80 w-full rounded overflow-hidden shadow-lg">
                <Image
                  src="https://img.freepik.com/premium-photo/factory-worker-man-working-production-line_255667-36461.jpg"
                  alt="Retail ERP"
                  fill
                  style={{ objectFit: "cover" }}
                  unoptimized
                />
              </div>
            </div>
          </div>
        </section>
        <ClientLogosGrid />

        <ApparelERPTabs />
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full">
              <article className="bg-amber-50 border-l-4 border-amber-400 p-5 rounded-lg shadow-sm text-center">
                <h4 className="font-semibold text-amber-800 mb-2">
                  The problem (we know this feels stressful)
                </h4>
                <p className="text-slate-700">
                  Manufacturers face delays, production inefficiencies, and
                  visibility gaps across procurement, inventory, and jobwork —
                  leading to unnecessary costs and missed deadlines.
                </p>
              </article>

              {/* Solution */}
              <article className="bg-white rounded-lg shadow-md p-6 text-center">
                <h4 className="font-semibold text-slate-900 mb-2">
                  Our solution (straightforward)
                </h4>
                <p className="text-slate-600">
                  The <strong>Techative Manufacturing ERP Suite</strong>,
                  powered by <strong>SAP Business One</strong>, centralizes
                  planning, maintenance, quality and shopfloor operations so
                  your manufacturing runs with precision.
                </p>
              </article>
            </div>

            <div className="w-full">
              <h4 className="font-semibold text-slate-900 text-center mb-8 text-2xl">
                Key Capabilities
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {capabilities.map(({ icon, title, desc }) => (
                  <div
                    key={title}
                    className="group bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center 
            transition-transform hover:scale-105 hover:bg-blue-600 hover:text-white cursor-default"
                  >
                    <div className="text-4xl mb-4 transition-colors group-hover:text-white">
                      {icon}
                    </div>
                    <h5 className="font-semibold mb-2 text-lg">{title}</h5>
                    <p className="text-sm text-slate-600 group-hover:text-white">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => router.push("/contact")}
                className="px-6 py-3 rounded-full bg-blue-600 text-white font-semibold inline-flex items-center gap-2 
        shadow-lg hover:scale-[1.02] transition-transform"
              >
                🏭 Explore Manufacturing ERP Demo <span>→</span>
              </button>

              <button
                onClick={() => router.push("/contact")}
                className="px-6 py-3 rounded-full border border-slate-300 bg-white text-slate-900 font-semibold shadow-sm 
        hover:shadow-md"
              >
                💬 Talk to a Consultant
              </button>
            </div>
          </div>
        </section>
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

              <div>
                <h3 className="font-semibold text-lg mb-4 text-white">
                  Solutions
                </h3>
                <ul className="flex flex-col gap-3 text-sm">
                  <li
                    onClick={() => router.push("/solutions/sap-business-one")}
                    className="hover:text-gray-300 cursor-pointer"
                  >
                    SAP Business One
                  </li>
                  <li
                    onClick={() =>
                      router.push("/solutions/sap-business-one-hana")
                    }
                    className="hover:text-gray-300 cursor-pointer"
                  >
                    Oracle NetSuite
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
                <li className="hover:text-gray-300 cursor-pointer">
                  Review Us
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

              <div className="flex flex-row gap-5 text-sm">
                <span className="hover:text-gray-300 cursor-pointer">
                  Sitemap
                </span>
                <span className="hover:text-gray-300 cursor-pointer">
                  Privacy Policy
                </span>
              </div>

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
                className="pointer-events-none select-none absolute left-1/2 transform -translate-x-1/2  text-[4rem] md:text-[10rem] lg:text-[12rem] font-bold tracking-wider text-blue-700 whitespace-nowrap uppercase"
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
