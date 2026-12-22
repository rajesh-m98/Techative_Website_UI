import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WMS Integration for SAP Business One",
  description:
    "Bidirectional SAP Business One & warehouse management sync for barcode GRN, bin putaway, wave picking, FIFO, batch/serial tracking, and dispatch.",
  alternates: { canonical: "/services/wms-integration" },
  openGraph: {
    title: "Real-Time WMS Integration for SAP Business One",
    description:
      "Keep SAP B1 inventory, bins, and accounting synced live with every warehouse scan.",
    url: "/services/wms-integration",
  },
};

export default function WmsIntegrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
