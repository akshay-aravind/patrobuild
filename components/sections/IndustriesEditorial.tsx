import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import Photo from "@/components/ui/Photo";
import TLink from "@/components/ui/TLink";
import { industries } from "@/content/industries";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

const lights = ["right", "left", "low"] as const;

/** The six sectors as a compact grid; each card opens its section on the Industries page. */
export default function IndustriesEditorial() {
  const locale = useLocale();
  const c = copy.industries;
  return (
    <section className="theme-dark section pad bg-ink">
      <div className="container-x">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <div>
            <p className="t-label mb-6 text-ember">{pick(c.label, locale)}</p>
            <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-display" />
          </div>
          <p className="t-lead max-w-sm text-paper/80">{pick(c.sub, locale)}</p>
        </div>

        <ul className="grid gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <li key={ind.slug} className="bg-ink">
              <TLink href={`/industries#${ind.slug}`} className="group/photo flex h-full flex-col">
                <div className="aspect-[16/10]">
                  <Photo name={ind.image} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" light={lights[i % 3]} />
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="t-sub transition-colors group-hover/photo:text-ember">{pick(ind.name, locale)}</h3>
                  <p className="mt-2 text-[0.95rem] text-paper/70">{pick(ind.blurb, locale)}</p>
                </div>
              </TLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
