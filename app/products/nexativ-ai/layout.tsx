import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nexativ AI | Conversational Copilot for SAP Business One",
  description:
    "Ask live SAP Business One stock, pricing, invoices, pending POs, and trigger role-scoped approvals on WhatsApp, Web, and Microsoft Teams.",
  alternates: { canonical: "/products/nexativ-ai" },
  openGraph: {
    title: "Nexativ AI | Enterprise Copilot for SAP Business One",
    description:
      "Role-scoped SAP B1 & HANA assistant across WhatsApp, Web, and Teams.",
    url: "/products/nexativ-ai",
  },
};

export default function NexativAiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
