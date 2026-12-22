import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manufacturing ERP | SAP Business One for Factories",
  description:
    "SAP Business One manufacturing ERP with multi-level BOMs, MRP capacity planning, subcontracting, QC gates, batch traceability, and production costing.",
  alternates: { canonical: "/industries/manufacturing-erp" },
  openGraph: {
    title: "Manufacturing ERP on SAP Business One | Techative Solutions",
    description:
      "Full plant visibility from raw material gate entry and shopfloor BOMs to QC and dispatch.",
    url: "/industries/manufacturing-erp",
  },
};

export default function ManufacturingErpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
