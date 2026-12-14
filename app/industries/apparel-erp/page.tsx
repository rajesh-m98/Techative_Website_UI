"use client";

import {
  BarChart3,
  Bot,
  Boxes,
  ClipboardCheck,
  ClipboardList,
  Factory,
  LayoutDashboard,
  Scissors,
  Search,
  Shirt,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import IndustryPageTemplate, {
  IndustryTab,
} from "@/components/industries/IndustryPageTemplate";

const tabs: IndustryTab[] = [
  {
    id: "pain-points",
    label: "Pain Points Solved",
    subtitle: "Solving Apparel & Textile Supply Chain Gaps",
    items: [
      {
        icon: <Shirt />,
        title: "Design to Production Disconnect",
        desc: "Connect tech-packs, buyer styles, and floor execution without manual spreadsheet handoffs.",
      },
      {
        icon: <Scissors />,
        title: "Delayed Job-Work Tracking",
        desc: "Gain real-time visibility over knitting, dyeing, stitching, and finishing subcontractors.",
      },
      {
        icon: <Search />,
        title: "Defect & Return Blind Spots",
        desc: "Batch-level lot traceability links finished garment defects straight back to fabric rolls.",
      },
      {
        icon: <TrendingUp />,
        title: "Fabric Wastage & Margin Leaks",
        desc: "Monitor marker yields, cut-to-pack ratios, and rework losses per buyer style.",
      },
      {
        icon: <Boxes />,
        title: "Size / Color Matrix Complexity",
        desc: "Handle hundreds of style-color-size SKUs smoothly across purchase, production & sales.",
      },
      {
        icon: <BarChart3 />,
        title: "Unclear Buyer Order Costing",
        desc: "Compare pre-costing estimates against real fabric, trim, and job-work spend live.",
      },
    ],
  },
  {
    id: "modules",
    label: "Core Modules",
    subtitle: "Tailored ERP Modules for Garment Manufacturers",
    items: [
      {
        icon: <Shirt />,
        title: "Style, Color & Size Matrix",
        desc: "Single-screen variant matrix across buyer POs, BOM explosions, and packing lists.",
      },
      {
        icon: <ShoppingCart />,
        title: "Fabric & Trim Procurement",
        desc: "Order trims and dyed lots accurately based on confirmed buyer delivery schedules.",
      },
      {
        icon: <Factory />,
        title: "Cut-to-Pack WIP Planning",
        desc: "Track cutting, sewing lines, washing, finishing, and carton packing milestones live.",
      },
      {
        icon: <Scissors />,
        title: "Job Work & Subcontracting",
        desc: "Full reconciliation of fabric issued, shrinkage allowances, and vendor rate bills.",
      },
      {
        icon: <ClipboardList />,
        title: "Roll-to-Piece Traceability",
        desc: "Track dye lots, shade variations, and bundle barcodes cleanly across factory floors.",
      },
      {
        icon: <ClipboardCheck />,
        title: "AQL Quality Inspections",
        desc: "Inline and final AQL QC checkpoints tied directly to shipment release approvals.",
      },
    ],
  },
  {
    id: "integrations",
    label: "WMS & Integrations",
    subtitle: "Connected Fabric Warehousing, AI & Costing",
    items: [
      {
        icon: <Boxes />,
        title: "Apparel WMS Integration",
        desc: "Barcode-tracked fabric rolls, trim racks, carton scans, and export dispatch synced with SAP B1.",
      },
      {
        icon: <Bot />,
        title: "AI Chatbot for SAP B1",
        desc: "Let merchandisers check order WIP, fabric stock, and approvals instantly on WhatsApp/Teams.",
      },
      {
        icon: <Search />,
        title: "Cost per Garment Analytics",
        desc: "Real-time unit costing breakdown across yarn, processing, labor, and export freight.",
      },
      {
        icon: <LayoutDashboard />,
        title: "Merchandiser & Factory Dashboards",
        desc: "Track T&A calendars, buyer shipment readiness, and line efficiency from SAP HANA.",
      },
      {
        icon: <TrendingUp />,
        title: "Shortage & Delay Forecasting",
        desc: "Early alerts on missing trims or bottleneck lines before buyer ex-factory dates slip.",
      },
      {
        icon: <Factory />,
        title: "Retail & Omnichannel Sync",
        desc: "Connect domestic apparel brands from factory warehouse directly to EBO/MBO outlets.",
      },
    ],
  },
];

export default function ApparelERPPage() {
  return (
    <IndustryPageTemplate
      eyebrow="Apparel & Textile Accelerator"
      title="Apparel Manufacturing"
      titleAccent="Accuracy with SAP B1"
      description="Unify PLM, style/color/size matrices, cut-to-pack WIP, job work, and warehouse WMS integration for garment exporters and domestic fashion brands."
      heroImage="/images/Textile.jpg"
      heroImageAlt="Apparel and Textile Manufacturing ERP"
      stats={[
        { value: "+27%", label: "Inventory accuracy" },
        { value: "-42%", label: "Fabric & trim gaps" },
        { value: "100%", label: "Lot traceability" },
      ]}
      tabs={tabs}
      highlightsHeading="Designed for Apparel Exporters & Brands"
      highlightsSubtitle="From fabric roll inspection through global dispatch with real-time unit costing."
      highlights={[
        {
          badge: "Matrix",
          title: "Style / Color / Size",
          desc: "Zero-friction variant handling across procurement, BOM, and invoicing.",
        },
        {
          badge: "Job Work",
          title: "Subcontract Control",
          desc: "Track issued fabric weights, wastage norms, and vendor turnarounds live.",
        },
        {
          badge: "WMS Sync",
          title: "Carton & Roll Tracking",
          desc: "Barcode-level warehouse sync across raw stores and finished packing.",
        },
        {
          badge: "AI Copilot",
          title: "Merchandiser Updates",
          desc: "Live WIP status and buyer order approvals over WhatsApp or Teams.",
        },
      ]}
    />
  );
}
