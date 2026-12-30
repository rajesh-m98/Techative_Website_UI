"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import PublishSubpageShell from "@/components/landing/PublishSubpageShell";
import { getAllCasestudy } from "@/services/casestudy.service";
import { CaseStudyItem } from "@/services/models/casestudy.models";

const CASE_STUDIES_BRIEF = JSON.stringify([
  "Retail|Production|Trading",
  "See how store teams handled festive queues, discounts and replenishment.",
  "Follow a garment through inspection or trace labour costs through a steel sink production line.",
  "See how a steel trader in Palladam linked freight and purchase costs to the margin on each order.",
]);

const PUBLISH_CARDS = [
  {
    href: "/insights/case-studies/apparel-retail-festive-billing-nexativ-pos",
    cat: "apparel retail pos",
    kicker: "Apparel retail · Nexativ POS",
    title: "Faster Festive Billing for a 20-Outlet Apparel Retailer",
    summary:
      "A legacy apparel retailer with 20 outlets across South India and approx ₹300 crore turnover, upgraded from Wondersoft POS to Nexativ POS, a high-speed SAP Business One integrated checkout.",
    kpis: ["~60% faster · Billing speed", ">98% accurate HO visibility"],
  },
  {
    href: "/insights/case-studies/kerala-electronics-retail-promotions",
    cat: "retail pos",
    kicker: "Electronics retail · Nexativ POS · promotions",
    title: "Central Promotions Across 60 Electronics Outlets",
    summary:
      "Kerala's electronics retail leader with 60 outlets and ₹1,000 crore turnover transformed promotional management using Nexativ POS by Techative on SAP Business One.",
    kpis: ["63% gain · Discount Consistency", "100% faster · Error Detection Time"],
  },
  {
    href: "/insights/case-studies/karnataka-electronics-retail-vendor-rebates",
    cat: "retail",
    kicker: "Electronics retail · Purchase schemes",
    title: "Automated Vendor Rebates for a 250+ Outlet Retailer",
    summary:
      "A leading electronics retail group in Karnataka with 250+ outlets and ₹2,500 crore turnover automated purchase schemes and vendor rebate calculations inside SAP Business One.",
    kpis: ["29% accuracy gain · Scheme Calculation Accuracy", "90% reduction · Human Resource Requirement"],
  },
  {
    href: "/insights/case-studies/karnataka-electronics-retail-rol-automation",
    cat: "retail",
    kicker: "Electronics retail · ROL & inventory",
    title: "ROL Automation Across 250+ Electronics Outlets",
    summary:
      "Karnataka's electronics retail leader with 250+ outlets and ₹2,500 crore turnover eliminated stockouts and excess inventory using Techative Solutions' ROL automation in SAP Business One.",
    kpis: ["80% reduction · Stockout Incidents", "67% freed · Overstock Capital Tie-up"],
  },
  {
    href: "/insights/case-studies/steel-trading-profitability-sap-b1",
    cat: "trading",
    kicker: "Steel trading · SAP B1 customisation",
    title: "Precision Profitability for a Steel Trader on SAP B1",
    summary:
      "A steel products trader in Palladam, Tiruppur transformed low-margin operations by eliminating manual errors through Techative Solutions' customised SAP Business One implementation.",
    kpis: ["+31% · Inventory Accuracy", "95% accuracy · Discount Calculation"],
  },
  {
    href: "/insights/case-studies/apparel-manufacturing-production-management",
    cat: "apparel manufacturing",
    kicker: "Apparel manufacturing · Production management",
    title: "Production Tracking for a 40,000-Garment-a-Day Plant",
    summary:
      "An Ambur-based apparel manufacturer producing 30,000–40,000 garments daily with approx ₹200 crore turnover implemented Techative’s Production Management System on SAP Business One.",
    kpis: ["~15% reduction · Defects / Rework", "~25% improvement · Overall line efficiency"],
  },
  {
    href: "/insights/case-studies/apparel-retail-capex-opex-automation",
    cat: "apparel retail",
    kicker: "Apparel retail · Budget control",
    title: "CAPEX/OPEX Budget Control for an Apparel Retailer",
    summary:
      "An 85-year legacy apparel retailer with 20 outlets across South India and ₹300 crore turnover automated CAPEX and OPEX tracking using Techative Solutions' SAP Business One controls.",
    kpis: ["33% gain · Data Accuracy", "85% faster · Approval Process"],
  },
  {
    href: "/insights/case-studies/kerala-electronics-retail-fast-pos",
    cat: "retail pos",
    kicker: "Electronics retail · Nexativ POS",
    title: "Fast POS for Seasonal Rush Across 60 Outlets",
    summary:
      "Kerala's electronics retail leader with 60 outlets and ₹1,000 crore turnover transformed peak-season checkout queues into smooth operations using Nexativ POS integrated with SAP Business One.",
    kpis: ["85% faster · Billing Time / Transaction", "52% gain · Data Accuracy"],
  },
  {
    href: "/insights/case-studies/tamil-nadu-electronics-retail-supplier-portal",
    cat: "retail",
    kicker: "Electronics retail · Supplier portal",
    title: "Supplier Portal for a 330+ Outlet Retailer",
    summary:
      "South India's electronics retail leader with 330+ outlets and ₹6,000+ crore turnover eliminated email chaos using Techative Solutions' smart supplier portal on SAP Business One.",
    kpis: ["95% faster · Request Response Time", "100% autonomous · Document Access"],
  },
  {
    href: "/insights/case-studies/tamil-nadu-electronics-retail-sales-incentives",
    cat: "retail",
    kicker: "Electronics retail · Sales incentives",
    title: "Automated Sales Incentives Across 330+ Outlets",
    summary:
      "South India's electronics retail leader with 330+ outlets and ₹6,000+ crore turnover automated sales team incentives using Techative Solutions' custom SAP Business One engine.",
    kpis: ["43% gain · Incentive Accuracy", "95% faster · Slab Update Time"],
  },
  {
    href: "/insights/case-studies/steel-sink-manufacturing-routing",
    cat: "manufacturing",
    kicker: "Steel manufacturing · Routing & costing",
    title: "Routing-Based Costing for a Steel Sink Maker",
    summary:
      "A stainless steel sink manufacturer supplying domestic and project markets mapped stage-wise production costing, payroll, and delivery planning in SAP Business One.",
    kpis: ["Stage-wise labour costing", "Real-time delivery schedules"],
  },
  {
    href: "/insights/case-studies/tamil-nadu-electronics-retail-rol-po-portal",
    cat: "retail",
    kicker: "Electronics retail · ROL & PO portal",
    title: "ROL and PO Portal for a 330+ Outlet Retailer",
    summary:
      "South India's electronics retail leader with 330+ outlets and ₹6,000+ crore turnover aligned store replenishment and purchase orders using Techative Solutions' upgraded ROL with PO portal.",
    kpis: ["95% reduction · Cancelled POs", "100% clarity · Warehouse Space Planning"],
  },
];

