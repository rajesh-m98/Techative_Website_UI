"use client";

import { Bot, Brain, Cloud, MessageSquare, Shield, Workflow } from "lucide-react";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

const capabilities = [
  {
    icon: <Bot />,
    title: "AI Chatbot Development",
    desc: "Custom AI-powered chatbots using NLP and LLM technologies.",
  },
  {
    icon: <MessageSquare />,
    title: "Customer Support Bots",
    desc: "24/7 automated customer service with seamless human handoff.",
  },
  {
    icon: <Brain />,
    title: "NLP & Intent Training",
    desc: "Advanced intent recognition, entity extraction, and contextual memory.",
  },
  {
    icon: <Workflow />,
    title: "Workflow Automation",
    desc: "Automate order tracking, ticketing, and lead qualification.",
  },
  {
    icon: <Cloud />,
    title: "Omnichannel Deployment",
    desc: "Deploy chatbots on web, mobile, WhatsApp, Slack, and MS Teams.",
  },
  {
    icon: <Shield />,
    title: "Security & Compliance",
    desc: "Enterprise-grade security with strict data governance.",
  },
];

const faqs = [
  {
    q: "What is an enterprise chatbot?",
    a: "A chatbot is an AI-powered conversational application that interacts with customers or employees via text or voice to automate support and sales.",
  },
  {
    q: "Do you build custom chatbots?",
    a: "Yes. We design and develop custom chatbots tailored to your ERP, CRM, and customer support workflows.",
  },
  {
    q: "Which platforms do you support?",
    a: "Web, mobile apps, WhatsApp Business, Slack, Microsoft Teams, and custom portals.",
  },
];

export default function ChatbotDevelopmentPageClient() {
  return (
    <ServicePageTemplate
      eyebrow="Conversational AI"
      title="Chatbot Development Services"
      description="Build intelligent AI chatbots to automate conversations, improve customer engagement, and scale support operations."
      primaryCtaLabel="Talk to Chatbot Experts"
      secondaryCtaLabel="Get a Demo"
      heroImage="/images/chatbot-development.jpg"
      heroImageAlt="Chatbot Development"
      capabilitiesHeading="Our Chatbot Capabilities"
      capabilities={capabilities}
      faqs={faqs}
      formTitle="Launch Your Chatbot Project"
      formSubtitle="Share your customer support or sales automation goals with our team."
    />
  );
}
