import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { groups } from "@/content/catalogue";
import { routing } from "@/i18n/routing";

const staticPaths = ["", "/about", "/products", "/industries", "/contact", "/privacy", "/terms"];

/** Emits URLs only when the production domain is known (NEXT_PUBLIC_SITE_URL). */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  const paths = [
    ...staticPaths,
    ...groups.flatMap((g) => [`/products/${g.slug}`, ...g.categories.map((c) => `/products/${g.slug}/${c.slug}`)]),
  ];
  return paths.flatMap((p) =>
    routing.locales.map((locale) => ({
      url: `${site.url}/${locale}${p}`,
      alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, `${site.url}/${l}${p}`])) },
    })),
  );
}
