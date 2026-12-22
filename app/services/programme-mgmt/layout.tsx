import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SAP Programme Management & Rollout Governance",
  description:
    "Structured SAP Business One rollout planning, data migration governance, and multi-branch go-live execution.",
  alternates: { canonical: "/services/programme-mgmt" },
};

export default function ProgrammeMgmtLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
