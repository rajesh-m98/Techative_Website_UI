"use client";

import React, { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import localFont from "next/font/local";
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
  ChevronLeft,
  ChevronRight,
  Rocket,
  Layers,
  CheckCircle,
  Search,
  LayoutTemplate,
  Headphones,
  RefreshCcw,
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
import ScrollColorText from "@/components/animation/ScrollColorText";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import BlurText from "@/components/animation/BlurText";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const font = localFont({
  src: "./fonts/PlusJakartaSans-Regular.ttf",
  display: "swap",
});

function ExpertiseSection() {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const items = [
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
  ];

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      if (!card) return;

      // Initial tilted state
      gsap.set(card, {
        y: 120,
        rotate: index < 1 ? -10 : index > 1 ? 10 : 0,
      });

      // Scroll straighten
      gsap.to(card, {
        y: 0,
        rotate: 0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          end: "top 50%",
          scrub: true,
        },
      });
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section className="py-28 bg-white overflow-hidden">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-20">
        <ScrollColorText
          text="Building smarter solutions each business."
          className="text-3xl lg:text-5xl font-bold mb-4"
          fromColor="#00000055"
          toColor="#2563eb"
        />
        <p className="text-lg text-slate-600">
          We provide innovative and reliable solutions designed help modern.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {items.map((item, index) => (
          <div
            key={index}
            ref={(el) => el && (cardsRef.current[index] = el)}
            className="h-full"
          >
            <Card className="group relative h-full overflow-hidden rounded-2xl bg-slate-50 shadow-md transition-colors duration-300">
              {/* Hover BG (CENTER → OUT) */}
              <span
                className="
                  absolute inset-0 bg-blue-600
                  scale-y-0 origin-center
                  transition-transform duration-500 ease-out
                  group-hover:scale-y-100
                "
              />

              <CardContent className="relative z-10 flex h-full flex-col p-8 text-center">
                {/* Icon */}
                <div
                  className="
                    w-14 h-14 mx-auto mb-6 rounded-md
                    bg-white flex items-center justify-center
                    transition-all duration-500
                    group-hover:bg-white/20
                    group-hover:rotate-6
                    group-hover:scale-110
                  "
                >
                  <div className="text-blue-600 transition-colors duration-300 group-hover:text-white">
                    {item.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold mb-3 text-slate-900 transition-colors duration-300 group-hover:text-white">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 transition-colors duration-300 group-hover:text-blue-100">
                  {item.desc}
                </p>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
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
        <ScrollColorText
          text="Insights & Stories"
          className="text-3xl lg:text-5xl font-bold mb-2"
          fromColor="#00000055"
          toColor="#2563eb"
        />{" "}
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
type ClientLogo = {
  label: string;
  src: string;
};

const clientLogos: ClientLogo[] = [
  { label: "Sathya Agencies", src: assets?.images?.sathya },
  { label: "Pai International", src: assets?.images?.pai },
  { label: "Nandilath G Mart", src: assets?.images?.nandilath },
  { label: "Digi1", src: assets?.images?.digi1 },
  { label: "Naidu Hall", src: assets?.images?.naiduhall },
  { label: "Kitser", src: assets?.images?.kitser },
  { label: "Malabar Group", src: assets?.images?.malabar },
  { label: "Kothari Group", src: assets?.images?.kothari },
  { label: "Valli Steels", src: assets?.images?.valli },
  { label: "A1 Steels", src: assets?.images?.a1 },
  { label: "Angelform", src: assets?.images?.angel },
  { label: "KREA", src: assets?.images?.krea },
  { label: "IMRF", src: assets?.images?.imrf },
];

function ClientLogosGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Header animation
    gsap.fromTo(
      sectionRef.current.querySelector(".logos-header"),
      { y: 40, opacity: 0 },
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

    // Logos animation
    gsap.fromTo(
      logosRef.current,
      { opacity: 0, scale: 0.95, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        stagger: 0.06,
        duration: 0.5,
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
    <section ref={sectionRef} className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex justify-center mb-14 logos-header">
          <div className="rounded-full border border-blue-300 px-6 py-2">
            <span className="text-blue-700 font-semibold text-sm md:text-base">
              Trusted by Industry Leaders
            </span>
          </div>
        </div>

        {/* Logos Grid */}
        <div className="max-w-6xl mx-auto">
          <div
            className="
              grid
              grid-cols-2
              sm:grid-cols-3
              md:grid-cols-4
              lg:grid-cols-5
              gap-x-16
              gap-y-16
              place-items-center
            "
          >
            {clientLogos.map((logo, idx) => {
              const isExternal = /^https?:\/\//.test(logo.src);

              return (
                <div
                  key={idx}
                  ref={(el) => {
                    if (el) logosRef.current[idx] = el;
                  }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Logo */}
                  <Image
                    src={logo.src}
                    alt={logo.label}
                    width={200}
                    height={90}
                    className="object-contain max-h-[72px]"
                    unoptimized={isExternal}
                  />

                  {/* Company Name */}
                  <span className="mt-3 text-sm font-medium text-slate-700">
                    {logo.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TechativeSuite() {
  const cardsRef = useRef<HTMLDivElement[]>([]);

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

  /* 🔥 SCROLL ANIMATION */
  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      if (!card) return;

      // Initial tilted look
      gsap.set(card, {
        y: 120,
        rotate: index === 1 ? 0 : index < 1 ? -10 : 10,
      });

      // Scroll → straighten
      gsap.to(card, {
        y: 0,
        rotate: 0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          end: "top 50%",
          scrub: true,
        },
      });
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section id="learnmore" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADING */}
        <div className="text-center mb-16">
          <ScrollColorText
            text="Techative Suite"
            className="text-3xl lg:text-5xl font-bold mb-4"
            fromColor="#00000055"
            toColor="#2563eb"
          />
          <p className="text-slate-600">
            Modern, industry-ready ERP & automation solutions that elevate how
            businesses operate.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {suites.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                ref={(el) => el && (cardsRef.current[index] = el)}
                className="h-full"
              >
                <div
                  className="
                    group relative overflow-hidden
                    flex flex-col h-full
                    rounded-2xl p-8 text-center
                    border bg-white shadow-md
                  "
                >
                  {/* 🔵 HOVER BG (CENTER → OUT) */}
                  <span
                    className="
                      absolute inset-0
                      bg-blue-600
                      scale-y-0 origin-center
                      transition-transform duration-500 ease-out
                      group-hover:scale-y-100
                    "
                  />

                  {/* CONTENT */}
                  <div className="relative z-10 flex flex-col h-full">
                    {/* ICON */}
                    <div
                      className="
                        w-16 h-16 rounded-full
                        bg-blue-50
                        flex items-center justify-center
                        mx-auto mb-6
                        transition-all duration-500
                        group-hover:bg-white/20
                        group-hover:scale-110
                        group-hover:rotate-6
                      "
                    >
                      <Icon className="w-8 h-8 text-blue-600 transition-colors duration-300 group-hover:text-white" />
                    </div>

                    {/* TITLE */}
                    <h3 className="text-xl font-bold text-slate-900 mb-3 transition-colors duration-300 group-hover:text-white">
                      {item.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="text-slate-600 mb-6 text-sm transition-colors duration-300 group-hover:text-blue-100">
                      {item.description}
                    </p>

                    {/* TAGS */}
                    <div className="flex flex-wrap justify-center gap-2 mb-8">
                      {item.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="
                            px-3 py-1 text-xs rounded-full border
                            bg-slate-50 text-slate-700
                            transition-colors duration-300
                            group-hover:bg-white/20
                            group-hover:text-white
                            group-hover:border-white/30
                          "
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-auto">
                      <Link
                        href={item.cta}
                        className="
                          inline-flex items-center gap-2
                          text-blue-600 font-semibold text-sm
                          transition-colors duration-300
                          group-hover:text-white
                        "
                      >
                        See more
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
// components/WhyChooseTechative.tsx
function WhyChooseTechative() {
  const strengths = [
    {
      title: "Speed of Implementation",
      description: "9/10 of our clients go live faster than industry averages.",
      icon: Rocket,
    },
    {
      title: "End-to-End Expertise",
      description:
        "From consulting to implementation to support, we handle everything.",
      icon: Layers,
    },
    {
      title: "100% Implementation",
      description:
        "We never let any bottlenecks stand in the way of implementation.",
      icon: CheckCircle,
    },
    {
      title: "Pain Point Audit",
      description:
        "We connect at the end-user level to identify gaps and improvements.",
      icon: Search,
    },
    {
      title: "Proven Industry Templates",
      description: "15+ years of iterative R&D for faster deployments.",
      icon: LayoutTemplate,
    },
    {
      title: "Dedicated Support",
      description: "Support team that resolves queries in record time.",
      icon: Headphones,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <ScrollColorText
          text="Why Choose Techative."
          className="
    font-bold
    text-2xl
    sm:text-3xl
    md:text-4xl
    lg:text-5xl
    mb-8
    sm:mb-10
    lg:mb-12
    text-center
    leading-tight
  "
          fromColor="#00000055"
          toColor="#2563eb"
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="card relative rounded-2xl p-8 shadow-sm"
              >
                {/* ICON */}
                <div className="mb-6 flex justify-center">
                  <div className="icon-box">
                    <Icon className="icon" />
                  </div>
                </div>

                <h3 className="card-title text-lg font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="card-desc text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* CSS */}
      <style jsx>{`
        /* CARD */
        .card {
          position: relative;
          background: #ffffff;
          overflow: hidden;
          transition: box-shadow 0.3s ease;
        }

        .card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: #2563eb;
          transform: scaleY(0);
          transform-origin: center;
          transition: transform 0.5s ease;
          z-index: 0;
        }

        .card:hover::before {
          transform: scaleY(1);
        }

        .card > * {
          position: relative;
          z-index: 1;
        }

        .card:hover {
          box-shadow: 0 20px 40px rgba(37, 99, 235, 0.25);
        }

        /* ICON */
        .icon-box {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          background: #eff6ff;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.4s ease, background 0.4s ease;
        }

        .card:hover .icon-box {
          background: rgba(255, 255, 255, 0.15);
          transform: scale(1.15) rotate(6deg);
        }

        .icon {
          width: 22px;
          height: 22px;
          color: #2563eb;
          transition: color 0.3s ease;
        }

        .card:hover .icon {
          color: #ffffff;
        }

        /* TEXT COLORS */
        .card-title {
          color: #111827;
          transition: color 0.3s ease;
        }

        .card-desc {
          color: #4b5563;
          transition: color 0.3s ease;
        }

        .card:hover .card-title,
        .card:hover .card-desc {
          color: #e0e7ff;
        }
      `}</style>
    </section>
  );
}

// components/HowWeWork.tsx
function HowWeWork() {
  const steps = [
    {
      title: "Discovery",
      description: "Understanding your challenges and goals.",
      icon: Search,
    },
    {
      title: "Blueprinting",
      description: "Aligning ERP modules with your unique processes.",
      icon: Layers,
    },
    {
      title: "Implementation",
      description: "Fast, structured rollouts — cloud or on-premise.",
      icon: Rocket,
    },
    {
      title: "Support & Evolution",
      description: "Continuous optimization as your business grows.",
      icon: RefreshCcw,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <ScrollColorText
          text="How We Work"
          className="text-3xl lg:text-5xl font-bold mb-12"
          fromColor="#00000055"
          toColor="#2563eb"
        />
        <p className="text-gray-600 mb-12">
          From Consultation to Transformation — A Proven Process
        </p>

        {/* SINGLE LINE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={index} className="work-card relative rounded-2xl p-8">
                {/* ICON */}
                <div className="mb-5 flex justify-center">
                  <div className="icon-box">
                    <Icon className="icon" />
                  </div>
                </div>

                <h3 className="work-title text-xl font-semibold mb-2">
                  {step.title}
                </h3>
                <p className="work-desc text-sm">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        /* CARD */
        .work-card {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          overflow: hidden;
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .work-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: #2563eb;
          transform: scaleY(0);
          transform-origin: center;
          transition: transform 0.5s ease;
          z-index: 0;
        }

        .work-card:hover::before {
          transform: scaleY(1);
        }

        .work-card > * {
          position: relative;
          z-index: 1;
        }

        .work-card:hover {
          box-shadow: 0 20px 40px rgba(37, 99, 235, 0.25);
          border-color: #2563eb;
        }

        /* ICON */
        .icon-box {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          background: #eff6ff;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.4s ease, background 0.4s ease;
        }

        .work-card:hover .icon-box {
          background: rgba(255, 255, 255, 0.18);
          transform: scale(1.15) rotate(6deg);
        }

        .icon {
          width: 22px;
          height: 22px;
          color: #2563eb;
          transition: color 0.3s ease;
        }

        .work-card:hover .icon {
          color: #ffffff;
        }

        /* TEXT */
        .work-title {
          color: #111827;
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .work-desc {
          color: #4b5563;
          transition: color 0.3s ease;
        }

        .work-card:hover .work-title {
          color: #ffffff;
          transform: translateY(-2px);
        }

        .work-card:hover .work-desc {
          color: #e0e7ff;
        }
      `}</style>
    </section>
  );
}

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const formData = new FormData(e.currentTarget);

      const res = await fetch("/api/contactTeam", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed");

      setSuccess(true);
      e.currentTarget.reset();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-600">
            Get answers to your questions
          </h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Our clients turn to us to help them reimagine ways of working with
            technology.
          </p>
        </div>

        {/* Card */}
        <div className="border border-slate-200 rounded-2xl p-8 shadow-sm">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Name */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Name*
              </label>
              <input
                name="name"
                required
                placeholder="Name*"
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Email*
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="Email*"
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Organization */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Organization*
              </label>
              <input
                name="organization"
                required
                placeholder="Organization*"
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Industry */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Industry*
              </label>
              <input
                name="industry"
                required
                placeholder="Industry*"
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Contact Number */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Contact Number*
              </label>
              <input
                name="contactNumber"
                required
                placeholder="+1 234 567 890"
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Inquiry Type */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Inquiry Type*
              </label>
              <select
                name="inquiryType"
                required
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>General</option>
                <option>Sales</option>
                <option>Partnership</option>
              </select>
            </div>

            {/* Company Turnover */}
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-slate-900">
                Company Turnover*
              </label>
              <select
                name="companyTurnover"
                required
                className="mt-2 w-full h-14 rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select turnover range</option>
                <option>15Cr – 25Cr</option>
                <option>25Cr – 50Cr</option>
                <option>50Cr+</option>
              </select>
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-slate-900">
                Message
              </label>
              <textarea
                name="message"
                rows={7}
                placeholder="Write your message..."
                className="mt-2 w-full rounded-xl bg-[#F7F8F6] border border-slate-300 px-5 py-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Submit */}
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full px-8 py-3 text-sm shadow transition disabled:opacity-50"
              >
                {loading ? "Sending..." : "Submit"} <span>▸</span>
              </button>
            </div>

            {/* Status */}
            {success && (
              <p className="md:col-span-2 text-green-600 text-sm">
                Message sent successfully!
              </p>
            )}
            {error && (
              <p className="md:col-span-2 text-red-600 text-sm">{error}</p>
            )}
          </form>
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
          className="
    font-bold
    text-2xl sm:text-3xl md:text-4xl lg:text-4xl
    mb-8 sm:mb-10 lg:mb-12
    text-center
  "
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
function TestimonialCompact() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touched, setTouched] = useState(false);

  const testimonials = [
    {
      name: "Digi1 Electronics",
      role: "Leading Electronics Retailer in Maharashtra & Gujarat",
      image: "https://www.digi1.in/static/assets/img/digi1-logo.png",
      quote:
        "We are extremely pleased with the way Techative has implemented SAP in our organization. Their understanding of the domain and industry truly makes them stand out. The real-time reports and seamless third-party integrations have made the solution extremely useful. Our business and profitability have increased, and our pilferage is now zero. We strongly recommend Techative.",
    },
    {
      name: "Naidu Hall Family Store",
      role: "Legacy Apparel Retailer & Manufacturer in South India",
      image:
        "https://vnhnaiduhall.com/cdn/shop/files/Naiduhall.jpg?v=1667564629",
      quote:
        "As an 86-year-old fashion retail brand, we were looking for a robust ERP solution to seamlessly integrate our stores, warehouse, and back-office operations. Implementing SAP Business One HANA with Techative has been a game-changer. Inventory visibility, financial processes, and decision-making have improved significantly through real-time insights. The Techative team understood our unique needs and ensured a smooth implementation with reliable ongoing support.",
    },
    {
      name: "Nandilath G-Mart",
      role: "Leading Retail Electronics Giant in Kerala",
      image:
        "https://www.bing.com/th/id/OIP.XF0R8RZsQoevLpPN2MV9lgHaHa?w=194&h=211&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2",
      quote:
        "Techative stood out for us because of their strong command over SAP Business One and their experience with multi-store retail environments. Their structured approach—from process mapping to deployment—was clear and well planned. Post go-live, their support has been prompt and dependable. Data flow across outlets, warehouse, and head office is now consistent and reliable.",
    },
    {
      name: "Pai International",
      role: "Retail Electronics Giant in Karnataka",
      image:
        "https://play-lh.googleusercontent.com/69XxPkyEtA02uBBWJ6Y69k8s0-_ulj8SxJ1pdEXnRM9PZiDuaG5XPQYXtVQnXW6GOvWr",
      quote:
        "We have been working with Techative for over two years to implement SAP Business One across 200+ stores. They have been extremely professional, prompt, and cooperative, especially with third-party API integrations. Their industry knowledge and close collaboration have helped us continuously improve our business processes.",
    },
  ];

  /* AUTO SLIDE */
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const active = testimonials[activeIndex];

  return (
    <section id="test" className="bg-blue-100 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* LABEL */}
        <div className="flex justify-center mb-4 text-blue-600 text-sm font-semibold">
          ★ CLIENT TESTIMONIALS
        </div>

        <ScrollColorText
          text="Client Experiences Inspire"
          className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-2"
          fromColor="#00000055"
          toColor="#2563eb"
        />

        <ScrollColorText
          text="Business Trust"
          className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-14 sm:mb-20"
          fromColor="#00000055"
          toColor="#2563eb"
        />

        {/* SLIDER */}
        <div className="relative">
          {/* LEFT ARROW */}
          <button
            aria-label="Previous testimonial"
            onClick={() => {
              setTouched(true);
              setActiveIndex(
                (activeIndex - 1 + testimonials.length) % testimonials.length
              );
            }}
            className={`
              absolute left-2 sm:left-[-32px]
              top-1/2 -translate-y-1/2
              w-10 h-10 sm:w-14 sm:h-14
              rounded-full
              bg-white/90 backdrop-blur
              border border-slate-200
              shadow-lg
              flex items-center justify-center
              hover:bg-blue-600 hover:text-white
              transition-all duration-300
              z-20
              ${!touched ? "animate-pulse" : ""}
            `}
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* RIGHT ARROW */}
          <button
            aria-label="Next testimonial"
            onClick={() => {
              setTouched(true);
              setActiveIndex((activeIndex + 1) % testimonials.length);
            }}
            className={`
              absolute right-2 sm:right-[-32px]
              top-1/2 -translate-y-1/2
              w-10 h-10 sm:w-14 sm:h-14
              rounded-full
              bg-white/90 backdrop-blur
              border border-slate-200
              shadow-lg
              flex items-center justify-center
              hover:bg-blue-600 hover:text-white
              transition-all duration-300
              z-20
              ${!touched ? "animate-pulse" : ""}
            `}
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* CARD */}
          <div className="relative mx-auto max-w-4xl bg-white rounded-3xl border border-slate-200 shadow-[0_20px_60px_rgba(0,0,0,0.08)] px-4 sm:px-6 py-6">
            {/* LOGOS */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className={`
                    w-14 h-14 sm:w-16 sm:h-16
                    rounded-full
                    bg-white
                    border-2
                    flex items-center justify-center
                    shadow-md
                    transition-all
                    ${
                      i === activeIndex
                        ? "border-blue-600 scale-110 z-20"
                        : "border-slate-200 -ml-4 opacity-60"
                    }
                  `}
                >
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={64}
                    height={64}
                    className={`object-contain p-2 transition-all ${
                      i === activeIndex ? "grayscale-0" : "grayscale"
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* CONTENT */}
            <div className="bg-slate-50 rounded-2xl px-6 sm:px-16 py-12 sm:py-20 text-center">
              <p className="text-base sm:text-lg text-slate-800 leading-relaxed mb-8 sm:mb-10">
                {active.quote}
              </p>

              <p className="font-semibold text-slate-900">{active.name}</p>
              <p className="text-sm text-slate-500">{active.role}</p>
            </div>
          </div>
        </div>

        {/* DOTS */}
        <div className="flex justify-center gap-3 mt-8 sm:mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-3 h-3 rounded-full transition ${
                activeIndex === i
                  ? "bg-blue-600 scale-125"
                  : "bg-slate-300 hover:bg-blue-400"
              }`}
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
      <header
        ref={headerRef}
        className="fixed top-0 z-50 bg-gradient-to-r from-[#0f172a] to-[#1e293b] w-screen"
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
            <Link href="#test" className="hover:text-blue-400 transition">
              Testmonials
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
          className="relative min-h-[100vh] w-full overflow-hidden bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://ex-coders.com/html/brevon/assets/img/home-1/hero/hero-bg.jpg')",
          }}
        >
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 items-center min-h-[100vh]">
            {/* LEFT CONTENT */}
            <div className="space-y-8">
              <BlurText
                text="SAP B1 Solutions, the Way Your Business Thinks"
                delay={150}
                animateBy="words"
                direction="top"
                className="text-white text-4xl md:text-5xl xl:text-6xl font-bold leading-tight"
              />

              <p className="text-gray-300 max-w-lg">
                15+ years specializing in SAP Business One for Retail,
                Manufacturing, and Apparel industries
              </p>

              <Link href="#learnmore">
                <button className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 transition mt-4 px-6 py-3 rounded-full text-white font-semibold shadow-lg">
                  <span className="w-6 h-6 flex items-center justify-center bg-black/20 rounded-full">
                    ↗
                  </span>
                  Learn More
                </button>
              </Link>

              <div className="flex items-center gap-4 pt-6">
                <div className="flex -space-x-3">
                  {clientLogos.slice(0, 4).map((logo, index) => (
                    <div
                      key={index}
                      className="relative w-10 h-10 border border-[#0b1630] bg-white rounded-full overflow-hidden"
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

                <p className="text-white font-semibold">
                  Trusted by leading brands
                </p>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="relative mt-16 lg:mt-0 flex flex-col items-center lg:block">
              {/* WATERMARK — DESKTOP ONLY */}
              <h2
                className="
          hidden lg:block
          absolute right-[-290px] top-48 -translate-y-1/2
          text-[100px] xl:text-[240px]
          font-extrabold text-white/10
          leading-none select-none whitespace-nowrap
          z-20
        "
              >
                Techati
              </h2>

              {/* HERO IMAGE */}
              <Image
                src="https://ex-coders.com/html/brevon/assets/img/home-1/hero/hero-1.png"
                alt="Corporate business executive"
                width={680}
                height={980}
                priority
                className="
          relative z-10
          w-full
          max-w-[260px] sm:max-w-[320px] lg:max-w-[520px]
          object-contain
          drop-shadow-2xl
          mx-auto lg:ml-auto
        "
              />

              <div
                className="
          relative lg:absolute
          mt-4 lg:mt-0
          lg:top-[390px] lg:left-6
          z-20
          flex items-center gap-2
          bg-[#2b3a55]/60 backdrop-blur-md
          px-4 py-2 rounded-md
          shadow-[0_10px_30px_rgba(0,0,0,0.25)]
          animate-float
          mx-auto lg:mx-0
          w-fit
        "
              >
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500">
                  ✓
                </span>
                <span className="text-sm font-medium text-white tracking-tight">
                  15+ Years Experience
                </span>
              </div>

              {/* PROGRESS CARD — FULLY ROUNDED, STACKED ON MOBILE */}
              <div
                className="
          relative lg:absolute
          mt-3 lg:mt-0
          lg:bottom-24 lg:right-0
          z-20
          flex items-center gap-3
          bg-[#2b3a55]/90 backdrop-blur-md
          px-5 py-4
        
          shadow-[0_12px_24px_rgba(0,0,0,0.35)]
          animate-float-x
          mx-auto lg:mx-0
          max-w-[320px]
        "
              >
                {/* 80% CIRCLE — UNCHANGED */}
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <div
                    className="absolute inset-0 rounded-3xl"
                    style={{
                      background:
                        "conic-gradient(#3b82f6 0% 80%, rgba(255,255,255,0.25) 80% 100%)",
                    }}
                  />
                  <div className="absolute inset-[6px] bg-[#2b3a55] rounded-3xl flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      80%
                    </span>
                  </div>
                </div>

                <p className="text-white text-sm leading-snug">
                  Retail, Manufacturing and Apparel Expertise
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-blue-600 ">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 text-center">
            <p className="text-xl md:text-2xl lg:text-3xl font-medium italic text-white leading-relaxed">
              “They helped us better our business processes through their
              knowledge of the industry”
            </p>

            <p className="mt-4 text-base md:text-lg text-blue-100 font-semibold">
              — Pai International – 200+ Retail Stores
            </p>
          </div>
        </div> */}

        <ClientLogosGrid />
        <WhyChooseTechative />
        <HowWeWork />
        <ExpertiseSection />

        <TechativeSuite />

        <TestimonialCompact />

        <CaseStudiesSection />

        <BlogPageClient />
        <section className="py-20 lg:py-28 bg-blue-200">
          <div className="bg-blue-200/20 px-6 py-8 md:px-20 md:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
              {/* Left Image */}
              <div className="flex justify-center lg:justify-start">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                  alt="Team collaboration"
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-xl object-cover"
                  priority
                />
              </div>

              {/* Right Content */}
              <div className="flex flex-col gap-8 items-center lg:items-start text-center lg:text-left">
                <BlurText
                  text="Ready to Collaborate With Us?"
                  delay={150}
                  animateBy="words"
                  direction="top"
                  className="font-bold whitespace-nowrap text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight uppercase text-blue-700"
                />

                <p className="text-base md:text-lg text-gray-800 max-w-xl">
                  If you have a project or need help with ERP, cloud migration
                  or product engineering, let’s talk. We love solving messy
                  problems.
                </p>

                <Button
                  asChild
                  variant="default"
                  id="contact-button"
                  className="text-sm md:text-lg font-extrabold flex gap-2 items-center px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg"
                >
                  <a href="#contact">
                    Get in touch <ArrowRight className="w-5 h-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
        <FAQSection />
        <Contact />
      </main>

      <div className="relative z-30">
        <div className="bg-blue-700 z-50 text-white mx-auto px-6 lg:px-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 py-12 border-b border-white/20">
          {/* BRAND */}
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

          {/* INDUSTRY */}
          <div className="flex flex-col gap-8">
            <h3 className="font-semibold text-lg mb-4 text-white">Industry</h3>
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

          {/* QUICK LINKS */}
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

          {/* CONTACT */}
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
                  11/6, MKN Rd, Ramapuram, Thiruvalluvar Nagar, Alandur,
                  Chennai, Tamil Nadu 600016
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

        {/* BOTTOM BAR */}
        <div className="w-full z-50 bg-blue-700 text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-10 border-t border-white/20">
            <p className="text-sm">
              © Techative Solutions Private Limited 2025 All Rights Reserved
            </p>

            {/* SOCIAL LINKS */}
            <div className="flex flex-row gap-4">
              <a
                href="https://www.instagram.com/techativesolutions/"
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
            </div>
          </div>
        </div>

        {/* STICKY BRAND WATERMARK */}
        <div className="sticky bottom-0 bg-white -z-10">
          <div className="bg-white h-60 md:h-72 flex items-end justify-center relative overflow-hidden">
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
