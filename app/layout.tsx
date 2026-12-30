import "./globals.css";
import "./landing.css";
import "./publish.css";

import type { Metadata } from "next";
import Script from "next/script";
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import EnterpriseChatbot from "@/components/common/EnterpriseChatbot";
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
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        <link rel="dns-prefetch" href="https://bat.bing.com" />

        {/* ================= 1. Google Tag Manager ================= */}
        <Script id="gtm-head" strategy="lazyOnload">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KGVXL6T5');
          `}
        </Script>

        {/* ================= 2. Google Analytics (gtag.js) ================= */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3N44YL3PL2"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3N44YL3PL2', { send_page_view: true });
          `}
        </Script>

        {/* ================= 3. Google Ads Phone Conversion Tag ================= */}
        <Script id="google-ads-phone" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('config', 'AW-17860772548/jz9DCI7Gx4McEMSF18RC', {
              'phone_conversion_number': '+91 9788882076'
            });
          `}
        </Script>

        {/* ================= 4. Microsoft UET Tag (Microsoft Ads) ================= */}
        <Script id="bing-uet" strategy="lazyOnload">
          {`
            (function(w,d,t,r,u){
              var f,n,i;
              w[u]=w[u]||[],f=function(){
                var o={ti:"343226818", enableAutoSpaTracking:true};
                o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad");
              },
              n=d.createElement(t),n.src=r,n.async=1,
              n.onload=n.onreadystatechange=function(){
                var s=this.readyState;
                s&&s!=="loaded"&&s!=="complete"||(f(),n.onload=n.onreadystatechange=null);
              },
              i=d.getElementsByTagName(t)[0],i.parentNode.insertBefore(n,i);
            })(window,document,"script","https://bat.bing.com/bat.js","uetq");
          `}
        </Script>

        {/* ================= 5. Microsoft Clarity ================= */}
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "v09az0yu36");
          `}
        </Script>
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

        <Script src="/assets/three.min.js" strategy="afterInteractive" />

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
        <EnterpriseChatbot />
      </body>
    </html>
  );
}
