"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Code, Database, Settings, Smartphone } from "lucide-react";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { Phone, Mail, Newspaper, FileText, Calendar } from "lucide-react";

type SanityPost = {
  _id: string;
  title: string;
  slug: { current: string } | string;
  excerpt?: string;
  publishedAt?: string;
  mainImage?: { asset?: { _id?: string; url?: string } };
  categories?: { title?: string }[];
};

const MOCK_POSTS: SanityPost[] = [
  {
    _id: "m1",
    title: "How to choose the right ERP for your retail business",
    slug: { current: "choose-right-erp-retail" },
    excerpt:
      "A practical guide to selecting ERP for omni-channel retailers — features, integrations and ROI.",
    publishedAt: "2025-07-15",
    mainImage: {
      asset: {
        url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1400&q=80",
      },
    },
    categories: [{ title: "ERP" }],
  },
  {
    _id: "m2",
    title: "Data pipelines that actually scale: lessons from production",
    slug: { current: "data-pipelines-scale" },
    excerpt:
      "Real-world design patterns for building resilient and maintainable data pipelines.",
    publishedAt: "2025-06-01",
    mainImage: {
      asset: {
        url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400&q=80",
      },
    },
    categories: [{ title: "Data & AI" }],
  },
  {
    _id: "m3",
    title: "Practical performance tuning for SAP Business One",
    slug: { current: "sap-b1-performance-tuning" },
    excerpt:
      "A checklist and step-by-step improvements to keep your SAP B1 instance snappy at scale.",
    publishedAt: "2025-05-12",
    mainImage: {
      asset: {
        url: "https://images.unsplash.com/photo-1545235617-9465d4d1b0b1?w=1400&q=80",
      },
    },
    categories: [{ title: "CRM / ERP" }],
  },
  {
    _id: "m4",
    title: "Designing resilient event-driven architectures",
    slug: { current: "resilient-event-driven-architectures" },
    excerpt:
      "Event-driven systems are great — here's how to make them observable and stable in production.",
    publishedAt: "2025-04-03",
    mainImage: {
      asset: {
        url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1400&q=80",
      },
    },
    categories: [{ title: "Data & AI" }],
  },
  {
    _id: "m5",
    title: "Shipping mobile apps the right way — CI/CD & monitoring",
    slug: { current: "mobile-ci-cd-monitoring" },
    excerpt:
      "From build pipelines to release health metrics — practices that keep mobile teams shipping safely.",
    publishedAt: "2025-03-20",
    mainImage: {
      asset: {
        url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1400&q=80",
      },
    },
    categories: [{ title: "Mobile & Web" }],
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

export default function BlogPageClient() {
  const router = useRouter();
  const [posts, setPosts] = useState<SanityPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [openMenu, setOpenMenu] = useState<
    "about" | "services" | "industries" | "insights" | null
  >(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // try to fetch from Sanity; fall back to mock posts
    const query = `*[_type == "post" && defined(publishedAt)] | order(publishedAt desc){
      _id,
      title,
      "slug": slug,
      excerpt,
      publishedAt,
      mainImage{asset->{_id, url}},
      categories[]->{title}
    }`;

    (async () => {
      try {
        const result = await sanityQueryFetch<SanityPost[]>(query);
        if (Array.isArray(result) && result.length > 0) {
          setPosts(result);
        } else {
          setPosts(MOCK_POSTS);
        }
      } catch (err) {
        // SANITY not configured / fetch failed -> fallback
        console.error("Sanity fetch error (falling back to mock):", err);
        setPosts(MOCK_POSTS);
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

      {/* ===== Page content (blog list) ===== */}
      <main className="min-h-screen bg-white">
        <section className="py-20 bg-black text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold text-white">
                Insights & Stories
              </h1>
              <p className="text-lg text-slate-300 max-w-3xl mx-auto mt-3">
                Latest thinking on ERP, cloud, data, and product engineering.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {loading
                ? // simple placeholders
                  Array.from({ length: 6 }).map((_, i) => (
                    <Card key={i} className="overflow-hidden animate-pulse">
                      <div className="relative h-56 w-full bg-slate-100" />
                      <CardContent className="p-6">
                        <div className="h-6 bg-slate-200 rounded w-3/4 mb-4" />
                        <div className="h-4 bg-slate-200 rounded w-1/2 mb-3" />
                        <div className="h-3 bg-slate-200 rounded w-full mb-2" />
                        <div className="h-3 bg-slate-200 rounded w-full mb-2" />
                      </CardContent>
                    </Card>
                  ))
                : posts.map((p) => {
                    const hero =
                      (p as any).mainImage?.asset?.url ??
                      "/images/blog-placeholder.jpg";
                    const slug =
                      typeof p.slug === "string"
                        ? p.slug
                        : p.slug?.current ?? p._id;
                    return (
                      <Card
                        key={p._id}
                        className="overflow-hidden hover:shadow-2xl transition"
                      >
                        <div className="relative h-56 w-full">
                          <Image
                            src={hero}
                            alt={p.title}
                            fill
                            style={{ objectFit: "cover" }}
                            unoptimized
                          />
                        </div>

                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-sm text-blue-600 font-semibold">
                              {p.categories?.[0]?.title ?? "Insights"}
                            </span>
                            <span className="text-sm text-slate-400">
                              •{" "}
                              {p.publishedAt
                                ? format(new Date(p.publishedAt), "MMM d, yyyy")
                                : ""}
                            </span>
                          </div>

                          <h2 className="text-xl font-semibold text-slate-900 mb-2">
                            {p.title}
                          </h2>
                          <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                            {p.excerpt}
                          </p>

                          <div className="flex items-center justify-between">
                            <Link
                              href={`/blog/${slug}`}
                              className="text-sm font-semibold text-blue-600 hover:underline"
                            >
                              Read article
                            </Link>
                            <Link
                              href={`/blog/${slug}`}
                              aria-label={`Read ${p.title}`}
                              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-slate-200"
                            >
                              <ArrowRight className="w-4 h-4 text-slate-700" />
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/insights"
                className="text-blue-600 font-semibold inline-flex items-center gap-2"
              >
                View all insights <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Subscribe block */}
        <section className="py-20 bg-blue-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
            <h3 className="text-3xl font-bold text-slate-800">
              Subscribe for updates
            </h3>
            <p className="mt-6 text-slate-600 max-w-2xl mx-auto">
              Get notified when we publish new articles on ERP best practices,
              product builds, and data engineering.
            </p>

            <form className="mt-6 flex items-center justify-center gap-3 flex-col sm:flex-row">
              <input
                aria-label="Email"
                placeholder="Your email"
                className="px-4 py-3 rounded-md border w-72"
              />
              <button
                type="button"
                className="px-6 py-3 rounded-md bg-blue-600 text-white font-semibold"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>

        {/* ===== Footer (inserted) ===== */}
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
