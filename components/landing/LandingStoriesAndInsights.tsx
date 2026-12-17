"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { getAllCasestudy } from "@/services/casestudy.service";
import { CaseStudyItem } from "@/services/models/casestudy.models";
import { getAllBlogs } from "@/services/blog.service";
import { BlogItem } from "@/services/models/blog.models";
import { CLIENT_STORIES } from "./LandingData";

function pickImageUrl(imgs?: string | string[] | null): string {
  if (Array.isArray(imgs) && imgs[0]) return imgs[0];
  if (typeof imgs === "string" && imgs.trim()) return imgs;
  return "/images/company-overview.jpeg";
}

export default function LandingStoriesAndInsights() {
  const [openIdx, setOpenIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<"cases" | "blogs">("cases");
  const [caseStudies, setCaseStudies] = useState<CaseStudyItem[]>([]);
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loadingInsights, setLoadingInsights] = useState(true);

  // Sync story index when clicked from Clients navbar mega-menu
  useEffect(() => {
    const onSelectStory = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      if (typeof idx === "number") setOpenIdx(idx);
    };
    window.addEventListener("techative:select-story", onSelectStory);
    return () =>
      window.removeEventListener("techative:select-story", onSelectStory);
  }, []);

  // Load live Case Studies & Blogs from API without altering existing backend contracts
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoadingInsights(true);
        const [caseRes, blogRes] = await Promise.allSettled([
          getAllCasestudy({ page: "1", size: "3" }),
          getAllBlogs({ page: "1", size: "3" }),
        ]);

        if (!active) return;

        if (
          caseRes.status === "fulfilled" &&
          caseRes.value?.data?.status
        ) {
          setCaseStudies(caseRes.value.data.data.items ?? []);
        }
        if (
          blogRes.status === "fulfilled" &&
          blogRes.value?.data?.status
        ) {
          setBlogs(blogRes.value.data.data.items ?? []);
        }
      } finally {
        if (active) setLoadingInsights(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  // Match client story button to a live case study ID if available in API
  const resolveCaseStudyHref = (clientName: string, fallback: string) => {
    const keyword = clientName.split(" ")[0].toLowerCase();
    const match = caseStudies.find((c) =>
      `${c.heading} ${Array.isArray(c.subheading) ? c.subheading.join(" ") : ""}`
        .toLowerCase()
        .includes(keyword),
    );
    return match ? `/insights/case-studies/${match.id}` : fallback;
  };

  return (
    <section
      className="lp-stories lp-dark lp-pad"
      id="stories"
      aria-labelledby="stories-h"
    >
      <div className="lp-wrap">
        <span className="lp-eyebrow lp-rv">Client testimonials</span>
        <h2 id="stories-h" className="lp-rv">
          What our clients achieved with SAP Business One
        </h2>
        <p className="lp-lead lp-rv">
          In their own words, with the outcomes reported in Techative client
          case studies.
        </p>

        {/* INTERACTIVE ACCORDION TESTIMONIALS */}
        <div className="lp-acc lp-rv">
          {CLIENT_STORIES.map((s, i) => {
            const isOpen = openIdx === i;
            return (
              <article
                key={s.name}
                className={`lp-story${isOpen ? " open" : ""}`}
                style={{ "--c": s.c } as React.CSSProperties}
              >
                <button
                  className="strip"
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={`Show the ${s.name} story`}
                  onClick={() => setOpenIdx(i)}
                >
                  <span className="lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/landing/clients/${s.logo}`} alt="" />
                  </span>
                  {s.res && <span className="tagr">Case study</span>}
                  <span className="vt">{s.name}</span>
                </button>

                <div className="body">
                  <div className="top">
                    <span className="lg2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/landing/clients/${s.logo}`}
                        alt={`${s.name} logo`}
                      />
                    </span>
                    <span className="kpi">{s.kpi}</span>
                  </div>

                  {s.q ? (
                    <q>{s.q}</q>
                  ) : (
                    <p className="nq">
                      {s.name} has no published quote yet. These are the outcomes
                      from its Techative case study.
                    </p>
                  )}

                  {s.res && (
                    <div className="lp-res">
                      <h4>
                        <svg>
                          <use href="#i-trend" />
                        </svg>
                        Case study results
                      </h4>
                      <ul>
                        {s.res.map(([pct, label, val]) => (
                          <li key={label}>
                            <span className="lp-gauge">
                              <svg viewBox="0 0 66 66">
                                <circle className="bg" cx="33" cy="33" r="28" />
                                <circle
                                  className="fg"
                                  cx="33"
                                  cy="33"
                                  r="28"
                                  style={{ "--v": val } as React.CSSProperties}
                                />
                              </svg>
                              <b>{pct}</b>
                            </span>
                            <span>{label}</span>
                          </li>
                        ))}
                      </ul>
                      {s.cs?.t && (
                        <p className="cst">
                          Case study: <b>{s.cs.t}</b>
                        </p>
                      )}
                    </div>
                  )}

                  <div className="who">
                    <span>
                      <b>{s.name}</b>
                      <span>{s.role}</span>
                    </span>
                    {s.cs ? (
                      <Link
                        className="lp-link cs-link"
                        href={resolveCaseStudyHref(s.name, s.cs.href)}
                      >
                        Read the case study
                        <svg>
                          <use href="#i-arrow" />
                        </svg>
                      </Link>
                    ) : (
                      <span className="ver">
                        <svg>
                          <use href="#i-shield" />
                        </svg>
                        Verified SAP B1 client
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* LIVE API CASE STUDIES & BLOGS SHOWCASE */}
        <div id="insights" className="lp-insights-strip">
          <div className="lp-insights-head">
            <div>
              <span className="lp-eyebrow">Insights &amp; Outcomes</span>
              <h3>Case Studies &amp; ERP Blogs</h3>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                flexWrap: "wrap",
              }}
            >
              <div className="lp-insights-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "cases"}
                  className={activeTab === "cases" ? "on" : ""}
                  onClick={() => setActiveTab("cases")}
                >
                  Case Studies
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "blogs"}
                  className={activeTab === "blogs" ? "on" : ""}
                  onClick={() => setActiveTab("blogs")}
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
            <div className="lp-ins-grid">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="lp-ins-card"
                  style={{ minHeight: 280, opacity: 0.45 }}
                />
              ))}
            </div>
          ) : activeTab === "cases" ? (
            caseStudies.length === 0 ? (
              <div
                className="lp-ins-card"
                style={{ padding: 28, textAlign: "center" }}
              >
                <p>
                  No published case studies yet.{" "}
                  <Link className="lp-link" href="/insights/case-studies">
                    Open Case Studies page
                  </Link>
                </p>
              </div>
            ) : (
              <div className="lp-ins-grid">
                {caseStudies.map((c) => (
                  <Link
                    key={c.id}
                    href={`/insights/case-studies/${c.id}`}
                    className="lp-ins-card"
                  >
                    <div className="lp-ins-img">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={pickImageUrl(c.images)}
                        alt={c.heading}
                        loading="lazy"
                      />
                    </div>
                    <div className="lp-ins-body">
                      <span className="lp-ins-date">
                        {c.created_at
                          ? format(new Date(c.created_at), "MMM d, yyyy")
                          : "Case Study"}
                      </span>
                      <h4>{c.heading}</h4>
                      <p>
                        {Array.isArray(c.subheading)
                          ? c.subheading[0] || ""
                          : String(c.subheading || "")}
                      </p>
                      <span className="lp-ins-more">Read case study →</span>
                    </div>
                  </Link>
                ))}
              </div>
            )
          ) : blogs.length === 0 ? (
            <div
              className="lp-ins-card"
              style={{ padding: 28, textAlign: "center" }}
            >
              <p>
                No blogs available right now.{" "}
                <Link className="lp-link" href="/insights/blog">
                  Open Blogs page
                </Link>
              </p>
            </div>
          ) : (
            <div className="lp-ins-grid">
              {blogs.map((blog) => (
                <Link
                  key={blog.id}
                  href={`/insights/blog/${blog.id}`}
                  className="lp-ins-card"
                >
                  <div className="lp-ins-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pickImageUrl(blog.images)}
                      alt={blog.heading}
                      loading="lazy"
                    />
                  </div>
                  <div className="lp-ins-body">
                    <span className="lp-ins-date">
                      {blog.created_at
                        ? format(new Date(blog.created_at), "MMM d, yyyy")
                        : "Article"}
                    </span>
                    <h4>{blog.heading}</h4>
                    <p>{blog.description?.[0] || ""}</p>
                    <span className="lp-ins-more">Read article →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
