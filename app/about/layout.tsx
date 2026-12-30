import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Techative Solutions | SAP Business One Partner",
  description:
    "Learn about Techative Solutions Private Limited in Chennai: 15+ years of SAP Business One, WMS integration, retail POS, and enterprise automation expertise.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Techative Solutions | SAP Business One Partner in Chennai",
    description:
      "30+ enterprise clients, 1000+ live retail stores, and dedicated SAP Business One & HANA consulting across India.",
    url: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
