import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import CtaStrip from "@/components/sections/CtaStrip";
import { CategoryRows, CategoryMosaic } from "@/components/sections/CatalogueViews";
import Photo from "@/components/ui/Photo";
import TLink from "@/components/ui/TLink";
import { groups, groupShort } from "@/content/catalogue";
import { copy } from "@/content/copy";
import { pageMeta } from "@/lib/seo";
import { pick } from "@/lib/l";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, "/products", pick(copy.nav.products, locale), pick(copy.products.sub, locale));
}

export default async function Products({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const p = copy.products;

  return (
    <>
      <PageHero locale={locale} label={`${pick(p.label, locale)} / A–H`} lines={pick(p.title, locale)} accentLine={1} sub={pick(p.sub, locale)} image="warehouse" />

      <nav aria-label={pick(p.index, locale)} className="theme-light section sticky top-[4.5rem] z-40 border-b rule md:top-20">
        <ul className="container-x flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {groups.map((g) => (
            <li key={g.slug} className="shrink-0">
              <a href={`#${g.slug}`} className="t-label flex items-center gap-2 px-3 py-3 transition-colors hover:bg-ink hover:text-paper">
                <span className="accent">{g.letter}</span>
                {pick(groupShort[g.slug], locale)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {groups.map((g, i) => {
        const dark = i % 2 === 1;
        const flip = i % 2 === 1;
        return (
          <section key={g.slug} id={g.slug} className={`${dark ? "theme-dark" : "theme-light"} section pad relative scroll-mt-32`}>
            <div className="guides" aria-hidden><div><div /></div></div>
            <div className="container-x relative">
              <div className="mb-14 grid-12 items-end gap-y-8 md:mb-20">
                <div className={`col-span-12 lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                  <span aria-hidden className="mb-4 block font-display text-[clamp(6rem,16vw,15rem)] font-medium leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--accent)]" dir="ltr">{g.letter}</span>
                  <p className="t-label mb-4 accent">{pick(g.tag, locale)}</p>
                  <h2 className="t-display !text-[clamp(2.1rem,4.6vw,4.75rem)]">
                    <TLink href={`/products/${g.slug}`} className="link-line">{pick(g.name, locale)}</TLink>
                  </h2>
                  <p className="t-lead mt-6 max-w-lg muted">{pick(g.blurb, locale)}</p>
                </div>
                <div className={`col-span-12 lg:col-span-5 ${flip ? "lg:order-1" : "lg:col-start-8"}`}>
                  <div className={flip ? "aspect-[16/10]" : "aspect-[4/5] lg:aspect-[5/6]"}>
                    <Photo name={g.image} sizes="(min-width:1024px) 40vw, 100vw" />
                  </div>
                </div>
              </div>
              {i % 2 === 0 ? <CategoryRows group={g} locale={locale} /> : <CategoryMosaic group={g} locale={locale} />}
            </div>
          </section>
        );
      })}
      <CtaStrip locale={locale} />
    </>
  );
}
