import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import EnquirySection from "@/components/sections/EnquirySection";
import Specimen from "@/components/ui/Specimen";
import TLink from "@/components/ui/TLink";
import { ExternalButton } from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import { groups, getGroup, getCategory } from "@/content/catalogue";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";
import { abs, orgId, pageMeta } from "@/lib/seo";
import { pick } from "@/lib/l";

type P = { locale: string; group: string; category: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => groups.flatMap((g) => g.categories.map((c) => ({ locale, group: g.slug, category: c.slug }))));
}

export async function generateMetadata({ params }: { params: Promise<P> }): Promise<Metadata> {
  const { locale, group, category } = await params;
  const g = getGroup(group);
  const c = g && getCategory(g, category);
  if (!g || !c) return {};
  const name = pick(c.name, locale);
  const title = locale === "ar" ? `مورد ${name} في الإمارات` : `${name} supplier in UAE`;
  return pageMeta(locale, `/products/${g.slug}/${c.slug}`, title, `${pick(c.desc, locale)} ${pick(copy.meta.quoteTail, locale)}`);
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

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${abs(locale, `/products/${g.slug}/${c.slug}`)}#service`,
          name: pick(c.name, locale),
          serviceType: locale === "ar" ? "توريد مواد البناء والمستلزمات الصناعية" : "Construction and industrial materials supply",
          category: pick(g.name, locale),
          description: pick(c.desc, locale),
          url: abs(locale, `/products/${g.slug}/${c.slug}`),
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          provider: { "@type": "Organization", "@id": orgId, name: site.name, url: site.url },
        }}
      />
      <PageHero
        locale={locale}
        label={`${g.letter}.${String(i + 1).padStart(2, "0")} / ${pick(g.name, locale)}`}
        lines={[pick(c.name, locale)]}
        sub={pick(c.desc, locale)}
        crumbs={[
          { label: pick(copy.nav.home, locale), href: "/" },
          { label: pick(copy.nav.products, locale), href: "/products" },
          { label: pick(g.name, locale), href: `/products/${g.slug}` },
          { label: pick(c.name, locale) },
        ]}
      >
        <ExternalButton href="#enquiry">{pick(copy.nav.quote, locale)}</ExternalButton>
      </PageHero>

      <section className="theme-light section py-14 md:py-20">
        <div className="container-x grid-12 items-start gap-y-10">
          <div className="col-span-12 lg:col-span-6">
            <h2 className="t-label mb-4 accent">{pick(p.specify, locale)}</h2>
            <ul className="border-t rule">
              {pick(p.specifyItems, locale).map((item, k) => (
                <li key={item} className="flex gap-5 border-b rule py-3"><span className="t-label accent">0{k + 1}</span>{item}</li>
              ))}
            </ul>
          </div>
          <figure className="col-span-12 sm:col-span-8 lg:col-span-4 lg:col-start-9">
            <div className="theme-dark section aspect-[4/3] w-full overflow-hidden text-concrete">
              <Specimen pattern={c.pattern} />
            </div>
            <figcaption className="t-label mt-3 muted">{pick(p.specimenNote, locale)}</figcaption>
          </figure>
        </div>
      </section>

      <EnquirySection category={c.slug} />

      {siblings.length > 0 && (
        <section className="theme-graphite section py-14 md:py-20">
          <div className="container-x">
            <h2 className="t-label mb-6 accent">{pick(p.inGroup, locale)}</h2>
            <ul className="grid gap-x-10 border-t rule sm:grid-cols-2">
              {siblings.map((sib) => (
                <li key={sib.slug} className="border-b rule">
                  <TLink href={`/products/${g.slug}/${sib.slug}`} className="flex items-baseline gap-4 py-4 transition-colors hover:text-ember">
                    <span className="t-sub flex-1">{pick(sib.name, locale)}</span>
                    <span aria-hidden className="rtl:-scale-x-100">→</span>
                  </TLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
