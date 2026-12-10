import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  // hreflang is emitted once, in each page's <head> and in sitemap.xml (lib/seo.ts), not as an extra HTTP Link header.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
