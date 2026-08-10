"use client";

import React, { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import localFont from "next/font/local";
import { Card, CardContent } from "@/components/ui/card";
import HeroBg from "@/public/images/HeroBg.jpg";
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
import Contact from "@/components/common/contact";

const font = localFont({
  src: "../fonts/PlusJakartaSans-Regular.ttf",
  display: "swap",
});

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
    <section id="testimonials" className="bg-blue-100 py-20 sm:py-28">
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
                (activeIndex - 1 + testimonials.length) % testimonials.length,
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

  return (
    <div className={`${font.className} min-h-screen `}>
      <Header headerWrapperRef={headerWrapperRef} />
      <main>
        {/* Hero */}
        <section
          className="relative h-[40vh] w-full overflow-hidden flex items-center"
          style={{
            backgroundImage: `url(${HeroBg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* DARK OVERLAY */}
          <div className="absolute inset-0 " />

          {/* CONTENT */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-12">
            <div className="w-full text-center text-white">
              {/* TITLE */}
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">Our Story</h1>

              {/* BREADCRUMB */}
              <div className="flex items-center justify-center gap-2 text-sm text-white/80">
                <Link
                  href="/"
                  className="flex items-center gap-2 hover:opacity-80 transition cursor-pointer"
                >
                  {/* Home Icon */}
                  <svg
                    className="w-4 h-4 text-blue-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10.707 1.707a1 1 0 00-1.414 0l-7 7A1 1 0 003 10h1v7a1 1 0 001 1h4a1 1 0 001-1v-4h2v4a1 1 0 001 1h4a1 1 0 001-1v-7h1a1 1 0 00.707-1.707l-7-7z" />
                  </svg>

                  <span className="text-white/80 hover:text-white transition">
                    Home
                  </span>
                </Link>

                <span className="opacity-60">/</span>

                <span className="text-white font-medium">About Us</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Our Story */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div>
              {/* <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                They understood our unique business needs, ensured smooth
                implementation, and continue to provide reliable support.
              </h2> */}

              <p className="text-slate-600 mb-5 text-xl leading-relaxed">
                Techative Solutions was founded with a simple belief — ERP
                systems should empower business growth, not slow it down. Over
                15 years, our team has worked with dozens of organisations
                across Retail, Manufacturing, Apparel Manufacturing and Trading,
                helping them modernize operations, streamline processes, and
                make confident business decisions.
              </p>

              <p className="text-slate-600 mb-6 text-xl leading-relaxed">
                We’ve built ERP systems that think like your business, not like
                software manuals — blending consulting intelligence with deep
                technical expertise in SAP Business One and Oracle NetSuite.
              </p>
            </div>
          </div>
        </section>

        {/* <ClientLogosGrid /> */}
        {/* Section: Mission & Philosophy */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Heading */}
            <div className="text-center mb-8">
              <ScrollColorText
                text="Every business has its own DNA — and so should its ERP."
                className="text-xl lg:text-4xl font-bold mb-2"
                fromColor="#00000055"
                toColor="#2563eb"
              />

              <p className="text-slate-600 max-w-3xl mt-6 mx-auto">
                We Don’t Just Implement ERP — We Enable Transformation. Our
                mission is to help leadership teams translate their business
                vision into technology systems that actually deliver measurable
                ROI.
              </p>
            </div>

            {/* Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Tailored, not templated",
                  desc: "We design workflows and configurations that map to your unique processes — not the other way around.",
                },
                {
                  title: "Scalable, not static",
                  desc: "Solutions that grow with your business — from single store setups to multi-location enterprise landscapes.",
                },
                {
                  title: "Collaborative, not transactional",
                  desc: "We partner with your leadership and operations teams to ensure adoption and outcomes, not just deployments.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="
            group relative overflow-hidden
            p-6 rounded-lg
            bg-white shadow
            transition-all duration-300
            hover:bg-blue-600
            hover:shadow-xl
          "
                >
                  <h3
                    className="
              font-semibold mb-2
              text-slate-900
              transition-colors duration-300
              group-hover:text-white
            "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
              text-sm text-slate-600
              transition-colors duration-300
              group-hover:text-blue-100
            "
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 text-center">
              <Link
                href="/contact"
                className="
          inline-flex items-center gap-2
          px-6 py-3
          bg-blue-600 hover:bg-blue-700
          text-white font-semibold rounded-lg
          transition
        "
              >
                Schedule a Strategy Session
              </Link>
            </div>
          </div>
        </section>

        <ClientLogosGrid />
        <TestimonialCompact />

        {/* <CaseStudiesSection /> */}
        <BlogPageClient />

        {/* <FAQSection /> */}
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
        <div id="contact">
          <Contact />
        </div>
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
