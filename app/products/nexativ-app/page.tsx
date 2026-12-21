"use client";

import {
  Barcode,
  ClipboardCheck,
  MapPin,
  PackageCheck,
  Smartphone,
  Wifi,
} from "lucide-react";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

const capabilities = [
  {
    icon: <Barcode />,
    title: "Mobile Barcode & QR Scanning",
    desc: "Handheld Android & mobile floor scanning for GRN, bin putaway, stock transfers, and blind cycle counts.",
  },
  {
    icon: <PackageCheck />,
    title: "Wave Picking & Dispatch Validation",
    desc: "Guided picking lists with batch/serial verification and direct SAP Business One delivery note posting.",
  },
  {
    icon: <Smartphone />,
    title: "Field Sales Order & Collection",
    desc: "Catalog browsing, customer ageing checks, instant order booking, and payment receipt capture on the road.",
  },
  {
    icon: <MapPin />,
    title: "Proof of Delivery & Dispatch Tracking",
    desc: "Digital customer sign-off, photo proof, and live delivery status updates synced back to SAP B1.",
  },
  {
    icon: <ClipboardCheck />,
    title: "On-the-Go Management Approvals",
    desc: "Review purchase orders, credit limit overrides, and pricing approvals with one tap.",
  },
  {
    icon: <Wifi />,
    title: "Offline-Ready Field Sync",
    desc: "Queued mobile transactions stay resilient in low-network warehouse aisles and remote customer routes.",
  },
];

const faqs = [
  {
    q: "Who uses Nexativ App?",
    a: "Warehouse floor teams, field sales representatives, delivery drivers, and business managers who need real-time SAP Business One transactions from Android or iOS devices.",
  },
  {
    q: "Does Nexativ App work with RF barcode scanners?",
    a: "Yes. Nexativ App runs smoothly on rugged Android RF scanners (Zebra, Honeywell, Urovo) as well as standard smartphones.",
  },
  {
    q: "How does it sync with SAP Business One?",
    a: "All scans, field orders, and approvals synchronize bidirectionally through SAP Service Layer with full validation and conflict protection.",
  },
];

export default function NexativAppPage() {
  return (
    <ServicePageTemplate
      eyebrow="Nexativ · Mobile Companion"
      title="Nexativ App for SAP Business One"
      description="Extend SAP Business One to every warehouse aisle and field route — barcode scanning, bin putaway, field sales order booking, proof of delivery, and mobile approvals in one app."
      primaryCtaLabel="Book Nexativ App Demo"
      secondaryCtaLabel="Discuss Mobile Workflows"
      heroImage="/images/retail-omnichannel.jpg"
      heroImageAlt="Nexativ App for warehouse and field operations on SAP B1"
      capabilitiesHeading="Nexativ App Capabilities"
      capabilities={capabilities}
      faqs={faqs}
      formTitle="Request a Nexativ App Demo"
      formSubtitle="Share your warehouse scanning or field sales workflow and our mobile ERP team will tailor a walkthrough."
    />
  );
}
