import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { sitemap: `${siteUrl}/sitemap.xml`, rules: { userAgent: "*", allow: "/" } };
}
