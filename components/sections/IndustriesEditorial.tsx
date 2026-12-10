import type { CSSProperties } from "react";
import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import Photo from "@/components/ui/Photo";
import TLink from "@/components/ui/TLink";
import { industries } from "@/content/industries";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

const lights = ["right", "left", "low"] as const;

/**
 * The six sectors as a grid. Cards cascade in, photographs wipe up one after another, and on
 * hover the photo pushes in while an orange rule runs along the card and the arrow slides in.
 */
export default function IndustriesEditorial() {
  const locale = useLocale();
  const c = copy.industries;
  return (
    <section className="theme-dark section pad bg-ink">
      <div className="container-x">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <div>
            <p data-reveal="up" className="t-label mb-6 text-ember">{pick(c.label, locale)}</p>
            <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-display" />
          </div>
          <p data-reveal="up" style={{ "--d": "200ms" } as CSSProperties} className="t-lead max-w-sm text-paper/80">{pick(c.sub, locale)}</p>
        </div>

        <ul data-stagger className="grid gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <li key={ind.slug} className="bg-ink">
              <TLink href={`/industries#${ind.slug}`} className="group/photo relative flex h-full flex-col">
                <div className="relative aspect-[16/10]">
                  <Photo name={ind.image} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" light={lights[i % 3]} delay={(i % 3) * 120} />
                  <span className="t-label absolute start-4 top-4 text-paper/80" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <span aria-hidden className="h-[2px] w-full origin-left scale-x-0 bg-ember transition-transform duration-700 ease-[var(--ease-expo)] group-hover/photo:scale-x-100 rtl:origin-right" />
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="t-sub flex items-baseline justify-between gap-4 transition-colors group-hover/photo:text-ember">
                    {pick(ind.name, locale)}
                    <span aria-hidden className="-translate-x-2 opacity-0 transition-all duration-500 ease-[var(--ease-expo)] group-hover/photo:translate-x-0 group-hover/photo:opacity-100 rtl:translate-x-2 rtl:-scale-x-100">→</span>
                  </h3>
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
