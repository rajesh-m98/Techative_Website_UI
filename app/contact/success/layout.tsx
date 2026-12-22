import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inquiry Received | Contact Techative Solutions",
  description: "Thank you for contacting Techative Solutions Private Limited.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/contact/success" },
};

export default function ContactSuccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
