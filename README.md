# PatroBuild — Construction & Industrial Materials

Bilingual (EN / AR) marketing and enquiry site. Next.js 16 (App Router) · TypeScript · Tailwind v4 · GSAP + ScrollTrigger · Lenis · next-intl · React Hook Form + Zod.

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

Contact details are the verified details already used on the PatroPack site (info@patropack.com, +971 585 956 727, Infinity Cart FZE LLC, Sharjah). Nothing about the business has been invented: no statistics, certifications, clients, testimonials or projects.

## Catalogue

Add or edit a category in `content/catalogue.ts`; its page (`/products/<group>/<category>`), the enquiry dropdown, the home "Product universe" and the products index update automatically. Each category has a `pattern` (a technical material drawing shown until real photography exists).

## Photography

`content/images.ts` holds the photographs. To use your own, put files in `public/images/` and set `src: "/images/your-file.jpg"` (keep the key). Categories currently show material reference drawings (`components/ui/Specimen.tsx`) rather than photos, deliberately, so no unrelated stock image is ever shown. To add a real photo for a category, render `<Photo name="…" />` in `components/sections/CatalogueViews.tsx` in place of `<Specimen />`.

## Enquiry form (needs configuration)

The form posts to `/api/enquiry`, which validates and emails the enquiry via Resend's REST API. Set these environment variables (locally in `.env.local`, on Vercel in Project Settings):

```
RESEND_API_KEY=...
ENQUIRY_TO_EMAIL=where-enquiries-go@your-domain.com
ENQUIRY_FROM_EMAIL="PatroBuild <enquiries@your-domain.com>"   # optional, must be a verified Resend sender
```

Until they are set the endpoint answers 503 and the form shows a clear message with ready-filled **WhatsApp** and **email** buttons, so no enquiry is silently lost. A honeypot field filters basic bots; consider adding rate limiting.

## Production domain

Set `NEXT_PUBLIC_SITE_URL=https://your-domain` before building. Canonical URLs, hreflang alternates, `sitemap.xml` and `robots.txt` are emitted only when it is set (the domain was not known, so none was invented).

## Deploy (Vercel)

Import the repo, add the environment variables above, deploy. The site uses `proxy.ts` for locale routing and an API route, so it needs the Node/Vercel runtime rather than a static export.

## Notes

- Motion respects `prefers-reduced-motion` (no smooth scroll, reveals or hero sequence; all content stays visible).
- Arabic copy is a first draft and should be reviewed by a native speaker.
- Privacy and Terms pages are short standard drafts; have them reviewed before launch.
