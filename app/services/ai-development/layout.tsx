import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise AI Solutions & Automation",
  description:
    "Custom AI workflows, document intelligence, and ERP automation built securely around SAP Business One and enterprise operations.",
  alternates: { canonical: "/services/ai-development" },
};

export default function AiDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
