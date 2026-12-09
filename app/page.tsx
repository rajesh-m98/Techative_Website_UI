"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import localFont from "next/font/local";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import "swiper/css";
import "swiper/css/pagination";
import HeroBg from "@/public/images/HeroBg.jpg";
import HeroImage from "@/public/images/HeroImage.png";
import {
  ArrowRight,
  Code,
  Database,
  Smartphone,
  Settings,
  Store,
  Factory,
  Shirt,
  ChevronDown,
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
import ScrollColorText from "@/components/animation/ScrollColorText";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import BlurText from "@/components/animation/BlurText";
import { Button } from "@/components/ui/button";
import Header from "@/components/common/header";
import Contact from "@/components/common/contact";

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
                    href={`/insights/blog/${blog.id}`}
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
  { label: "IFMR", src: assets?.images?.imrf },
  { label: "Maharashtra Electronics Corporation", src: assets?.images?.mec },
  { label: "Giri Tradings", src: assets?.images?.giri },
  { label: "National Radio Electronics", src: assets?.images?.nre },
  { label: "Kwality Coil Products", src: assets?.images?.kcpl },
  { label: "VSL Constructions", src: assets?.images?.vslIndia },
  { label: "Within", src: assets?.images?.within },
];

function SAPSolutions() {
  const solutions = [
    {
      title: "SAP Business One",
      description:
        "Welcome to Techative Solutions Private Limited, your trusted partner for SAP Business One solutions. We specialize in delivering comprehensive, customized SAP B1 services that streamline operations, enhance efficiency, and drive growth.",
      icon: "https://png.pngitem.com/pimgs/s/197-1977851_sap-business-one-logo-png-transparent-png.png",
    },
    {
      title: "SAP Business One HANA",
      description:
        "SAP Business One HANA is a powerful business management solution specifically designed for SMEs that leverages the in-memory computing capabilities of the SAP HANA platform.",
      icon: "https://tse4.mm.bing.net/th/id/OIP.UOaf9M5r4EA7lJcJFdx5QwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
  ];

  return (
    <section className="py-20 bg-[#f4fbfb]">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollColorText
          text="Our Expertise"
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
        <div className="grid gap-8 md:grid-cols-2">
          {solutions.map((item, index) => (
            <div
              key={index}
              className="solution-card relative rounded-2xl p-8 bg-white shadow-sm overflow-hidden"
            >
              {/* CONTENT */}
              <div className="max-w-[75%] relative z-10">
                <h3 className="text-lg font-semibold mb-3">{item.title}</h3>

                <p className="text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* ICON */}
              <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10">
                <div className="icon-circle">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={26}
                    height={26}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS */}
      <style jsx>{`
        .solution-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: #2563eb;
          transform: scaleY(0);
          transform-origin: center;
          transition: transform 0.45s ease;
          z-index: 0;
        }

        .solution-card:hover::before {
          transform: scaleY(1);
        }

        .solution-card h3,
        .solution-card p {
          color: #111827;
          transition: color 0.3s ease;
        }

        /* READ MORE DEFAULT */
        .read-more {
          color: #2563eb;
          transition: color 0.3s ease;
        }

        /* READ MORE ON HOVER */
        .solution-card:hover .read-more {
          color: #ffffff;
        }

        .solution-card:hover h3,
        .solution-card:hover p {
          color: #e0e7ff;
        }

        .icon-circle {
          width: 56px;
          height: 56px;
          border-radius: 9999px;
          background: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          transition:
            transform 0.4s ease,
            background 0.4s ease;
        }

        .solution-card:hover .icon-circle {
          background: rgba(255, 255, 255, 0.15);
          transform: scale(1.15);
        }
      `}</style>
    </section>
  );
}





function ClientLogosGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".logos-header",
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        logosRef.current,
        { opacity: 0, y: 15, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.04,
          duration: 0.5,
          ease: "power3.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="clients"
      ref={sectionRef}
      className="
        relative
        left-1/2
        w-screen
        -translate-x-1/2
        min-h-[calc(100svh-86px)]
        scroll-mt-[86px]
        flex
        items-center
        justify-center
        overflow-hidden
        bg-gradient-to-br
        from-slate-100
        via-blue-50
        to-indigo-100
        px-5
        py-6
      "
    >
      {/* Background effects */}
      <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl" />

      {/* Main container */}
      <div className="
        relative
        mx-auto
        flex
        w-full
        max-w-[1600px]
        flex-col
        items-center
        justify-center
        gap-5
      ">

        {/* Heading and description */}
        <div className="logos-header w-full max-w-[1100px] text-center">

          <h2 className="
            mb-2
            text-3xl
            font-bold
            tracking-wide
            text-slate-900
            md:text-4xl
          ">
            Our Clients
          </h2>

          <div className="
            w-full
            rounded-2xl
            border
            border-white/80
            bg-white/75
            px-6
            py-3
            shadow-lg
            shadow-blue-900/5
            backdrop-blur-xl
          ">
            <p className="
              text-sm
              font-semibold
              leading-relaxed
              text-slate-700
              md:text-base
            ">
              All our clients are industry leaders in their segment.
              They place their trust in Techative, and we deliver
              visibility, productivity, and profitability.
            </p>
          </div>
        </div>

        {/* Company logos - 7 + 7 + 5 */}
        <div className="
          grid
          w-full
          grid-cols-2
          justify-items-center
          gap-x-4
          gap-y-4
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-7
          lg:gap-x-5
          lg:gap-y-4
        ">

          {clientLogos.map((logo, idx) => {
            const isExternal = /^https?:\/\//.test(logo.src);

            return (
              <div
                key={idx}
                ref={(el) => {
                  if (el) logosRef.current[idx] = el;
                }}
                className={`
                  group
                  flex
                  h-[140px]
                  w-[140px]
                  flex-col
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-white/90
                  bg-white/80
                  p-3
                  text-center
                  shadow-md
                  shadow-blue-900/5
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:scale-105
                  hover:border-blue-400
                  hover:bg-white
                  hover:shadow-xl
                  hover:shadow-blue-500/20
                  ${idx === 14 ? "lg:col-start-2" : ""}
                `}
              >

                {/* Logo image */}
                <div className="
                  flex
                  h-[80px]
                  w-full
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-slate-100
                  bg-slate-50
                  p-2
                  transition-all
                  duration-300
                  group-hover:border-blue-200
                  group-hover:bg-blue-50
                ">
                  <Image
                    src={logo.src}
                    alt={logo.label}
                    width={200}
                    height={90}
                    className="
                      max-h-[60px]
                      max-w-full
                      h-auto
                      w-auto
                      object-contain
                      transition-transform
                      duration-300
                      group-hover:scale-110
                    "
                    unoptimized={isExternal}
                  />
                </div>

                {/* Company name */}
                <span className="
                  mt-2
                  flex
                  min-h-[28px]
                  w-full
                  items-center
                  justify-center
                  text-[11px]
                  font-semibold
                  leading-tight
                  tracking-wide
                  text-slate-600
                  transition-colors
                  duration-300
                  group-hover:text-blue-700
                ">
                  {logo.label}
                </span>

              </div>
            );
          })}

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
          transition:
            transform 0.4s ease,
            background 0.4s ease;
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
          transition:
            box-shadow 0.3s ease,
            border-color 0.3s ease;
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
          transition:
            transform 0.4s ease,
            background 0.4s ease;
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
          transition:
            color 0.3s ease,
            transform 0.3s ease;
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

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const previousSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const active = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      className="
        relative
        w-full
        scroll-mt-[90px]
        min-h-[calc(100svh-90px)]
        flex
        items-center
        justify-center
        overflow-hidden
        bg-gradient-to-br
        from-slate-100
        via-blue-50
        to-indigo-100
        px-4
        py-5
        sm:px-8
        lg:h-[calc(100svh-90px)]
        lg:py-3
      "
    >
      {/* Background effects */}
      <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-[1450px] flex-col">

        {/* Heading */}
        <div className="mb-5 text-center">
          <p className="mb-2 text-xs font-bold tracking-[0.2em] text-blue-600 sm:text-sm">
            ★ CLIENT TESTIMONIALS
          </p>

          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
            Client Experiences Inspire Business Trust
          </h2>
        </div>

        {/* LEFT + RIGHT PANELS */}
        <div
          className="
            grid
            w-full
            grid-cols-1
            items-stretch
            gap-4
            lg:grid-cols-[minmax(0,0.3fr)_minmax(0,0.7fr)]
            lg:gap-5
          "
        >
          {/* LEFT - CLIENT PANEL */}
          <div
            key={`client-${activeIndex}`}
            className="
              relative
              flex
              min-h-[420px]
              flex-col
              items-center
              justify-between
              overflow-hidden
              rounded-3xl
              border
              border-white/80
              bg-white/80
              px-5
              py-6
              text-center
              shadow-xl
              shadow-blue-900/5
              backdrop-blur-xl
              lg:h-[min(68svh,560px)]
              lg:min-h-[460px]
              lg:px-6
              lg:py-7
            "
          >
            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-100/70" />
            <div className="pointer-events-none absolute -bottom-14 -left-12 h-40 w-40 rounded-full bg-indigo-100/70" />

            {/* Top heading */}
            <div className="relative z-10 w-full">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-blue-300" />

                <p className="text-xs font-bold tracking-[0.2em] text-blue-600 sm:text-sm">
                  OUR CLIENT
                </p>

                <span className="h-px w-8 bg-blue-300" />
              </div>

              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                Trusted Partnerships
              </p>
            </div>

            {/* Center logo and details */}
            <div className="relative z-10 flex w-full flex-col items-center">
              {/* Logo */}
              <div
                className="
                  flex
                  h-28
                  w-28
                  items-center
                  justify-center
                  rounded-3xl
                  border
                  border-blue-100
                  bg-white
                  p-4
                  shadow-xl
                  shadow-blue-900/10
                  ring-8
                  ring-blue-50/80
                  sm:h-32
                  sm:w-32
                "
              >
                <Image
                  src={active.image}
                  alt={active.name}
                  width={180}
                  height={180}
                  className="h-full w-full object-contain"
                  unoptimized
                />
              </div>

              {/* Client name */}
              <h3 className="mt-6 text-xl font-extrabold text-slate-900 sm:text-2xl">
                {active.name}
              </h3>

              {/* Client description */}
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
                {active.role}
              </p>

              {/* Decorative divider */}
              <div className="mt-5 flex items-center gap-2">
                <span className="h-1 w-8 rounded-full bg-blue-600" />
                <span className="h-1 w-2 rounded-full bg-blue-300" />
                <span className="h-1 w-2 rounded-full bg-indigo-200" />
              </div>
            </div>

            {/* Bottom slider controls */}
            <div className="relative z-10 w-full">
              <div className="flex items-center justify-between border-t border-slate-200/80 pt-4">
                <span className="text-xs font-bold tabular-nums text-slate-500">
                  0{activeIndex + 1} / 0{testimonials.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={previousSlide}
                    aria-label="Previous client"
                    className="
                      flex h-9 w-9
                      items-center justify-center
                      rounded-full
                      border border-slate-200
                      bg-white
                      text-slate-600
                      shadow-sm
                      transition-all
                      hover:border-blue-600
                      hover:bg-blue-600
                      hover:text-white
                    "
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    onClick={nextSlide}
                    aria-label="Next client"
                    className="
                      flex h-9 w-9
                      items-center justify-center
                      rounded-full
                      border border-slate-200
                      bg-white
                      text-slate-600
                      shadow-sm
                      transition-all
                      hover:border-blue-600
                      hover:bg-blue-600
                      hover:text-white
                    "
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Left slider dots */}
              <div className="mt-4 flex justify-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Go to client ${i + 1}`}
                    className={`
                      h-1.5 rounded-full transition-all duration-300
                      ${
                        activeIndex === i
                          ? "w-8 bg-blue-600"
                          : "w-2 bg-slate-300 hover:bg-blue-400"
                      }
                    `}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT - TESTIMONIAL SLIDER */}
          <div
            key={`review-${activeIndex}`}
            className="
              flex
              min-h-[420px]
              flex-col
              justify-between
              rounded-3xl
              border
              border-white/80
              bg-white/80
              p-6
              shadow-xl
              shadow-blue-900/5
              backdrop-blur-xl
              sm:p-8
              lg:h-[min(68svh,560px)]
              lg:min-h-[460px]
              lg:p-10
            "
          >
            {/* Review heading and quote */}
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="h-1 w-12 rounded-full bg-blue-600" />

                <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                  Client Experience
                </span>
              </div>

              <span className="block text-6xl font-bold leading-none text-blue-200">
                “
              </span>

              <p
                className="
                  -mt-2
                  text-base
                  leading-8
                  text-slate-700
                  sm:text-lg
                  sm:leading-9
                  lg:text-xl
                  lg:leading-9
                "
              >
                {active.quote}
              </p>
            </div>

            {/* Review footer and controls */}
            <div className="mt-7 border-t border-slate-200 pt-5">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                {/* Company details */}
                <div>
                  <p className="text-lg font-bold text-slate-900">
                    {active.name}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {active.role}
                  </p>
                </div>

                {/* Previous and Next buttons */}
                <div className="flex shrink-0 items-center gap-3">
                  <span className="mr-2 text-sm font-bold tabular-nums text-slate-500">
                    0{activeIndex + 1} / 0{testimonials.length}
                  </span>

                  <button
                    onClick={previousSlide}
                    aria-label="Previous testimonial"
                    className="
                      flex h-11 w-11
                      items-center justify-center
                      rounded-full
                      border border-slate-200
                      bg-white
                      text-slate-700
                      shadow-md
                      transition-all
                      hover:border-blue-600
                      hover:bg-blue-600
                      hover:text-white
                    "
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    onClick={nextSlide}
                    aria-label="Next testimonial"
                    className="
                      flex h-11 w-11
                      items-center justify-center
                      rounded-full
                      border border-slate-200
                      bg-white
                      text-slate-700
                      shadow-md
                      transition-all
                      hover:border-blue-600
                      hover:bg-blue-600
                      hover:text-white
                    "
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Right slider dots */}
              <div className="mt-5 flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`
                      h-2.5 rounded-full transition-all duration-300
                      ${
                        activeIndex === i
                          ? "w-8 bg-blue-600"
                          : "w-2.5 bg-slate-300 hover:bg-blue-400"
                      }
                    `}
                  />
                ))}
              </div>
            </div>
          </div>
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
    <section id="case-studies" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <ScrollColorText
            text="Case Studies"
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
                  <Link
                    href={`/insights/case-studies/${c.id}`}
                    className="text-blue-600 font-semibold inline-flex items-center gap-2"
                  >
                    Read case study <ArrowRight className="w-4 h-4" />
                  </Link>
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
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`${font.className} min-h-screen bg-white`}>
      <Header headerWrapperRef={headerWrapperRef} />

      <main>
        <section
          className="relative lg:min-h-[100vh] w-full overflow-hidden bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${HeroBg.src})`,
          }}
        >
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 items-center min-h-[130svh] lg:min-h-[100svh]">
            {/* LEFT CONTENT */}
            <div className="space-y-8">
              <BlurText
                text="SAP B1 Solutions, the Way Your Business Thinks"
                delay={150}
                animateBy="words"
                direction="top"
                className="text-white mt-4 lg:mt-0 text-4xl md:text-5xl xl:text-6xl font-bold leading-tight"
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
            <div className="relative mt-16 lg:mt-0 flex flex-col items-center lg:block h-full w-full">
              {/* WATERMARK — DESKTOP ONLY */}
              <h2
                className="
          hidden lg:block
          absolute left-[200px] top-48 -translate-y-1/2
          text-[160px] xl:text-[240px]
          font-extrabold text-white/10
          leading-none select-none whitespace-nowrap
          z-20
        "
              >
                Techative
              </h2>

              {/* HERO IMAGE */}
              <Image
                src={HeroImage}
                alt="Corporate business executive"
                width={680}
                height={980}
                priority
                className="
    absolute bottom-0 z-30
    lg:h-[85svh]
    w-full
    max-w-[300px] sm:max-w-[340px] lg:max-w-full
    object-contain
    drop-shadow-2xl
    mx-auto lg:ml-auto
  "
              />

              <div
                className="
    relative
    mt-6
    -top-16  
    right-2
    mx-auto
    flex
    items-center
    gap-3
    bg-[#2b3a55]/70
    backdrop-blur-md
    px-6
    py-3
    rounded-lg
    shadow-[0_10px_30px_rgba(0,0,0,0.25)]
    animate-float
    w-fit
    text-base

    lg:absolute
    lg:mt-0
    lg:top-[450px]
   lg:left-[-500px]
    lg:px-4
    lg:py-2
    lg:gap-2
    lg:text-sm
  "
              >
                <span className="flex items-center justify-center w-6 h-6 lg:w-5 lg:h-5 rounded-full bg-blue-500 text-white">
                  ✓
                </span>

                <span className="font-semibold text-white tracking-tight">
                  15+ Years Experience
                </span>
              </div>

              {/* PROGRESS CARD — FULLY ROUNDED, STACKED ON MOBILE */}
              <div
                className=" relative lg:absolute mt-3 -bottom-40 lg:mt-0 lg:bottom-24 lg:right-0 z-40 flex items-center gap-3 bg-[#2b3a55]/90 backdrop-blur-md px-5 py-4
         shadow-[0_12px_24px_rgba(0,0,0,0.35)] animate-float-x mx-auto lg:mx-0 max-w-[320px]
        "
              >
                {/* 80% CIRCLE — UNCHANGED */}
                <div className="relative min-w-12 min-h-12 max-w-12 max-h-12  h-12 w-16 flex items-center justify-center">
                  <div
                    className="absolute inset-0 rounded-3xl"
                    style={{
                      background:
                        "conic-gradient(#3b82f6 0% 80%, rgba(255,255,255,0.25) 80% 100%)",
                    }}
                  />
                  <div className="absolute inset-[6px] bg-[#2b3a55] rounded-3xl flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">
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

        <SAPSolutions />
        <WhyChooseTechative />
        <HowWeWork />
        <ExpertiseSection />

        <TechativeSuite />

        <ClientLogosGrid />
        <TestimonialCompact />
        <CaseStudiesSection />

        <BlogPageClient />
        <section className="py-20 lg:py-28 bg-blue-200">
          <div className="bg-blue-200/20 px-6 py-8 md:px-20 md:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
              {/* Left Image */}
              <div className="flex justify-center lg:justify-start">
                <Image
                  src="/images/collaborate.jpg"
                  alt="Team collaboration"
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-xl object-cover"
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
                  <Link href="/contact">
                    Get in touch <ArrowRight className="w-5 h-5" />
                  </Link>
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
              We specialize in delivering end-to-end, customized SAP Business
              One solutions that streamline operations, improve efficiency, and
              enable sustainable business growth.
            </p>
          </div>

          {/* INDUSTRY */}
          <div className="flex flex-col">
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
