import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nexativ Product Suite for SAP Business One",
  description:
    "Explore Nexativ POS, Nexativ AI, and Nexativ App — purpose-built enterprise products by Techative engineered natively for SAP Business One.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Nexativ Product Suite | POS, AI Copilot & Mobile App for SAP B1",
    description:
      "Omnichannel retail POS, role-scoped SAP AI copilot, and mobile warehouse & field operations synced live with SAP Business One.",
    url: "/products",
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
