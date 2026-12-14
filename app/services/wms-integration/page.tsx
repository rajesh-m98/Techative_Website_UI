"use client";

import {
  ArrowLeftRight,
  Barcode,
  Boxes,
  ClipboardCheck,
  PackageCheck,
  Warehouse,
} from "lucide-react";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

const capabilities = [
  {
    icon: <ArrowLeftRight />,
    title: "Bidirectional SAP B1 Sync",
    desc: "Real-time SAP Service Layer & DI API integration for POs, GRPO, stock transfers, deliveries, and sales returns.",
  },
  {
    icon: <Barcode />,
    title: "Barcode, QR & Bin Putaway",
    desc: "Directed putaway, rack/bin location tracking, and handheld RF scanner validation eliminating manual entry errors.",
  },
  {
    icon: <PackageCheck />,
    title: "Wave Picking & Dispatch",
    desc: "Automated pick-pack-ship workflows with carton labeling, ASN updates, and instant SAP delivery note posting.",
  },
  {
    icon: <Boxes />,
    title: "Batch, Serial & FIFO Tracking",
    desc: "End-to-end lot, expiry, and serial traceability from inbound dock receiving to retail store or B2B dispatch.",
  },
  {
    icon: <ClipboardCheck />,
    title: "Live Cycle Count & Audit",
    desc: "Paperless blind cycle counting on the warehouse floor with approval-driven variance posting to SAP Business One.",
  },
  {
    icon: <Warehouse />,
    title: "Multi-Warehouse & 3PL Sync",
    desc: "Centralized inventory visibility across hub warehouses, cold storage, dark stores, and third-party logistics.",
  },
];

const faqs = [
  {
    q: "How does your WMS integration connect with SAP Business One?",
    a: "We build resilient, bidirectional connectors using SAP Service Layer and validated queue/retry pipelines so every GRN, putaway, transfer, pick, and dispatch updates SAP Business One inventory and accounting in real time.",
  },
  {
    q: "Can you integrate third-party WMS platforms or custom warehouse apps?",
    a: "Yes. Whether you run an existing third-party WMS, RF/Android barcode scanners, or bespoke warehouse workflows, we unify them seamlessly with your SAP Business One SQL or HANA landscape.",
  },
  {
    q: "What business impact have clients seen after WMS integration?",
    a: "Our retail and manufacturing clients eliminate stock discrepancies, speed up dispatch turnaround, enforce strict FIFO/serial compliance, and gain live bin-level visibility across hundreds of locations.",
  },
];

export default function WmsIntegrationPageClient() {
  return (
    <ServicePageTemplate
      eyebrow="Warehouse & Logistics Automation"
      title="WMS Integration for SAP Business One"
      description="Unify your warehouse floor and SAP Business One in real time — automating GRN, barcode bin putaway, wave picking, batch traceability, and dispatch reconciliation with zero stock mismatch."
      primaryCtaLabel="Schedule WMS Demo"
      secondaryCtaLabel="Discuss Architecture"
      heroImage="/images/retail-omnichannel.jpg"
      heroImageAlt="WMS Integration for SAP Business One"
      capabilitiesHeading="Core WMS Integration Modules"
      capabilities={capabilities}
      faqs={faqs}
      formTitle="Integrate WMS with SAP Business One"
      formSubtitle="Share your warehouse volume, scanner setup, and SAP B1 version — our integration architects will design a tailored rollout."
    />
  );
}
