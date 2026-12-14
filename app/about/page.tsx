"use client";

import React, { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { assets } from "@/app/assets";
import TablePaginations from "@/components/common/TablePagination";
import { getAllBlogs } from "@/services/blog.service";
import { useToast } from "@/hooks/use-toast";
import { BlogItem } from "@/services/models/blog.models";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollColorText from "@/components/animation/ScrollColorText";
import { Button } from "@/components/ui/button";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import LogoMarquee from "@/components/home/LogoMarquee";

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
  { label: "Kwality Coil Products (P) Ltd", src: assets?.images?.kcpl },
  { label: "VSL Constructions", src: assets?.images?.vslIndia },
  { label: "Within", src: assets?.images?.within },
];

function ClientLogosGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    // HEADER ANIMATION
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
      },
    );

    // LOGOS ANIMATION
    gsap.fromTo(
      logosRef.current,
      { opacity: 0, scale: 0.9, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      },
    );

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section ref={sectionRef} className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex justify-center mb-16 logos-header">
          <div className="rounded-full border border-blue-300 px-8 py-3 text-center max-w-4xl">
            <span className="text-blue-700 font-semibold text-base md:text-lg">
              All our clients are industry leaders in their segment. They places
              their Trust in Techative and we delivered Visibility, Productivity
              and Profitability.
            </span>
          </div>
        </div>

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
          {clientLogos.map((logo, idx) => {
            const isExternal = /^https?:\/\//.test(logo.src);

            return (
              <div
                key={idx}
                ref={(el) => {
                  if (el) logosRef.current[idx] = el;
                }}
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
                aria-label={logo.label}
              >
                <Image
                  src={logo.src}
                  alt={logo.label}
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
    </section>
  );
}

function TestimonialCompact() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Digi1 Electronics",
      role: "Leading Electronics Retailer in Maharashtra & Gujarat",
      image: "/images/digi1-logo.png",
      quote:
        "We are extremely pleased with the way Techative has implemented SAP in our organization. Their understanding of the domain and industry truly makes them stand out. The real-time reports and seamless third-party integrations have made the solution extremely useful. Our business and profitability have increased, and our pilferage is now zero. We strongly recommend Techative.",
    },
    {
      name: "Naidu Hall Family Store",
      role: "Legacy Apparel Retailer & Manufacturer in South India",
      image: "/images/Naiduhall.png",
      quote:
        "As an 86-year-old fashion retail brand, we were looking for a robust ERP solution to seamlessly integrate our stores, warehouse, and back-office operations. Implementing SAP Business One HANA with Techative has been a game-changer. Inventory visibility, financial processes, and decision-making have improved significantly through real-time insights. The Techative team understood our unique needs and ensured a smooth implementation with reliable ongoing support.",
    },
    {
      name: "Nandilath G-Mart",
      role: "Leading Retail Electronics Giant in Kerala",
      image: "/images/Nandilath.png",
      quote:
        "Techative stood out for us because of their strong command over SAP Business One and their experience with multi-store retail environments. Their structured approach—from process mapping to deployment—was clear and well planned. Post go-live, their support has been prompt and dependable. Data flow across outlets, warehouse, and head office is now consistent and reliable.",
    },
    {
      name: "Pai International",
      role: "Retail Electronics Giant in Karnataka",
      image: "/images/Pai.png",
      quote:
        "We have been working with Techative for over two years to implement SAP Business One across 200+ stores. They have been extremely professional, prompt, and cooperative, especially with third-party API integrations. Their industry knowledge and close collaboration have helped us continuously improve our business processes.",
    },
  ];

  /* AUTO SLIDE */
  useEffect(() => {
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const active = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative z-10 scroll-mt-20 bg-navy-cobalt-mesh text-white border-y border-sky-400/20 py-10 sm:py-14 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 text-center">
        {/* LABEL */}
        <div className="flex justify-center mb-2 text-cyan-300 text-xs font-bold uppercase tracking-wider">
          ★ Client Testimonials
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-12 sm:mb-14">
          Client Experiences Inspire{" "}
          <span className="bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent">
            Business Trust
          </span>
        </h2>

        {/* SLIDER */}
        <div className="relative max-w-4xl mx-auto">
          {/* LEFT ARROW */}
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => {
              setActiveIndex(
                (activeIndex - 1 + testimonials.length) % testimonials.length,
              );
            }}
            className="hidden sm:flex absolute -left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0B1E4B]/90 border border-sky-400/35 shadow-md items-center justify-center text-white hover:bg-sky-500 hover:border-sky-400 transition-all z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* RIGHT ARROW */}
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => {
              setActiveIndex((activeIndex + 1) % testimonials.length);
            }}
            className="hidden sm:flex absolute -right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0B1E4B]/90 border border-sky-400/35 shadow-md items-center justify-center text-white hover:bg-sky-500 hover:border-sky-400 transition-all z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* CARD */}
          <div className="relative bg-[#07163B]/90 backdrop-blur-xl rounded-3xl border border-sky-400/30 shadow-[0_20px_50px_-12px_rgba(2,8,23,0.75)] px-4 sm:px-6 py-6">
            {/* LOGOS */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex items-center">
              {testimonials.map((t, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`View testimonial from ${t.name}`}
                  onClick={() => setActiveIndex(i)}
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white border-2 flex items-center justify-center shadow-sm transition-all ${
                    i === activeIndex
                      ? "border-cyan-400 scale-110 z-20"
                      : "border-slate-300 -ml-3 opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={44}
                    height={44}
                    className={`object-contain p-1.5 transition-all ${
                      i === activeIndex ? "grayscale-0" : "grayscale"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* CONTENT */}
            <div className="bg-white/[0.06] border border-white/10 rounded-2xl px-6 sm:px-14 py-10 sm:py-12 text-center mt-2">
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-6">
                “{active.quote}”
              </p>

              <p className="font-bold text-white">{active.name}</p>
              <p className="text-xs sm:text-sm text-sky-200">{active.role}</p>
            </div>
          </div>
        </div>

        {/* DOTS */}
        <div className="flex justify-center gap-2.5 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setActiveIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition ${
                activeIndex === i
                  ? "bg-cyan-400 scale-125"
                  : "bg-white/30 hover:bg-sky-300"
              }`}
            />
          ))}
        </div>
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
        <ScrollColorText
          text="Insights & Stories"
          className="text-3xl lg:text-5xl font-bold mb-2"
          fromColor="#00000055"
          toColor="#2563eb"
        />{" "}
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
// function FAQSection() {
//   const [faqs, setFaqs] = useState<FaqItem[]>([]);
//   const [openIndex, setOpenIndex] = useState<number | null>(null);

//   const [page, setPage] = useState(1);
//   const [row, setRow] = useState(5);
//   const [totalPage, setTotalPage] = useState(0);
//   const [totalCount, setTotalCount] = useState(0);

//   /* ---------------- Fetch FAQs ---------------- */
//   useEffect(() => {
//     loadFaqs();
//   }, [page, row]);

//   const loadFaqs = async () => {
//     try {
//       const res = await getAllFaq({
//         page: page.toString(),
//         size: row.toString(),
//       });

//       if (res?.data?.status) {
//         setFaqs(res.data.data.items ?? []);
//         setTotalPage(res.data.data.pages);
//         setTotalCount(res.data.data.total);
//       } else {
//         setFaqs([]);
//       }
//     } catch (error) {
//       console.error("Failed to load FAQs", error);
//       setFaqs([]);
//     }
//   };

//   /* ---------------- Pagination range ---------------- */
//   let startPage = 1;
//   let endPage = totalPage;

//   if (totalPage > 5) {
//     if (page <= 3) {
//       startPage = 1;
//       endPage = 5;
//     } else if (page + 2 >= totalPage) {
//       startPage = totalPage - 4;
//       endPage = totalPage;
//     } else {
//       startPage = page - 2;
//       endPage = page + 2;
//     }
//   }

//   return (
//     <section className="py-20 bg-white border-t border-slate-200">
//       <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
//         <ScrollColorText
//           text="Frequently Asked Questions"
//           className="text-3xl lg:text-4xl font-bold mb-12"
//           fromColor="#00000055"
//           toColor="#2563eb"
//         />

//         {/* FAQ LIST */}
//         <div className="space-y-4">
//           {faqs.length === 0 ? (
//             <p className="text-center text-slate-500">No FAQs available.</p>
//           ) : (
//             faqs.map((faq, index) => (
//               <div
//                 key={faq.id ?? index}
//                 className="border border-slate-200 rounded-lg overflow-hidden"
//               >
//                 <button
//                   onClick={() =>
//                     setOpenIndex(openIndex === index ? null : index)
//                   }
//                   className="w-full flex justify-between items-center p-5 text-left font-semibold text-slate-900 hover:bg-slate-50"
//                   aria-expanded={openIndex === index}
//                 >
//                   <span>{faq.question}</span>
//                   <span className="text-xl">
//                     {openIndex === index ? "−" : "+"}
//                   </span>
//                 </button>

//                 {openIndex === index && (
//                   <div className="p-5 pt-0 text-slate-600 leading-relaxed">
//                     {faq.answer}
//                   </div>
//                 )}
//               </div>
//             ))
//           )}
//         </div>

//         {/* PAGINATION */}
//         {totalPage > 1 && (
//           <div className="mt-10">
//             <TablePaginations
//               startPage={startPage}
//               endPage={endPage}
//               page={page}
//               row={row}
//               setPage={setPage}
//               setRow={setRow}
//               totalPage={totalPage}
//               totalCount={totalCount}
//             />
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// function CaseStudiesSection() {
//   const [items, setItems] = useState<CaseStudyItem[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [page, setPage] = useState(1);
//   const [row, setRow] = useState(6);
//   const [totalPage, setTotalPage] = useState(0);
//   const [totalCount, setTotalCount] = useState(0);
//   useEffect(() => {
//     loadCaseStudies();
//   }, [page, row]);

//   const loadCaseStudies = async () => {
//     try {
//       setLoading(true);
//       const res = await getAllCasestudy({
//         page: String(page),
//         size: String(row),
//       });

//       if (res?.data?.status) {
//         setItems(res.data.data.items ?? []);
//         setTotalPage(res.data.data.pages);
//         setTotalCount(res.data.data.total);
//       } else {
//         setItems([]);
//       }
//     } catch (error) {
//       console.error("Failed to load case studies", error);
//       setItems([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   let startPage = 1;
//   let endPage = totalPage;

//   if (totalPage > 5) {
//     if (page <= 3) endPage = 5;
//     else if (page >= totalPage - 2) startPage = totalPage - 4;
//     else {
//       startPage = page - 2;
//       endPage = page + 2;
//     }
//   }

//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="mb-10">
//           <ScrollColorText
//             text=" Where intelligence meets real-world impact"
//             className="text-3xl lg:text-5xl font-bold mb-2"
//             fromColor="#00000055"
//             toColor="#2563eb"
//           />
//           <p className="text-sm text-blue-600 font-medium">Case studies</p>
//         </div>

//         {loading ? (
//           <p className="text-center text-slate-500">Loading...</p>
//         ) : items.length === 0 ? (
//           <p className="text-center text-slate-500">No case studies found.</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {items.map((c) => (
//               <Card
//                 key={c.id}
//                 className="overflow-hidden hover:shadow-xl transition"
//               >
//                 <div className="relative h-56 w-full">
//                   <Image
//                     src={String(c.images)}
//                     alt={c.heading}
//                     fill
//                     className="object-cover"
//                   />
//                 </div>

//                 <CardContent className="p-6">
//                   <div className="text-sm text-blue-600 font-semibold mb-2">
//                     {c.created_at
//                       ? format(new Date(c.created_at), "MMM d, yyyy")
//                       : ""}
//                   </div>

//                   <h3 className="text-xl font-semibold mb-2">{c.heading}</h3>

//                   <p className="text-sm text-slate-600 line-clamp-3 mb-4">
//                     {c.subheading}
//                   </p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         )}

//         <div className="mt-10">
//           <TablePaginations
//             startPage={startPage}
//             endPage={endPage}
//             page={page}
//             row={row}
//             setPage={setPage}
//             setRow={setRow}
//             totalPage={totalPage}
//             totalCount={totalCount}
//           />
//         </div>
//       </div>
//     </section>
//   );
// }

function snapshotsToTarget(
  fromSnapshot: Record<string, string | number>,
  toSnapshots: Array<Record<string, string | number>>,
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
      { threshold, rootMargin },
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
    stepCount === 1 ? 0 : i / (stepCount - 1),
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
          toSnapshots,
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

  const headerWrapperRef = useRef<HTMLDivElement>(null);
  const [mobileMissionIdx, setMobileMissionIdx] = useState(0);

  const missionPillars = [
    {
      short: "Tailored",
      title: "Tailored, not templated",
      desc: "We design workflows and configurations that map to your unique processes — not the other way around.",
    },
    {
      short: "Scalable",
      title: "Scalable, not static",
      desc: "Solutions that grow with your business — from single store setups to multi-location enterprise landscapes.",
    },
    {
      short: "Collaborative",
      title: "Collaborative, not transactional",
      desc: "We partner with your leadership and operations teams to ensure adoption and outcomes, not just deployments.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header headerWrapperRef={headerWrapperRef} />
      <main>
        {/* Dark Hero */}
        <section className="relative z-10 bg-navy-cobalt-mesh text-white border-b border-sky-400/20 pt-24 pb-10 sm:pt-28 sm:pb-12 overflow-hidden">
          <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 text-center">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-cyan-300 mb-2">
              About Techative Solutions
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
              Our{" "}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
                Story
              </span>
            </h1>

            <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-300">
              <Link
                href="/"
                className="hover:text-sky-300 transition font-medium"
              >
                Home
              </Link>
              <span>/</span>
              <span className="text-white font-semibold">About Us</span>
            </div>
          </div>
        </section>

        {/* Section: Our Story (Light) */}
        <section className="relative z-10 py-10 sm:py-12 bg-white border-b border-slate-200/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Techative Solutions was founded with a simple belief — ERP systems
              should empower business growth, not slow it down. Over 15 years,
              our team has worked with dozens of organisations across Retail,
              Manufacturing, Apparel Manufacturing and Trading, helping them
              modernize operations, streamline processes, and make confident
              business decisions.
            </p>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              We’ve built ERP systems that think like your business, not like
              software manuals — blending consulting intelligence with deep
              technical expertise in SAP Business One and Oracle NetSuite.
            </p>
          </div>
        </section>

        {/* Section: Mission & Philosophy (Dark) */}
        <section className="relative z-10 py-10 sm:py-14 bg-dark-band text-white border-b border-sky-400/15 overflow-hidden">
          <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
            {/* Heading */}
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Every business has its own DNA —{" "}
                <span className="bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent">
                  and so should its ERP.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 max-w-3xl mt-3 mx-auto">
                We Don’t Just Implement ERP — We Enable Transformation. Our
                mission is to help leadership teams translate their business
                vision into technology systems that deliver measurable ROI.
              </p>
            </div>

            {/* MOBILE PILL SWITCHER (ZERO HORIZONTAL SCROLL) */}
            <div className="md:hidden space-y-3">
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-white/10 border border-white/15">
                {missionPillars.map((item, idx) => (
                  <button
                    key={item.short}
                    type="button"
                    onClick={() => setMobileMissionIdx(idx)}
                    className={`py-1.5 px-2 rounded-full text-xs font-semibold transition ${
                      mobileMissionIdx === idx
                        ? "bg-sky-500 text-white shadow-sm"
                        : "text-slate-300"
                    }`}
                  >
                    {item.short}
                  </button>
                ))}
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.07] border border-sky-400/25">
                <h3 className="font-bold text-base mb-1.5 text-white">
                  {missionPillars[mobileMissionIdx].title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {missionPillars[mobileMissionIdx].desc}
                </p>
              </div>
            </div>

            {/* DESKTOP 3-COL CARDS (UNCHANGED) */}
            <div className="hidden md:grid md:grid-cols-3 gap-5">
              {missionPillars.map((item, index) => (
                <div
                  key={index}
                  className="group p-6 rounded-2xl bg-white/[0.06] backdrop-blur-lg border border-sky-400/20 shadow-[0_14px_30px_-8px_rgba(2,8,23,0.5)] hover:-translate-y-1 hover:border-sky-300/55 hover:bg-white/[0.1] transition-all duration-300"
                >
                  <h3 className="font-bold text-base sm:text-lg mb-2 text-white group-hover:text-sky-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold rounded-full text-sm shadow-lg shadow-blue-600/30 btn-hover-lift"
              >
                Schedule a Strategy Session
              </Link>
            </div>
          </div>
        </section>

        <LogoMarquee />
        <TestimonialCompact />

        <section className="relative z-10 py-8 sm:py-10 bg-gradient-to-b from-white via-[#F6FAFF] to-[#EBF3FF] border-t border-slate-200/80 text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <p className="text-sm sm:text-base font-semibold text-slate-800">
              Ready to build an ERP system tailored to your business?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-brand-cobalt to-brand-cyan hover:from-brand-cobalt-dark hover:to-sky-600 text-white text-sm font-semibold shadow-md shadow-blue-600/20 btn-hover-lift"
            >
              Talk to an Expert
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
