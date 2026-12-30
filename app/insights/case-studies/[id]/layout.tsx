import type { Metadata } from "next";
import { PUBLISH_CASE_STUDIES } from "@/components/landing/publishCaseStudiesData";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://api.techative.in/api/v1";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const id = params.id;
  const staticStudy = PUBLISH_CASE_STUDIES[id];

  if (staticStudy) {
    const cleanTitle = staticStudy.title.replace(/\s*\|\s*Techative.*$/i, "");
    return {
      title: cleanTitle,
      description: staticStudy.description,
      alternates: { canonical: `/insights/case-studies/${id}` },
      openGraph: {
        title: staticStudy.title,
        description: staticStudy.description,
        url: `/insights/case-studies/${id}`,
        type: "article",
      },
    };
  }

  let title = "SAP Business One Case Study";
  let description =
    "Explore measured client outcomes across SAP Business One, WMS integration, and Nexativ POS deployments by Techative Solutions.";

  try {
    const res = await fetch(`${API_BASE}/casestudy/get_casestudy/${id}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(2000),
    });
    if (res.ok) {
      const json = await res.json();
      const rawTitle = json?.data?.heading || json?.data?.title;
      const rawDesc =
        json?.data?.short_description || json?.data?.subheading?.[0];
      if (rawTitle) title = rawTitle;
      if (rawDesc) description = String(rawDesc).slice(0, 160);
    }
  } catch {
    // Keep clean fallback metadata
  }

  return {
    title,
    description,
    alternates: { canonical: `/insights/case-studies/${id}` },
    openGraph: {
      title,
      description,
      url: `/insights/case-studies/${id}`,
      type: "article",
    },
  };
}

export default function CaseStudyDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
