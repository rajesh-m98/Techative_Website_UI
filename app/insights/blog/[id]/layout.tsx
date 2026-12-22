import type { Metadata } from "next";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://api.techative.in/api/v1";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const id = params.id;
  let title = "SAP Business One Article";
  let description =
    "Read SAP Business One implementation tips, WMS guides, and ERP insights from Techative Solutions.";

  try {
    const res = await fetch(`${API_BASE}/blog/get_blog/${id}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(2000),
    });
    if (res.ok) {
      const json = await res.json();
      if (json?.data?.title) title = json.data.title;
      if (json?.data?.short_description) description = json.data.short_description;
    }
  } catch {
    // Keep clean fallback metadata
  }

  return {
    title,
    description,
    alternates: { canonical: `/insights/blog/${id}` },
    openGraph: {
      title,
      description,
      url: `/insights/blog/${id}`,
      type: "article",
    },
  };
}

export default function BlogDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