export default function CaseStudiesPageClient() {
  const [cmsItems, setCmsItems] = useState<CaseStudyItem[]>([]);

  useEffect(() => {
    let active = true;
    getAllCasestudy({ page: "1", size: "12" })
      .then((res) => {
        if (!active) return;
        if (res?.data?.status && Array.isArray(res.data.data?.items)) {
          const items = res.data.data.items;
          const knownTitles = new Set(PUBLISH_CARDS.map((c) => c.title.toLowerCase()));
          // Surface additional dynamic CMS items not already covered by static curated studies
          const extra = items.filter(
            (item) => item.heading && !knownTitles.has(item.heading.toLowerCase()),
          );
          setCmsItems(extra);
        }
      })
      .catch(() => {
        // Static curated archive remains complete and interactive even if CMS API is offline
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <PublishSubpageShell page="case-studies" brief={CASE_STUDIES_BRIEF}>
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
                    <span aria-current="page">Case studies</span>
                  </li>
                </ol>
              </nav>
              <span className="eyebrow rv">Client outcomes</span>
              <h1 id="h1">SAP Business One case studies</h1>
              <p className="lead rv d1">
                Explore 12 Techative projects covering retail checkout, apparel
                production, purchasing, manufacturing and steel trading in India.
              </p>
              <div className="ctas rv d2">
                <Link className="btn btn-primary" href="/contact">
                  Book a free demo{" "}
                  <svg className="arr" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          <div className="pstats" style={{ "--n": 3 } as React.CSSProperties}>
            <div className="pstat">
              <b>
                <span className="count" data-to="12">
                  12
                </span>
                <span className="u"></span>
              </b>
              <span>Published case studies</span>
            </div>
            <div className="pstat">
              <b>
                <span className="count" data-to="330">
                  330
                </span>
                <span className="u">+</span>
              </b>
              <span>Outlets in the largest rollout</span>
            </div>
            <div className="pstat">
              <b>
                <span className="count" data-to="25">
                  25
                </span>
                <span className="u"> days</span>
              </b>
              <span>Fastest build, live ROL system</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pad-s light" aria-labelledby="ci-h">
        <div className="wrap">
          <h2 className="sr-only" id="ci-h" style={{ position: "absolute", left: -9999 }}>
            All case studies
          </h2>
          <div className="filters rv" role="group" aria-label="Filter case studies" data-for="#cs-list">
            <button type="button" data-f="all" aria-pressed="true">
              All
            </button>
            <button type="button" data-f="retail" aria-pressed="false">
              Retail
            </button>
            <button type="button" data-f="manufacturing" aria-pressed="false">
              Manufacturing
            </button>
            <button type="button" data-f="trading" aria-pressed="false">
              Trading
            </button>
            <button type="button" data-f="apparel" aria-pressed="false">
              Apparel
            </button>
            <button type="button" data-f="pos" aria-pressed="false">
              Nexativ POS
            </button>
          </div>

          <div className="rel-grid" id="cs-list" data-stagger>
            {PUBLISH_CARDS.map((card) => (
              <Link className="rel" key={card.href} href={card.href} data-cat={card.cat}>
                <span className="k">{card.kicker}</span>
                <h3>{card.title}</h3>
                <p>{card.summary}</p>
                <span className="kpis">
                  {card.kpis.map((kpi) => (
                    <span key={kpi}>{kpi}</span>
                  ))}
                </span>
                <span className="link">
                  Read the case study{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>

          {cmsItems.length > 0 && (
            <div style={{ marginTop: 48 }}>
              <div className="sec-h">
                <span className="eyebrow">Recent updates</span>
                <h2>More project notes</h2>
              </div>
              <div className="rel-grid">
                {cmsItems.slice(0, 6).map((cs) => (
                  <Link
                    key={cs.id}
                    className="rel"
                    href={`/insights/case-studies/${cs.id}`}
                  >
                    <span className="k">SAP Business One · Client story</span>
                    <h3>{cs.heading}</h3>
                    <p>
                      {(cs.subheading?.[0] || "")
                        .replace(/\s+/g, " ")
                        .slice(0, 150)}
                      {(cs.subheading?.[0] || "").length > 150 ? "…" : ""}
                    </p>
                    <span className="link">
                      Read the case study{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="pad-s" aria-labelledby="cta-h">
        <div className="wrap">
          <div className="cta-band rv">
            <div>
              <h2 id="cta-h">Want results like these?</h2>
              <p>
                Choose a task your team handles every day. We’ll walk through it
                together in SAP Business One.
              </p>
            </div>
            <div className="ctas">
              <Link className="btn btn-primary" href="/contact">
                Book a free demo{" "}
                <svg className="arr" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </Link>
              <a className="btn btn-ghost" href="tel:+919788882076">
                <svg aria-hidden="true">
                  <use href="#i-phone" />
                </svg>
                +91 97888 82076
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="brief-faq">
        <div className="wrap">
          <h2>Common questions</h2>
          <div>
            <details>
              <summary>Which project should I read first?</summary>
              <div className="a">
                For checkout queues, start with the Kerala Nexativ POS project.
                For factory operations, read the Ambur apparel or steel sink
                routing study. For order margins, see steel trading in Palladam.
              </div>
            </details>
            <details>
              <summary>Do the results apply to every business?</summary>
              <div className="a">
                The figures describe individual projects. Compare the number of
                outlets, existing systems and workflow with your own before
                setting a target.
              </div>
            </details>
          </div>
        </div>
      </section>
    </PublishSubpageShell>
  );
}
