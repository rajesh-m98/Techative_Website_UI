import MouseFollower from "@/components/animation/MouseFollower";
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import SmoothScroll from "@/components/animation/SmoothScroll";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.techative.in"), // ✅ FIX

  title: "Techative Solutions | SAP Business One Partner in Chennai",
  description:
    "Techative Solutions, a trusted SAP Business One partner in Chennai, offers comprehensive ERP solutions for small and medium-sized businesses",

  keywords: ["SAP B1 HANA Partner in Chennai", "SAP B1 Partner Near Me"],

  authors: [{ name: "Techative Solutions Private Limited" }],
  robots: "index, follow",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "SAP Software Solutions in Tamilnadu",
    description: "Trusted SAP Business One Partner in Chennai",
    url: "/",
    siteName: "www.techative.in",
    images: [
      {
        url: "/assets/image/Authorized-SAP-Partner-in-Chennai.jpg", // ✅ relative OK now
        width: 1200,
        height: 630,
        alt: "Authorized SAP Partner in Chennai",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SAP Software Solutions in Tamilnadu",
    description: "Trusted SAP Business One Partner in Chennai",
    images: ["/assets/image/Authorized-SAP-Partner-in-Chennai.jpg"],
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
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-SZP0E16HXE"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-SZP0E16HXE');
          `}
        </Script>
      </head>

      <body className={inter.className}>
        <SmoothScroll />
        <MouseFollower />
        {children}
      </body>
    </html>
  );
}
