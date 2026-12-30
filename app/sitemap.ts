import type { MetadataRoute } from "next";
import { BlogDataNoPagenate, BlogItem } from "@/services/models/blog.models";
import {
  GetAllCasestudyRes,
  CaseStudyItem,
} from "@/services/models/casestudy.models";
import { PUBLISH_CASE_STUDIES } from "@/components/landing/publishCaseStudiesData";

const SITE_URL = "https://www.techative.in";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const urls: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();

  const add = (path: string, priority: number, lastModified = new Date()) => {
    const full = `${SITE_URL}${path}`;
    if (seen.has(full)) return;
    seen.add(full);
    urls.push({ url: full, lastModified, priority });
  };

  add("/", 1.0);
  add("/services/sap-b1", 0.9);
  add("/services/wms-integration", 0.9);
  add("/services/power-bi", 0.9);
  add("/services/chatbot-development", 0.9);
  add("/products", 0.9);
  add("/products/nexativ-pos", 0.9);
  add("/products/nexativ-ai", 0.9);
  add("/products/nexativ-app", 0.9);
  add("/industries/retail-erp", 0.9);
  add("/industries/manufacturing-erp", 0.9);
  add("/industries/apparel-erp", 0.9);
  add("/industries/trading-erp", 0.9);

  add("/clients", 0.8);
  add("/about", 0.8);
  add("/insights/case-studies", 0.8);
  add("/insights/blog", 0.8);

  Object.keys(PUBLISH_CASE_STUDIES).forEach((slug) => {
    add(`/insights/case-studies/${slug}`, 0.8);
  });

  add("/support", 0.7);
  add("/careers", 0.7);
  add("/contact", 0.7);

  const apiBase =
    process.env.NEXT_PUBLIC_API_URL || "https://api.techative.in/api/v1";

  /* ================= BLOG PAGES ================= */
  try {
    const blogRes = await fetch(
      `${apiBase}/blog/get_all_blog/?is_paginate=false&page=1&size=50`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3000),
      },
    );

    if (blogRes.ok) {
      const blogJson: BlogDataNoPagenate = await blogRes.json();
      const rawBlogs = blogJson.data as unknown as
        | BlogItem[]
        | { items?: BlogItem[] };
      const items = Array.isArray(rawBlogs) ? rawBlogs : rawBlogs?.items || [];

      items
        .filter((blog: BlogItem) => !blog.is_deleted)
        .forEach((blog: BlogItem) => {
          add(
            `/insights/blog/${blog.id}`,
            0.7,
            blog.updated_at ? new Date(blog.updated_at) : new Date(),
          );
        });
    }
  } catch (error) {
    console.error("Blog sitemap fetch failed:", error);
  }

  /* ================= CASE STUDY PAGES ================= */
  try {
    const csRes = await fetch(
      `${apiBase}/casestudy/get_all_casestudy/?is_paginate=false&page=1&size=50`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3000),
      },
    );

    if (csRes.ok) {
      const csJson: GetAllCasestudyRes = await csRes.json();
      const rawCases = csJson.data as unknown as
        | CaseStudyItem[]
        | { items?: CaseStudyItem[] };
      const items = Array.isArray(rawCases) ? rawCases : rawCases?.items || [];

      items
        .filter((cs: CaseStudyItem) => !cs.is_deleted)
        .forEach((cs: CaseStudyItem) => {
          add(
            `/insights/case-studies/${cs.id}`,
            0.7,
            cs.updated_at ? new Date(cs.updated_at) : new Date(),
          );
        });
    }
  } catch (error) {
    console.error("Case study sitemap fetch failed:", error);
  }

  return urls;
}
