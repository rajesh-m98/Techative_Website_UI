"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import localFont from "next/font/local";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";

import {
  ArrowRight,
  Code,
  Database,
  Smartphone,
  Settings,
  Phone,
  Mail,
  Newspaper,
  FileText,
  Calendar,
  Users,
  Briefcase,
  Cloud,
  Layers,
  Store,
  Factory,
  Shirt,
} from "lucide-react";

import { assets } from "@/app/assets";
import { CaseStudyItem } from "@/services/models/casestudy.models";
import TablePaginations from "@/components/common/TablePagination";
import { getAllCasestudy } from "@/services/casestudy.service";
import { useToast } from "@/hooks/use-toast";
import { BlogItem } from "@/services/models/blog.models";
import { getAllBlogs } from "@/services/blog.service";
import { getAllFaq } from "@/services/faq.service";
import { FaqItem } from "@/services/models/faq.models";
import { cn } from "@/lib/utils";
import PageTitleContent from "@/components/common/page-title-content";
import ProjectForm from "@/components/contact/ProjectForm";

const font = localFont({
  src: "./fonts/PlusJakartaSans-Regular.ttf",
  display: "swap",
});

type EasingFunction = (t: number) => number;

type BlurTextProps = {
  text?: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  threshold?: number;
  rootMargin?: string;
  animationFrom?: Record<string, string | number>;
  animationTo?: Array<Record<string, string | number>>;
  easing?: EasingFunction;
  onAnimationComplete?: () => void;
  stepDuration?: number;
};

