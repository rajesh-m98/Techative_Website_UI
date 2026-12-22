import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cloud Infrastructure & SAP Hosting Platforms",
  description:
    "Resilient cloud architecture, SAP HANA hosting, backups, and managed cloud operations for multi-branch Indian enterprises.",
  alternates: { canonical: "/services/cloud-platforms" },
};

export default function CloudPlatformsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
