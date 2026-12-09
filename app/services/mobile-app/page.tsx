"use client";

import { Cloud, Code, Database, Settings, Shield, Smartphone } from "lucide-react";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

const capabilities = [
  {
    icon: <Code />,
    title: "Product Engineering",
    desc: "End-to-end design, development, and scaling of digital products.",
  },
  {
    icon: <Smartphone />,
    title: "Web & Mobile Applications",
    desc: "Modern, responsive web and cross-platform mobile applications.",
  },
  {
    icon: <Cloud />,
    title: "Cloud & DevOps",
    desc: "Cloud-native architecture, CI/CD pipelines, and DevOps automation.",
  },
  {
    icon: <Database />,
    title: "Data & Integrations",
    desc: "APIs, microservices, and seamless enterprise ERP integrations.",
  },
  {
    icon: <Settings />,
    title: "Platform Modernization",
    desc: "Legacy modernization, performance optimization, and scalability.",
  },
  {
    icon: <Shield />,
    title: "Security & Compliance",
    desc: "Secure application design, governance, and compliance readiness.",
  },
];

const faqs = [
  {
    q: "What is Digital Engineering?",
    a: "Digital Engineering focuses on building scalable web, mobile, cloud, and ERP-connected products tailored to your workflows.",
  },
  {
    q: "Do you build custom mobile and web apps?",
    a: "Yes. We design and engineer custom applications for sales teams, warehouses, retail POS, and customer portals.",
  },
  {
    q: "Can you modernize existing applications?",
    a: "Absolutely. We modernize legacy platforms, migrate to cloud, and improve mobile usability and performance.",
  },
];

export default function DigitalEngineeringPageClient() {
  return (
    <ServicePageTemplate
      eyebrow="Web & Mobile Engineering"
      title="Digital Engineering & Mobile Apps"
      description="Build scalable, high-performance digital products across web, mobile, cloud, and enterprise ERP platforms."
      primaryCtaLabel="Talk to Our Experts"
      secondaryCtaLabel="Get a Consultation"
      heroImage="/images/digital-engineering.jpg"
      heroImageAlt="Digital Engineering and Mobile Apps"
      capabilitiesHeading="Our Digital Engineering Capabilities"
      capabilities={capabilities}
      faqs={faqs}
      formTitle="Build Your Digital Product"
      formSubtitle="Tell us about your mobile or web product — we’ll help you design, build, and scale it."
    />
  );
}
