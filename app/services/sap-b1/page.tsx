"use client";

import {
  BarChart3,
  Code,
  Database,
  Shield,
  Users,
  Workflow,
} from "lucide-react";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

const capabilities = [
  {
    icon: <Users />,
    title: "CRM & ERP Consulting",
    desc: "Strategy, platform selection, and SAP Business One roadmaps aligned to your business goals.",
  },
  {
    icon: <Code />,
    title: "End-to-End Implementation",
    desc: "Tailored SAP B1 & CRM deployments across sales, finance, inventory, and service teams.",
  },
  {
    icon: <Workflow />,
    title: "Process Automation",
    desc: "Workflow automation to streamline sales pipelines, approvals, and customer engagement.",
  },
  {
    icon: <Database />,
    title: "Data Migration & Integration",
    desc: "Secure data migration and seamless API integration with ERP, POS, and third-party tools.",
  },
  {
    icon: <BarChart3 />,
    title: "Analytics & Reporting",
    desc: "Real-time HANA dashboards, MIS insights, and performance tracking for faster decisions.",
  },
  {
    icon: <Shield />,
    title: "Security & Compliance",
    desc: "Role-based access, audit governance, and compliance-ready enterprise environments.",
  },
];

const faqs = [
  {
    q: "What is SAP Business One & CRM integration?",
    a: "SAP Business One unifies finance, inventory, purchasing, and sales, while integrated CRM helps teams track leads, pipelines, and customer interactions in real time.",
  },
  {
    q: "Do you provide custom SAP B1 & CRM solutions?",
    a: "Yes. We configure and customize workflows, add-ons, and dashboards based on your industry and growth goals.",
  },
  {
    q: "Can you migrate data from our existing systems?",
    a: "Absolutely. We handle structured, validated data migration with minimal downtime and full data integrity.",
  },
];

export default function CRMServicesPageClient() {
  return (
    <ServicePageTemplate
      eyebrow="SAP Business One & CRM"
      title="SAP B1 & CRM Services"
      description="Build stronger operations and customer relationships with scalable, intelligent, and fully integrated SAP Business One & CRM solutions."
      primaryCtaLabel="Talk to Our Experts"
      secondaryCtaLabel="Request a Demo"
      heroImage="/images/crm-services.jpg"
      heroImageAlt="SAP B1 and CRM Services"
      capabilitiesHeading="Our SAP B1 & CRM Capabilities"
      capabilities={capabilities}
      faqs={faqs}
      formTitle="Discuss Your SAP B1 & CRM Project"
      formSubtitle="Tell us about your ERP or CRM needs — we’ll help you implement, optimize, and scale."
    />
  );
}
