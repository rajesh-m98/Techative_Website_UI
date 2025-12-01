// app/page.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, Transition, TargetAndTransition } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Code, Database, Smartphone, Settings } from "lucide-react";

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

/* --- TechnologiesSection (uses next/image for logos) --- */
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

/* --- TestimonialCompact (unchanged) --- */
function TestimonialCompact() {
  const testimonials = [
    {
      name: "John Smith",
      role: "CEO, Retail Corp",
      quote:
        "Techative transformed our retail operations with their ERP solution. We saw a 40% increase in efficiency within the first quarter.",
    },
    {
      name: "Sarah Johnson",
      role: "Operations Director, Manufacturing Inc",
      quote:
        "The manufacturing ERP suite streamlined our entire production process. Outstanding support and implementation.",
    },
    {
      name: "Michael Chen",
      role: "CTO, Tech Solutions",
      quote:
        "Professional team with deep expertise. They delivered a custom solution that perfectly fit our business needs.",
    },
  ];

  return (
    <section className="bg-transparent text-gray-900 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Carousel className="relative py-2">
          <div className="flex items-center justify-between mb-6 px-1">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                Client Success
              </h3>
              <p className="text-sm text-slate-600">What our clients say</p>
            </div>

            <div className="flex gap-2">
              <CarouselPrevious className="text-slate-500" />
              <CarouselNext className="text-slate-500" />
            </div>
          </div>

          <CarouselContent>
            {testimonials.map((t, i) => (
              <CarouselItem key={i} className="px-6 md:px-12">
                <Card className="border-slate-200 h-[220px] md:h-[260px]">
                  <CardContent className="p-6 h-full flex flex-col justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-slate-200 rounded-full flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-slate-900 text-sm">
                            {t.name}
                          </p>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, si) => (
                              <svg
                                key={si}
                                className="w-4 h-4 text-yellow-400 fill-current ml-0.5"
                                viewBox="0 0 20 20"
                                aria-hidden
                              >
                                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                              </svg>
                            ))}
                          </div>
                        </div>

                        <p className="text-xs text-slate-500 mt-1">{t.role}</p>

                        <p className="text-sm text-slate-600 mt-3 line-clamp-3">
                          “{t.quote}”
                        </p>
                      </div>
                    </div>

                    <div className="text-xs text-slate-400 mt-2">
                      — Techative Client
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

/* --- Helpers for BlurText animation keyframes --- */
/**
 * Convert snapshots like:
 * from = { opacity: 0, y: -50 }
 * toSnapshots = [ { opacity: 0.5, y: 5 }, { opacity: 1, y: 0 } ]
 *
 * into target:
 * { opacity: [0,0.5,1], y: [-50,5,0] }
 *
 * This is the shape framer-motion expects for keyframes.
 */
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

  useEffect(() => {
    const threshold = 20;
    const onScroll = () => {
      setIsScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerClassName = `border-b sticky top-0 z-50 transition-colors duration-300 ease-out ${
    isScrolled
      ? "bg-black backdrop-blur-sm border-white/10 shadow-sm"
      : "bg-transparent border-transparent"
  }`;

  return (
    <div className="min-h-screen bg-black">
      {/* HEADER */}
      <header className={headerClassName}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-white">Techative</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                className="text-sm font-medium text-white hover:text-blue-600 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium text-white hover:text-blue-600 transition-colors"
              >
                About
              </Link>
              <Link
                href="/services"
                className="text-sm font-medium text-white hover:text-blue-600 transition-colors"
              >
                Services
              </Link>
              <Link
                href="/solutions"
                className="text-sm font-medium text-white hover:text-blue-600 transition-colors"
              >
                Solutions
              </Link>
              <Link
                href="/insights"
                className="text-sm font-medium text-white hover:text-blue-600 transition-colors"
              >
                Insights
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-white hover:text-blue-600 transition-colors"
              >
                Contact us
              </Link>
            </div>
          </div>
        </nav>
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
            <div className="max-w-3xl space-y-6 animate-fadeIn">
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                Transform Your Business with{" "}
                <span className="text-blue-300">
                  Intelligent Digital Solutions
                </span>
              </h1>

              <p className="text-lg lg:text-xl text-gray-200 leading-relaxed opacity-90">
                Enterprise-grade technology solutions that drive growth,
                efficiency, and innovation for your business.
              </p>

              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg h-auto rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-300"
              >
                Schedule a Demo <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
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
                <CardContent className="pt-8 pb-8">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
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
                <CardContent className="pt-8 pb-8">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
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
                <CardContent className="pt-8 pb-8">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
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
                <CardContent className="pt-8 pb-8">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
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

        {/* Technologies Section */}
        <TechnologiesSection />

        {/* Testimonials */}
        <TestimonialCompact />

        {/* CTA */}
        <section className="py-20 lg:py-28 bg-blue-200 text-white">
          <div className="bg-blue-150/20 text-blue-700 px-6 py-8 md:px-20 md:py-16 font-plus flex flex-col gap-10 font-jakarta items-center justify-center">
            <BlurText
              text="Ready to Collaborate With us?"
              delay={150}
              animateBy="words"
              direction="top"
              className="font-bold text-3xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight w-3/4 !text-center font-brockmann uppercase"
            />
            <div className="flex flex-col gap-4 text-gray-800 items-center justify-center w-1/2">
              <BlurText
                text={`If you already have an awesome idea for your project and do not know how to make it real? Don't worry we are here to help you realize your idea.`}
                delay={40}
                animateBy="words"
                direction="top"
                className="text-base md:text-xl text-center"
              />
              {/* Changed variant to "default" (was "blueHover" which caused the TS error).
                  Keeping the custom className to preserve styling. */}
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

      {/* FOOTER */}
      <div className="font-jakarta">
        <div className="bg-blue-700 text-white mx-auto px-6 lg:px-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 py-12 border-b border-white/20">
          <div className="flex flex-col gap-6 col-span-2">
            <Image src="/images/logo.png" alt="logo" width={270} height={48} />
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
              <p className="z-10 text-sm text-blue-900/60 mb-4">
                © 2025 Techative.INC.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
