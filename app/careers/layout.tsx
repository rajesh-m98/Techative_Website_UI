import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers at Techative Solutions",
  description:
    "Join our SAP Business One, WMS integration, Power BI, and enterprise software engineering team in Chennai.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/careers" },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
