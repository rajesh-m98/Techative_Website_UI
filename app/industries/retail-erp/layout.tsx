import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Retail ERP Solutions | SAP Business One & Nexativ POS",
  description:
    "SAP Business One retail ERP uniting multi-store hybrid POS billing, central warehouse WMS, promotions, and vendor rebates across India.",
  alternates: { canonical: "/industries/retail-erp" },
  openGraph: {
    title: "Retail ERP on SAP Business One | Techative Solutions",
    description:
      "Real-time POS billing, multi-branch inventory visibility, and supplier rebate automation across 1000+ retail stores.",
    url: "/industries/retail-erp",
  },
};

export default function RetailErpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
