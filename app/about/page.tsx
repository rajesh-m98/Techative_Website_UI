"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import localFont from "next/font/local";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Calendar,
  Users,
  Briefcase,
  Layers,
  Phone,
  Mail,
  FileText,
  Newspaper,
  Database,
  Smartphone,
  Settings,
  Code,
} from "lucide-react";

import { assets } from "@/app/assets";
import { CaseStudyItem } from "@/services/models/casestudy.models";
import { getAllCasestudy } from "@/services/casestudy.service";
import TablePaginations from "@/components/common/TablePagination";
import { FaqItem } from "@/services/models/faq.models";
import { getAllFaq } from "@/services/faq.service";
import ProjectForm from "@/components/contact/ProjectForm";
import { cn } from "@/lib/utils";
import PageTitleContent from "@/components/common/page-title-content";
import { getAllBlogs } from "@/services/blog.service";
import { useToast } from "@/hooks/use-toast";
import { BlogItem } from "@/services/models/blog.models";

const font = localFont({
  src: "../fonts/PlusJakartaSans-Regular.ttf",
  display: "swap",
});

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

// small utility used by BlurText in the original file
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

const BlurText: React.FC<{
  text?: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  threshold?: number;
  rootMargin?: string;
  animationFrom?: Record<string, string | number>;
  animationTo?: Array<Record<string, string | number>>;
  easing?: (t: number) => number;
  onAnimationComplete?: () => void;
  stepDuration?: number;
}> = ({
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

  const defaultFrom =
    direction === "top"
      ? { filter: "blur(10px)", opacity: 0, y: -50 }
      : { filter: "blur(10px)", opacity: 0, y: 50 };
  const defaultTo = [
    { filter: "blur(5px)", opacity: 0.5, y: direction === "top" ? 5 : -5 },
    { filter: "blur(0px)", opacity: 1, y: 0 },
  ];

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

export default function AboutPage(): JSX.Element {
  const router = useRouter();

  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<
    "about" | "services" | "industries" | "insights" | null
  >(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const headerRef = useRef<HTMLElement | null>(null);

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
      <Head>
        <title>
          About Techative Solutions | Retail and Apparel ERP with 15+ years of
          experience
        </title>
        <meta
          name="description"
          content="Techative Solutions delivers end-to-end ERP consulting, implementation, and support for Retail, Manufacturing, and Apparel sectors. 15+ years of experience in driving measurable business outcomes."
        />
      </Head>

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

      <main>
        {/* Hero */}
        <section className="relative h-[70vh] w-full overflow-hidden flex items-center bg-gradient-to-br from-black to-slate-900">
          <div className="absolute inset-0 opacity-20 bg-[url('/images/about-hero.jpg')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-black/60"></div>

          <div className="relative z-10 max-w-7xl w-full  mx-auto px-6 lg:px-12">
            <div className="w-full space-y-6 mx-auto text-left text-white">
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                Their understanding of the domain and industry makes them stand
                out.
              </h1>

              <h2 className="mt-4 text-xl lg:text-2xl font-semibold text-white">
                -Digi1 Electronics — 40+ outlets in Maharashtra and Gujarat
              </h2>

              <p className="text-lg lg:text-xl text-gray-200 leading-relaxed opacity-95">
                Technology meets practical business wisdom — we build ERP
                systems that think like your business, not like software
                manuals. For retailers, manufacturers and apparel brands, we
                deliver practical ERP that drives measurable ROI.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  size="lg"
                  onClick={() => router.push("/contact")}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
                >
                  Meet our experts
                </Button>

                <Link
                  href="/contact"
                  className="inline-flex items-center text-sm font-semibold text-white/90 hover:text-white"
                >
                  Our leadership <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Our Story */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                They understood our unique business needs, ensured smooth
                implementation, and continue to provide reliable support.
              </h2>

              <p className="text-slate-600 mb-5 text-lg leading-relaxed">
                Techative Solutions was founded with a simple belief — ERP
                systems should empower business growth, not slow it down. Over
                15 years, our team has worked with dozens of organisations
                across Retail, Manufacturing, Apparel Manufacturing and Trading,
                helping them modernize operations, streamline processes, and
                make confident business decisions.
              </p>

              <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                We’ve built ERP systems that think like your business, not like
                software manuals — blending consulting intelligence with deep
                technical expertise in SAP Business One and Oracle NetSuite.
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg"
              >
                👉 Meet Our Experts →
              </Link>
            </div>
          </div>
        </section>

        <MarqueeLogos duration={18} />
        {/* Section: Mission & Philosophy */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">
                Every business has its own DNA — and so should its ERP.
              </h2>
              <p className="text-slate-600 max-w-3xl mx-auto">
                We Don’t Just Implement ERP — We Enable Transformation. Our
                mission is to help leadership teams translate their business
                vision into technology systems that actually deliver measurable
                ROI. We combine the agility of a tech startup with the
                discipline of enterprise consulting.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-white rounded-lg shadow">
                <h3 className="font-semibold mb-2">Tailored, not templated</h3>
                <p className="text-sm text-slate-600">
                  We design workflows and configurations that map to your unique
                  processes — not the other way around.
                </p>
              </div>

              <div className="p-6 bg-white rounded-lg shadow">
                <h3 className="font-semibold mb-2">Scalable, not static</h3>
                <p className="text-sm text-slate-600">
                  Solutions that grow with your business — from single store
                  setups to multi-location enterprise landscapes.
                </p>
              </div>

              <div className="p-6 bg-white rounded-lg shadow">
                <h3 className="font-semibold mb-2">
                  Collaborative, not transactional
                </h3>
                <p className="text-sm text-slate-600">
                  We partner with your leadership and operations teams to ensure
                  adoption and outcomes, not just deployments.
                </p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg"
              >
                👉 Schedule a Strategy Session →
              </Link>
            </div>
          </div>
        </section>

        <ReputationSection />

        <CaseStudiesSection />
        <BlogPageClient />
        <FAQSection />
        <Contact />
        {/* <section className="py-20 lg:py-28 bg-blue-200 text-white">
          <div className="bg-blue-200/20 text-blue-700 px-6 py-8 md:px-20 md:py-16 flex flex-col gap-10 items-center justify-center">
            <BlurText
              text="Ready to collaborate?"
              delay={150}
              animateBy="words"
              direction="top"
              className="font-bold whitespace-nowrap text-3xl md:text-5xl lg:text-6xl leading-tight uppercase"
            />

            <div className="flex flex-col gap-4 text-gray-800 items-center justify-center w-full max-w-3xl text-center">
              <p className="text-base md:text-lg text-center">
                If you have a project or need help with ERP, cloud migration or
                product engineering, let’s talk. We love solving messy problems.
              </p>

              <Button
                variant="default"
                className="text-sm md:text-lg font-extrabold w-fit flex flex-row gap-2 items-center p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg"
                onClick={() => router.push("/contact")}
              >
                Get in touch <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </section> */}
      </main>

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
    </div>
  );
}
