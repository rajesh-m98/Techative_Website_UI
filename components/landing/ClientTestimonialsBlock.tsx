"use client";

// Commented out per request: Read Case Study links removed from Client Testimonials
// import Link from "next/link";
import { useEffect, useRef, useState } from "react";
// import { CaseStudyItem } from "@/services/models/casestudy.models";
import { CLIENT_STORIES } from "./LandingData";

const STORY_DURATION_MS = 6500;

type ClientTestimonialsBlockProps = {
  heading?: string;
  lead?: string;
};

/**
 * Pure-white Client Testimonials accordion with auto-advancing 6.5s timer slides,
 * slide navigation pills, and synced progress loader bars. Shared cleanly between
 * Home (#stories) and /about.
 */
export default function ClientTestimonialsBlock({
  heading = "What our clients achieved with SAP Business One",
  lead = "In their own words — verified enterprises running SAP Business One with Techative.",
}: ClientTestimonialsBlockProps) {
  const storiesAccRef = useRef<HTMLDivElement>(null);
  const [openIdx, setOpenIdx] = useState(0);
  const [inViewStories, setInViewStories] = useState(false);
  const [storyHoverPaused, setStoryHoverPaused] = useState(false);

  // Observe visibility so the auto-slide timer begins once scrolled into view
  useEffect(() => {
    const el = storiesAccRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInViewStories(entry.isIntersecting);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-advance slides smoothly on a 6.5s timer
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!inViewStories || storyHoverPaused || reduce) return;
    const timer = setTimeout(() => {
      setOpenIdx((prev) => (prev + 1) % CLIENT_STORIES.length);
    }, STORY_DURATION_MS);
    return () => clearTimeout(timer);
  }, [openIdx, inViewStories, storyHoverPaused]);

  // Sync story index when clicked from navbar Clients mega-menu
  useEffect(() => {
    const onSelectStory = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      if (typeof idx === "number") setOpenIdx(idx);
    };
    window.addEventListener("techative:select-story", onSelectStory);
    return () =>
      window.removeEventListener("techative:select-story", onSelectStory);
  }, []);

  return (
    <>
      <span className="lp-eyebrow lp-rv in">Client testimonials</span>
      <h2 id="stories-h" className="lp-rv in">
        {heading}
      </h2>
      <p className="lp-lead lp-rv in">{lead}</p>

      {/* Commented out top name pills per request (autoslide & strips already identify each client)
      <div
        className="lp-story-nav lp-rv in"
        role="tablist"
        aria-label="Client testimonial slides"
      >
        {CLIENT_STORIES.map((s, i) => {
          const active = openIdx === i;
          return (
            <button
              key={`pill-${s.name}`}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setOpenIdx(i)}
            >
              <span>{s.name.split(" ").slice(0, 2).join(" ")}</span>
              {active && inViewStories && (
                <span
                  key={`prog-${openIdx}`}
                  className={`prog${storyHoverPaused ? " paused" : ""}`}
                  style={
                    {
                      "--story-dur": `${STORY_DURATION_MS}ms`,
                    } as React.CSSProperties
                  }
                />
              )}
            </button>
          );
        })}
      </div>
      */}

      {/* INTERACTIVE ACCORDION TESTIMONIALS WITH TOP TIMER LOADER */}
      <div
        ref={storiesAccRef}
        className="lp-acc lp-rv in"
        onMouseEnter={() => setStoryHoverPaused(true)}
        onMouseLeave={() => setStoryHoverPaused(false)}
      >
        {CLIENT_STORIES.map((s, i) => {
          const isOpen = openIdx === i;
          return (
            <article
              key={s.name}
              className={`lp-story${isOpen ? " open" : ""}`}
              style={{ "--c": s.c } as React.CSSProperties}
            >
              {isOpen && inViewStories && (
                <span
                  key={`bar-${openIdx}`}
                  aria-hidden="true"
                  className={`lp-story-timer${
                    storyHoverPaused ? " paused" : ""
                  }`}
                  style={
                    {
                      "--story-dur": `${STORY_DURATION_MS}ms`,
                    } as React.CSSProperties
                  }
                />
              )}
              <button
                className="strip"
                type="button"
                aria-expanded={isOpen}
                aria-label={`Show the ${s.name} story`}
                onClick={() => setOpenIdx(i)}
              >
                <span className="lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/landing/clients/${s.logo}`}
                    alt={`${s.name} mark`}
                    width={48}
                    height={48}
                    loading="lazy"
                  />
                </span>
                {/* {s.res && <span className="tagr">Case study</span>} */}
                <span className="vt">{s.name}</span>
              </button>

              <div className="body">
                <div className="top">
                  <span className="lg2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/landing/clients/${s.logo}`}
                      alt={`${s.name} logo`}
                      width={136}
                      height={56}
                      loading="lazy"
                    />
                  </span>
                  <span className="kpi">{s.kpi}</span>
                </div>

                {s.q ? (
                  <q>{s.q}</q>
                ) : (
                  <p className="nq">
                    Verified multi-store retail &amp; SAP Business One partner
                    running billing, inventory, and finance seamlessly with
                    Techative across outlets.
                  </p>
                )}

                <div className="who">
                  <span>
                    <b>{s.name}</b>
                    <span>{s.role}</span>
                  </span>
                  {/* Commented out per request: Read Case Study CTA removed from testimonials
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
                    ...
                  )} */}
                  <span className="ver">
                    <svg>
                      <use href="#i-shield" />
                    </svg>
                    Verified SAP B1 client
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
