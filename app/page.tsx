import type { Metadata } from "next";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";

export const metadata: Metadata = {
  title: {
    absolute: "Techative Solutions | SAP Business One Partner in Chennai",
  },
  description:
    "Techative Solutions, an SAP Business One partner in Chennai, delivers ERP, WMS integration, Power BI dashboards, and Nexativ POS for retail and manufacturing.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Techative Solutions | SAP Business One Partner in Chennai",
    description:
      "ERP with real-time WMS integration, Power BI dashboards, Nexativ POS, and AI copilot for retailers and manufacturers across India.",
    url: "/",
  },
};
import LandingRevealObserver from "@/components/landing/LandingRevealObserver";
import LandingHero from "@/components/landing/LandingHero";
import LandingClientsAndGuide from "@/components/landing/LandingClientsAndGuide";
import LandingProblemAndServices from "@/components/landing/LandingProblemAndServices";
import LandingNexativProducts from "@/components/landing/LandingNexativProducts";
import LandingIndustriesAndCopilot from "@/components/landing/LandingIndustriesAndCopilot";
import LandingWhyAndProcess from "@/components/landing/LandingWhyAndProcess";
import LandingStoriesAndInsights from "@/components/landing/LandingStoriesAndInsights";
import LandingFaqAndContact from "@/components/landing/LandingFaqAndContact";
import { CaseStudyItem, GetAllCasestudyRes } from "@/services/models/casestudy.models";
import { BlogDataRes, BlogItem } from "@/services/models/blog.models";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.techative.in/api/v1";

async function fetchInitialInsights(): Promise<{
  caseStudies: CaseStudyItem[];
  blogs: BlogItem[];
}> {
  try {
    const [csRes, blogRes] = await Promise.allSettled([
      fetch(`${API_BASE}/casestudy/get_all_casestudy/?is_paginate=true&page=1&size=6`, {
        next: { revalidate: 120 },
        signal: AbortSignal.timeout(4500),
      }),
      fetch(`${API_BASE}/blog/get_all_blog/?is_paginate=true&page=1&size=6`, {
        next: { revalidate: 120 },
        signal: AbortSignal.timeout(4500),
      }),
    ]);

    let caseStudies: CaseStudyItem[] = [];
    let blogs: BlogItem[] = [];

    if (csRes.status === "fulfilled" && csRes.value.ok) {
      const json: GetAllCasestudyRes = await csRes.value.json();
      const raw = json?.data as unknown as
        | { items?: CaseStudyItem[] }
        | CaseStudyItem[];
      const list = Array.isArray(raw) ? raw : raw?.items;
      if (json?.status && Array.isArray(list)) {
        caseStudies = list.filter((c) => !c.is_deleted);
      }
    }

    if (blogRes.status === "fulfilled" && blogRes.value.ok) {
      const json: BlogDataRes = await blogRes.value.json();
      const raw = json?.data as unknown as { items?: BlogItem[] } | BlogItem[];
      const list = Array.isArray(raw) ? raw : raw?.items;
      if (json?.status && Array.isArray(list)) {
        blogs = list.filter((b) => !b.is_deleted);
      }
    }

    return { caseStudies, blogs };
  } catch {
    return { caseStudies: [], blogs: [] };
  }
}

export default async function Home() {
  const { caseStudies, blogs } = await fetchInitialInsights();

  return (
    <div className="min-h-screen bg-[#040b1d]">
      <Header />

      <LandingRevealObserver>
        <LandingHero />
        <LandingClientsAndGuide />
        <LandingProblemAndServices />
        <LandingNexativProducts />
        <LandingIndustriesAndCopilot />
        <LandingWhyAndProcess />
        <LandingStoriesAndInsights
          initialCaseStudies={caseStudies}
          initialBlogs={blogs}
        />
        <LandingFaqAndContact />
      </LandingRevealObserver>

      <Footer />
    </div>
  );
}
