import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Book a Free SAP Business One Demo",
  description:
    "Speak with Techative Solutions in Chennai for a free SAP Business One demo, WMS integration consultation, Power BI analytics, or Nexativ POS rollout.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Techative Solutions | Book a Free SAP B1 Demo",
    description:
      "Connect with our Chennai SAP Business One consulting and implementation team.",
    url: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