function BlogPageClient() {
  const { toast } = useToast();
  const router = useRouter();

  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(6);
  const [totalPage, setTotalPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  /* ================= FETCH BLOGS ================= */
  useEffect(() => {
    loadBlogs();
  }, [page, row]);

  const loadBlogs = async () => {
    try {
      setLoading(true);

      const res = await getAllBlogs({
        page: String(page),
        size: String(row),
      });

      if (res?.data?.status) {
        setBlogs(res.data.data.items);
        setTotalPage(res.data.data.pages);
        setTotalCount(res.data.data.total);
      } else {
        setBlogs([]);
      }
    } catch (err) {
      console.error(err);
      toast({
        title: "Failed to load blogs",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  /* ================= PAGINATION RANGE ================= */
  let startPage = 1;
  let endPage = totalPage;

  if (totalPage > 5) {
    if (page <= 3) {
      startPage = 1;
      endPage = 5;
    } else if (page >= totalPage - 2) {
      startPage = totalPage - 4;
      endPage = totalPage;
    } else {
      startPage = page - 2;
      endPage = page + 2;
    }
  }

  /* ================= FILTER ================= */
  const filteredBlogs = useMemo(() => blogs, [blogs]);

  /* ================= RENDER ================= */
  return (
    <main className="bg-white">
      {/* ===== HERO ===== */}
      <section className="bg-white text-black py-20 text-center">
        <h1 className="text-4xl lg:text-5xl font-bold">Insights & Stories</h1>
        <p className="text-slate-900 mt-3">Technology & ERP insights</p>
      </section>

      {/* ===== BLOG GRID ===== */}
      <section className="max-w-7xl mx-auto bg-white px-6 pt-10 pb-20">
        {loading ? (
          <p className="text-center text-slate-500">Loading...</p>
        ) : filteredBlogs.length === 0 ? (
          <p className="text-center text-slate-500">No blogs found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <Card key={blog.id} className="hover:shadow-xl transition">
                {/* IMAGE */}
                <div className="relative h-56 w-full">
                  <Image
                    src={blog.images?.[0] || "/images/blog-placeholder.jpg"}
                    alt={blog.heading}
                    fill
                    className="object-cover"
                  />
                </div>

                <CardContent className="p-6">
                  {/* DATE */}
                  <div className="text-sm text-blue-600 font-semibold mb-2">
                    {format(new Date(blog.created_at), "MMM d, yyyy")}
                  </div>

                  {/* TITLE */}
                  <h2 className="text-lg font-semibold mb-2">{blog.heading}</h2>

                  {/* EXCERPT */}
                  <p className="text-sm text-slate-600 line-clamp-3 mb-4">
                    {blog.description?.[0] || ""}
                  </p>

                  {/* LINK */}
                  <Link
                    href={`/blog/${blog.id}`}
                    className="text-blue-600 font-semibold inline-flex items-center gap-2"
                  >
                    Read article
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* ===== PAGINATION ===== */}
        <div className="mt-12 flex justify-center">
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
      </section>
    </main>
  );
}
function MarqueeLogos({
  logos = [
    assets?.images?.angel,
    assets?.images?.chakra,
    assets?.images?.ifmr,
    assets?.images?.kalinga,
    assets?.images?.kicl,
    assets?.images?.kitser,
    assets?.images?.krea,
    assets?.images?.maharastra,
    assets?.images?.naiduhall,
    assets?.images?.nandilath,
    assets?.images?.pai,
    assets?.images?.raghav,
    assets?.images?.sathya,
    assets?.images?.valli,
    assets?.images?.vsl,
  ].filter(Boolean) as string[],
  duration = 20,
}: {
  logos?: string[];
  duration?: number;
}) {
  const logosDoubled = [...logos, ...logos];

  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-28">
        {/* Header */}
        <div className="flex justify-center mb-12">
          <div className="inline-block rounded-full border-2 border-blue-300 px-8 py-3">
            <span className="text-blue-700 font-semibold text-base md:text-lg">
              Trusted by Retail and Manufacturing{" "}
              <span className="line-through">Business</span> Leaders
            </span>
          </div>
        </div>

        {/* Marquee */}
        <div
          className="overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <div
            className="marquee-strip flex items-center"
            style={
              {
                ["--marquee-duration" as any]: `${duration}s`,
              } as React.CSSProperties
            }
          >
            {logosDoubled.map((logoSrc, idx) => {
              const isExternal = /^https?:\/\//.test(logoSrc);

              return (
                <div
                  key={idx}
                  className="marquee-logo flex-shrink-0 flex items-center justify-center px-10"
                  role="img"
                  aria-label={`client-logo-${idx}`}
                >
                  {/* Bigger logo container */}
                  <div className="relative w-[300px] h-24 md:w-[360px] md:h-28 lg:w-[420px] lg:h-32">
                    <Image
                      src={logoSrc}
                      alt={`client-${idx}`}
                      fill
                      sizes="(min-width: 1024px) 420px, 300px"
                      style={{ objectFit: "contain" }}
                      priority={idx < 6}
                      unoptimized={isExternal}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .marquee-strip {
          width: 200%;
          transform: translateX(-50%);
          animation: marqueeRight var(--marquee-duration) linear infinite;
        }

        @keyframes marqueeRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        .marquee-logo img,
        .marquee-logo :global(img) {
          filter: grayscale(100%) contrast(115%) brightness(98%);
        }

        @media (max-width: 640px) {
          .marquee-logo {
            padding-left: 1.5rem;
            padding-right: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}

function TechativeSuite() {
  const suites = [
    {
      title: "End-to-End Retail Automation",
      description:
        "Techative Retail ERP connects your entire retail ecosystem — real-time sales, inventory, finance, promotions, and vendor operations.",
      icon: Store, // Lucide icon
      tags: [
        "Online POS",
        "Hybrid POS",
        "Dynamic Promotions",
        "Vendor Rebate Automation",
        "ROL & Inventory",
        "Defective Management",
        "Salesperson App",
      ],
      cta: "/solutions/retail-erp",
    },
    {
      title: "Core Manufacturing ERP",
      description:
        "A comprehensive ERP suite offering complete visibility from procurement to finished goods, ensuring optimized production & process flow.",
      icon: Factory, // Lucide icon
      tags: [
        "Purchase Operations",
        "Inventory",
        "MRP",
        "Production Planning",
        "Subcontracting",
        "Traceability",
        "Quality Process",
        "Gate Entry",
        "HR & Payroll",
        "MIS Reports",
        "Plant Maintenance",
      ],
      cta: "/solutions/manufacturing-erp",
    },
    {
      title: "Core Apparel ERP Suite",
      description:
        "Built on SAP Business One, designed for apparel manufacturing — PLM, line balancing, subcontracting, quality control and real-time visibility.",
      icon: Shirt, // Lucide icon
      tags: [
        "Sales Operations",
        "Purchase Operations",
        "Inventory",
        "MRP",
        "Production Planning",
        "Job Work",
        "Traceability",
        "Quality Control",
        "Gate Entry",
        "HR & Payroll",
        "MIS Reports",
      ],
      cta: "/solutions/apparel-erp",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">
          Techative Suite
        </h2>
        <p className="text-slate-600 mb-10 text-center">
          Modern, industry-ready ERP & automation solutions that elevate how
          businesses operate.
        </p>

        {/* —— Scrolling Cards —— */}
        <div className="flex gap-6 pb-4 no-scrollbar">
          {suites.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex-grow w-full rounded-2xl p-8 text-center border bg-white shadow-md hover:border-blue-500 hover:shadow-blue-200 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 mb-6 text-sm">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full border bg-slate-50 text-slate-700 hover:bg-blue-100 hover:text-blue-600 transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
              </div>
            );
          })}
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

function ReputationSection() {
  const stats = [
    {
      icon: <Calendar className="w-8 h-8 text-white" />,
      number: "2023",
      label: "Founded",
    },
    {
      icon: <Users className="w-8 h-8 text-white" />,
      number: "30+",
      label: "Consultants",
    },
    {
      icon: <Briefcase className="w-8 h-8 text-white" />,
      number: "25+",
      label: "Clients",
    },
    {
      icon: <Layers className="w-8 h-8 text-white" />,
      number: "100+",
      label: "Projects",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-blue-600 via-blue-700 to-blue-900 text-white py-20">
      {/* Background SVG Wave */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg
          className="w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 1200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.03" />
            </linearGradient>
          </defs>
          <path
            d="M0 160 C 200 40, 400 40, 600 160 C 800 280, 1000 280, 1200 160 L1200 0 L0 0 Z"
            fill="url(#g)"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          Our Reputation Precedes
        </h2>

        <p className="max-w-3xl mx-auto text-md md:text-lg text-blue-100 mb-12">
          Addressed the digitization needs for businesses through customized
          solutions and helped them experience 3× productivity.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 items-start">
          {stats.map((s, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center px-4 py-6 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 hover:scale-[1.03] transition-transform duration-200"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-white/10">
                {s.icon}
              </div>

              <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">
                {s.number}
              </div>

              <div className="text-sm md:text-base text-blue-100">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCompact() {
  const testimonials = [
    {
      name: "CTO of Healthtech",
      role: "CTO of Healthtech",
      quote:
        "Robust, reliable, and performance-driven. Agira team delivers consistent results and the support team is responsive and knowledgeable.",
      title: "“Quality You Can Count On”",
    },
    {
      name: "VP, Product Strategy – Fintech Enterprise",
      role: "VP, Product Strategy – Fintech Enterprise",
      quote:
        "From deployment to daily use, the experience has been smooth and efficient. It’s a solution we can rely on, and it keeps getting better.",
      title: "“Built for Performance, Trusted by Teams”",
    },
  ];

  return (
    <section className="relative bg-white text-slate-900 overflow-hidden py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute left-10 top-0 w-[420px] h-[420px] rounded-full bg-gradient-to-br from-[#fff2f2] to-transparent opacity-50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-10 w-[600px] h-[420px] rounded-full bg-gradient-to-br from-[#e8f6ff] to-transparent opacity-50 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
            Testimonials
          </h2>
        </div>

        <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-blue-600 mb-20">
          <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 text-center">
            <p className="text-2xl md:text-3xl lg:text-4xl font-medium italic text-white leading-relaxed max-w-5xl mx-auto">
              “From process mapping to deployment — it was clear, well-planned
              and structured.”
            </p>

            <p className="mt-6 text-lg md:text-xl text-blue-100 font-semibold">
              — Nandilath G Mart, Retail Giant in Kerala · 60+ Outlets
            </p>
          </div>
        </div>

        {/* Existing content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="flex flex-col justify-start">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              Real Stories.
              <br />
              Real Impact.
            </h2>

            <p className="mt-8 text-lg md:text-xl text-slate-600 max-w-md">
              Discover how our work is making a difference.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start gap-6">
            {testimonials.map((t, idx) => (
              <Card
                key={idx}
                className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardContent className="p-6 md:p-8">
                  <div className="text-sm text-slate-500 mb-3">{t.title}</div>

                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, si) => (
                      <svg
                        key={si}
                        viewBox="0 0 20 20"
                        className="w-5 h-5 text-blue-600"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.1 3.386a1 1 0 00.95.69h3.562c.969 0 1.371 1.24.588 1.81l-2.88 2.09a1 1 0 00-.364 1.118l1.1 3.387c.3.92-.755 1.688-1.54 1.118l-2.88-2.09a1 1 0 00-1.176 0l-2.88 2.09c-.784.57-1.84-.197-1.54-1.118l1.1-3.387a1 1 0 00-.364-1.118L2.788 8.813c-.783-.57-.38-1.81.588-1.81h3.562a1 1 0 00.95-.69l1.1-3.386z" />
                      </svg>
                    ))}
                  </div>

                  <p className="text-sm md:text-base text-slate-700 mb-5 leading-relaxed line-clamp-5">
                    “{t.quote}”
                  </p>

                  <div className="border-t border-slate-100 mt-2 pt-4">
                    <span className="text-sm font-semibold text-slate-900">
                      {t.role}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="h-6 md:h-0" />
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
function snapshotsToTarget(
  fromSnapshot: Record<string, string | number>,
  toSnapshots: Array<Record<string, string | number>>
): Record<string, Array<number | string>> {
  const all = [fromSnapshot, ...toSnapshots];
  const props = new Set<string>();
  all.forEach((s) => Object.keys(s).forEach((k) => props.add(k)));

  const target: Record<string, Array<number | string>> = {};
  props.forEach((p) => {
    target[p] = all.map((snap) => {
      if (snap[p] !== undefined && snap[p] !== null)
        return snap[p] as number | string;
      const firstVal = all[0][p];
      if (firstVal !== undefined && firstVal !== null)
        return firstVal as number | string;
      return 0;
    });
  });

  return target;
}

const BlurText: React.FC<BlurTextProps> = ({
  text = "",
  delay = 200,
  className = "",
  animateBy = "words",
  direction = "top",
  threshold = 0.1,
  rootMargin = "0px",
  animationFrom,
  animationTo,
  easing = (t) => t,
  onAnimationComplete,
  stepDuration = 0.35,
}) => {
  const elements = animateBy === "words" ? text.split(" ") : Array.from(text);

  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const current = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (current) observer.unobserve(current);
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(current);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const defaultFrom = useMemo(
    () =>
      direction === "top"
        ? { filter: "blur(10px)", opacity: 0, y: -50 }
        : { filter: "blur(10px)", opacity: 0, y: 50 },
    [direction]
  );

  const defaultTo = useMemo(
    () => [
      { filter: "blur(5px)", opacity: 0.5, y: direction === "top" ? 5 : -5 },
      { filter: "blur(0px)", opacity: 1, y: 0 },
    ],
    [direction]
  );

  const fromSnapshot = animationFrom ?? defaultFrom;
  const toSnapshots = animationTo ?? defaultTo;

  const stepCount = toSnapshots.length + 1;
  const totalDuration = stepDuration * (stepCount - 1);
  const times = Array.from({ length: stepCount }, (_, i) =>
    stepCount === 1 ? 0 : i / (stepCount - 1)
  );

  return (
    <p
      ref={ref}
      className={`blur-text ${className} flex flex-wrap items-center justify-center`}
    >
      {elements.map((segment, index) => {
        const isLast = index === elements.length - 1;
        const display =
          segment === "" || segment === " " ? "\u00A0" : String(segment);

        const animateKeyframesObject = snapshotsToTarget(
          fromSnapshot,
          toSnapshots
        );

        const animateTarget = animateKeyframesObject as any;

        const spanTransition = {
          duration: totalDuration,
          times,
          delay: (index * delay) / 1000,
          ease: easing as any,
        };

        return (
          <motion.span
            key={index}
            initial={fromSnapshot}
            animate={inView ? animateTarget : (fromSnapshot as any)}
            transition={spanTransition}
            onAnimationComplete={isLast ? onAnimationComplete : undefined}
            style={{
              display: "inline-block",
              willChange: "transform, filter, opacity",
              textAlign: "center",
            }}
          >
            {display}
            {animateBy === "words" && index < elements.length - 1 && "\u00A0"}
          </motion.span>
        );
      })}
    </p>
  );
};
const clientLogos = [
  { label: "Sathya Agencies", src: assets?.images?.sathya },
  { label: "Pai International", src: assets?.images?.pai },
  { label: "Nandilath G Mart", src: assets?.images?.nandilath },
  { label: "Digi1", src: assets?.images?.raghav }, // replace if available
  { label: "Naidu Hall", src: assets?.images?.naiduhall },
  { label: "Malabar Group", src: assets?.images?.maharastra }, // replace if available
];
export default function Home(): JSX.Element {
  const router = useRouter();

  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<
    "about" | "services" | "industries" | "insights" | null
  >(null);

  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const threshold = 20;
    const onScroll = () => {
      setIsScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = (menu: "about" | "services" | "industries" | "insights") => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  return (
    <div className={`${font.className} min-h-screen bg-white`}>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 transition-all duration-200 ${
          isScrolled ? "bg-[#26334e] shadow" : "bg-[#26334e]"
        }`}
      >
        <nav
          ref={navRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between text-white"
        >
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
                          href="/careers"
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

      <main>
        <section
          className="relative min-h-[90vh] w-full overflow-hidden bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://ex-coders.com/html/brevon/assets/img/home-1/hero/hero-bg.jpg')",
          }}
        >
          {" "}
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 items-center min-h-[90vh]">
            {/* LEFT CONTENT */}
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-blue-400 font-semibold">
                <span className="bg-blue-500 text-white px-2 py-0.5 rounded-full text-[10px]">
                  NEW
                </span>
                Corporate Agency On Market
              </span>

              <h1 className="text-white text-4xl md:text-5xl xl:text-6xl font-bold leading-tight">
                SAP B1 Solutions, the Way Your Business Thinks
              </h1>

              <p className="text-gray-300 max-w-lg">
                15+ years specializing in SAP Business One for Retail,
                Manufacturing, and Apparel industries
              </p>

              <button className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-full text-white font-semibold shadow-lg">
                <span className="w-8 h-8 flex items-center justify-center bg-black/20 rounded-full">
                  ↗
                </span>
                Learn More
              </button>
              <div className="flex items-center gap-4 pt-6">
                <div className="flex -space-x-3">
                  {clientLogos.slice(0, 3).map((logo, index) => (
                    <div
                      key={index}
                      className="relative w-10 h-10 rounded-full border-2 border-[#0b1630] overflow-hidden bg-white"
                    >
                      <Image
                        src={logo.src}
                        alt={logo.label}
                        fill
                        sizes="40px"
                        className="object-contain p-1"
                      />
                    </div>
                  ))}

                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold border-2 border-[#0b1630]">
                    +
                  </div>
                </div>

                <p className="text-white">
                  <span className="font-bold text-xl">2M+</span>
                  <br />
                  <span className="text-gray-400 text-sm">
                    Trusted by leading brands
                  </span>
                </p>
              </div>
            </div>

            <div className="relative hidden lg:block ">
              <h2
                className="
    absolute right-[-290px] top-48 -translate-y-1/2
    text-[100px] xl:text-[240px]
    font-extrabold
    text-white/10
    leading-none
    select-none
    whitespace-nowrap
    z-20
  "
              >
                Techati
              </h2>

              <Image
                src="https://ex-coders.com/html/brevon/assets/img/home-1/hero/hero-1.png"
                alt="Corporate business executive"
                width={680}
                height={980}
                priority
                className="relative z-10 ml-auto drop-shadow-2xl object-contain"
              />
              <div
                className="absolute top-[390px] left-6 z-20 flex items-center gap-2
  bg-[#2b3a55]/60 backdrop-blur-md
  px-4 py-2 rounded-md
  shadow-[0_10px_30px_rgba(0,0,0,0.25)]
  animate-float"
              >
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="white"
                    className="w-3.5 h-3.5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9.53 16.47a.75.75 0 0 1-1.06 0l-3.22-3.22a.75.75 0 1 1 1.06-1.06l2.69 2.69 6.19-6.19a.75.75 0 1 1 1.06 1.06l-6.72 6.72z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>

                <span className="text-sm font-medium text-white tracking-tight">
                  15+ Years Experience
                </span>
              </div>

              <div
                className="absolute z-20 bottom-24 right-0 flex items-center gap-4
  bg-[#2b3a55]/90 backdrop-blur-md
  px-6 py-4 rounded-xl
  shadow-[0_20px_40px_rgba(0,0,0,0.35)]
  animate-float-x"
              >
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "conic-gradient(#3b82f6 0% 80%, rgba(255,255,255,0.25) 80% 100%)",
                    }}
                  />
                  <div className="absolute inset-[10px] bg-[#2b3a55] rounded-full flex items-center justify-center">
                    <span className="text-white text-lg font-semibold">
                      80%
                    </span>
                  </div>
                </div>

                {/* Text */}
                <p className="text-white text-lg leading-snug">
                  Retail, Manufacturing and Apparel Expertise
                </p>
              </div>
            </div>
          </div>
        </section>

        <MarqueeLogos duration={18} />
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">
                Our Expertise
              </h2>

              {/* Full-width testimonial band */}
              <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-blue-600 my-12">
                <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 text-center">
                  <p className="text-xl md:text-2xl lg:text-3xl font-medium italic text-white leading-relaxed">
                    “The support of Techative has been a game-changer for us”
                  </p>

                  <p className="mt-4 text-base md:text-lg text-blue-100 font-semibold">
                    — Naidu Hall, Apparel Manufacturing & Retail
                  </p>
                </div>
              </div>

              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Your ERP. Streamlined, Smart, and Built Around You
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card
                className="relative overflow-hidden rounded-xl border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundImage:
                    "url('https://s7d1.scene7.com/is/image/dmqualcommprod/on-device-generative-ai-with-sub-10-billion-parameter-models')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-black/50"></div>

                <CardContent className="relative z-10 pt-16 pb-16 text-center text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4 mx-auto backdrop-blur-sm">
                    <Database className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">
                    ERP Consultation & Implementation
                  </h3>
                  <p className="opacity-90 leading-relaxed">
                    Strategic ERP solutions tailored to streamline your business
                    operations.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="relative overflow-hidden rounded-xl border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundImage:
                    "url('https://tse4.mm.bing.net/th/id/OIP.W1-f7NC0pn1SiAZHBbMoMAHaEh?pid=ImgDet&w=203&h=124&c=7&o=7&rm=3')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-black/50"></div>

                <CardContent className="relative z-10 pt-16 pb-16 text-center text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4 mx-auto backdrop-blur-sm">
                    <Smartphone className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">
                    Mobile & Web Application Development
                  </h3>
                  <p className="opacity-90 leading-relaxed">
                    Custom applications built using modern and scalable
                    technologies.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="relative overflow-hidden rounded-xl border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundImage:
                    "url('https://tse1.mm.bing.net/th/id/OIP.ayIhUOf66mobsWFKH19u5gHaE7?w=1000&h=666&rs=1&pid=ImgDetMain&o=7&rm=3')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-black/50"></div>

                <CardContent className="relative z-10 pt-16 pb-16 text-center text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4 mx-auto backdrop-blur-sm">
                    <Code className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">
                    Standalone & Custom Product Development
                  </h3>
                  <p className="opacity-90 leading-relaxed">
                    Innovative product solutions tailored to your business
                    needs.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="relative overflow-hidden rounded-xl border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundImage:
                    "url('https://cdn.analyticsvidhya.com/wp-content/uploads/2024/05/IBM-granite-Foundation-Models-scaled.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-black/50"></div>

                <CardContent className="relative z-10 pt-16 pb-16 text-center text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4 mx-auto backdrop-blur-sm">
                    <Settings className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">
                    Technical Support & Optimization
                  </h3>
                  <p className="opacity-90 leading-relaxed">
                    Continuous support to keep your systems running at peak
                    performance.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <TechativeSuite />

        <ReputationSection />
        <TestimonialCompact />

        <CaseStudiesSection />
        <BlogPageClient />
        <FAQSection />
        <Contact />

        <section className="py-20 lg:py-28 bg-blue-200 text-white">
          <div className="bg-blue-200/20 text-blue-700 px-6 py-8 md:px-20 md:py-16 flex flex-col gap-10 items-center justify-center">
            <BlurText
              text="Ready to Collaborate With Us?"
              delay={150}
              animateBy="words"
              direction="top"
              className="font-bold whitespace-nowrap text-3xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight uppercase"
            />

            <div className="flex flex-col gap-4 text-gray-800 items-center justify-center w-full max-w-3xl text-center">
              <BlurText
                text={`If you already have an awesome idea for your project and do not know how to make it real? Don't worry we are here to help you realize your idea.`}
                delay={40}
                animateBy="words"
                direction="top"
                className="text-base md:text-xl text-center"
              />

              <Button
                variant="default"
                className="text-sm md:text-xl font-extrabold w-fit flex flex-row gap-2 items-center p-8 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg"
              >
                Let&apos;s Talk Now <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>
      </main>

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
              services that streamline operations, enhance efficiency, and drive
              growth.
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
              <li className="hover:text-gray-300 cursor-pointer">Review Us</li>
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
    </div>
  );
}
