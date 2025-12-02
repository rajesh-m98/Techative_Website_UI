// app/page.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, Transition, TargetAndTransition } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
} from "lucide-react";

/* --- Carousel (local) --- */
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

/* --- optional assets (used by marquee fallback) --- */
import { assets } from "@/app/assets";

/* --- Types --- */
type EasingFunction = (t: number) => number;

type BlurTextProps = {
  text?: string;
  delay?: number; // ms per segment index
  className?: string;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  threshold?: number;
  rootMargin?: string;
  animationFrom?: Record<string, string | number>;
  animationTo?: Array<Record<string, string | number>>;
  easing?: EasingFunction;
  onAnimationComplete?: () => void;
  stepDuration?: number; // seconds per step between keyframes
};

/* --- MarqueeLogos component (left-to-right) --- */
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
  duration = 18,
}: {
  logos?: string[];
  duration?: number;
}) {
  const logosDoubled = [...logos, ...logos];

  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex justify-center mb-6">
          <div className="inline-block rounded-full border-2 border-blue-300 px-6 py-2">
            <span className="text-blue-700 font-medium text-sm">
              Delivered Grade-A Solutions To Our Esteemed Customers
            </span>
          </div>
        </div>

        <div
          className="overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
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
            {logosDoubled.map((logoSrc, idx) => (
              <div
                key={idx}
                className="marquee-logo flex-shrink-0 flex items-center justify-center px-6"
                role="img"
                aria-label={`client-logo-${idx}`}
              >
                <div className="relative w-[240px] h-16">
                  <Image
                    src={logoSrc}
                    alt={`client-${idx}`}
                    fill
                    sizes="(min-width: 1024px) 240px, 160px"
                    style={{ objectFit: "contain" }}
                    priority={idx < 6}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .marquee-strip {
          width: 200%;
          display: flex;
          transform: translateX(-50%);
          animation: marqueeRight var(--marquee-duration) linear infinite;
          align-items: center;
        }

        .marquee-logo {
          display: flex;
          align-items: center;
          justify-content: center;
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
          filter: grayscale(100%) contrast(120%) brightness(95%);
        }

        @media (min-width: 768px) {
          .marquee-logo img,
          .marquee-logo :global(img) {
            max-height: 56px;
          }
        }

        @media (max-width: 640px) {
          .marquee-logo img,
          .marquee-logo :global(img) {
            max-height: 40px;
          }
        }
      `}</style>
    </section>
  );
}

function TechnologiesSection() {
  const categories = [
    "Data & AI",
    "Business Intelligence",
    "E-commerce Platform",
    "Mobile Solution",
    "Product Engineering",
  ];

  type TechItem = { name: string; logo: string; categories: string[] };

  const allTech: TechItem[] = useMemo(
    () => [
      {
        name: "AWS",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
        categories: ["Data & AI"],
      },
      {
        name: "Azure",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-plain.svg",
        categories: ["Data & AI"],
      },
      {
        name: "DigitalOcean",
        logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/digitalocean/digitalocean-original.svg",
        categories: ["Data & AI"],
      },
      {
        name: "Google Cloud",
        logo: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Google_Cloud_logo.svg",
        categories: ["Data & AI"],
      },
      {
        name: "Databricks",
        logo: "https://databricks.com/wp-content/uploads/2022/03/Databricks-logo-horizontal.svg",
        categories: ["Data & AI"],
      },
      {
        name: "RabbitMQ",
        logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/rabbitmq/rabbitmq-original.svg",
        categories: ["Data & AI"],
      },
      {
        name: "Amazon Kinesis",
        logo: "https://seeklogo.com/images/A/amazon-kinesis-logo-46E64A3B25-seeklogo.com.png",
        categories: ["Data & AI"],
      },
      {
        name: "Apache Storm",
        logo: "https://storm.apache.org/images/storm-logo.png",
        categories: ["Data & AI"],
      },
      {
        name: "Apache Flink",
        logo: "https://flink.apache.org/img/flink-logo.png",
        categories: ["Data & AI"],
      },
      {
        name: "Apache Kafka",
        logo: "https://kafka.apache.org/images/kafka_logo.svg",
        categories: ["Data & AI"],
      },
      {
        name: "Apache Spark",
        logo: "https://spark.apache.org/images/spark-logo-trademark.png",
        categories: ["Data & AI"],
      },
      {
        name: "SQL Server",
        logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
        categories: ["Data & AI"],
      },
      {
        name: "Apache Beam",
        logo: "https://beam.apache.org/img/beam-horizontal.svg",
        categories: ["Data & AI"],
      },
      {
        name: "Apache Hive",
        logo: "https://hive.apache.org/images/hive-logo.svg",
        categories: ["Data & AI"],
      },
      {
        name: "Apache NiFi",
        logo: "https://nifi.apache.org/assets/images/nifi-logo.svg",
        categories: ["Data & AI"],
      },
      {
        name: "Oracle",
        logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/oracle/oracle-original.svg",
        categories: ["Data & AI"],
      },
      {
        name: "MongoDB",
        logo: "https://webassets.mongodb.com/_com_assets/cms/mongodb-logo-rgb-j6w271g1xn.jpg",
        categories: ["Data & AI"],
      },
      {
        name: "PostgreSQL",
        logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-plain.svg",
        categories: ["Data & AI"],
      },
      {
        name: "Snowflake",
        logo: "https://seeklogo.com/images/S/snowflake-logo-4A7C0B7656-seeklogo.com.png",
        categories: ["Data & AI"],
      },
      {
        name: "Amazon Redshift",
        logo: "https://seeklogo.com/images/A/amazon-redshift-logo-6B6A0B8B05-seeklogo.com.png",
        categories: ["Data & AI"],
      },

      // Business Intelligence
      {
        name: "Power BI",
        logo: "https://upload.wikimedia.org/wikipedia/commons/c/cf/Microsoft_Power_BI_logo.svg",
        categories: ["Business Intelligence"],
      },
      {
        name: "Tableau",
        logo: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Tableau_logo.png",
        categories: ["Business Intelligence"],
      },
      {
        name: "Looker",
        logo: "https://upload.wikimedia.org/wikipedia/commons/9/90/Looker_Logo.png",
        categories: ["Business Intelligence"],
      },

      // E-commerce Platform
      {
        name: "Shopify",
        logo: "https://cdn.worldvectorlogo.com/logos/shopify.svg",
        categories: ["E-commerce Platform"],
      },
      {
        name: "Magento",
        logo: "https://upload.wikimedia.org/wikipedia/commons/7/74/Magento.svg",
        categories: ["E-commerce Platform"],
      },
      {
        name: "Commerce Cloud",
        logo: "https://seeklogo.com/images/S/salesforce-commerce-cloud-logo-0D5E6AA64C-seeklogo.com.png",
        categories: ["E-commerce Platform"],
      },

      // Mobile Solution
      {
        name: "React Native",
        logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
        categories: ["Mobile Solution", "Product Engineering"],
      },
      {
        name: "Flutter",
        logo: "https://upload.wikimedia.org/wikipedia/commons/1/17/Google-flutter-logo.png",
        categories: ["Mobile Solution", "Product Engineering"],
      },

      // Product Engineering
      {
        name: "Kubernetes",
        logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/kubernetes/kubernetes-plain.svg",
        categories: ["Product Engineering"],
      },
      {
        name: "Docker",
        logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-plain.svg",
        categories: ["Product Engineering"],
      },
      {
        name: "GitHub",
        logo: "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png",
        categories: ["Product Engineering"],
      },
    ],
    []
  );

  const [active, setActive] = useState<string>(categories[0]);

  // filtered uses memo and depends only on active
  const filtered = useMemo(
    () => allTech.filter((t) => t.categories.includes(active)),
    [allTech, active]
  );

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-3">
            Technologies We Use
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            As a trusted digital transformation services company, we use the
            latest AI frameworks, cloud platforms, and big data tools to build
            scalable and future-ready solutions.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          {categories.map((cat) => {
            const isActive = cat === active;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-transparent border border-blue-200 text-slate-700 hover:bg-blue-50"
                }`}
                aria-pressed={isActive}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {filtered.map((t) => (
            <div
              key={t.name}
              className="bg-blue-50 rounded-lg p-6 flex flex-col items-center justify-center text-center shadow-sm"
            >
              <div className="relative w-16 h-16 mb-4">
                <Image
                  src={t.logo}
                  alt={t.name}
                  fill
                  sizes="64px"
                  style={{ objectFit: "contain" }}
                  priority={false}
                />
              </div>
              <div className="text-sm text-slate-700">{t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --- NEW: TechativeSuite Section --- */
function TechativeSuite() {
  const suites = [
    {
      title: "Retail ERP Suite",
      description:
        "Comprehensive Retail ERP — POS, inventory, multi-branch, loyalty, and omnichannel capabilities tailored for modern retailers.",
      icon: FileText,
      cta: "/solutions/retail-erp",
    },
    {
      title: "Manufacturing ERP Suite",
      description:
        "Production planning, shop-floor integration, BOM, MRP and quality controls to optimize manufacturing operations and reduce lead-times.",
      icon: Database,
      cta: "/solutions/manufacturing-erp",
    },
    {
      title: "Apparel Manufacturing ERP Suite",
      description:
        "End-to-end apparel-focused ERP — PLM, cut & sew planning, line-balancing, size/color matrix and supply-chain visibility.",
      icon: Briefcase,
      cta: "/solutions/apparel-erp",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-left mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
            Techative Suite
          </h2>
          <p className="text-sm text-slate-600">
            We provide industry-specific digital solutions to elevate your
            operations, customer engagement, and growth strategy.
          </p>
        </div>

        {/* Grid - mirrors the visual structure in your screenshot */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left big card (Retail POS style in screenshot) */}
          <Card className="p-6 bg-white rounded-lg shadow-sm border border-slate-100">
            <CardContent className="p-0">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-md bg-blue-100 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-blue-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 7h18M3 12h18M3 17h18"
                    />
                  </svg>
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    Restaurant POS Platform
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">
                    Web & mobile-based Point of Sale system. Simplified billing,
                    multi-branch tracking, menu automation, and inventory
                    control. Users: Admins, Waiters, Kitchen Staff.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <span className="text-xs border rounded-full px-3 py-1 hover:bg-blue-600 hover:text-white">
                      AI Solutions
                    </span>
                    <span className="text-xs border rounded-full px-3 py-1 hover:bg-blue-600 hover:text-white">
                      Web & Mobile Apps
                    </span>
                    <span className="text-xs border rounded-full px-3 py-1 hover:bg-blue-600 hover:text-white">
                      CRM / ERP
                    </span>
                    <span className="text-xs border rounded-full px-3 py-1 hover:bg-blue-600 hover:text-white">
                      POS
                    </span>
                  </div>

                  <div className="mt-6 text-sm text-slate-700 flex items-center justify-end">
                    <Link
                      href="/our-work/restaurant-pos"
                      className="font-semibold"
                    >
                      More Details{" "}
                      <ArrowRight className="w-4 h-4 inline-block ml-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right column: suites list and cards */}
          <div className="flex flex-col gap-6">
            {/* Top: E-Commerce style card in screenshot */}
            <Card className="p-6 bg-white rounded-lg shadow-sm border border-slate-100">
              <CardContent className="p-0">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-md bg-blue-100 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6 text-blue-700"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 3h18v4H3V3z M5 11h14v10H5V11z"
                      />
                    </svg>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      E-Commerce & Q-Commerce Solution
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">
                      SaaS-based platform with Admin, Mobile App & WhatsApp
                      integration. Faster go-to-market for brands and D2C
                      sellers with full automation. Integrations: Payments,
                      logistics, analytics.
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <span className="text-xs border rounded-full px-3 py-1 hover:bg-blue-600 hover:text-white">
                        AI Solutions
                      </span>
                      <span className="text-xs border rounded-full px-3 py-1 hover:bg-blue-600 hover:text-white">
                        Web & Mobile Apps
                      </span>
                      <span className="text-xs border rounded-full px-3 py-1 hover:bg-blue-600 hover:text-white">
                        Admin Panel
                      </span>
                      <span className="text-xs border hover:bg-blue-600 hover:text-white rounded-full px-3 py-1">
                        POS
                      </span>
                    </div>

                    <div className="mt-6 text-sm text-slate-700 flex items-center justify-end">
                      <Link
                        href="/our-work/e-commerce"
                        className="font-semibold"
                      >
                        More Details{" "}
                        <ArrowRight className="w-4 h-4 inline-block ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* optional small footer / CTA for this section */}
        <div className="mt-6 text-right">
          <Link
            href="/our-work"
            className="text-sm font-semibold text-blue-600 inline-flex items-center gap-2"
          >
            View all our work <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* --- Reputation Section (NEW) --- */
function ReputationSection() {
  const stats = [
    {
      icon: <Calendar className="w-8 h-8 text-white" />,
      number: "10+",
      label: "Years in IT",
    },
    {
      icon: <Users className="w-8 h-8 text-white" />,
      number: "100+",
      label: "Clients",
    },
    {
      icon: <Briefcase className="w-8 h-8 text-white" />,
      number: "200+",
      label: "Workforce",
    },
    {
      icon: <Smartphone className="w-8 h-8 text-white" />,
      number: "300",
      label: "Web & Mobile Apps",
    },
    {
      icon: <Cloud className="w-8 h-8 text-white" />,
      number: "80+",
      label: "Cloud & Data Project",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-blue-600 via-blue-700 to-blue-900 text-white py-20">
      {/* subtle decorative shape */}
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
          solutions and helped them experience 3X productivity
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-start">
          {stats.map((s, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center px-4 py-6"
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

/* --- NEW: CaseStudies Section (blue accent) --- */
function CaseStudies() {
  const router = useRouter();

  const cards = [
    {
      category: "Manufacturing",
      date: "Jul 31, 2025",
      title: "Optimizing warehouse operations with Impiger’s WMS",
      excerpt:
        "Optimizing warehouse operations with Impiger’s WMS implementation for a leading distribution company...",
      img: "https://www.impigertech.com/wp-content/uploads/2025/09/Daily-Chore-Management.png",
      slug: "/insights/case-studies/optimizing-warehouse-operations",
    },
    {
      category: "Manufacturing",
      date: "Jan 31, 2025",
      title: "Enhancing warehouse efficiency with inventory optimization",
      excerpt:
        "Enhancing warehouse efficiency with Impiger’s inventory optimization solution for a global supply chain...",
      img: "https://www.impigertech.com/wp-content/uploads/2025/09/Optimizing-Warehouse-Operations-with-Impigers-WMS-Implementation-for-a-Leading-Automobile-Manufacturer.png",
      slug: "/insights/case-studies/enhancing-warehouse-efficiency",
    },
    {
      category: "Application Development",
      date: "Dec 31, 2024",
      title: "Simplifying household routines with a daily chore app",
      excerpt:
        "Simplifying household routines with Impiger’s daily chore management application for busy families...",
      img: "https://www.impigertech.com/wp-content/uploads/2025/09/Enhancing-Warehouse-Efficiency-with-Impigers-Inventory-Optimization-Solution-for-a-Global-Automotive-Manufacturer.png",
      slug: "/insights/case-studies/simplifying-household-routines",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-left mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
            Where intelligence meets real-world impact
          </h2>
          <p className="text-sm text-blue-600 font-medium">Case studies</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c, idx) => (
            <Card
              key={idx}
              className="flex flex-col overflow-hidden border border-slate-200 shadow-sm"
            >
              {/* Image */}
              <div className="relative h-56 w-full">
                <Image
                  src={c.img}
                  alt={c.title}
                  fill
                  sizes="(min-width: 1024px) 420px, (min-width: 768px) 33vw, 100vw"
                  style={{ objectFit: "cover" }}
                />
              </div>

              <CardContent className="p-6 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-sm text-blue-600 font-semibold">
                      {c.category}
                    </span>
                    <span className="text-sm text-slate-400">• {c.date}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {c.title}
                  </h3>

                  <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                    {c.excerpt}
                  </p>
                </div>

                <div className="mt-2 flex items-center justify-between">
                  <Link
                    href={c.slug}
                    className="text-sm font-semibold text-blue-600 hover:underline"
                  >
                    Read case study
                  </Link>

                  <button
                    aria-label={`Read case study ${idx + 1}`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-slate-200"
                    onClick={() => router.push(c.slug)}
                  >
                    <ArrowRight className="w-4 h-4 text-slate-700" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA centered */}
        <div className="mt-8 flex items-center justify-center">
          <Link
            href="/insights/case-studies"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow"
          >
            View all case studies <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* --- TestimonialCompact remains unchanged --- */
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* left: big headline */}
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

          {/* right: cards */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-6">
            {testimonials.map((t, idx) => (
              <Card
                key={idx}
                className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardContent className="p-6 md:p-8">
                  {/* small title / quote */}
                  <div className="text-sm text-slate-500 mb-3">{t.title}</div>

                  {/* stars */}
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

                  {/* quote */}
                  <p className="text-sm md:text-base text-slate-700 mb-5 leading-relaxed line-clamp-5">
                    “{t.quote}”
                  </p>

                  {/* divider */}
                  <div className="border-t border-slate-100 mt-2 pt-4">
                    <button
                      onClick={() => {}}
                      className="text-sm font-semibold text-blue-600 hover:underline"
                      aria-label={`Read more from ${t.role}`}
                    >
                      {t.role}
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* make sure small screens get spacing below */}
      <div className="h-6 md:h-0" />
    </section>
  );
}

/* --- helpers for BlurText and snapshots --- */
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

        const animateTarget: TargetAndTransition = {
          ...animateKeyframesObject,
        };

        const spanTransition: Transition = {
          duration: totalDuration,
          times,
          delay: (index * delay) / 1000,
          ease: easing as any,
        };

        return (
          <motion.span
            key={index}
            initial={fromSnapshot}
            animate={
              inView
                ? animateTarget
                : (fromSnapshot as unknown as TargetAndTransition)
            }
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

/* --- Page / Home component --- */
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
    <div className="min-h-screen bg-black">
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 transition-all duration-200 ${
          isScrolled ? "bg-black/90 shadow" : "bg-black/80"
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

          {/* center nav (desktop) */}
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

          {/* right actions */}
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

            {/* mobile menu: simple - push to contact for demo */}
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
                {/* --- ABOUT panel: left blue column + right cards --- */}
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

                        <Link
                          href="/leadership"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <Newspaper className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Leadership</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              Meet our leadership team
                            </p>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {/* --- SERVICES panel: left blue column + right cards --- */}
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

                {/* --- INDUSTRIES panel: left blue column + right cards --- */}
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

                {/* --- INSIGHTS panel: kept as original (left blue column + right cards) --- */}
                {openMenu === "insights" && (
                  <div className="flex flex-col md:flex-row md:items-stretch">
                    {/* Left vertical blue column */}
                    <div className="md:w-1/4 bg-blue-600 text-white p-6 flex items-center">
                      <div>
                        <h3 className="text-xl font-semibold">Resources</h3>
                        <p className="text-sm opacity-90 mt-1">
                          Explore insights, trends, and stories
                        </p>
                      </div>
                    </div>

                    {/* Right white area with cards */}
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

                        <Link
                          href="/insights/events"
                          className="flex items-start gap-4 p-4 rounded border hover:shadow-md"
                        >
                          <div className="w-12 h-12 rounded-md border flex items-center justify-center bg-blue-50">
                            <Calendar className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Events</h4>
                            <p className="text-sm text-slate-600 mt-1">
                              Know what&apos;s trending in technology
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

      {/* MAIN */}
      <main>
        <section className="relative h-[90vh] w-full overflow-hidden flex items-center">
          {/* Background Video */}
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src="https://www.impigertech.com/wp-content/uploads/2025/07/12817768_3840_2160_30fps-1.mp4"
            autoPlay
            loop
            muted
            playsInline
          />

          <div className="absolute inset-0 bg-black/60 bg-gradient-to-br from-black/70 via-black/40 to-transparent"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
            <div className="max-w-3xl space-y-6 animate-fadeIn mx-auto text-center">
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                ERP That Works for You{" "}
                <span className="text-blue-300">Not Against You</span>
              </h1>

              <p className="text-lg lg:text-xl text-gray-200 leading-relaxed opacity-90">
                We’re not just SAP Business One partners — we’re ERP problem
                solvers.
              </p>

              {/* CTA Buttons - centered */}
              <div className="flex flex-wrap items-center gap-4 pt-2 justify-center">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg h-auto rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-300"
                >
                  Request a Free Consultation
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-black  px-8 py-6 text-lg h-auto rounded-xl backdrop-blur-sm transition-all duration-300"
                >
                  See Our ERP in Action
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee Logos */}
        <MarqueeLogos duration={18} />

        {/* Digitize Solutions */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">
                Digitize Your Business Solutions
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Comprehensive services designed to accelerate your digital
                transformation journey
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-8 pb-8 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Database className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    ERP Consultation & Implementation
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Strategic ERP solutions tailored to streamline your business
                    operations and maximize efficiency.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-8 pb-8 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Smartphone className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    Mobile & Web Application Development
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Custom applications built with cutting-edge technology for
                    seamless user experiences.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-8 pb-8 text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Code className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    Standalone & Custom Product Development
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Innovative product solutions designed to meet your unique
                    business requirements.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-8 pb-8 text-center">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Settings className="h-6 w-6 text-red-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    Technical Support & Optimization
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Continuous support and optimization to ensure peak
                    performance of your systems.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <TechnologiesSection />

        {/* Inserted Techative Suite directly after Technologies We Use */}
        <TechativeSuite />

        <ReputationSection />

        {/* <-- INSERTED CASE STUDIES (before testimonials) */}
        <CaseStudies />

        <TestimonialCompact />

        <section className="py-20 lg:py-28 bg-blue-200 text-white">
          <div className="bg-blue-150/20 text-blue-700 px-6 py-8 md:px-20 md:py-16 font-plus flex flex-col gap-10 font-jakarta items-center justify-center">
            <BlurText
              text="Ready to Collaborate With Us?"
              delay={150}
              animateBy="words"
              direction="top"
              className="font-bold whitespace-nowrap text-3xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight !text-center font-brockmann uppercase"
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

      {/* FOOTER (restored to your original layout, not centered) */}
      <div className="font-jakarta">
        <div className="bg-blue-700 text-white mx-auto px-6 lg:px-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 py-12 border-b border-white/20">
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
                  onClick={() => router.push("/industries/retails")}
                  className="hover:text-gray-300 cursor-pointer"
                >
                  Retail
                </li>
                <li
                  onClick={() => router.push("/industries/apparel")}
                  className="hover:text-gray-300 cursor-pointer"
                >
                  Apparel
                </li>
                <li
                  onClick={() => router.push("/industries/manufacturing")}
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
                onClick={() => router.push("/about-us")}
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

        <div className="w-full bg-blue-700 text-white">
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
        <section className="bg-white text-blue-500">
          <div className="sticky bottom-0 -z-10 bg-white">
            <div className="bg-white h-60 md:h-72 flex items-end justify-center relative overflow-hidden">
              <h1
                className="pointer-events-none select-none absolute left-1/2 transform -translate-x-1/2 -bottom-6 md:-bottom-12 text-[4rem] md:text-[10rem] lg:text-[12rem] font-bold tracking-wider text-blue-700 z-0 whitespace-nowrap"
                aria-hidden
              >
                Techative
              </h1>

              {/* CENTERED TEXT */}
              <p className="z-10 text-sm text-blue-900/60 mb-4 text-center w-full">
                © 2025 Techative.INC.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
