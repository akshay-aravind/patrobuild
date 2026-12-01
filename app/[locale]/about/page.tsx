import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import CtaStrip from "@/components/sections/CtaStrip";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { copy } from "@/content/copy";
import { pageMeta } from "@/lib/seo";
import { pick } from "@/lib/l";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, "/about", pick(copy.about.label, locale), pick(copy.about.intro, locale));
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
        label={`01 / ${pick(a.label, locale)}`}
        lines={pick(a.title, locale)}
        accentLine={2}
        sub={pick(a.intro, locale)}
        image="towersUp"
        crumbs={[{ label: pick(copy.nav.home, locale), href: "/" }, { label: pick(a.label, locale) }]}
      />

      <section className="theme-light section pad relative overflow-hidden">
        <div className="guides" aria-hidden><div><div /></div></div>
        <div className="container-x relative space-y-24 md:space-y-40">
          {blocks.map((b, i) => (
            <div key={i} className="grid-12 items-center gap-y-10">
              <div className={`col-span-12 lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
                <div className={b.ratio}><Photo name={b.img} sizes="(min-width:1024px) 40vw, 100vw" /></div>
              </div>
              <Reveal className={`col-span-12 lg:col-span-6 ${i % 2 ? "lg:order-1" : "lg:col-start-7"}`}>
                <p className="t-label mb-6 accent">0{i + 2} / {pick(b.t, locale)}</p>
                <h2 className="t-title mb-6">{pick(b.t, locale)}</h2>
                <p className="t-lead muted max-w-xl">{pick(b.p, locale)}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="theme-graphite section pad relative">
        <div className="guides" aria-hidden><div><div /></div></div>
        <div className="container-x relative">
          <p className="t-label mb-10 accent">05 / {pick(a.principles, locale)}</p>
          <ul className="grid border-t rule md:grid-cols-3 md:divide-x md:divide-[var(--line)] rtl:md:divide-x-reverse">
            {a.pr.map((x, i) => (
              <Reveal as="li" key={i} className="border-b rule py-10 md:border-b-0 md:px-8 md:py-14 md:first:ps-0">
                <span className="t-label accent">0{i + 1}</span>
                <h3 className="t-display mt-8 !text-[clamp(2rem,4vw,4rem)]">{pick(x.t, locale)}</h3>
                <p className="mt-4 max-w-xs muted">{pick(x.d, locale)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <CtaStrip locale={locale} />
    </>
  );
}
