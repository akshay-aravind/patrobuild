import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { copy } from "@/content/copy";
import { groups, categoryCount } from "@/content/catalogue";
import { pick } from "@/lib/l";

export default function Proposition() {
  const locale = useLocale();
  const c = copy.proposition;
  return (
    <section className="theme-light section pad relative overflow-hidden">
      <div className="guides" aria-hidden><div><div /></div></div>
      <div className="container-x relative grid-12 gap-y-20">
        <div className="col-span-12 lg:col-span-6 lg:pe-10">
          <p className="t-label mb-8 accent">{pick(c.label, locale)}</p>
          <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-mega !text-[clamp(2.6rem,7.2vw,9rem)]" />
          <Reveal className="mt-10 max-w-xl space-y-5" delay={0.1}>
            <p className="t-lead">{pick(c.p1, locale)}</p>
            <p className="muted">{pick(c.p2, locale)}</p>
          </Reveal>
          <dl className="mt-14 grid max-w-xl grid-cols-2 gap-6 border-t rule pt-6">
            <div>
              <dd className="t-outline font-display text-[clamp(4.5rem,11vw,10rem)] font-semibold leading-none tracking-[-0.06em]" dir="ltr">{String(groups.length).padStart(2, "0")}</dd>
              <dt className="t-label mt-3 muted">{pick(c.groups, locale)}</dt>
            </div>
            <div>
              <dd className="font-display text-[clamp(4.5rem,11vw,10rem)] font-semibold leading-none tracking-[-0.06em] text-ember-deep" dir="ltr">{categoryCount}</dd>
              <dt className="t-label mt-3 muted">{pick(c.categories, locale)}</dt>
            </div>
          </dl>
        </div>

        <div className="relative col-span-12 pb-16 lg:col-span-6 lg:pb-24">
          <figure className="ms-auto w-[84%]">
            <div className="aspect-[4/5]">
              <Photo name="siteOverhead" sizes="(min-width:1024px) 40vw, 84vw" position="40% center" zoom={false} />
            </div>
            <figcaption className="t-label ms-auto mt-3 max-w-[24ch] text-end muted">{pick(c.caption, locale)}</figcaption>
          </figure>
          <figure className="absolute bottom-0 start-0 w-[46%]">
            <div className="aspect-square border-[10px] border-paper bg-paper">
              <Photo name="timberWork" sizes="(min-width:1024px) 20vw, 40vw" zoom={false} />
            </div>
            <figcaption className="t-label mt-2 hidden max-w-[22ch] muted sm:block">{pick(c.caption2, locale)}</figcaption>
          </figure>
          <span aria-hidden className="absolute -top-6 end-0 h-12 w-px bg-ember" />
        </div>
      </div>
    </section>
  );
}
