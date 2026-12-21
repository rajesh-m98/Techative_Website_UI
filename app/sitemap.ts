import type { MetadataRoute } from "next";
import { BlogDataNoPagenate, BlogItem } from "@/services/models/blog.models";
import {
  GetAllCasestudyRes,
  CaseStudyItem,
} from "@/services/models/casestudy.models";

const SITE_URL = "https://www.techative.in";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const urls: MetadataRoute.Sitemap = [];

  urls.push(
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/industries/retail-erp`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services/sap-b1`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services/wms-integration`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services/power-bi`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/products/nexativ-pos`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/products/nexativ-ai`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/products/nexativ-app`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/industries/manufacturing-erp`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/industries/apparel-erp`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/insights/blog`,
      lastModified: new Date(),
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/insights/case-studies`,
      lastModified: new Date(),
      priority: 0.9,
    },
    /* Commented out Careers route per request
    {
      url: `${SITE_URL}/careers`,
      lastModified: new Date(),
      priority: 0.9,
    },
    */
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      priority: 0.9,
    }
  );

  /* ================= BLOG PAGES ================= */
  try {
    const blogRes = await fetch(
      "https://d1ku09oguen9ca.cloudfront.net/api/v1/blog/get_all_blog/?is_paginate=false&page=1&size=50",
      { cache: "no-store" }
    );

    if (blogRes.ok) {
      const blogJson: BlogDataNoPagenate = await blogRes.json();

      blogJson.data
        ?.filter((blog: BlogItem) => !blog.is_deleted)
        .forEach((blog: BlogItem) => {
          urls.push({
            url: `${SITE_URL}/insights/blog/${blog.id}`,
            lastModified: new Date(blog.updated_at),
            priority: 0.7,
          });
        });
    }
  } catch (error) {
    console.error("Blog sitemap fetch failed:", error);
  }

  /* ================= CASE STUDY PAGES ================= */
  try {
    const csRes = await fetch(
      "https://d1ku09oguen9ca.cloudfront.net/api/v1/casestudy/get_all_casestudy/?is_paginate=false&page=1&size=50",
      { cache: "no-store" }
    );

    if (csRes.ok) {
      const csJson: GetAllCasestudyRes = await csRes.json();

      csJson.data?.items
        ?.filter((cs: CaseStudyItem) => !cs.is_deleted)
        .forEach((cs: CaseStudyItem) => {
          urls.push({
            url: `${SITE_URL}/insights/case-studies/${cs.id}`,
            lastModified: new Date(cs.updated_at),
            priority: 0.7,
          });
        });
    }
  } catch (error) {
    console.error("Case study sitemap fetch failed:", error);
  }

  return urls;
}
