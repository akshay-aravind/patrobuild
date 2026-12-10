import type { CSSProperties } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import Button from "@/components/ui/Button";
import TLink from "@/components/ui/TLink";
import { groups, groupShort, categoryCount } from "@/content/catalogue";
import { images } from "@/content/images";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Opening shot. On load: an ink curtain lifts, the photograph settles from a zoom, the column
 * guides draw down, the headline rises line by line and the rest follows. With a mouse, an
 * orange light follows the pointer and the photograph shifts slightly against it. Scrolling
 * away pushes the photograph in and lifts the content off.
 */
export default function Hero() {
  const locale = useLocale();
  const h = copy.hero;
  const img = images.towerCranes;

  return (
    <section data-pointer-glow className="theme-dark section relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-ink text-paper md:min-h-[calc(100svh-4.5rem)]">
      <div aria-hidden className="absolute inset-0">
        <div data-scroll-zoom className="absolute inset-0">
          <div data-pointer-shift className="absolute -inset-6">
            <div className="cine hero-img absolute inset-0">
              <div className="cine-img drift absolute inset-0">
                <Image src={img.src} alt="" fill priority sizes="100vw" className="object-cover [object-position:62%_30%] md:[object-position:center_32%]" />
              </div>
              <div className="cine-grain" />
            </div>
          </div>
        </div>
        <div className="hero-glow" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="hero-curtain absolute inset-0 z-10 bg-ink" />
      </div>
      <div className="guides hero-guides" aria-hidden><div><div /></div></div>

      <div data-scroll-out className="container-x relative flex flex-1 flex-col justify-end pb-8 pt-16 md:pb-10">
        <p data-intro="up" style={d(700)} className="t-label mb-6 flex items-center justify-between gap-6 md:mb-8">
          <span className="flex items-center gap-3"><span aria-hidden className="h-2 w-2 bg-ember" />{pick(h.eyebrow, locale)}</span>
          <span className="hidden text-concrete sm:block" dir="ltr">{String(groups.length).padStart(2, "0")} GROUPS / {categoryCount} CATEGORIES</span>
        </p>
        <Headline as="h1" intro delay={620} lines={pick(h.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-mega !text-[clamp(2.7rem,9vw,11rem)]" />

        <div className="mt-8 grid-12 items-end gap-y-8 md:mt-10">
          <p data-intro="up" style={d(1000)} className="t-lead col-span-12 max-w-md text-paper/85 md:col-span-5">{pick(h.sub, locale)}</p>
          <div className="col-span-12 flex flex-col gap-3 sm:flex-row md:col-span-7 md:justify-end">
            <div data-intro="up" style={d(1100)}>
              <Button href="/contact" magnetic className="w-full sm:w-auto sm:min-w-[14rem]">{pick(copy.nav.quote, locale)}</Button>
            </div>
            <div data-intro="up" style={d(1180)}>
              <Button href="/products" variant="outline" magnetic className="w-full sm:w-auto sm:min-w-[14rem]">{pick(h.primary, locale)}</Button>
            </div>
          </div>
        </div>

        {/* Shortcut into each product group, on a measuring-tape ruler */}
        <nav aria-label={pick(h.index, locale)} className="mt-10 md:mt-14">
          <div data-intro="up" style={d(1250)} className="t-label mb-3 flex items-center justify-between text-concrete">
            <span>{pick(h.index, locale)}</span>
            <span dir="ltr">{String(groups.length).padStart(2, "0")} / {categoryCount}</span>
          </div>
          <div data-intro="up" style={d(1300)} aria-hidden className="h-2 w-full opacity-60 [background:repeating-linear-gradient(to_right,rgba(242,240,235,.6)_0_1px,transparent_1px_10px)]" />
          <ul className="grid grid-cols-2 border-t border-paper/30 sm:grid-cols-4 lg:grid-cols-8">
            {groups.map((g, i) => (
              <li key={g.slug} data-intro="up" style={d(1320 + i * 45)} className="border-b border-paper/15 lg:border-b-0 lg:border-s lg:first:border-s-0">
                <TLink href={`/products/${g.slug}`} className="group/s relative flex items-baseline gap-2 overflow-hidden px-1 py-3 lg:px-4 lg:py-4">
                  <span aria-hidden className="absolute inset-0 translate-y-full bg-ember transition-transform duration-500 ease-[var(--ease-expo)] group-hover/s:translate-y-0" />
                  <span className="t-label relative text-ember transition-colors group-hover/s:text-ink">{g.letter}</span>
                  <span className="t-label relative truncate transition-colors group-hover/s:text-ink">{pick(groupShort[g.slug], locale)}</span>
                </TLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
