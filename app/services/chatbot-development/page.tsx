"use client";

import Link from "next/link";
// Commented out SAP Chatbot module showcase per request
// import { Bot, Brain, Cloud, MessageSquare, Shield, Workflow } from "lucide-react";
// import ServicePageTemplate from "@/components/services/ServicePageTemplate";

// const capabilities = [
//   {
//     icon: <Bot />,
//     title: "SAP B1 Conversational Copilot",
//     desc: "Query live SAP Business One stock, pricing, pending POs, and customer aging directly in natural language.",
//   },
//   {
//     icon: <MessageSquare />,
//     title: "WhatsApp & Web Order Bots",
//     desc: "24/7 dealer, retail store, and customer bots for instant order status, invoice PDFs, and support ticketing.",
//   },
//   {
//     icon: <Brain />,
//     title: "SAP HANA Intent Intelligence",
//     desc: "Context-aware LLM orchestration grounded in your SKU catalog, warehouse rules, and customer master data.",
//   },
//   {
//     icon: <Workflow />,
//     title: "Instant Approval Workflows",
//     desc: "Approve purchase requests, credit limits, and discount exceptions right from WhatsApp or Microsoft Teams.",
//   },
//   {
//     icon: <Cloud />,
//     title: "Omnichannel Deployment",
//     desc: "Unified deployment across Web, WhatsApp Business API, Slack, Microsoft Teams, and internal ERP portals.",
//   },
//   {
//     icon: <Shield />,
//     title: "Role-Based SAP Security",
//     desc: "Mapped to SAP user permissions with encrypted APIs, PII masking, and complete conversation audit logs.",
//   },
// ];

// const faqs = [
//   {
//     q: "What can an AI Chatbot do inside SAP Business One?",
//     a: "Authorized staff, field reps, or dealers can ask for live stock across warehouses, check overdue invoices, place repeat orders, or approve documents via WhatsApp, Web, or Teams — synced live with SAP B1.",
//   },
//   {
//     q: "Does the chatbot connect securely to live SAP B1 / HANA data?",
//     a: "Yes. Every query runs through authenticated, role-scoped SAP Service Layer endpoints with strict access control so users only see data permitted for their role.",
//   },
//   {
//     q: "Which channels are supported?",
//     a: "We deploy on WhatsApp Business, company websites, Microsoft Teams, Slack, and custom internal portals.",
//   },
// ];

export default function ChatbotDevelopmentPageClient() {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-6 py-24 text-center">
      <div className="max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-600 mb-3">
          Techative Solutions
        </p>
        <h1 className="text-3xl font-bold tracking-tight mb-4">
          Explore Our SAP B1 &amp; WMS Solutions
        </h1>
        <p className="text-slate-600 mb-8">
          View our core SAP Business One implementation, WMS Integration, and
          industry-tailored ERP suites.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/services/sap-b1"
            className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
          >
            SAP Business One
          </Link>
          <Link
            href="/services/wms-integration"
            className="px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold hover:bg-slate-50 transition"
          >
            WMS Integration
          </Link>
        </div>
      </div>
      {/* <ServicePageTemplate
        eyebrow="AI Copilot for SAP Business One"
        title="AI Chatbot for SAP B1"
        description="Deploy intelligent conversational assistants connected directly to SAP Business One & HANA — automating stock lookups, approvals, dealer self-service, and 24/7 customer support."
        primaryCtaLabel="Book AI Chatbot Demo"
        secondaryCtaLabel="Explore Capabilities"
        heroImage="/images/chatbot-development.jpg"
        heroImageAlt="AI Chatbot for SAP Business One"
        capabilitiesHeading="AI Chatbot Modules for SAP"
        capabilities={capabilities}
        faqs={faqs}
        formTitle="Launch Your SAP AI Chatbot"
        formSubtitle="Share your WhatsApp, Teams, or ERP automation goals — we’ll walk you through a live SAP B1 chatbot demo."
      /> */}
    </main>
  );
}
