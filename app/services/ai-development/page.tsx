"use client";

import { Bot, Brain, Cloud, Code, Database, Shield } from "lucide-react";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

const capabilities = [
  {
    icon: <Brain />,
    title: "Custom AI Solutions",
    desc: "Tailor-made AI systems aligned with your business objectives.",
  },
  {
    icon: <Database />,
    title: "Machine Learning",
    desc: "Predictive analytics, recommendations, and demand forecasting models.",
  },
  {
    icon: <Bot />,
    title: "Chatbots & LLM Apps",
    desc: "GPT-powered chatbots, enterprise copilots, and internal assistants.",
  },
  {
    icon: <Code />,
    title: "Generative AI",
    desc: "Text, document extraction, and workflow automation using GenAI.",
  },
  {
    icon: <Cloud />,
    title: "MLOps & Deployment",
    desc: "Scalable, secure AI deployment on AWS, Azure, or Google Cloud.",
  },
  {
    icon: <Shield />,
    title: "AI Governance & Security",
    desc: "Model monitoring, access controls, compliance, and responsible AI.",
  },
];

const faqs = [
  {
    q: "How can AI integrate with our ERP?",
    a: "We connect AI forecasting, document automation, and conversational assistants directly with SAP Business One and your operational databases.",
  },
  {
    q: "Do you build custom LLM and ML solutions?",
    a: "Yes. We design custom RAG pipelines, predictive demand models, and workflow copilots tailored to your enterprise data.",
  },
  {
    q: "How is data privacy handled?",
    a: "All deployments use private cloud/VPC isolation, role-based permissions, and zero-retention enterprise model endpoints.",
  },
];

export default function AIDevelopmentPageClient() {
  return (
    <ServicePageTemplate
      eyebrow="Artificial Intelligence"
      title="AI Development Services"
      description="Build intelligent enterprise systems using Machine Learning, Generative AI, and predictive analytics."
      primaryCtaLabel="Talk to AI Experts"
      secondaryCtaLabel="Get a Consultation"
      heroImage="https://img.freepik.com/premium-photo/bright-clear-image-8k-high-definition-team-researchers-training-ai-model_1290071-10508.jpg?w=996"
      heroImageAlt="AI Development Services"
      unoptimizedImage
      capabilitiesHeading="Our AI Capabilities"
      capabilities={capabilities}
      faqs={faqs}
      formTitle="Start Your AI Initiative"
      formSubtitle="Tell us about your AI idea — we’ll help you bring it to production."
    />
  );
}
