import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apparel ERP | SAP Business One for Garment & Fashion",
  description:
    "SAP Business One apparel ERP covering style/colour/size matrices, cut-to-pack WIP, job work subcontracting, roll tracking, and buyer order costing.",
  alternates: { canonical: "/industries/apparel-erp" },
  openGraph: {
    title: "Apparel & Textile ERP on SAP Business One | Techative Solutions",
    description:
      "Built for apparel brands and garment exporters needing matrix SKUs, job-work tracking, and lot traceability.",
    url: "/industries/apparel-erp",
  },
};

export default function ApparelErpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
