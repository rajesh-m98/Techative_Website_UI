import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SAP Business One Implementation Partner in Chennai",
  description:
    "End-to-end SAP Business One SQL & HANA implementation, GST & e-invoicing compliance, custom B1 add-ons, and managed SLA support in Chennai and India.",
  alternates: { canonical: "/services/sap-b1" },
  openGraph: {
    title: "SAP Business One Implementation & HANA Consulting",
    description:
      "Unify finance, purchasing, multi-branch sales, and live inventory on SAP Business One.",
    url: "/services/sap-b1",
  },
};

export default function SapB1Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
