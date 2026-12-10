import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import CtaStrip from "@/components/sections/CtaStrip";
import Photo from "@/components/ui/Photo";
import { copy } from "@/content/copy";
import { pageMeta } from "@/lib/seo";
import { pick } from "@/lib/l";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, "/about", pick(copy.meta.pages.about, locale), pick(copy.about.intro, locale));
}

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const a = copy.about;
  const blocks = [
    { t: a.s1t, p: a.s1, img: "drawings" as const, ratio: "aspect-[4/5]" },
    { t: a.s2t, p: a.s2, img: "siteCrew" as const, ratio: "aspect-[3/2]" },
    { t: a.s3t, p: a.s3, img: "blueprints" as const, ratio: "aspect-[4/5]" },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        label={pick(a.label, locale)}
        lines={pick(a.title, locale)}
        accentLine={2}
        sub={pick(a.intro, locale)}
        image="towersUp"
        crumbs={[{ label: pick(copy.nav.home, locale), href: "/" }, { label: pick(a.label, locale) }]}
      />

      <section className="theme-light section pad">
        <div className="container-x space-y-16 md:space-y-24">
          {blocks.map((b, i) => (
            <div key={i} className="grid-12 items-center gap-y-10">
              <div className={`col-span-12 lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
                <div className={b.ratio}><Photo name={b.img} sizes="(min-width:1024px) 40vw, 100vw" parallax={6} /></div>
              </div>
              <div data-stagger className={`col-span-12 lg:col-span-6 ${i % 2 ? "lg:order-1" : "lg:col-start-7"}`}>
                <h2 className="t-title mb-6">{pick(b.t, locale)}</h2>
                <p className="t-lead muted max-w-xl">{pick(b.p, locale)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="theme-graphite section pad">
        <div className="container-x">
          <p className="t-label mb-10 accent">{pick(a.principles, locale)}</p>
          <ul data-stagger className="grid border-t rule md:grid-cols-3 md:divide-x md:divide-[var(--line)] rtl:md:divide-x-reverse">
            {a.pr.map((x, i) => (
              <li key={i} className="border-b rule py-8 md:border-b-0 md:px-8 md:py-10 md:first:ps-0">
                <span className="t-label accent">0{i + 1}</span>
                <h3 className="t-title mt-6">{pick(x.t, locale)}</h3>
                <p className="mt-4 max-w-xs muted">{pick(x.d, locale)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaStrip locale={locale} />
    </>
  );
}
