"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { gsap } from "gsap";
import Headline from "@/components/ui/Headline";
import Button from "@/components/ui/Button";
import TLink from "@/components/ui/TLink";
import { groups, groupShort, categoryCount } from "@/content/catalogue";
import { images } from "@/content/images";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";
import { prefersReducedMotion } from "@/lib/lenis";

export default function Hero() {
  const locale = useLocale();
  const h = copy.hero;
  const root = useRef<HTMLElement>(null);
  const img = images.towerCranes;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      gsap.set(el.querySelectorAll("[data-hf]"), { opacity: 1 });
      gsap.set(el.querySelector("[data-curtain]"), { yPercent: -100 });
      return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to("[data-curtain]", { yPercent: -100, duration: 1.3, ease: "expo.inOut" }, 0.1)
        .fromTo("[data-img]", { scale: 1.22 }, { scale: 1, duration: 2.6 }, 0)
        .fromTo("[data-hf='eyebrow']", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1 }, 0.9)
        .fromTo("[data-hf='sub']", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.1 }, 1.45)
        .fromTo("[data-hf='cta']", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 1.6)
        .fromTo("[data-hf='strip']", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1, stagger: 0.05 }, 1.8);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="theme-dark section relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0">
        <div data-img className="cine absolute inset-0">
          <div className="cine-img cine-drift absolute inset-0 [animation:drift_26s_ease-in-out_infinite_alternate]">
            <Image src={img.src} alt={img.alt} fill priority sizes="100vw" className="object-cover [object-position:62%_30%] md:[object-position:center_32%]" />
          </div>
          <div aria-hidden className="cine-grain" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
        <div data-curtain aria-hidden className="absolute inset-0 z-10 bg-ink" />
      </div>
      <div className="guides" aria-hidden><div><div /></div></div>

      <div className="container-x relative flex flex-1 flex-col justify-end pb-8 pt-32 md:pb-10">
        <p data-hf="eyebrow" className="t-micro mb-6 flex items-center justify-between gap-6 motion-safe:opacity-0 md:mb-8">
          <span className="flex items-center gap-3"><span aria-hidden className="h-2 w-2 bg-ember" />{pick(h.eyebrow, locale)}</span>
          <span className="hidden text-concrete sm:block" dir="ltr">08 GROUPS / {String(categoryCount).padStart(2, "0")} CATEGORIES</span>
        </p>
        <Headline as="h1" lines={pick(h.title, locale)} accentLine={locale === "ar" ? undefined : 1} immediate delay={0.9} className="t-mega" />

        <div className="mt-8 grid-12 items-end gap-y-8 md:mt-12">
          <p data-hf="sub" className="t-lead col-span-12 max-w-md text-paper/85 motion-safe:opacity-0 md:col-span-5">{pick(h.sub, locale)}</p>
          <div className="col-span-12 flex flex-col gap-3 sm:flex-row md:col-span-7 md:justify-end">
            <div data-hf="cta" className="motion-safe:opacity-0">
              <Button href="/products" className="w-full sm:w-auto sm:min-w-[15rem]">{pick(h.primary, locale)}</Button>
            </div>
            <div data-hf="cta" className="motion-safe:opacity-0">
              <Button href="/contact" variant="outline" className="w-full sm:w-auto sm:min-w-[13rem]">{pick(h.secondary, locale)}</Button>
            </div>
          </div>
        </div>

        {/* Catalogue index: a ruler of the eight product groups */}
        <div className="mt-10 md:mt-14">
          <div data-hf="strip" className="t-label mb-3 flex items-center justify-between text-concrete motion-safe:opacity-0">
            <span>{pick(h.index, locale)}</span>
            <span dir="ltr">08 / {String(categoryCount).padStart(2, "0")}</span>
          </div>
          <div aria-hidden className="h-2 w-full opacity-60 [background:repeating-linear-gradient(to_right,rgba(242,240,235,.6)_0_1px,transparent_1px_10px)]" />
          <ul className="grid grid-cols-4 border-t border-paper/30 md:grid-cols-8">
            {groups.map((g) => (
              <li key={g.slug} data-hf="strip" className="border-paper/15 motion-safe:opacity-0 [&:nth-child(n+5)]:border-t md:[&:nth-child(n+5)]:border-t-0 md:border-s md:first:border-s-0 max-md:[&:nth-child(4n+1)]:border-s-0 max-md:border-s">
                <TLink href={`/products/${g.slug}`} className="group/s block px-2.5 py-3 transition-colors duration-500 hover:bg-ember hover:text-ink md:px-4 md:py-4">
                  <span className="t-label block text-ember transition-colors group-hover/s:text-ink">{g.letter}</span>
                  <span className="t-label mt-1 block max-md:!text-[0.58rem] max-md:!tracking-[0.03em] md:truncate">{pick(groupShort[g.slug], locale)}</span>
                </TLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
