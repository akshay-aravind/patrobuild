import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import CtaStrip from "@/components/sections/CtaStrip";
import Photo from "@/components/ui/Photo";
import TLink from "@/components/ui/TLink";
import Reveal from "@/components/ui/Reveal";
import { industries } from "@/content/industries";
import { getGroup } from "@/content/catalogue";
import { copy } from "@/content/copy";
import { pageMeta } from "@/lib/seo";
import { pick } from "@/lib/l";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, "/industries", pick(copy.nav.industries, locale), pick(copy.industries.page, locale));
}

export default async function Industries({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = copy.industries;
  return (
    <>
      <PageHero
        locale={locale}
        label={`03 / ${pick(copy.nav.industries, locale)}`}
        lines={pick(c.title, locale)}
        accentLine={1}
        sub={pick(c.page, locale)}
        image="siteOverhead"
        crumbs={[{ label: pick(copy.nav.home, locale), href: "/" }, { label: pick(copy.nav.industries, locale) }]}
      />
      <section className="theme-light section pad relative">
        <div className="guides" aria-hidden><div><div /></div></div>
        <div className="container-x relative space-y-20 md:space-y-32">
          {industries.map((ind, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={ind.slug} id={ind.slug} className="grid-12 scroll-mt-28 items-end gap-y-8">
                <div className={`col-span-12 lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : ""}`}>
                  <div className={i % 3 === 0 ? "aspect-[16/10]" : i % 3 === 1 ? "aspect-[3/2]" : "aspect-[16/9]"}>
                    <Photo name={ind.image} sizes="(min-width:1024px) 58vw, 100vw" />
                  </div>
                </div>
                <Reveal className={`col-span-12 lg:col-span-4 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
                  <span className="t-label accent">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="t-title mt-4">{pick(ind.name, locale)}</h2>
                  <p className="mt-4 muted">{pick(ind.blurb, locale)}</p>
                  <p className="t-label mb-3 mt-8 muted">{pick(c.supplies, locale)}</p>
                  <ul className="border-t rule">
                    {ind.groups.map((s) => {
                      const g = getGroup(s)!;
                      return (
                        <li key={s} className="border-b rule">
                          <TLink href={`/products/${g.slug}`} className="flex items-baseline gap-3 py-2.5 transition-colors hover:text-[var(--accent)]">
                            <span className="t-label w-4 accent">{g.letter}</span>
                            <span className="flex-1">{pick(g.name, locale)}</span>
                            <span aria-hidden className="rtl:-scale-x-100">→</span>
                          </TLink>
                        </li>
                      );
                    })}
                  </ul>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>
      <CtaStrip locale={locale} />
    </>
  );
}
