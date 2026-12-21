"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { getAllBlogs } from "@/services/blog.service";
import { BlogItem } from "@/services/models/blog.models";
import TablePaginations from "@/components/common/TablePagination";
import BookFlipContainer from "@/components/animation/BookFlipContainer";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import Reveal from "@/components/animation/Reveal";
import TiltGlassCard from "@/components/common/TiltGlassCard";
import { EditorialCtaBand, SplitText } from "@/components/animation/MotionPrimitives";

export default function BlogPageClient() {
  const { toast } = useToast();
  const gridRef = useRef<HTMLElement>(null);

  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [direction, setDirection] = useState<1 | -1>(1);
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

  const handleSetPage: React.Dispatch<React.SetStateAction<number>> = (
    nextOrUpdater,
  ) => {
    setPage((prev) => {
      const next =
        typeof nextOrUpdater === "function"
          ? nextOrUpdater(prev)
          : nextOrUpdater;
      setDirection(next >= prev ? 1 : -1);
      return next;
    });
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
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
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  return (
    <main className="min-h-screen bg-white">
      <Header headerWrapperRef={headerWrapperRef} />

      {/* ===== DARK HERO ===== */}
      <section className="sp-hero-ambient relative z-10 bg-navy-cobalt-mesh text-white border-b border-sky-400/20 pt-28 pb-9 sm:pt-36 sm:pb-14 px-4 sm:px-6 text-center overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto">
          <Reveal immediate variant="fade-up" duration={0.4}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-3">
              Insights &amp; Stories
            </span>
          </Reveal>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            <SplitText immediate>Technology &amp;</SplitText>{" "}
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
              ERP Blogs
            </span>
          </h1>
          <Reveal variant="fade-up" delay={0.14} immediate>
            <p className="text-xs sm:text-base text-slate-300 mt-2.5 sm:mt-3 max-w-2xl mx-auto leading-relaxed">
              Practical guides, SAP Business One updates, and digital transformation
              perspectives.
            </p>
          </Reveal>
          <Reveal variant="fade-up" delay={0.22} immediate>
            <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-400 mt-5">
              <Link href="/" className="hover:text-sky-300 transition font-medium">
                Home
              </Link>
              <span>/</span>
              <span className="text-white font-semibold">Blogs</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== BLOG GRID WITH 3D BOOK FLIP ===== */}
      <section
        ref={gridRef}
        className="scroll-mt-20 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-12"
      >
        <BookFlipContainer pageKey={`${page}-${row}`} direction={direction}>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[0, 1, 2].map((n) => (
                <div
                  key={n}
                  className="h-72 rounded-2xl bg-white border border-blue-200/80 animate-pulse"
                />
              ))}
            </div>
          ) : filteredBlogs.length === 0 ? (
            <p className="text-center text-slate-500">No blogs found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-6">
              {filteredBlogs.map((blog, idx) => (
                <Reveal key={blog.id} variant="card-pop" delay={(idx % 6) * 0.06} immediate className="h-full">
                  <Link
                    href={`/insights/blog/${blog.id}`}
                    className="block group h-full"
                  >
                    <TiltGlassCard
                      variant="light"
                      className="sp-accent-card h-full rounded-2xl overflow-hidden flex flex-row md:flex-col bg-white"
                    >
                      <div className="sp-sheen-dark relative w-24 shrink-0 md:w-full min-h-[104px] md:h-48 bg-slate-100 overflow-hidden">
                        <Image
                          src={blog.images?.[0] || "/images/company-overview.jpeg"}
                          alt={blog.heading}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                        />
                        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-brand-navy/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      <CardContent className="p-3.5 md:p-5 flex-1 min-w-0 flex flex-col">
                        <div className="inline-flex w-fit items-center px-2.5 py-0.5 rounded-full bg-brand-tint border border-blue-100 text-[11px] md:text-xs text-brand-cobalt font-semibold mb-1.5 md:mb-2">
                          {format(new Date(blog.created_at), "MMM d, yyyy")}
                        </div>

                        <h2 className="text-sm md:text-lg font-bold text-slate-900 group-hover:text-brand-cobalt transition-colors mb-1.5 md:mb-2 line-clamp-2">
                          {blog.heading}
                        </h2>

                        <p className="hidden md:line-clamp-3 text-sm text-slate-600 mb-4 leading-relaxed">
                          {blog.description?.[0] || ""}
                        </p>

                        <span className="mt-auto text-brand-cobalt text-xs md:text-sm font-semibold inline-flex items-center gap-1.5 group-hover:underline">
                          Read article
                          <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                        </span>
                      </CardContent>
                    </TiltGlassCard>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </BookFlipContainer>
      </section>

      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pb-10">
        <TablePaginations
          startPage={startPage}
          endPage={endPage}
          page={page}
          row={row}
          setPage={handleSetPage}
          setRow={setRow}
          totalPage={totalPage}
          totalCount={totalCount}
        />
      </div>

      <EditorialCtaBand />
      <Footer />
    </main>
  );
}
