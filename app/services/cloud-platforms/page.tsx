"use client";

import { BarChart3, Cloud, Database, Server, Shield, Workflow } from "lucide-react";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

const capabilities = [
  {
    icon: <Cloud />,
    title: "Cloud Strategy & Consulting",
    desc: "Cloud adoption strategy, architecture planning, and platform selection.",
  },
  {
    icon: <Server />,
    title: "Cloud Migration",
    desc: "Secure migration of ERP, applications, and databases to the cloud.",
  },
  {
    icon: <Workflow />,
    title: "DevOps & Automation",
    desc: "CI/CD pipelines, infrastructure as code, and automated deployments.",
  },
  {
    icon: <Database />,
    title: "Cloud-Native Development",
    desc: "Microservices, containers, and highly available cloud applications.",
  },
  {
    icon: <BarChart3 />,
    title: "Monitoring & Optimization",
    desc: "Performance monitoring, cost optimization, and cloud governance.",
  },
  {
    icon: <Shield />,
    title: "Security & Compliance",
    desc: "Cloud security, IAM, automated backups, and compliance best practices.",
  },
];

const faqs = [
  {
    q: "What are Cloud Platforms?",
    a: "Cloud platforms provide on-demand, resilient infrastructure such as servers, storage, and managed databases over the internet.",
  },
  {
    q: "Which cloud providers do you support?",
    a: "We work with AWS, Microsoft Azure, Google Cloud Platform, and hybrid cloud environments.",
  },
  {
    q: "Can you migrate legacy applications and SAP workloads to the cloud?",
    a: "Yes. We assess, modernize, and migrate legacy workloads with minimal downtime.",
  },
];

export default function CloudPlatformsPageClient() {
  return (
    <ServicePageTemplate
      eyebrow="Cloud & DevOps"
      title="Cloud Platform Services"
      description="Design, migrate, and manage secure, scalable cloud platforms on AWS, Azure, and Google Cloud."
      primaryCtaLabel="Talk to Cloud Experts"
      secondaryCtaLabel="Request Cloud Assessment"
      heroImage="/images/cloud-platforms.jpg"
      heroImageAlt="Cloud Platforms"
      capabilitiesHeading="Our Cloud Platform Capabilities"
      capabilities={capabilities}
      faqs={faqs}
      formTitle="Request a Cloud Assessment"
      formSubtitle="Tell us about your infrastructure goals and let our cloud architects help."
    />
  );
}
