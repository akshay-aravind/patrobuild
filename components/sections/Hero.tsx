import Image from "next/image";
import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import Button from "@/components/ui/Button";
import TLink from "@/components/ui/TLink";
import { groups, groupShort } from "@/content/catalogue";
import { images } from "@/content/images";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

export default function Hero() {
  const locale = useLocale();
  const h = copy.hero;
  const img = images.towerCranes;

  return (
    <section className="theme-dark section relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-ink text-paper md:min-h-[calc(100svh-4.5rem)]">
      <div aria-hidden className="absolute inset-0">
        <div className="cine absolute inset-0">
          <div className="cine-img absolute inset-0">
            <Image src={img.src} alt="" fill priority sizes="100vw" className="object-cover [object-position:62%_30%] md:[object-position:center_32%]" />
          </div>
          <div className="cine-grain" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      </div>

      <div className="container-x relative flex flex-1 flex-col justify-end pb-8 pt-16 md:pb-10">
        <p className="t-label mb-6 flex items-center gap-3 md:mb-8">
          <span aria-hidden className="h-2 w-2 bg-ember" />
          {pick(h.eyebrow, locale)}
        </p>
        <Headline as="h1" lines={pick(h.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-mega !text-[clamp(2.7rem,9vw,11rem)]" />

        <div className="mt-8 grid-12 items-end gap-y-8 md:mt-10">
          <p className="t-lead col-span-12 max-w-md text-paper/85 md:col-span-5">{pick(h.sub, locale)}</p>
          <div className="col-span-12 flex flex-col gap-3 sm:flex-row md:col-span-7 md:justify-end">
            <Button href="/contact" className="w-full sm:w-auto sm:min-w-[14rem]">{pick(copy.nav.quote, locale)}</Button>
            <Button href="/products" variant="outline" className="w-full sm:w-auto sm:min-w-[14rem]">{pick(h.primary, locale)}</Button>
          </div>
        </div>

        {/* Shortcut into each product group */}
        <nav aria-label={pick(h.index, locale)} className="mt-10 md:mt-14">
          <p className="t-label mb-3 text-concrete">{pick(h.index, locale)}</p>
          <ul className="grid grid-cols-2 border-t border-paper/30 sm:grid-cols-4 lg:grid-cols-8">
            {groups.map((g) => (
              <li key={g.slug} className="border-b border-paper/15 lg:border-b-0 lg:border-s lg:first:border-s-0">
                <TLink href={`/products/${g.slug}`} className="group/s flex items-baseline gap-2 px-1 py-3 transition-colors hover:bg-ember hover:text-ink lg:px-4 lg:py-4">
                  <span className="t-label text-ember group-hover/s:text-ink">{g.letter}</span>
                  <span className="t-label truncate">{pick(groupShort[g.slug], locale)}</span>
                </TLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
