"use client";

import {
  BarChart3,
  Clock,
  Database,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

const capabilities = [
  {
    icon: <BarChart3 />,
    title: "Executive KPI & Margin Dashboards",
    desc: "Live revenue, gross margin, store performance, and regional profitability across every branch in one view.",
  },
  {
    icon: <Database />,
    title: "Native SAP Business One & HANA Sync",
    desc: "Direct semantic models connected to SAP B1 SQL and HANA views with zero manual Excel exports.",
  },
  {
    icon: <TrendingUp />,
    title: "Inventory Ageing & Fast/Slow Movers",
    desc: "Track SKU stock turnover, dead stock alerts, reorder thresholds, and warehouse-wise stock valuation.",
  },
  {
    icon: <Layers />,
    title: "Finance, AR/AP & Cash-Flow BI",
    desc: "Receivables ageing buckets, vendor rebates, branch P&L, and GST reconciliation drill-downs.",
  },
  {
    icon: <Clock />,
    title: "Scheduled & Near-Real-Time Refresh",
    desc: "Automated gateway pipelines keep management mobile and web dashboards up to date around the clock.",
  },
  {
    icon: <ShieldCheck />,
    title: "Role-Based Row-Level Security",
    desc: "Branch managers, finance heads, and directors see only the stores, departments, and KPIs cleared for them.",
  },
];

const faqs = [
  {
    q: "How does Power BI connect with SAP Business One?",
    a: "We connect Power BI directly to your SAP Business One HANA or SQL Server database through curated, indexed views and automated on-premise data gateways so reports refresh cleanly without slowing down daily SAP transactions.",
  },
  {
    q: "Can our management view Power BI dashboards on mobile?",
    a: "Yes. Every dashboard is built with responsive mobile and desktop layouts in Power BI Service so leadership can check daily store sales, collections, and stock alerts from anywhere.",
  },
  {
    q: "Do we need an internal IT team to maintain the reports?",
    a: "No. Once we model your SAP Business One data cleanly, business users can slice, filter, export, and build ad-hoc self-service reports without writing SQL queries.",
  },
];

export default function PowerBiDashboardPageClient() {
  return (
    <ServicePageTemplate
      eyebrow="SAP Business One Analytics"
      title="Power BI Dashboards for SAP Business One"
      description="Turn live SAP Business One & HANA data into executive Power BI dashboards covering branch sales, gross margins, inventory ageing, vendor rebates, and receivables — without manual spreadsheets."
      primaryCtaLabel="Book Power BI Demo"
      secondaryCtaLabel="Discuss KPIs"
      heroImage="/images/SAPhana.jpg"
      heroImageAlt="Power BI Dashboard for SAP Business One"
      capabilitiesHeading="Core Power BI Analytics Modules"
      capabilities={capabilities}
      faqs={faqs}
      formTitle="Build Power BI Dashboards on SAP B1"
      formSubtitle="Share your key KPIs and branch count — our SAP B1 and BI architects will show a tailored live dashboard walkthrough."
    />
  );
}
