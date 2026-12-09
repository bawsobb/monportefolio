import type { MetadataRoute } from "next";
import { getEntries } from "@/lib/content";
import { href, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/work", "/blog"].map((path) => ({ path, date: undefined as string | undefined }));
  const projects = getEntries("projects", "fr").map((e) => ({ path: `/work/${e.slug}`, date: e.date }));
  const posts = getEntries("blog", "fr").map((e) => ({ path: `/blog/${e.slug}`, date: e.date }));
  return [...pages, ...projects, ...posts].flatMap(({ path, date }) =>
    locales.map((lang) => ({
      url: `${site.baseUrl}${href(lang, path)}`,
      lastModified: date,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.baseUrl}${href(l, path)}`])) },
    })),
  );
}
