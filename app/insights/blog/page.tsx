"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import { getAllBlogs } from "@/services/blog.service";
import { BlogItem } from "@/services/models/blog.models";

export default function BlogPageClient() {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getAllBlogs({ page: String(page), size: "6" })
      .then((res) => {
        if (!active) return;
        if (res?.data?.status && Array.isArray(res.data.data?.items)) {
          setBlogs(res.data.data.items);
          setTotalPage(res.data.data.pages || 1);
        } else {
          setBlogs([]);
        }
      })
      .catch(() => {
        if (active) setBlogs([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page]);

  return (
    <PublishSubpageShell page="blog">
      <section className="pg-hero" aria-labelledby="h1" style={{ paddingBottom: 96 }}>
        <div className="wrap">
          <div className="pg-grid solo">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <span aria-current="page">Blog</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">Insights &amp; stories</span>
              <h1 id="h1">Field notes on SAP Business One</h1>
              <p className="lead rv d1">
                Practical guides, SAP Business One updates and digital
                transformation perspectives.
              </p>
              <div className="ctas rv d2">
                <Link className="btn btn-primary" href="/insights/case-studies">
                  Read our case studies{" "}
                  <svg className="arr" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pad-s">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow">Implementation guide</span>
            <h2>Three checks before connecting a warehouse to SAP</h2>
          </div>
          <div className="cap-grid">
            <article className="cap">
              <h3>Match item codes</h3>
              <p>
                Scan a carton and a single unit. Check which SAP item each
                barcode returns and how many units the warehouse receives.
              </p>
            </article>
            <article className="cap">
              <h3>Trace a transfer</h3>
              <p>
                Move a test item between bins. Compare the available quantity at
                each location with the stock shown to the sales team.
              </p>
            </article>
            <article className="cap">
              <h3>Rehearse a return</h3>
              <p>
                Send a damaged item back from a store. Check that staff can
                trace its batch and that it stays out of saleable stock until
                inspection.
              </p>
            </article>
          </div>
        </div>
      </section>

      {(loading || blogs.length > 0) && (
        <section className="pad-s light" aria-labelledby="blog-articles-h">
          <div className="wrap">
            <div className="sec-h">
              <span className="eyebrow rv">Articles</span>
              <h2 className="split" id="blog-articles-h">
                Published notes &amp; updates
              </h2>
            </div>

            {loading ? (
              <div className="rel-grid">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="rel"
                    style={{
                      minHeight: 280,
                      background: "#f1f5fb",
                      borderColor: "#e2ebf5",
                    }}
                  >
                    <span className="k">Loading article…</span>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="rel-grid" data-stagger>
                  {blogs.map((blog) => {
                    const summary = (blog.description?.[0] || "")
                      .replace(/\s+/g, " ")
                      .slice(0, 155);
                    return (
                      <Link
                        key={blog.id}
                        className="rel"
                        href={`/insights/blog/${blog.id}`}
                      >
                        {blog.images?.[0] && (
                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "16 / 9",
                              borderRadius: 10,
                              overflow: "hidden",
                              marginBottom: 14,
                              background: "#0f172a",
                            }}
                          >
                            <Image
                              src={blog.images[0]}
                              alt={blog.heading}
                              fill
                              sizes="(max-width: 768px) 100vw, 400px"
                              style={{
                                objectFit: "cover",
                              }}
                            />
                          </div>
                        )}
                        <span className="k">
                          {blog.created_at
                            ? format(new Date(blog.created_at), "MMM d, yyyy")
                            : "SAP Business One"}
                        </span>
                        <h3>{blog.heading}</h3>
                        <p>
                          {summary}
                          {(blog.description?.[0] || "").length > 155 ? "…" : ""}
                        </p>
                        <span className="link">
                          Read article{" "}
                          <svg aria-hidden="true">
                            <use href="#i-arrow" />
                          </svg>
                        </span>
                      </Link>
                    );
                  })}
                </div>

                {totalPage > 1 && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: 10,
                      marginTop: 28,
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn-ghost"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      Previous
                    </button>
                    <span
                      style={{
                        alignSelf: "center",
                        fontSize: 13,
                        color: "var(--muted)",
                      }}
                    >
                      Page {page} of {totalPage}
                    </span>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      disabled={page >= totalPage}
                      onClick={() => setPage((p) => Math.min(totalPage, p + 1))}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      )}

      <section className="pad-s light" aria-labelledby="cs-h">
        <div className="wrap">
          <div className="sec-h">
            <span className="eyebrow rv">Case studies</span>
            <h2 className="split" id="cs-h">
              More from our client projects
            </h2>
          </div>
          <div className="rel-grid" data-stagger>
            <Link
              className="rel"
              href="/insights/case-studies/apparel-retail-festive-billing-nexativ-pos"
            >
              <span className="k">Apparel retail · Nexativ POS</span>
              <h3>Faster Festive Billing for a 20-Outlet Apparel Retailer</h3>
              <p>
                A legacy apparel retailer with 20 outlets across South India and
                approx ₹300 crore turnover upgraded from Wondersoft POS to
                Nexativ POS, a high-speed SAP Business One checkout…
              </p>
              <span className="kpis">
                <span>~60% faster · Billing speed</span>
                <span>&gt;98% accurate HO visibility</span>
              </span>
              <span className="link">
                Read the case study{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>

            <Link
              className="rel"
              href="/insights/case-studies/karnataka-electronics-retail-rol-automation"
            >
              <span className="k">Electronics retail · ROL &amp; inventory</span>
              <h3>ROL Automation Across 250+ Electronics Outlets</h3>
              <p>
                Karnataka&apos;s electronics retail leader with 250+ outlets and
                ₹2,500 crore turnover eliminated inventory chaos using Techative
                Solutions&apos; ROL automation in SAP Business One…
              </p>
              <span className="kpis">
                <span>80% reduction · Stockout Incidents</span>
                <span>67% freed · Overstock Capital Tie-up</span>
              </span>
              <span className="link">
                Read the case study{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>

            <Link
              className="rel"
              href="/insights/case-studies/apparel-manufacturing-production-management"
            >
              <span className="k">Apparel manufacturing · Production management</span>
              <h3>Production Tracking for a 40,000-Garment-a-Day Plant</h3>
              <p>
                An Ambur-based apparel manufacturer producing 30,000–40,000
                garments daily with approx ₹200 crore turnover implemented
                Techative’s Production Management System…
              </p>
              <span className="kpis">
                <span>~15% reduction · Defects / Rework</span>
                <span>~25% improvement · Overall line efficiency</span>
              </span>
              <span className="link">
                Read the case study{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </Link>
          </div>
          <p className="rv" style={{ marginTop: 28 }}>
            <Link className="link" href="/insights/case-studies">
              All case studies{" "}
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </Link>
          </p>
        </div>
      </section>
    </PublishSubpageShell>
  );
}
