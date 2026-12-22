import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Support Portal",
  description:
    "Access Techative Solutions SLA-backed SAP Business One & Nexativ client support helpdesk.",
  robots: { index: false, follow: false },
};

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
