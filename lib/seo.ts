import type { Metadata } from "next";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";

const ogLocale = (locale: string) => (locale === "ar" ? "ar_AE" : "en_AE");

/** Absolute URL of a localised page, e.g. abs("en", "/products") → https://www.patrobuild.com/en/products */
export const abs = (locale: string, path = "") => `${site.url}/${locale}${path}`;

/** Stable schema.org ids so every page's JSON-LD points at the same organisation and website. */
export const orgId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

/** Canonical + hreflang for one page. English is the x-default (the fallback for other languages). */
export function alternates(locale: string, path: string): Metadata["alternates"] {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
      "x-default": `/${routing.defaultLocale}${path}`,
    },
  };
}

/**
 * Page metadata: title, description, canonical, hreflang, Open Graph and Twitter.
 * The Open Graph image comes from app/[locale]/opengraph-image.tsx.
 * Pass absolute: true when the title should not get the "| PatroBuild" suffix (the home page).
 */
export function pageMeta(locale: string, path: string, title: string, description: string, { absolute = false } = {}): Metadata {
  const full = absolute ? title : `${title} | ${site.name}`;
  // A page's openGraph replaces the layout's, which drops the inherited share card, so name it explicitly.
  const images = [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: `${site.name} | Construction & Industrial Materials` }];
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      title: full,
      description,
      url: `/${locale}${path}`,
      siteName: site.name,
      locale: ogLocale(locale),
      alternateLocale: routing.locales.filter((l) => l !== locale).map(ogLocale),
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}
