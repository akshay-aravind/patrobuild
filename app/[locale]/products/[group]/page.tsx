import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import CtaStrip from "@/components/sections/CtaStrip";
import { CategoryRows, CategoryMosaic } from "@/components/sections/CatalogueViews";
import TLink from "@/components/ui/TLink";
import Button from "@/components/ui/Button";
import { groups, getGroup } from "@/content/catalogue";
import { copy } from "@/content/copy";
import { routing } from "@/i18n/routing";
import { pageMeta } from "@/lib/seo";
import { pick } from "@/lib/l";

type P = { locale: string; group: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => groups.map((g) => ({ locale, group: g.slug })));
}

export async function generateMetadata({ params }: { params: Promise<P> }): Promise<Metadata> {
  const { locale, group } = await params;
  const g = getGroup(group);
  return g ? pageMeta(locale, `/products/${g.slug}`, pick(g.name, locale), pick(g.blurb, locale)) : {};
}

export default async function GroupPage({ params }: { params: Promise<P> }) {
  const { locale, group } = await params;
  setRequestLocale(locale);
  const g = getGroup(group);
  if (!g) notFound();
  const p = copy.products;
  const idx = groups.indexOf(g);
  const mosaic = idx % 2 === 1;

  return (
    <>
      <PageHero
        locale={locale}
        label={`${g.letter} / ${pick(g.tag, locale)}`}
        lines={[pick(g.name, locale)]}
        sub={pick(g.blurb, locale)}
        image={g.image}
        crumbs={[{ label: pick(copy.nav.home, locale), href: "/" }, { label: pick(copy.nav.products, locale), href: "/products" }, { label: pick(g.name, locale) }]}
      >
        <Button href={`/contact#enquiry`}>{pick(copy.nav.quote, locale)}</Button>
      </PageHero>

      <section className={`${mosaic ? "theme-dark" : "theme-light"} section pad relative`}>
        <div className="guides" aria-hidden><div><div /></div></div>
        <div className="container-x relative">
          <h2 className="t-label mb-10 accent">{pick(p.categories, locale)} ({g.categories.length})</h2>
          {mosaic ? <CategoryMosaic group={g} locale={locale} /> : <CategoryRows group={g} locale={locale} />}
        </div>
      </section>

      <section className="theme-graphite section pad !py-16 md:!py-24">
        <div className="container-x">
          <h2 className="t-label mb-8 accent">{pick(p.other, locale)}</h2>
          <ul className="grid gap-x-10 border-t rule sm:grid-cols-2">
            {groups.filter((o) => o.slug !== g.slug).map((o) => (
              <li key={o.slug} className="border-b rule">
                <TLink href={`/products/${o.slug}`} className="group/o flex items-baseline gap-4 py-4 transition-colors hover:text-ember">
                  <span className="t-label w-5 accent">{o.letter}</span>
                  <span className="t-sub flex-1">{pick(o.name, locale)}</span>
                  <span aria-hidden className="rtl:-scale-x-100">→</span>
                </TLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaStrip locale={locale} />
    </>
  );
}
