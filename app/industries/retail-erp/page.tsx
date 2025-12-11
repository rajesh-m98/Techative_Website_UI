"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Code, Database, Settings, Smartphone } from "lucide-react";
import { useRouter } from "next/navigation";
import { Phone, Mail, Newspaper, FileText, Calendar } from "lucide-react";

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

export default function RetailIndustryPageClient() {
  const router = useRouter();
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [openMenu, setOpenMenu] = useState<
    "about" | "services" | "industries" | "insights" | null
  >(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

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
          // fallback: filter our mocks for Retail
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

  return (
    <div className={` min-h-screen bg-white`}>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 transition-all duration-200 ${
          isScrolled ? "bg-black/90 shadow" : "bg-black/80"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/TechativeLogo.png"
                alt="Techative"
                width={140}
                height={120}
                priority
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => router.push("/")}
              className="text-sm font-medium hover:text-blue-300"
            >
              Home
            </button>

            <div className="relative">
              <button
                onClick={() => toggle("about")}
                className="text-sm font-medium hover:text-blue-300"
              >
                About Techative ▾
              </button>
            </div>

            <div className="relative">
              <button
                onClick={() => toggle("services")}
                className="text-sm font-medium hover:text-blue-300"
              >
                Services ▾
              </button>
            </div>

            <div className="relative">
              <button
                onClick={() => toggle("industries")}
                className="text-sm font-medium hover:text-blue-300"
              >
                Industries ▾
              </button>
            </div>

            <div className="relative">
              <button
                onClick={() => toggle("insights")}
                className="text-sm font-medium hover:text-blue-300"
              >
                Insights ▾
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:+919788882076"
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded border border-white/10"
              aria-label="Call"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="mailto:info@techative.in"
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded border border-white/10"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <Link
              href="/contact"
              className="ml-2 px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white text-sm"
            >
              Contact us
            </Link>

            <button
              onClick={() => router.push("/contact")}
              className="md:hidden ml-2 w-10 h-10 rounded bg-blue-600 flex items-center justify-center"
            >
              <Mail className="w-4 h-4 text-white" />
            </button>
          </div>
        </nav>

        <div className="relative">
          {(openMenu === "services" ||
            openMenu === "industries" ||
            openMenu === "insights" ||
            openMenu === "about") && (
            <div
              className="absolute left-0 top-full w-full bg-white border-t border-gray-200 shadow-xl z-40"
              role="dialog"
              aria-modal="false"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {openMenu === "about" && (
                  <div className="flex flex-col md:flex-row md:items-stretch">
                    <div className="md:w-1/4 bg-blue-600 text-white p-6 flex items-center">
                      <div>
                        <h3 className="text-xl font-semibold">
                          About Techative
                        </h3>
                        <p className="text-sm opacity-90 mt-1">
                          Who we are, culture & careers
                        </p>
                      </div>
                    </div>

                    <div className="md:flex-1 bg-white p-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Link
                          href="/about"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <FileText className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">About Us</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              Company overview & mission
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/contact"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <Calendar className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Careers</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              Open roles & recruitment
                            </p>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {openMenu === "services" && (
                  <div className="flex flex-col md:flex-row md:items-stretch">
                    <div className="md:w-1/4 bg-blue-600 text-white p-6 flex items-center">
                      <div>
                        <h3 className="text-xl font-semibold">Our Services</h3>
                        <p className="text-sm opacity-90 mt-1">
                          End-to-end digital & cloud engineering
                        </p>
                      </div>
                    </div>

                    <div className="md:flex-1 bg-white p-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Link
                          href="/services/ai-development"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <Database className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">AI & Data</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              AI development, ML pipelines & analytics
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/services/mobile-app"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <Smartphone className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">
                              Digital Engineering
                            </h4>
                            <p className="text-sm text-slate-600 mt-1">
                              Mobile, web & product engineering
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/services/sap-b1"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <Code className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">CRM / ERP</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              SAP B1, SAP HANA & POS solutions
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/services/programme-mgmt"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <Settings className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Technical Support</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              Cloud transformation & managed services
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/services/chatbot-development"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <Newspaper className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Chatbots</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              Conversational AI & virtual assistants
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/services/cloud-platforms"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <FileText className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Cloud Platforms</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              AWS, Azure, GCP & cloud migrations
                            </p>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {openMenu === "industries" && (
                  <div className="flex flex-col md:flex-row md:items-stretch">
                    <div className="md:w-1/4 bg-blue-600 text-white p-6 flex items-center">
                      <div>
                        <h3 className="text-xl font-semibold">Industries</h3>
                        <p className="text-sm opacity-90 mt-1">
                          Industry-specific solutions & ERP suites
                        </p>
                      </div>
                    </div>

                    <div className="md:flex-1 bg-white p-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Link
                          href="/industries/retail-erp"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <FileText className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Retail ERP</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              POS, inventory & omnichannel retail systems
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/industries/manufacturing-erp"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <Database className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Manufacturing ERP</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              Production planning & process optimization
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/industries/apparel-erp"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <Smartphone className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Apparel ERP</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              PLM, production & supply-chain solutions
                            </p>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {openMenu === "insights" && (
                  <div className="flex flex-col md:flex-row md:items-stretch">
                    <div className="md:w-1/4 bg-blue-600 text-white p-6 flex items-center">
                      <div>
                        <h3 className="text-xl font-semibold">Resources</h3>
                        <p className="text-sm opacity-90 mt-1">
                          Explore insights, trends, and stories
                        </p>
                      </div>
                    </div>

                    <div className="md:flex-1 bg-white p-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Link
                          href="/insights/blog"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <Newspaper className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Blogs</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              Future-ready trends and insights
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/insights/case-studies"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <FileText className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Case studies</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              Real success, tech-driven impact
                            </p>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="min-h-screen bg-white">
        {/* Hero - Retail ERP */}
        <section className="pt-20 pb-12 bg-black text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold">
                  Retail ERP — SAP Business One for Retailers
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
                  src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=1600&q=80"
                  alt="Retail ERP"
                  fill
                  style={{ objectFit: "cover" }}
                  unoptimized
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features & Solutions */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold">Retail ERP Solutions</h2>
              <p className="text-slate-600 mt-2 max-w-2xl mx-auto">
                End-to-end retail capabilities built on SAP Business One — POS,
                inventory, promotions, and analytics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <CardContent>
                  <h3 className="font-semibold mb-2">
                    Unified Inventory & Catalog
                  </h3>
                  <p className="text-sm text-slate-600">
                    Single source of truth for stock across stores, warehouses
                    and e‑commerce.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent>
                  <h3 className="font-semibold mb-2">Modern POS & Payments</h3>
                  <p className="text-sm text-slate-600">
                    Fast, offline-capable POS integrated with SAP B1 ledger and
                    promotions engine.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent>
                  <h3 className="font-semibold mb-2">Omnichannel & Returns</h3>
                  <p className="text-sm text-slate-600">
                    Ship-from-store, click-and-collect and unified returns for a
                    frictionless customer experience.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Retail case studies (filtered) */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Retail case studies</h3>
              <Link
                href="/insights/case-studies"
                className="text-blue-600 font-semibold"
              >
                View all
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <div className="h-44 bg-slate-100" />
                    <CardContent className="p-6">
                      <div className="h-4 bg-slate-200 rounded w-3/4 mb-4" />
                      <div className="h-3 bg-slate-200 rounded w-1/2 mb-3" />
                    </CardContent>
                  </Card>
                ))
              ) : cases.length === 0 ? (
                <p className="text-slate-600">
                  No retail case studies available yet.
                </p>
              ) : (
                cases.map((c) => {
                  const hero =
                    (c as any).mainImage?.asset?.url ??
                    "/images/case-placeholder.jpg";
                  const slug =
                    typeof c.slug === "string"
                      ? c.slug
                      : c.slug?.current ?? c._id;
                  return (
                    <Card key={c._id} className="overflow-hidden">
                      <div className="relative h-44 w-full">
                        <Image
                          src={hero}
                          alt={c.title}
                          fill
                          style={{ objectFit: "cover" }}
                          unoptimized
                        />
                      </div>

                      <CardContent>
                        <div className="text-sm text-blue-600 font-semibold mb-1">
                          {c.industry?.[0]?.title ?? "Retail"}
                        </div>
                        <h4 className="font-semibold text-lg mb-2">
                          {c.title}
                        </h4>
                        <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                          {c.excerpt}
                        </p>

                        <div className="flex items-center justify-between">
                          <Link
                            href={`/case-studies/${slug}`}
                            className="text-sm text-blue-600 font-semibold"
                          >
                            Read case study
                          </Link>
                          <Link
                            href={`/case-studies/${slug}`}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-md border"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* Why Techative for Retail */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">
                  Why Techative for Retail ERP
                </h3>
                <ul className="list-disc pl-5 text-slate-600 space-y-3">
                  <li>
                    Deep SAP B1 expertise with retail-specific accelerators.
                  </li>
                  <li>
                    Proven integrations with POS, payment providers and
                    e‑commerce.
                  </li>
                  <li>
                    Operational analytics and forecasting to reduce stockouts
                    and markdowns.
                  </li>
                </ul>

                <div className="mt-6">
                  <button
                    onClick={() => router.push("/contact")}
                    className="px-6 py-3 rounded bg-blue-600 text-white font-semibold"
                  >
                    Get a retail assessment
                  </button>
                </div>
              </div>

              <div className="relative h-64 w-full rounded overflow-hidden shadow">
                <Image
                  src="/images/retail-team.jpg"
                  alt="Retail team"
                  fill
                  style={{ objectFit: "cover" }}
                  unoptimized
                />
              </div>
            </div>
          </div>
        </section>

        {/* Quick contact strip */}
        <section className="py-12 bg-blue-700 text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-xl font-bold">
                Ready to modernize your retail operations?
              </h4>
              <p className="text-sm opacity-90">
                Book a free 30-minute consult with our retail ERP experts.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => router.push("/contact")}
                className="px-5 py-3 bg-white text-blue-700 rounded font-semibold"
              >
                Book consult
              </button>
              <a
                href="tel:+919788882076"
                className="px-5 py-3 border rounded border-white/30"
              >
                Call us
              </a>
            </div>
          </div>
        </section>

        {/* Footer (kept same as before) */}
        <footer>
          <div className="relative z-30">
            <div className="bg-blue-700 z-50  text-white mx-auto px-6 lg:px-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 py-12 border-b border-white/20">
              <div className="flex flex-col gap-6 col-span-2">
                <Image
                  src="/images/TechativeLogo.png"
                  alt="logo"
                  width={270}
                  height={48}
                />
                <p className="text-sm text-white">
                  We specialize in delivering comprehensive, customized SAP B1
                  services that streamline operations, enhance efficiency, and
                  drive growth.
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
                      onClick={() =>
                        router.push("/industries/manufacturing-erp")
                      }
                      className="hover:text-gray-300 cursor-pointer"
                    >
                      Manufacturing
                    </li>
                    <li
                      onClick={() => router.push("/industries/automotive")}
                      className="hover:text-gray-300 cursor-pointer"
                    >
                      Automotive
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
                      SAP Business One HANA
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

            <div className="sticky bottom-0  bg-white -z-10">
              <div className="bg-white h-60 md:h-72 flex items-end justify-center relative overflow-hidden ">
                <h1
                  className="pointer-events-none select-none absolute left-1/2 transform -translate-x-1/2  text-[4rem] md:text-[10rem] lg:text-[12rem] font-bold tracking-wider text-blue-700 whitespace-nowrap uppercase"
                  aria-hidden
                >
                  Techative
                </h1>

                <p className="z-10  text-sm text-blue-600/60 mb-4 text-center w-full">
                  © 2025 Techative.INC.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
