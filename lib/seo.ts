import type { Metadata } from "next";
import { site } from "@/content/site";

/** Page metadata. Canonical/alternate URLs are only emitted once the production domain is configured. */
export function pageMeta(locale: string, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title: `${title} | ${site.name}`, description, locale: locale === "ar" ? "ar_AE" : "en_AE", siteName: site.name, type: "website" },
    ...(site.url
      ? { alternates: { canonical: `/${locale}${path}`, languages: { en: `/en${path}`, ar: `/ar${path}` } } }
      : {}),
  };
}
