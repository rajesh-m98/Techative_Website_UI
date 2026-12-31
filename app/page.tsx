import { Suspense } from "react";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/common/header";
import PublishFilmHero from "@/components/landing/PublishFilmHero";
import PublishRuntimeEffects from "@/components/landing/PublishRuntimeEffects";

const PublishTrustAndServices = dynamic(
  () => import("@/components/landing/PublishTrustAndServices"),
  { ssr: true },
);
const PublishAiAndStories = dynamic(
  () => import("@/components/landing/PublishAiAndStories"),
  { ssr: true },
);
const PublishWhyAndHow = dynamic(
  () => import("@/components/landing/PublishWhyAndHow"),
  { ssr: true },
);
const PublishFaqAndContact = dynamic(
  () => import("@/components/landing/PublishFaqAndContact"),
  { ssr: true },
);
const Footer = dynamic(() => import("@/components/common/footer"), {
  ssr: true,
});

export const metadata: Metadata = {
  title: {
    absolute: "SAP Business One Partner in Chennai | Techative",
  },
  description:
    "Techative implements SAP Business One, custom chatbots and Nexativ integrations for manufacturing, apparel, trading and retail businesses across India.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SAP Business One Partner in Chennai | Techative",
    description:
      "Techative implements SAP Business One, custom chatbots and Nexativ integrations for manufacturing, apparel, trading and retail businesses across India.",
    url: "/",
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does Techative do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Techative is an SAP Business One partner in Chennai. We implement ERP systems for manufacturers, apparel companies, traders and retailers across India. We also migrate data, connect existing software and support teams after launch.",
      },
    },
    {
      "@type": "Question",
      name: "Can SAP Business One fit our industry?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. A factory can plan materials against production orders. An apparel team can trace a fabric lot by style and size. Traders can check margin after freight, while retailers can compare branch stock before reordering.",
      },
    },
    {
      "@type": "Question",
      name: "How do you migrate existing business data?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We map your items, customers, suppliers and opening balances to SAP Business One. Your team can check a sample order and reconcile stock and accounts before switching over.",
      },
    },
    {
      "@type": "Question",
      name: "How does Nexativ WMS connect to SAP Business One?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nexativ WMS checks barcode scans against SAP orders and warehouse locations. For example, a picker can confirm the bin and quantity before dispatching a shipment.",
      },
    },
    {
      "@type": "Question",
      name: "Can we keep our existing warehouse software?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We can assess your warehouse system and its integration options. Start with one goods receipt or dispatch so we can identify which item codes, quantities and locations need to match SAP.",
      },
    },
    {
      "@type": "Question",
      name: "What can I ask Nexativ AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can ask which warehouse has stock, which invoices are overdue or which purchase requests need approval. Nexativ AI uses the SAP data your account can access.",
      },
    },
    {
      "@type": "Question",
      name: "How do SAP permissions affect an AI answer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The user’s permissions determine which records Nexativ AI can read. For example, access to inventory does not automatically grant access to customer balances.",
      },
    },
    {
      "@type": "Question",
      name: "Where can teams use Nexativ AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Techative can connect Nexativ AI to WhatsApp, Microsoft Teams or a website. The right channel depends on who needs to ask questions and which SAP records they can access.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <Header />
      <PublishRuntimeEffects />
      <main id="main">
        <PublishFilmHero />
        <Suspense fallback={null}>
          <PublishTrustAndServices />
        </Suspense>
        <Suspense fallback={null}>
          <PublishAiAndStories />
        </Suspense>
        <Suspense fallback={null}>
          <PublishWhyAndHow />
        </Suspense>
        <Suspense fallback={null}>
          <PublishFaqAndContact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
    </>
  );
}
