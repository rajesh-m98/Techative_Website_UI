import "./globals.css";
import "./publish.css";

import type { Metadata } from "next";
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import EnterpriseChatbotLauncher from "@/components/common/EnterpriseChatbotLauncher";
import DeferredAnalytics from "@/components/common/DeferredAnalytics";
import LandingIcons from "@/components/landing/LandingIcons";
import PublishRouteTransition from "@/components/landing/PublishRouteTransition";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.techative.in"),

  title: {
    default: "SAP Business One Partner in Chennai | Techative",
    template: "%s | Techative",
  },
  description:
    "Techative implements and supports SAP Business One across India for manufacturing, apparel, trading and retail. Explore Nexativ integrations and book a demo.",

  keywords: [
    "SAP Business One Partner in Chennai",
    "SAP B1 HANA Partner India",
    "WMS Integration for SAP Business One",
    "Power BI Dashboard SAP B1",
    "Nexativ POS",
    "Retail ERP Software India",
  ],

  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/assets/apple-touch-icon.png",
  },

  authors: [{ name: "Techative Solutions Private Limited" }],
  robots: "index, follow, max-image-preview:large",

  openGraph: {
    title: "SAP Business One Partner in Chennai | Techative",
    description:
      "Techative implements and supports SAP Business One across India for manufacturing, apparel, trading and retail. Explore Nexativ integrations and book a demo.",
    url: "/",
    siteName: "Techative",
    images: [
      {
        url: "/assets/og/techative-og.png",
        width: 1200,
        height: 630,
        alt: "Techative Solutions, SAP Business One partner in Chennai",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SAP Business One Partner in Chennai | Techative",
    description:
      "Techative implements and supports SAP Business One across India for manufacturing, apparel, trading and retail.",
    images: ["/assets/og/techative-og.png"],
  },

  verification: {
    google: "O5IiQ_fuRGGTtzRl_ULU3v3zxIaLd1vkTKw1yf7FP5A",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <head>
        <link
          rel="preload"
          href="/assets/jakarta-27272.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        <link rel="dns-prefetch" href="https://bat.bing.com" />
      </head>

      <body>
        {/* ================= 1. Google Tag Manager (noscript) ================= */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KGVXL6T5"
            height="0"
            width="0"
            className="hidden"
          />
        </noscript>

        <PublishRouteTransition />
        <LandingIcons />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.techative.in/#organization",
                  name: "Techative Solutions Private Limited",
                  alternateName: "Techative",
                  url: "https://www.techative.in/",
                  logo: "https://www.techative.in/assets/techative-logo.png",
                  email: "info@techative.in",
                  telephone: "+91 97888 82076",
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+91-97888-82076",
                    contactType: "sales",
                    areaServed: "IN",
                    availableLanguage: ["English", "Tamil"],
                    url: "https://www.techative.in/contact",
                  },
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "11/6, MKN Rd, Ramapuram, Alandur",
                    addressLocality: "Chennai",
                    addressRegion: "Tamil Nadu",
                    postalCode: "600016",
                    addressCountry: "IN",
                  },
                  sameAs: [
                    "https://www.linkedin.com/company/techativesolutionspvtltd/",
                    "https://www.instagram.com/techativesolutions/",
                  ],
                  brand: [{ "@type": "Brand", name: "Nexativ" }],
                },
                {
                  "@type": "ProfessionalService",
                  "@id": "https://www.techative.in/#localbusiness",
                  name: "Techative Solutions Private Limited",
                  image: "https://www.techative.in/assets/og/techative-og.png",
                  url: "https://www.techative.in/",
                  telephone: "+91 97888 82076",
                  priceRange: "$$",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "11/6, MKN Rd, Ramapuram, Alandur",
                    addressLocality: "Chennai",
                    addressRegion: "Tamil Nadu",
                    postalCode: "600016",
                    addressCountry: "IN",
                  },
                  areaServed: ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh", "Maharashtra", "India"],
                  openingHoursSpecification: {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                    opens: "09:30",
                    closes: "18:30",
                  },
                  sameAs: [
                    "https://www.linkedin.com/company/techativesolutionspvtltd/",
                    "https://www.instagram.com/techativesolutions/",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.techative.in/#website",
                  url: "https://www.techative.in/",
                  name: "Techative Solutions",
                  publisher: { "@id": "https://www.techative.in/#organization" },
                  inLanguage: "en-IN",
                },
              ],
            }),
          }}
        />
        {children}
        <WhatsAppFloat />
        <EnterpriseChatbotLauncher />
        <DeferredAnalytics />
      </body>
    </html>
  );
}
