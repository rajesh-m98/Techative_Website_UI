import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Chatbot Development for SAP Business One",
  description:
    "Enterprise conversational AI chatbots integrated with SAP Business One Service Layer for live stock queries, orders, invoices, and approvals.",
  alternates: { canonical: "/services/chatbot-development" },
  openGraph: {
    title: "AI Chatbot Integration for SAP Business One",
    description:
      "Automate SAP inquiries and management approvals on WhatsApp, Web, and Teams.",
    url: "/services/chatbot-development",
  },
};

export default function ChatbotDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
