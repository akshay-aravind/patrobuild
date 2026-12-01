import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import Photo from "@/components/ui/Photo";
import TLink from "@/components/ui/TLink";
import { industries } from "@/content/industries";
import { getGroup } from "@/content/catalogue";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

const lights = ["right", "left", "low"] as const;

/** Six full-screen panels that stack over one another as you scroll (pure CSS sticky). */
export default function IndustriesEditorial() {
  const locale = useLocale();
  const c = copy.industries;
  return (
    <section className="theme-dark section bg-ink">
      <div className="container-x relative pb-16 pt-24 md:pb-24 md:pt-36">
        <div className="guides" aria-hidden><div><div /></div></div>
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="t-micro mb-6 text-ember">{pick(c.label, locale)}</p>
            <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-mega !text-[clamp(2.6rem,9vw,11rem)]" />
          </div>
          <p className="t-lead max-w-xs text-paper/80">{pick(c.sub, locale)}</p>
        </div>
      </div>

      <div>
        {industries.map((ind, i) => (
          <article key={ind.slug} className="group/photo sticky top-0 h-[100svh] overflow-hidden border-t border-paper/20 bg-ink">
            <div aria-hidden className="absolute inset-0">
              <Photo name={ind.image} sizes="100vw" reveal={false} zoom={false} light={lights[i % 3]} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/30" />
            </div>
            <div className="container-x relative flex h-full flex-col justify-between pb-10 pt-24 md:pb-14 md:pt-28">
              <div className="t-micro flex items-center justify-between text-paper/80">
                <span>{String(i + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}</span>
                <span>{pick(c.label, locale)}</span>
              </div>
              <div className="grid-12 items-end gap-y-8">
                <div className="col-span-12 lg:col-span-8">
                  <h3 className="t-mega !text-[clamp(2.3rem,7.6vw,9rem)]">{pick(ind.name, locale)}</h3>
                </div>
                <div className="col-span-12 lg:col-span-4">
                  <p className="mb-5 text-paper/85">{pick(ind.blurb, locale)}</p>
                  <ul className="mb-5 flex flex-wrap gap-2">
                    {ind.groups.map((s) => {
                      const g = getGroup(s)!;
                      return <li key={s} className="t-micro border border-paper/40 px-2.5 py-1.5">{g.letter} · {pick(g.name, locale).split(" & ")[0].split(",")[0]}</li>;
                    })}
                  </ul>
                  <TLink href={`/industries#${ind.slug}`} className="t-micro link-line py-1 text-ember">{pick(c.supplies, locale)} →</TLink>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
