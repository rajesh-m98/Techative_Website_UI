"use client";

import { Cloud, Headphones, LifeBuoy, Server, Shield, Wrench } from "lucide-react";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

const capabilities = [
  {
    icon: <Headphones />,
    title: "24/7 Technical Support",
    desc: "Round-the-clock monitoring and support to ensure uninterrupted business operations.",
  },
  {
    icon: <Server />,
    title: "Infrastructure Support",
    desc: "Server, network, and system administration for on-premise and cloud environments.",
  },
  {
    icon: <Cloud />,
    title: "Cloud Operations",
    desc: "Cloud support for AWS, Azure, and GCP including optimization and issue resolution.",
  },
  {
    icon: <Wrench />,
    title: "Application Maintenance",
    desc: "Bug fixes, upgrades, performance tuning, and proactive maintenance.",
  },
  {
    icon: <Shield />,
    title: "Security & Compliance Support",
    desc: "Security monitoring, patch management, and compliance readiness.",
  },
  {
    icon: <LifeBuoy />,
    title: "Managed IT & Programme Services",
    desc: "End-to-end IT governance allowing your teams to focus on core business goals.",
  },
];

const faqs = [
  {
    q: "What does Technical Support & Programme Management include?",
    a: "Our service covers infrastructure, SAP B1 applications, cloud monitoring, rollout governance, and ongoing maintenance.",
  },
  {
    q: "Do you offer 24/7 support?",
    a: "Yes. We provide round-the-clock technical support with defined SLAs and rapid response times.",
  },
  {
    q: "Can you support existing systems?",
    a: "Absolutely. We support legacy, on-premise, and cloud-native systems while ensuring high uptime and performance.",
  },
];

export default function TechnicalSupportPageClient() {
  return (
    <ServicePageTemplate
      eyebrow="Managed Services & Governance"
      title="Technical Support & Managed Services"
      description="Reliable, secure, and proactive technical support and programme management to keep your enterprise systems running smoothly."
      primaryCtaLabel="Talk to Support Experts"
      secondaryCtaLabel="Get Support Consultation"
      heroImage="https://th.bing.com/th/id/OIP.D1_TwLWRE4TJYAcClE_uEQHaDt?w=295&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1"
      heroImageAlt="Technical Support and Managed Services"
      unoptimizedImage
      capabilitiesHeading="Our Technical Support Capabilities"
      capabilities={capabilities}
      faqs={faqs}
      formTitle="Request Support Consultation"
      formSubtitle="Share your SLA or managed service requirements with our support team."
    />
  );
}
