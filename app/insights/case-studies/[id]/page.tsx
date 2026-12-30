"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import { PUBLISH_CASE_STUDIES } from "@/components/landing/publishCaseStudiesData";
import { getCasestudyById } from "@/services/casestudy.service";
import { CaseStudyItem } from "@/services/models/casestudy.models";

export default function CaseStudyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const staticStudy = id ? PUBLISH_CASE_STUDIES[id] : undefined;

  const [caseStudy, setCaseStudy] = useState<CaseStudyItem | null>(null);
  const [loading, setLoading] = useState(!staticStudy);

  useEffect(() => {
    if (!id || staticStudy) return;
    let active = true;
    setLoading(true);
    getCasestudyById(id)
      .then((res) => {
        if (!active) return;
        if (res?.data?.status) {
          setCaseStudy(res.data.data);
        } else {
          setCaseStudy(null);
        }
      })
      .catch(() => {
        if (active) setCaseStudy(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, staticStudy]);

  if (staticStudy) {
    return (
      <PublishSubpageShell page={staticStudy.slug} brief={staticStudy.brief}>
        <div dangerouslySetInnerHTML={{ __html: staticStudy.mainHtml }} />
      </PublishSubpageShell>
    );
  }

  if (loading) {
    return (
      <PublishSubpageShell page="case-studies" skipCinemaHero>
        <section className="pg-hero">
          <div className="wrap">
            <span className="eyebrow">Client outcome</span>
            <h1>Loading case study…</h1>
          </div>
        </section>
        <section className="pad-s light">
          <div className="wrap">
            <div
              style={{
                height: 320,
                borderRadius: 16,
                background: "#eef3fa",
              }}
            />
          </div>
        </section>
      </PublishSubpageShell>
    );
  }

  if (!caseStudy) {
    return (
      <PublishSubpageShell page="case-studies" skipCinemaHero>
        <section className="pg-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/insights/case-studies">Case studies</Link>
                </li>
                <li>
                  <span aria-current="page">Not found</span>
                </li>
              </ol>
            </nav>
            <span className="eyebrow">Case study</span>
            <h1>Case study not found</h1>
            <p className="lead">
              The project you requested could not be found. Browse our 12
              published SAP Business One and Nexativ case studies below.
            </p>
            <div className="ctas">
              <Link className="btn btn-primary" href="/insights/case-studies">
                All case studies{" "}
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
    <PublishSubpageShell page="case-studies" skipCinemaHero>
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
                    <Link href="/insights/case-studies">Case studies</Link>
                  </li>
                  <li>
                    <span aria-current="page">{caseStudy.heading}</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow">
                {caseStudy.created_at
                  ? format(new Date(caseStudy.created_at), "MMMM d, yyyy")
                  : "Case study"}
              </span>
              <h1 id="h1">{caseStudy.heading}</h1>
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
              {caseStudy.images?.[0] && (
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
                    src={caseStudy.images[0]}
                    alt={caseStudy.heading}
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 820px"
                    style={{
                      objectFit: "cover",
                    }}
                  />
                </div>
              )}

              {caseStudy.subheading?.map((block, index) => (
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
                  Want to see how this workflow fits your stores, factory or
                  warehouse?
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
