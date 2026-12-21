"use client";

import {
  Barcode,
  CreditCard,
  Layers,
  RefreshCw,
  ShieldCheck,
  Store,
} from "lucide-react";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

const capabilities = [
  {
    icon: <Store />,
    title: "Online & Hybrid Store Billing",
    desc: "Fast touch/keyboard retail checkout that runs smoothly online and keeps billing uninterrupted during network drops.",
  },
  {
    icon: <RefreshCw />,
    title: "Real-Time SAP Business One Sync",
    desc: "Invoices, credit notes, cash/UPI settlements, and stock deductions post straight into SAP B1 via Service Layer.",
  },
  {
    icon: <Layers />,
    title: "Dynamic Promotions & Combos",
    desc: "Central pricing rules for category discounts, happy hours, bundle offers, loyalty points, and gift vouchers.",
  },
  {
    icon: <CreditCard />,
    title: "Vendor Rebate & Scheme Claims",
    desc: "Automated brand scheme tracking, sell-through validation, and supplier debit-note settlements.",
  },
  {
    icon: <Barcode />,
    title: "Serial, IMEI & Barcode Validation",
    desc: "Strict item/serial verification at billing counters eliminating shrinkage, wrong-SKU sales, and pilferage.",
  },
  {
    icon: <ShieldCheck />,
    title: "Role-Based POS Controls",
    desc: "Manager PIN overrides for manual discounts, returns, day-close reconciliation, and multi-tender cash audits.",
  },
];

const faqs = [
  {
    q: "How does Nexativ POS connect with SAP Business One?",
    a: "Nexativ POS writes retail invoices, payments, returns, and inventory movements directly into SAP Business One via authenticated SAP Service Layer connectors with zero manual end-of-day uploads.",
  },
  {
    q: "What happens if a store loses internet connectivity?",
    a: "Nexativ POS hybrid mode continues checkout at counter speed and automatically synchronizes pending bills and stock updates with SAP Business One once connectivity resumes.",
  },
  {
    q: "How many stores can run on Nexativ POS?",
    a: "Nexativ POS powers multi-branch consumer electronics, apparel, and lifestyle chains across 400+ live retail stores in India.",
  },
];

export default function NexativPosPage() {
  return (
    <ServicePageTemplate
      eyebrow="Nexativ · Retail & Hybrid POS"
      title="Nexativ POS for SAP Business One"
      description="High-speed online and hybrid retail POS built natively for SAP Business One — unifying multi-store billing, dynamic promotions, vendor rebates, and live inventory across 400+ stores."
      primaryCtaLabel="Book Nexativ POS Demo"
      secondaryCtaLabel="Talk to Retail Architect"
      heroImage="/images/retail-pos.jpg"
      heroImageAlt="Nexativ POS running on SAP Business One"
      capabilitiesHeading="Nexativ POS Capabilities"
      capabilities={capabilities}
      faqs={faqs}
      formTitle="Request a Nexativ POS Demo"
      formSubtitle="Share your store count, billing volume, and SAP Business One setup for a live retail walkthrough."
    />
  );
}
