import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nexativ App | Mobile Warehouse & Field Ops for SAP B1",
  description:
    "Mobile barcode GRN, wave picking, field sales orders, proof of delivery, and instant SAP Business One approvals on Android and iOS.",
  alternates: { canonical: "/products/nexativ-app" },
  openGraph: {
    title: "Nexativ App | Mobile Warehouse & Field Sales for SAP B1",
    description:
      "Extend SAP Business One to warehouse floors, field reps, delivery teams, and approvers.",
    url: "/products/nexativ-app",
  },
};

export default function NexativAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
