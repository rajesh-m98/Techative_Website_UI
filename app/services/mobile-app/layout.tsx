import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise Mobile App Development for SAP B1",
  description:
    "Custom Android and iOS field sales, warehouse scanning, and executive approval apps integrated in real time with SAP Business One.",
  alternates: { canonical: "/services/mobile-app" },
};

export default function MobileAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
