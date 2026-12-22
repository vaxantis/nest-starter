import type { MetadataRoute } from "next";
import { articles } from "@/content/journal";
import { projects } from "@/content/work";
import { site } from "@/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...site.nav.map((item) => item.href),
    "/contact",
    ...projects.map((project) => `/work/${project.slug}`),
    ...articles.map((article) => `/journal/${article.slug}`),
  ];
  return paths.map((path) => ({ url: site.url + path }));
}
