import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Power BI Dashboards for SAP Business One & HANA",
  description:
    "Live Power BI executive KPIs, branch margin trends, inventory ageing, and automated financial dashboards directly connected to SAP Business One.",
  alternates: { canonical: "/services/power-bi" },
  openGraph: {
    title: "Power BI Analytics on SAP Business One | Techative Solutions",
    description:
      "Real-time retail, inventory, and financial dashboards built natively over SAP B1 & HANA.",
    url: "/services/power-bi",
  },
};

export default function PowerBiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
