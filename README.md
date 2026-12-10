# PatroBuild — Construction & Industrial Materials

Bilingual (EN / AR) marketing and enquiry site. Next.js 16 (App Router) · TypeScript · Tailwind v4 · next-intl · React Hook Form + Zod.

## Run

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /en
npm run build && npm start
npm run lint
```

## Where things live

| What | File |
| --- | --- |
| Company name, phone, WhatsApp, email, address | `content/site.ts` |
| 8 product groups and all 30 categories (EN + AR) | `content/catalogue.ts` |
| Industries | `content/industries.ts` |
| All page copy (hero, sections, forms, legal) | `content/copy.ts` |
| Photography | `content/images.ts` |
| Design tokens, type scale, guides | `app/globals.css` |

Contact details: info@patrobuild.com, +971 585 956 727, Infinity Cart FZE LLC, Sharjah. Nothing about the business has been invented: no statistics, certifications, clients, testimonials or projects.

## Catalogue

Add or edit a category in `content/catalogue.ts`; its page (`/products/<group>/<category>`), the enquiry dropdown, the home product browser and the products index update automatically. Each category has a `pattern` (a technical material drawing shown until real photography exists).

## Photography

`content/images.ts` holds the photographs. To use your own, put files in `public/images/` and set `src: "/images/your-file.jpg"` (keep the key). Categories currently show material reference drawings (`components/ui/Specimen.tsx`) rather than photos, deliberately, so no unrelated stock image is ever shown. To add a real photo for a category, render `<Photo name="…" />` in `components/sections/CatalogueViews.tsx` in place of `<Specimen />`.

## Enquiry form

The form validates in the browser (React Hook Form + Zod) and posts straight to [Web3Forms](https://web3forms.com), which emails the enquiry to the inbox the access key was created for. The key is `web3formsKey` in `content/site.ts`; it is public by design (it can only deliver to that inbox), so no environment variables or server route are needed. To send enquiries to a different inbox, create a new key on web3forms.com and replace it there.

If a submission fails the form shows ready-filled **WhatsApp** and **email** buttons, so no enquiry is silently lost. A hidden honeypot field drops basic bots before anything is sent.

## Production domain & SEO

The primary address is **https://www.patrobuild.com** (`site.url` in `content/site.ts`; `NEXT_PUBLIC_SITE_URL` overrides it). Everything below is built from it:

- `/robots.txt` allows all crawling and points to the sitemap. On Vercel **preview** deployments it blocks all crawling, so test builds never reach Google.
- `/sitemap.xml` lists every page in English and Arabic (90 URLs) with `hreflang` alternates and `x-default` → English.
- Every page has a title, a description, a canonical URL, `hreflang` links (en, ar, x-default), Open Graph and Twitter tags, and a share image (`app/[locale]/opengraph-image.tsx`).
- JSON-LD: Organization (with logo, contact point, parent Patrons Group International) and WebSite on every page; BreadcrumbList on inner pages; Service on each category page.
- Icons: `favicon.ico`, `icon.svg`, `apple-icon.png`, plus `public/icons/` (192, 512, maskable) used by `/manifest.webmanifest` and as the Google logo.
- Search Console's "HTML tag" method: set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to the code Google gives you. DNS verification needs no code.

## Deploy (Vercel)

Import the repo and deploy; no environment variables are required. In **Settings → Domains** add `www.patrobuild.com` as the primary domain and `patrobuild.com` set to **redirect (308) to www.patrobuild.com**. The site uses `proxy.ts` for locale routing, so it needs the Node/Vercel runtime rather than a static export.

## Notes

- Motion is deliberately minimal: native scrolling, instant page navigation, no scroll-triggered reveals. Hover states only.
- The quote form appears on Contact (first thing under the heading), at the end of Home, and on every product group and category page with that category pre-selected.
- Arabic copy is a first draft and should be reviewed by a native speaker.
- Privacy and Terms pages are short standard drafts; have them reviewed before launch.
