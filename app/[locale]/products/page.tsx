import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import CtaStrip from "@/components/sections/CtaStrip";
import { CategoryRows } from "@/components/sections/CatalogueViews";
import Photo from "@/components/ui/Photo";
import TLink from "@/components/ui/TLink";
import { groups, groupShort } from "@/content/catalogue";
import { copy } from "@/content/copy";
import { pageMeta } from "@/lib/seo";
import { pick } from "@/lib/l";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, "/products", pick(copy.meta.pages.products, locale), `${pick(copy.products.sub, locale)} ${pick(copy.meta.quoteTail, locale)}`);
}

/** Whole catalogue on one page: a sticky group index, then each group with its categories. */
export default async function Products({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const p = copy.products;

  return (
    <>
      <PageHero locale={locale} label={pick(p.label, locale)} lines={pick(p.title, locale)} accentLine={1} sub={pick(p.sub, locale)} image="warehouse" />

      <nav aria-label={pick(p.index, locale)} className="theme-light section sticky top-16 z-40 border-b rule transition-[top] duration-500 ease-[var(--ease-expo)] md:top-[4.5rem] [html[data-header=hidden]_&]:top-0">
        <ul className="container-x flex gap-1 overflow-x-auto py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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

      <div className="theme-light section">
        {groups.map((g) => (
          <section key={g.slug} id={g.slug} className="scroll-mt-32 border-b rule py-14 md:scroll-mt-36 md:py-20">
            <div className="container-x grid-12 gap-y-8">
              <div className="col-span-12 lg:col-span-4">
                <div className="lg:sticky lg:top-40">
                  <p className="t-label mb-3 accent">{g.letter} / {pick(g.tag, locale)}</p>
                  <h2 className="t-title">
                    <TLink href={`/products/${g.slug}`} className="link-line">{pick(g.name, locale)}</TLink>
                  </h2>
                  <p className="mt-4 max-w-sm muted">{pick(g.blurb, locale)}</p>
                  <div className="mt-6 hidden aspect-[4/3] max-w-sm lg:block">
                    <Photo name={g.image} sizes="(min-width:1024px) 30vw, 0px" zoom={false} />
                  </div>
                </div>
              </div>
              <div className="col-span-12 lg:col-span-8">
                <CategoryRows group={g} locale={locale} />
              </div>
            </div>
          </section>
        ))}
      </div>
      <CtaStrip locale={locale} />
    </>
  );
}
