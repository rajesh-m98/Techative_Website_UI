import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nexativ POS | Hybrid Retail POS for SAP Business One",
  description:
    "Online and offline-resilient retail POS billing, dynamic promotions, and automated vendor rebate sync with SAP Business One across 1000+ stores.",
  alternates: { canonical: "/products/nexativ-pos" },
  openGraph: {
    title: "Nexativ POS for SAP Business One",
    description:
      "Fast multi-store billing, loyalty, promotions, and supplier rebates synced live into SAP Business One.",
    url: "/products/nexativ-pos",
  },
};

export default function NexativPosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
