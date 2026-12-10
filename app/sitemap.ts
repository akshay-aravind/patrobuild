import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { groups } from "@/content/catalogue";
import { routing } from "@/i18n/routing";

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

const pages: Entry[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/products", priority: 0.9, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  ...groups.flatMap((g) => [
    { path: `/products/${g.slug}`, priority: 0.8, changeFrequency: "monthly" as const },
    ...g.categories.map((c) => ({ path: `/products/${g.slug}/${c.slug}`, priority: 0.7, changeFrequency: "monthly" as const })),
  ]),
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

/** Every page in both languages, each listing its English, Arabic and x-default alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.flatMap(({ path, priority, changeFrequency }) => {
    const languages = {
      ...Object.fromEntries(routing.locales.map((l) => [l, `${site.url}/${l}${path}`])),
      "x-default": `${site.url}/${routing.defaultLocale}${path}`,
    };
    return routing.locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  });
}
