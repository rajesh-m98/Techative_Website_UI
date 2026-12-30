"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import { BlogItem } from "@/services/models/blog.models";
import { getBlogById } from "@/services/blog.service";

export default function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();

  const [blog, setBlog] = useState<BlogItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    getBlogById(id)
      .then((res) => {
        if (!active) return;
        if (res?.data?.status) {
          setBlog(res.data.data);
        } else {
          setBlog(null);
        }
      })
      .catch(() => {
        if (active) setBlog(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <PublishSubpageShell page="blog" skipCinemaHero>
        <section className="pg-hero">
          <div className="wrap">
            <span className="eyebrow">Insights</span>
            <h1>Loading article…</h1>
          </div>
        </section>
        <section className="pad-s light">
          <div className="wrap">
            <div style={{ height: 320, borderRadius: 16, background: "#eef3fa" }} />
          </div>
        </section>
      </PublishSubpageShell>
    );
  }

  if (!blog) {
    return (
      <PublishSubpageShell page="blog" skipCinemaHero>
        <section className="pg-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/insights/blog">Blog</Link>
                </li>
                <li>
                  <span aria-current="page">Not found</span>
                </li>
              </ol>
            </nav>
            <span className="eyebrow">Blog</span>
            <h1>Article not found</h1>
            <p className="lead">
              The article you requested could not be found. Browse our field
              notes or client case studies below.
            </p>
            <div className="ctas">
              <Link className="btn btn-primary" href="/insights/blog">
                All blog posts{" "}
                <svg className="arr" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </PublishSubpageShell>
    );
  }

  return (
    <PublishSubpageShell page="blog" skipCinemaHero>
      <section className="pg-hero" aria-labelledby="h1">
        <div className="wrap">
          <div className="pg-grid solo">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <Link href="/insights/blog">Blog</Link>
                  </li>
                  <li>
                    <span aria-current="page">{blog.heading}</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow">
                {blog.created_at
                  ? format(new Date(blog.created_at), "MMMM d, yyyy")
                  : "Insights"}
              </span>
              <h1 id="h1">{blog.heading}</h1>
              <div className="ctas">
                <Link className="btn btn-primary" href="/contact">
                  Book a free demo{" "}
                  <svg className="arr" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pad-s light">
        <div className="wrap">
          <div className="art-grid">
            <article className="prose">
              {blog.images?.[0] && (
                <div
                  style={{
                    position: "relative",
                    marginBottom: 28,
                    borderRadius: 14,
                    overflow: "hidden",
                    aspectRatio: "16 / 9",
                    background: "#0a0d11",
                  }}
                >
                  <Image
                    src={blog.images[0]}
                    alt={blog.heading}
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 820px"
                    style={{
                      objectFit: "cover",
                    }}
                  />
                </div>
              )}

              {blog.description?.map((block, index) => (
                <div key={index}>
                  {block.split("\n").map((line, i) => {
                    const trimmed = line.trim();
                    if (!trimmed) return null;
                    if (trimmed === trimmed.toUpperCase() || trimmed.endsWith(":")) {
                      return <h2 key={i}>{trimmed.replace(/:$/, "")}</h2>;
                    }
                    return <p key={i}>{trimmed}</p>;
                  })}
                </div>
              ))}
            </article>

            <aside className="aside">
              <div className="aside-card dark">
                <h3>Talk to an SAP specialist</h3>
                <p>
                  Want a walkthrough of SAP Business One tailored to your
                  operations?
                </p>
                <div className="ctas">
                  <Link className="btn btn-primary" href="/contact">
                    Book a free demo{" "}
                    <svg className="arr" aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PublishSubpageShell>
  );
}
