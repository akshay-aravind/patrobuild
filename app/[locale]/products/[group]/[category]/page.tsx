import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import CtaStrip from "@/components/sections/CtaStrip";
import Specimen from "@/components/ui/Specimen";
import TLink from "@/components/ui/TLink";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import { groups, getGroup, getCategory } from "@/content/catalogue";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";
import { pageMeta } from "@/lib/seo";
import { pick } from "@/lib/l";

type P = { locale: string; group: string; category: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => groups.flatMap((g) => g.categories.map((c) => ({ locale, group: g.slug, category: c.slug }))));
}

export async function generateMetadata({ params }: { params: Promise<P> }): Promise<Metadata> {
  const { locale, group, category } = await params;
  const g = getGroup(group);
  const c = g && getCategory(g, category);
  return g && c ? pageMeta(locale, `/products/${g.slug}/${c.slug}`, pick(c.name, locale), pick(c.desc, locale)) : {};
}

export default async function CategoryPage({ params }: { params: Promise<P> }) {
  const { locale, group, category } = await params;
  setRequestLocale(locale);
  const g = getGroup(group);
  const c = g && getCategory(g, category);
  if (!g || !c) notFound();
  const p = copy.products;
  const i = g.categories.indexOf(c);
  const siblings = g.categories.filter((x) => x.slug !== c.slug);
  const all = groups.flatMap((x) => x.categories.map((y) => ({ g: x, c: y })));
  const pos = all.findIndex((x) => x.c.slug === c.slug);
  const prev = all[(pos - 1 + all.length) % all.length];
  const next = all[(pos + 1) % all.length];

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: c.name.en, description: c.desc.en, provider: { "@type": "Organization", name: site.name } }} />
      <PageHero
        locale={locale}
        label={`${g.letter}.${String(i + 1).padStart(2, "0")} / ${pick(g.name, locale)}`}
        lines={[pick(c.name, locale)]}
        crumbs={[
          { label: pick(copy.nav.home, locale), href: "/" },
          { label: pick(copy.nav.products, locale), href: "/products" },
          { label: pick(g.name, locale), href: `/products/${g.slug}` },
          { label: pick(c.name, locale) },
        ]}
      />

      <section className="theme-light section pad relative">
        <div className="guides" aria-hidden><div><div /></div></div>
        <div className="container-x relative grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-6">
            <p className="t-lead !text-[clamp(1.3rem,2.3vw,2.2rem)] !leading-[1.3]">{pick(c.desc, locale)}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={`/contact?category=${c.slug}#enquiry`}>{pick(copy.nav.quote, locale)}</Button>
              <Button href={`/products/${g.slug}`} variant="outline">{pick(p.inGroup, locale)}</Button>
            </div>
            <h2 className="t-label mb-4 mt-16 accent">{pick(p.specify, locale)}</h2>
            <ul className="border-t rule">
              {pick(p.specifyItems, locale).map((s, k) => (
                <li key={s} className="flex gap-5 border-b rule py-3"><span className="t-label accent">0{k + 1}</span>{s}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <div className="theme-dark section aspect-[4/3] w-full overflow-hidden text-concrete">
              <Specimen pattern={c.pattern} />
            </div>
            <p className="t-label mt-3 muted">{pick(p.specimenNote, locale)}</p>
          </div>
        </div>
      </section>

      {siblings.length > 0 && (
        <section className="theme-dark section pad !py-16 md:!py-24">
          <div className="container-x">
            <h2 className="t-label mb-8 accent">{pick(p.inGroup, locale)}</h2>
            <ul className="border-t rule">
              {siblings.map((s) => (
                <li key={s.slug} className="border-b rule">
                  <TLink href={`/products/${g.slug}/${s.slug}`} className="group/s flex items-baseline gap-4 py-4 transition-colors hover:text-ember">
                    <span className="t-sub flex-1">{pick(s.name, locale)}</span>
                    <span aria-hidden className="rtl:-scale-x-100">→</span>
                  </TLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="theme-light section border-t rule">
        <div className="container-x grid divide-y rule md:grid-cols-2 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse">
          {[{ d: prev, label: p.prev }, { d: next, label: p.next }].map(({ d, label }, k) => (
            <TLink key={k} href={`/products/${d.g.slug}/${d.c.slug}`} className="group/n block py-8 md:px-8">
              <span className="t-label accent">{pick(label, locale)}</span>
              <span className="t-sub mt-3 block transition-transform duration-500 group-hover/n:translate-x-2 rtl:group-hover/n:-translate-x-2">{pick(d.c.name, locale)}</span>
            </TLink>
          ))}
        </div>
      </section>
      <CtaStrip locale={locale} category={c.slug} />
    </>
  );
}
