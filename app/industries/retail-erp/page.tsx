"use client";

import {
  ArrowLeftRight,
  BarChart3,
  Bell,
  Bot,
  Boxes,
  CheckCircle2,
  Receipt,
  Settings,
  ShieldCheck,
  Store,
  Tag,
  TrendingUp,
} from "lucide-react";
import IndustryPageTemplate, {
  IndustryTab,
} from "@/components/industries/IndustryPageTemplate";

const tabs: IndustryTab[] = [
  {
    id: "pain-points",
    label: "Pain Points Solved",
    subtitle: "Eliminating Multi-Store Retail Bottlenecks",
    items: [
      {
        icon: <Settings />,
        title: "Fragmented POS & ERP Data",
        desc: "Eliminate manual end-of-day uploads with live billing synced straight to SAP Business One.",
      },
      {
        icon: <Boxes />,
        title: "Stockouts & Overstocking",
        desc: "Live branch-wise visibility and automated reorder levels keep fast-moving SKUs in stock.",
      },
      {
        icon: <Tag />,
        title: "Promotional Pricing Errors",
        desc: "Centralized rules for combos, happy hours, and seasonal schemes prevent cashier overrides.",
      },
      {
        icon: <TrendingUp />,
        title: "Missed Vendor Rebates",
        desc: "Track brand schemes and supplier target payouts accurately with zero manual spreadsheets.",
      },
      {
        icon: <ArrowLeftRight />,
        title: "Slow Inter-Store Transfers",
        desc: "Streamlined branch requests and barcode dispatch balance stock rapidly across outlets.",
      },
      {
        icon: <ShieldCheck />,
        title: "Shrinkage & Pilferage Gaps",
        desc: "Serial/barcode validation and role-based POS controls protect margins across 200+ stores.",
      },
    ],
  },
  {
    id: "modules",
    label: "Core Modules",
    subtitle: "Purpose-Built Modules for High-Volume Retail",
    items: [
      {
        icon: <Store />,
        title: "Online & Hybrid POS",
        desc: "Fast browser billing with seamless offline fallback that syncs directly to SAP B1.",
      },
      {
        icon: <Tag />,
        title: "Dynamic Promotions Engine",
        desc: "Launch store-specific discounts, loyalty slabs, and festive schemes across outlets in minutes.",
      },
      {
        icon: <TrendingUp />,
        title: "Vendor Rebate Automation",
        desc: "Automated brand scheme tracking, claim generation, and credit note reconciliation.",
      },
      {
        icon: <Boxes />,
        title: "ROL & Auto-Replenishment",
        desc: "Dynamic reorder levels trigger central warehouse transfers and PO drafts automatically.",
      },
      {
        icon: <CheckCircle2 />,
        title: "Defective & Warranty Tracking",
        desc: "Trace serial numbers through returns, brand service claims, and store exchanges.",
      },
      {
        icon: <BarChart3 />,
        title: "Live Store MIS & Margin Dashboards",
        desc: "Instant store-level sales, aging stock, and category profitability powered by SAP HANA.",
      },
    ],
  },
  {
    id: "integrations",
    label: "WMS & Integrations",
    subtitle: "Connected Warehouse, AI Copilot & Compliance",
    items: [
      {
        icon: <Boxes />,
        title: "Warehouse WMS Integration",
        desc: "Bidirectional SAP ↔ WMS sync for GRN, barcode bin putaway, wave picking & dispatch.",
      },
      {
        icon: <Bot />,
        title: "AI Chatbot for SAP B1",
        desc: "WhatsApp & Web copilot for store managers to query live stock, schemes, and approvals.",
      },
      {
        icon: <Receipt />,
        title: "GST, E-Invoice & E-Way Bill",
        desc: "Automated government portal generation and GSTR reconciliation with zero manual entry.",
      },
      {
        icon: <ArrowLeftRight />,
        title: "Bank & Pine Labs Reconciliation",
        desc: "Automated card, UPI, and multi-bank settlement matching directly inside SAP finance.",
      },
      {
        icon: <Bell />,
        title: "Omnichannel & E-Commerce Sync",
        desc: "Unified inventory, web orders, and customer loyalty across stores and online storefronts.",
      },
      {
        icon: <TrendingUp />,
        title: "Finance & EMI Partner Workflows",
        desc: "Seamless EMI partner capture and settlement tracking for consumer durables retail.",
      },
    ],
  },
];

export default function RetailERPPage() {
  return (
    <IndustryPageTemplate
      eyebrow="Retail Industry Accelerator"
      title="Retail ERP —"
      titleAccent="SAP Business One for Retailers"
      description="Unify multi-store POS billing, central warehouse WMS, dynamic promotions, and real-time profitability across your retail chain."
      heroImage="/images/retail-omnichannel.jpg"
      heroImageAlt="Retail ERP and Omnichannel SAP Business One"
      stats={[
        { value: "+20%", label: "Inventory accuracy" },
        { value: "-40%", label: "Stockout reduction" },
        { value: "200+", label: "Live retail outlets" },
      ]}
      tabs={tabs}
      highlightsHeading="Built for Fast-Scaling Retail Chains"
      highlightsSubtitle="Proven across electronics, lifestyle, and specialty retail leaders in India."
      highlights={[
        {
          badge: "Core POS",
          title: "Unified Store Billing",
          desc: "Online & hybrid POS engineered for zero downtime during peak weekend sales.",
        },
        {
          badge: "WMS Sync",
          title: "Zero Stock Mismatch",
          desc: "Real-time barcode bin tracking from central hub to branch delivery.",
        },
        {
          badge: "AI Copilot",
          title: "Instant Store Insights",
          desc: "Check outlet stock, rebates, and approvals via SAP AI Chatbot.",
        },
        {
          badge: "Compliance",
          title: "Auto GST & Rebates",
          desc: "Automated vendor claim tracking, e-invoicing, and bank reconciliation.",
        },
      ]}
    />
  );
}
