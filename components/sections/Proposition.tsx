import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import Photo from "@/components/ui/Photo";
import { copy } from "@/content/copy";
import { groups, categoryCount } from "@/content/catalogue";
import { pick } from "@/lib/l";

/** What PatroBuild does: statement, counting figures, and two photographs moving at different depths. */
export default function Proposition() {
  const locale = useLocale();
  const c = copy.proposition;
  return (
    <section className="theme-light section pad relative overflow-hidden">
      <div className="container-x grid-12 items-center gap-y-16">
        <div className="col-span-12 lg:col-span-6">
          <p data-reveal="up" className="t-label mb-6 accent">{pick(c.label, locale)}</p>
          <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-display" />
          <div data-stagger className="mt-8 max-w-xl space-y-5">
            <p className="t-lead">{pick(c.p1, locale)}</p>
            <p className="muted">{pick(c.p2, locale)}</p>
          </div>
          <dl data-stagger className="mt-12 grid max-w-md grid-cols-2 gap-6 border-t rule pt-6">
            <div>
              <dd data-count={groups.length} className="t-outline font-display text-[clamp(3.6rem,7.5vw,7rem)] font-semibold leading-none tracking-[-0.06em]" dir="ltr">{String(groups.length).padStart(2, "0")}</dd>
              <dt className="t-label mt-3 muted">{pick(c.groups, locale)}</dt>
            </div>
            <div>
              <dd data-count={categoryCount} className="font-display text-[clamp(3.6rem,7.5vw,7rem)] font-semibold leading-none tracking-[-0.06em] text-ember-deep" dir="ltr">{categoryCount}</dd>
              <dt className="t-label mt-3 muted">{pick(c.categories, locale)}</dt>
            </div>
          </dl>
        </div>

        <div className="relative col-span-12 pb-14 lg:col-span-5 lg:col-start-8 lg:pb-20">
          <div className="ms-auto aspect-[4/5] w-[86%]">
            <Photo name="siteOverhead" sizes="(min-width:1024px) 36vw, 86vw" position="40% center" zoom={false} parallax={7} />
          </div>
          <figure className="absolute bottom-0 start-0 w-[46%]">
            <div className="aspect-square border-[10px] border-paper bg-paper">
              <Photo name="timberWork" sizes="(min-width:1024px) 18vw, 40vw" zoom={false} parallax={-9} delay={250} />
            </div>
            <figcaption className="t-label mt-2 hidden max-w-[22ch] muted sm:block">{pick(c.caption2, locale)}</figcaption>
          </figure>
          <span aria-hidden className="absolute -top-6 end-0 h-12 w-px bg-ember" />
        </div>
      </div>
    </section>
  );
}
