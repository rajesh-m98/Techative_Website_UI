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
import "swiper/css";
import "swiper/css/pagination";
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
  Store,
  Factory,
  Shirt,
  ChevronDown,
  Menu,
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
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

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

  const filteredBlogs = useMemo(() => blogs, [blogs]);

  return (
    <main className="bg-white">
      <section className="bg-white text-black py-20 text-center">
        <h1 className="text-4xl lg:text-5xl font-bold">Insights & Stories</h1>
        <p className="text-slate-900 mt-3">Technology & ERP insights</p>
      </section>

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
type LogoGroup = {
  title: string;
  logos: string[];
};

const logoGroups: LogoGroup[] = [
  {
    title: "Retail",
    logos: [
      assets?.images?.pai, // Pai International
      assets?.images?.sathya, // Sathya Agencies
      assets?.images?.nandilath, // Nandilath G-Mart
      assets?.images?.digi1, // Digi1 Electronics
      assets?.images?.naiduhall, // Naidu Hall Family Store
      assets?.images?.kitser, // Kitser Modular Kitchen
    ],
  },
  {
    title: "Manufacturing",
    logos: [
      assets?.images?.malabar, // Malabar Group
      assets?.images?.kothari, // Kothari Group
      assets?.images?.valli, // Valli Steels
      assets?.images?.a1, // A1 Steels
    ],
  },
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

function TechativeSuite() {
  const suites = [
    {
      title: "End-to-End Retail Automation",
      description:
        "Techative Retail ERP connects your entire retail ecosystem — real-time sales, inventory, finance, promotions, and vendor operations.",
      icon: Store,
      tags: [
        "Online POS",
        "Hybrid POS",
        "Dynamic Promotions",
        "Vendor Rebate Automation",
        "ROL & Inventory",
        "Defective Management",
        "Salesperson App",
      ],
      cta: "/industries/retail-erp",
    },
    {
      title: "Core Manufacturing ERP",
      description:
        "A comprehensive ERP suite offering complete visibility from procurement to finished goods, ensuring optimized production & process flow.",
      icon: Factory,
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
      cta: "/industries/manufacturing-erp",
    },
    {
      title: "Core Apparel ERP Suite",
      description:
        "Built on SAP Business One, designed for apparel manufacturing — PLM, line balancing, subcontracting, quality control and real-time visibility.",
      icon: Shirt,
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
      cta: "/industries/apparel-erp",
    },
  ];

  return (
    <section id="learnmore" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4 text-center">
          Techative Suite
        </h2>

        {/* Quote band */}
        <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-blue-600 my-12">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 text-center">
            <p className="text-xl md:text-2xl lg:text-3xl font-medium italic text-white leading-relaxed">
              “Our business and profitability have increased because of
              Techative”
            </p>
            <p className="mt-4 text-base md:text-lg text-blue-100 font-semibold">
              Digi1 – 40 Retail Stores in Maharashtra and Gujarat
            </p>
          </div>
        </div>

        <p className="text-slate-600 mb-10 text-center">
          Modern, industry-ready ERP & automation solutions that elevate how
          businesses operate.
        </p>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {suites.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex flex-col rounded-2xl p-8 text-center border bg-white shadow-md
                  hover:border-blue-500 hover:shadow-blue-200 transition-all duration-300"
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
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full border bg-slate-50 text-slate-700
                        hover:bg-blue-100 hover:text-blue-600 transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-auto">
                  <Link
                    href={item.cta}
                    className="inline-flex items-center justify-center gap-2
                      text-blue-600 font-semibold text-sm
                      hover:text-blue-700 transition"
                  >
                    See more
                    <span aria-hidden>→</span>
                  </Link>
                </div>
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

  return (
    <div id="contact" className="min-h-screen bg-blue-500 font-geist">
      <main>
        <section id="call" className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-blue-500">
                Get answers to your questions
              </h1>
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
function TestimonialCompact() {
  const totalDots = 3;
  const [activeIndex, setActiveIndex] = useState(0);

  const cardWidth = 360 + 32; // width + gap

  const testimonials = [
    {
      name: "Nandilath G Mart",
      role: "Retail Giant in Kerala",
      title: "A Structured & Dependable Technology Partner",
      image:
        "https://th.bing.com/th/id/OIP.i4YH9hPP_yM3nXMIQDDkQwHaLL?w=115&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1",
      quote:
        "Techative stood out for us because of their strong command over SAP Business One and their experience handling multi-store retail environments. Their structured approach ensured smooth adoption across 60+ outlets.",
    },
    {
      name: "CTO",
      role: "Healthtech Company",
      title: "Quality You Can Count On",
      image:
        "https://th.bing.com/th/id/OIP.i4YH9hPP_yM3nXMIQDDkQwHaLL?w=115&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1",
      quote:
        "Robust, reliable, and performance-driven. The support team is responsive and knowledgeable.",
    },
    {
      name: "VP, Product",
      role: "SaaS Company",
      title: "Built for Performance",
      image:
        "https://th.bing.com/th/id/OIP.i4YH9hPP_yM3nXMIQDDkQwHaLL?w=115&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1",
      quote:
        "From deployment to daily use, the experience has been smooth and efficient.",
    },
    {
      name: "Head of IT",
      role: "Retail Enterprise",
      title: "Reliable at Scale",
      image:
        "https://th.bing.com/th/id/OIP.i4YH9hPP_yM3nXMIQDDkQwHaLL?w=115&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1",
      quote:
        "Stable systems, consistent data flow, and excellent reporting clarity across locations.",
    },
  ];

  // ✅ AUTO SCROLL
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === totalDots - 1 ? 0 : prev + 1));
    }, 4000); // change speed here

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-4 text-blue-700 max-w-2xl mx-auto">
            Hear from teams who rely on our solutions at scale
          </p>
        </div>

        {/* Carousel Viewport */}
        <div className="overflow-hidden pt-12">
          <div
            className="flex gap-8 transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${activeIndex * cardWidth}px)`,
            }}
          >
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="relative flex-shrink-0 w-[360px]
                bg-white rounded-3xl border border-blue-100
                shadow-xl p-8 flex flex-col"
              >
                {/* Avatar */}
                <div className="absolute -top-10 left-8">
                  <div className="w-16 h-16 rounded-full border-4 border-blue-600 bg-white overflow-hidden shadow-md">
                    <Image
                      src={t.image}
                      alt={t.name}
                      width={64}
                      height={64}
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mt-8 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      viewBox="0 0 20 20"
                      className="w-5 h-5 text-blue-500"
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.174c.969 0 1.371 1.24.588 1.81l-3.377 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.377-2.454a1 1 0 00-1.176 0l-3.377 2.454c-.784.57-1.838-.196-1.539-1.118l1.286-3.966a1 1 0 00-.363-1.118L2.098 9.394c-.783-.57-.38-1.81.588-1.81h4.174a1 1 0 00.95-.69l1.286-3.967z" />
                    </svg>
                  ))}
                </div>

                <h4 className="text-lg font-semibold text-blue-900 mb-4">
                  {t.title}
                </h4>

                <p className="text-slate-700 leading-relaxed flex-grow mb-6">
                  {t.quote}
                </p>

                <div className="pt-4 border-t border-blue-100">
                  <p className="text-sm font-semibold text-blue-900">
                    {t.name}
                  </p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {[...Array(totalDots)].map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                activeIndex === i
                  ? "bg-blue-600 scale-125"
                  : "bg-blue-200 hover:bg-blue-400"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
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
  { label: "Digi1", src: assets?.images?.malabar }, // replace if available
  { label: "Naidu Hall", src: assets?.images?.naiduhall },
  { label: "Malabar Group", src: assets?.images?.maharastra }, // replace if available
];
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

