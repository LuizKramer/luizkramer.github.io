import type { MetadataRoute } from "next";
import { locales } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { alternatePaths, catalogPaths, homePaths, projectPaths, siteUrl } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [homePaths, catalogPaths, ...projects.map(projectPaths)].flatMap((paths) => {
    const languages = Object.fromEntries(Object.entries(alternatePaths(paths)).map(([language, path]) => [language, siteUrl + path]));
    return locales.map((locale) => ({
      url: siteUrl + paths[locale],
      alternates: { languages },
    }));
  });
}
