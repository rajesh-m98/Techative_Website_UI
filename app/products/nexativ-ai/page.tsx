"use client";

import {
  Bot,
  BellRing,
  CheckCircle2,
  Database,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

const capabilities = [
  {
    icon: <MessageSquare />,
    title: "WhatsApp, Web & Teams Copilot",
    desc: "Query live SAP Business One stock, order status, and customer balances directly inside everyday messaging channels.",
  },
  {
    icon: <Database />,
    title: "Live SAP B1 & HANA Reasoning",
    desc: "Reads real-time warehouse stock, A/R ageing, and open purchase requests via authenticated SAP Service Layer.",
  },
  {
    icon: <CheckCircle2 />,
    title: "Instant Document Approvals",
    desc: "Approve or reject purchase requests, sales quotes, and discount exceptions right from chat with full audit logs.",
  },
  {
    icon: <BellRing />,
    title: "Proactive Stock & Payment Alerts",
    desc: "Automated alerts for low reorder levels, stalled shipments, and overdue customer invoices.",
  },
  {
    icon: <ShieldCheck />,
    title: "SAP Role-Scoped Access Control",
    desc: "Every response obeys existing SAP Business One user permissions and branch data isolation.",
  },
  {
    icon: <Bot />,
    title: "Custom Workflow Actions",
    desc: "Draft transfer requests, trigger purchase requisitions, or share PDF invoices directly from conversation.",
  },
];

const faqs = [
  {
    q: "What can Nexativ AI do inside SAP Business One?",
    a: "Authorized staff, managers, or dealers can ask for live stock across warehouses, check overdue invoices, inspect forecasts, or approve purchase requests over WhatsApp, Web, or Microsoft Teams.",
  },
  {
    q: "Does Nexativ AI expose database credentials or bypass SAP security?",
    a: "No. Every query runs through authenticated, role-scoped SAP Service Layer endpoints with strict access control and audit logging.",
  },
  {
    q: "Which messaging channels does Nexativ AI support?",
    a: "WhatsApp Business, web portals, Microsoft Teams, Slack, and custom internal enterprise apps.",
  },
];

export default function NexativAiPage() {
  return (
    <ServicePageTemplate
      eyebrow="Nexativ · SAP B1 AI Copilot"
      title="Nexativ AI for SAP Business One"
      description="Conversational AI built natively for SAP Business One — giving teams and dealers real-time answers on stock, invoices, forecasts, and approvals over WhatsApp, Web, and Teams."
      primaryCtaLabel="Book Nexativ AI Demo"
      secondaryCtaLabel="Discuss Use Cases"
      heroImage="/landing/media/chatbot-development.webp"
      heroImageAlt="Nexativ AI conversational copilot for SAP Business One"
      heroVideo="/landing/media/NexativWide.mp4"
      heroVideoTitle="Nexativ AI for SAP Business One — Full Walkthrough"
      capabilitiesHeading="Nexativ AI Capabilities"
      capabilities={capabilities}
      faqs={faqs}
      formTitle="Request a Nexativ AI Walkthrough"
      formSubtitle="Tell us which SAP Business One workflows you want your team or dealers to query from chat."
    />
  );
}