/* ---------------- HOME ---------------- */
export default function Home(): JSX.Element {
  const router = useRouter();

  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<
    "about" | "industries" | "insights" | null
  >(null);

  const headerRef = useRef<HTMLElement | null>(null);

  /* SCROLL EFFECT */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* CLOSE DROPDOWN ON OUTSIDE CLICK */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggle = (menu: "about" | "industries" | "insights") => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  return (
    <div className={`${font.className} min-h-screen bg-white`}>
      <header
        ref={headerRef}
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

      <main>
        <section
          className="relative min-h-[90vh] w-full overflow-hidden bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://ex-coders.com/html/brevon/assets/img/home-1/hero/hero-bg.jpg')",
          }}
        >
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 items-center min-h-[90vh]">
            {/* LEFT CONTENT */}
            <div className="space-y-8">
              <h1
                className="text-white text-4xl md:text-5xl xl:text-6xl font-bold leading-tight animate-slide-in-left"
                style={{ animationDelay: "0s" }}
              >
                SAP B1 Solutions, the Way Your Business Thinks
              </h1>

              <p
                className="text-gray-300 max-w-lg mb-4 animate-slide-in-left"
                style={{ animationDelay: "0.2s" }}
              >
                15+ years specializing in SAP Business One for Retail,
                Manufacturing, and Apparel industries
              </p>

              <Link href="#learnmore">
                <button
                  className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 transition mt-4 px-6 py-3 rounded-full text-white font-semibold shadow-lg animate-slide-in-left"
                  style={{ animationDelay: "0.4s" }}
                >
                  <span className="w-6 h-6 flex items-center justify-center bg-black/20 rounded-full">
                    ↗
                  </span>
                  Learn More
                </button>
              </Link>

              <div
                className="flex items-center gap-4 pt-6 animate-slide-in-left"
                style={{ animationDelay: "0.6s" }}
              >
                <div className="flex -space-x-3">
                  {clientLogos.slice(0, 4).map((logo, index) => (
                    <div
                      key={index}
                      className="relative w-10 h-10 border border-[#0b1630] overflow-hidden bg-white rounded-full"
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
                </div>

                <p className="text-white">
                  <span className="font-bold text-xl">
                    Trusted by leading brands
                  </span>
                </p>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="relative hidden lg:block">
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

              {/* Floating Badge */}
              <div
                className="absolute top-[390px] left-6 z-20 flex items-center gap-2
              bg-[#2b3a55]/60 backdrop-blur-md
              px-4 py-2 rounded-md
              shadow-[0_10px_30px_rgba(0,0,0,0.25)]
              animate-float"
              >
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500">
                  ✓
                </span>
                <span className="text-sm font-medium text-white tracking-tight">
                  15+ Years Experience
                </span>
              </div>

              {/* Progress Card */}
              <div
                className="absolute z-20 bottom-24 right-0 flex items-center gap-3
              bg-[#2b3a55]/90 backdrop-blur-md
              px-4 py-3 rounded-lg
              shadow-[0_12px_24px_rgba(0,0,0,0.35)]
              animate-float-x"
              >
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "conic-gradient(#3b82f6 0% 80%, rgba(255,255,255,0.25) 80% 100%)",
                    }}
                  />
                  <div className="absolute inset-[6px] bg-[#2b3a55] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      80%
                    </span>
                  </div>
                </div>

                <p className="text-white text-sm leading-snug max-w-[180px]">
                  Retail, Manufacturing and Apparel Expertise
                </p>
              </div>
            </div>
          </div>
        </section>
        <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-blue-600 ">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 text-center">
            <p className="text-xl md:text-2xl lg:text-3xl font-medium italic text-white leading-relaxed">
              “They helped us better our business processes through their
              knowledge of the industry”
            </p>

            <p className="mt-4 text-base md:text-lg text-blue-100 font-semibold">
              — Pai International – 200+ Retail Stores
            </p>
          </div>
        </div>

        <ClientLogosGrid />
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Heading */}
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

            {/* Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <Database className="h-6 w-6" />,
                  title: "ERP Consultation & Implementation",
                  desc: "Strategic ERP solutions tailored to streamline your business operations.",
                },
                {
                  icon: <Smartphone className="h-6 w-6" />,
                  title: "Mobile & Web Application Development",
                  desc: "Custom applications built using modern and scalable technologies.",
                },
                {
                  icon: <Code className="h-6 w-6" />,
                  title: "Standalone & Custom Product Development",
                  desc: "Innovative product solutions tailored to your business needs.",
                },
                {
                  icon: <Settings className="h-6 w-6" />,
                  title: "Technical Support & Optimization",
                  desc: "Continuous support to keep your systems running at peak performance.",
                },
              ].map((item, index) => (
                <Card
                  key={index}
                  className="
            group
            rounded-2xl
            border border-slate-200
            bg-white
            shadow-sm
            transition-all duration-300
            hover:-translate-y-1
            hover:bg-blue-600
            hover:border-blue-600
            hover:shadow-xl
          "
                >
                  <CardContent className="p-8 text-center">
                    {/* Icon */}
                    <div
                      className="
                w-14 h-14 mx-auto mb-6 rounded-full
                bg-blue-50
                flex items-center justify-center
                transition-colors duration-300
                group-hover:bg-white/20
              "
                    >
                      <div className="text-blue-600 transition-colors duration-300 group-hover:text-white">
                        {item.icon}
                      </div>
                    </div>

                    {/* Title */}
                    <h3
                      className="
                text-xl font-semibold mb-3
                text-slate-900
                transition-colors duration-300
                group-hover:text-white
              "
                    >
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="
                text-slate-600 leading-relaxed
                transition-colors duration-300
                group-hover:text-blue-100
              "
                    >
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <TechativeSuite />

        <TestimonialCompact />

        <CaseStudiesSection />

        <BlogPageClient />
        <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-blue-600 my-12">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 text-center">
            <p className="text-xl md:text-2xl lg:text-3xl font-medium italic text-white leading-relaxed">
              “From process mapping to deployment—was clear, well-planned and
              structures”
            </p>

            <p className="mt-4 text-base md:text-lg text-blue-100 font-semibold">
              Nandilath G mart – Retail Giant in Kerala | 60+ Outlets.
            </p>
          </div>
        </div>

        <FAQSection />
        <Contact />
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

        <div className="sticky bottom-0  bg-white -z-10">
          <div className="bg-white h-60 md:h-72 flex items-end justify-center relative overflow-hidden ">
            <h1
              className="pointer-events-none select-none absolute left-1/2 top-6 md:top-1/2 transform -translate-x-1/2 md:-translate-y-1/2
  text-[4rem] md:text-[10rem] lg:text-[12rem] font-bold tracking-wider text-blue-700 whitespace-nowrap uppercase"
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
