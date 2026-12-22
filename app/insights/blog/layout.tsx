import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SAP Business One Blogs & ERP Playbooks",
  description:
    "Practical SAP Business One HANA tips, WMS integration guides, retail POS strategies, and enterprise automation insights by Techative Solutions.",
  alternates: { canonical: "/insights/blog" },
  openGraph: {
    title: "Blogs & Articles | Techative Solutions",
    description:
      "Implementation playbooks, SAP B1 HANA tips, and retail ERP updates.",
    url: "/insights/blog",
  },
};

export default function BlogIndexLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
