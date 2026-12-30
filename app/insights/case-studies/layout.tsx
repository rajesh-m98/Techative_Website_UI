import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SAP Business One Case Studies & Client Outcomes",
  description:
    "Measured results across 1000+ retail stores and factories running SAP Business One, WMS integration, and Nexativ POS with Techative Solutions.",
  alternates: { canonical: "/insights/case-studies" },
  openGraph: {
    title: "Case Studies | Techative Solutions",
    description:
      "Real SAP B1, WMS, and retail POS rollouts for Naidu Hall, Pai International, Sathya Agencies, Digi1, and more.",
    url: "/insights/case-studies",
  },
};

export default function CaseStudiesIndexLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
