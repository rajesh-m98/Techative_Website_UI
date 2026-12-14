"use client";

import {
  BarChart3,
  Bot,
  Boxes,
  ClipboardCheck,
  DoorClosed,
  Factory,
  Puzzle,
  Search,
  Settings,
  ShoppingCart,
  Truck,
  Wrench,
} from "lucide-react";
import IndustryPageTemplate, {
  IndustryTab,
} from "@/components/industries/IndustryPageTemplate";

const tabs: IndustryTab[] = [
  {
    id: "pain-points",
    label: "Pain Points Solved",
    subtitle: "Removing Shop-Floor & Supply Chain Blind Spots",
    items: [
      {
        icon: <Factory />,
        title: "Disconnected BOM & Job Tracking",
        desc: "Link multi-level BOMs directly to production orders to eliminate cost overruns.",
      },
      {
        icon: <Boxes />,
        title: "MRP & Procurement Delays",
        desc: "Accurate material planning prevents last-minute raw material shortages and line stoppages.",
      },
      {
        icon: <Truck />,
        title: "Untracked Subcontractor Work",
        desc: "Gain end-to-end visibility into outsourced job work, vendor stock, and turnarounds.",
      },
      {
        icon: <Search />,
        title: "Scrap & Material Wastage",
        desc: "Batch and consumption variance tracking pinpoints losses across every work center.",
      },
      {
        icon: <BarChart3 />,
        title: "Unclear Production Costing",
        desc: "Track planned vs actual overhead, labor, and raw material costs per batch in real time.",
      },
      {
        icon: <ClipboardCheck />,
        title: "Manual QC & Dispatch Gaps",
        desc: "Digitize incoming, in-process, and final inspection checkpoints before customer dispatch.",
      },
    ],
  },
  {
    id: "modules",
    label: "Core Modules",
    subtitle: "Complete Shop-Floor to Dispatch ERP Control",
    items: [
      {
        icon: <Puzzle />,
        title: "Material Requirement Planning",
        desc: "Auto-calculate material needs and raise purchase recommendations from live demand.",
      },
      {
        icon: <Settings />,
        title: "Production Scheduling",
        desc: "Allocate machines, tooling, and shift capacity cleanly to hit customer delivery dates.",
      },
      {
        icon: <Truck />,
        title: "Subcontract & Jobwork",
        desc: "Track raw materials issued to vendors, semi-finished receipts, and processing bills.",
      },
      {
        icon: <ClipboardCheck />,
        title: "Quality Control & Traceability",
        desc: "Full forward and backward batch/serial traceability with pass/reject QC holds.",
      },
      {
        icon: <DoorClosed />,
        title: "Gate Entry & Weighbridge",
        desc: "Record inward and outward vehicle logs tied cleanly to GRPO and dispatch challans.",
      },
      {
        icon: <Wrench />,
        title: "Preventive Plant Maintenance",
        desc: "Schedule servicing and spare-part consumption to minimize unplanned machine downtime.",
      },
    ],
  },
  {
    id: "integrations",
    label: "WMS & Integrations",
    subtitle: "Connected Warehouse, AI Alerts & Executive MIS",
    items: [
      {
        icon: <Boxes />,
        title: "Factory WMS Integration",
        desc: "Sync raw material receipts, bin putaway, production staging, and finished dispatch with SAP B1.",
      },
      {
        icon: <Bot />,
        title: "AI Chatbot for SAP B1",
        desc: "Instant production status, pending PO approvals, and stock queries via WhatsApp or Teams.",
      },
      {
        icon: <ShoppingCart />,
        title: "Automated Purchase & ROL",
        desc: "Streamline supplier quotes, rate contracts, and reorder triggers directly in SAP.",
      },
      {
        icon: <BarChart3 />,
        title: "HANA Production Analytics",
        desc: "Real-time OEE, machine utilization, and order profitability dashboards for plant heads.",
      },
      {
        icon: <Search />,
        title: "Cost Variance Governance",
        desc: "Automatic alerts when scrap rates or job-work costs exceed standard BOM benchmarks.",
      },
      {
        icon: <Factory />,
        title: "GST, E-Way Bill & Compliance",
        desc: "Instant compliance documentation for inter-unit transfers, job work, and finished dispatch.",
      },
    ],
  },
];

export default function ManufacturingERPPage() {
  return (
    <IndustryPageTemplate
      eyebrow="Manufacturing Industry Accelerator"
      title="Precision-Driven"
      titleAccent="Manufacturing ERP"
      description="Centralize BOMs, MRP, subcontracting, quality control, and warehouse WMS integration on SAP Business One to cut downtime and protect margins."
      heroImage="/images/manufacturing-shopfloor.jpg"
      heroImageAlt="Manufacturing ERP and Shopfloor Automation"
      stats={[
        { value: "+18%", label: "Equipment effectiveness" },
        { value: "-34%", label: "Unplanned downtime" },
        { value: "+22%", label: "On-time delivery" },
      ]}
      tabs={tabs}
      highlightsHeading="Engineered for Discrete & Process Plants"
      highlightsSubtitle="Full visibility from raw material gate entry through finished goods dispatch."
      highlights={[
        {
          badge: "Planning",
          title: "MRP & Capacity Sync",
          desc: "Right material at the right machine without excess carrying cost.",
        },
        {
          badge: "WMS Sync",
          title: "Batch & Bin Traceability",
          desc: "Track lots from supplier GRN to shop-floor issue and final dispatch.",
        },
        {
          badge: "Quality",
          title: "Zero-Defect Gates",
          desc: "Enforced QC sign-offs before raw material intake or shipment.",
        },
        {
          badge: "AI Copilot",
          title: "Live Plant Alerts",
          desc: "Instant shortage warnings and PO approvals via SAP AI Chatbot.",
        },
      ]}
    />
  );
}
