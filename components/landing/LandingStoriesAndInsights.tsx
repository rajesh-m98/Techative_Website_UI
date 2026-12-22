"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { getAllCasestudy } from "@/services/casestudy.service";
import { CaseStudyItem } from "@/services/models/casestudy.models";
import { getAllBlogs } from "@/services/blog.service";
import { BlogItem } from "@/services/models/blog.models";
import ClientTestimonialsBlock from "./ClientTestimonialsBlock";

function pickImageUrl(imgs?: string | string[] | null): string {
  if (Array.isArray(imgs) && imgs[0]) return imgs[0];
  if (typeof imgs === "string" && imgs.trim()) return imgs;
  return "/images/company-overview.jpeg";
}

type LandingStoriesAndInsightsProps = {
  initialCaseStudies?: CaseStudyItem[];
  initialBlogs?: BlogItem[];
};

export default function LandingStoriesAndInsights({
  initialCaseStudies = [],
  initialBlogs = [],
}: LandingStoriesAndInsightsProps) {
  const [activeTab, setActiveTab] = useState<"cases" | "blogs">("cases");
  const [slideIdx, setSlideIdx] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [inViewInsights, setInViewInsights] = useState(false);
  const insightsRef = useRef<HTMLDivElement>(null);

  const [caseStudies, setCaseStudies] = useState<CaseStudyItem[]>(initialCaseStudies);
  const [blogs, setBlogs] = useState<BlogItem[]>(initialBlogs);
  const [loadingCases, setLoadingCases] = useState(initialCaseStudies.length === 0);
  const [loadingBlogs, setLoadingBlogs] = useState(initialBlogs.length === 0);
  const loadingInsights = activeTab === "cases" ? loadingCases : loadingBlogs;

  // Independently fetch Case Studies and/or Blogs on client if SSR returned empty
  useEffect(() => {
    const needCases = initialCaseStudies.length === 0;
    const needBlogs = initialBlogs.length === 0;
    if (!needCases && !needBlogs) return;
    let active = true;
    async function load() {
      const [caseRes, blogRes] = await Promise.allSettled([
        needCases ? getAllCasestudy({ page: "1", size: "6" }) : Promise.resolve(null),
        needBlogs ? getAllBlogs({ page: "1", size: "6" }) : Promise.resolve(null),
      ]);

      if (!active) return;

      if (needCases) {
        if (caseRes.status === "fulfilled" && caseRes.value?.data?.status) {
          const raw = caseRes.value.data.data as unknown as
            | { items?: CaseStudyItem[] }
            | CaseStudyItem[];
          const list = Array.isArray(raw) ? raw : raw?.items ?? [];
          setCaseStudies(list.filter((c) => !c.is_deleted));
        }
        setLoadingCases(false);
      }

      if (needBlogs) {
        if (blogRes.status === "fulfilled" && blogRes.value?.data?.status) {
          const raw = blogRes.value.data.data as unknown as
            | { items?: BlogItem[] }
            | BlogItem[];
          const list = Array.isArray(raw) ? raw : raw?.items ?? [];
          setBlogs(list.filter((b) => !b.is_deleted));
        }
        setLoadingBlogs(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [initialCaseStudies.length, initialBlogs.length]);

  const currentItems =
    activeTab === "cases"
      ? caseStudies.map((c) => ({
          id: c.id,
          href: `/insights/case-studies/${c.id}`,
          img: pickImageUrl(c.images),
          date: c.created_at
            ? format(new Date(c.created_at), "MMM d, yyyy")
            : "Case Study",
          title: c.heading,
          desc: Array.isArray(c.subheading)
            ? c.subheading[0] || ""
            : String(c.subheading || ""),
          cta: "Read case study →",
        }))
      : blogs.map((b) => ({
          id: b.id,
          href: `/insights/blog/${b.id}`,
          img: pickImageUrl(b.images),
          date: b.created_at
            ? format(new Date(b.created_at), "MMM d, yyyy")
            : "Article",
          title: b.heading,
          desc: b.description?.[0] || "",
          cta: "Read article →",
        }));

  // Reset slide index when switching tabs
  const handleTabSwitch = (tab: "cases" | "blogs") => {
    setActiveTab(tab);
    setSlideIdx(0);
  };

  // Visibility observer for gentle slider auto-advance
  useEffect(() => {
    const el = insightsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInViewInsights(entry.isIntersecting),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!inViewInsights || hoverPaused || reduce || currentItems.length <= 1) {
      return;
    }
    const timer = setTimeout(() => {
      setSlideIdx((prev) => (prev + 1) % currentItems.length);
    }, 6000);
    return () => clearTimeout(timer);
  }, [slideIdx, inViewInsights, hoverPaused, currentItems.length]);

  const total = currentItems.length;
  const stepSlide = (dir: number) => {
    if (total <= 1) return;
    setSlideIdx((prev) => (prev + dir + total) % total);
  };

  return (
    <section
      className="lp-stories lp-pad"
      id="stories"
      aria-labelledby="stories-h"
    >
      <div className="lp-wrap">
        <ClientTestimonialsBlock />

        {/* LIVE API CASE STUDIES & BLOGS — AUTHKIT OBSIDIAN GLASSMORPHIC DEPTH SLIDER */}
        <div
          id="insights"
          ref={insightsRef}
          className="lp-insights-strip"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
        >
          <div className="lp-insights-head">
            <div>
              <span className="lp-eyebrow">Insights &amp; Outcomes</span>
              <h3>Case Studies &amp; ERP Blogs</h3>
            </div>

            <div className="lp-insights-head-acts">
              <div className="lp-insights-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "cases"}
                  className={activeTab === "cases" ? "on" : ""}
                  onClick={() => handleTabSwitch("cases")}
                >
                  Case Studies
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "blogs"}
                  className={activeTab === "blogs" ? "on" : ""}
                  onClick={() => handleTabSwitch("blogs")}
                >
                  Blogs
                </button>
              </div>

              <Link
                href={
                  activeTab === "cases"
                    ? "/insights/case-studies"
                    : "/insights/blog"
                }
                className="lp-link"
              >
                View all
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </Link>
            </div>
          </div>

          {loadingInsights ? (
            <div className="lp-ak-stage">
              <div className="lp-ak-card is-center lp-ak-skeleton" />
            </div>
          ) : total === 0 ? (
            <div className="lp-ak-card is-center lp-ak-empty">
              <p>
                {activeTab === "cases"
                  ? "No published case studies yet."
                  : "No blogs available right now."}{" "}
                <Link
                  className="lp-link"
                  href={
                    activeTab === "cases"
                      ? "/insights/case-studies"
                      : "/insights/blog"
                  }
                >
                  Open archive →
                </Link>
              </p>
            </div>
          ) : (
            <>
              <div className="lp-ak-stage">
                {currentItems.map((item, idx) => {
                  const diff = (idx - slideIdx + total) % total;
                  let posClass = "is-hidden";
                  if (diff === 0) posClass = "is-center";
                  else if (total === 2 && diff === 1) posClass = "is-right";
                  else if (diff === 1) posClass = "is-right";
                  else if (diff === total - 1) posClass = "is-left";

                  const isCenter = posClass === "is-center";

                  return (
                    <article
                      key={`${activeTab}-${item.id}`}
                      className={`lp-ak-card ${posClass}`}
                      onClick={
                        !isCenter && (posClass === "is-left" || posClass === "is-right")
                          ? () => setSlideIdx(idx)
                          : undefined
                      }
                    >
                      <span className="lp-ak-pin tl" aria-hidden="true" />
                      <span className="lp-ak-pin tr" aria-hidden="true" />
                      <span className="lp-ak-pin bl" aria-hidden="true" />
                      <span className="lp-ak-pin br" aria-hidden="true" />

                      <div className="lp-ak-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.img}
                          alt={item.title}
                          width={640}
                          height={360}
                          loading="lazy"
                        />
                      </div>

                      <div className="lp-ak-body">
                        <span className="lp-ak-date">{item.date}</span>
                        <h4>{item.title}</h4>
                        <p>{item.desc}</p>
                        {isCenter ? (
                          <Link href={item.href} className="lp-ak-cta">
                            {item.cta}
                          </Link>
                        ) : (
                          <span className="lp-ak-cta muted">{item.cta}</span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {total > 1 && (
                <div className="lp-ak-controls">
                  <button
                    type="button"
                    className="lp-ak-nav"
                    aria-label="Previous slide"
                    onClick={() => stepSlide(-1)}
                  >
                    ‹
                  </button>
                  <div className="lp-ak-dots" role="tablist" aria-label="Slides">
                    {currentItems.map((it, i) => (
                      <button
                        key={`dot-${it.id}`}
                        type="button"
                        role="tab"
                        aria-label={`Go to slide ${i + 1}`}
                        aria-selected={i === slideIdx}
                        className={i === slideIdx ? "on" : ""}
                        onClick={() => setSlideIdx(i)}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    className="lp-ak-nav"
                    aria-label="Next slide"
                    onClick={() => stepSlide(1)}
                  >
                    ›
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
