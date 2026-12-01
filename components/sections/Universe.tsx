"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import Photo from "@/components/ui/Photo";
import TLink from "@/components/ui/TLink";
import Button from "@/components/ui/Button";
import { groups } from "@/content/catalogue";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

/** Full-bleed product universe: the background photograph changes with the group you point at. */
export default function Universe() {
  const locale = useLocale();
  const u = copy.universe;
  const [active, setActive] = useState(0);
  const cur = groups[active];
  const lights = ["right", "left", "low"] as const;

  return (
    <section className="theme-dark section relative min-h-[100svh] overflow-hidden bg-ink py-24 md:py-32">
      <div aria-hidden className="absolute inset-0">
        {groups.map((g, i) => (
          <div key={g.slug} className={`absolute inset-0 transition-opacity duration-[1100ms] ease-[var(--ease-expo)] ${i === active ? "opacity-100" : "opacity-0"}`}>
            <Photo name={g.image} sizes="100vw" reveal={false} zoom={false} light={lights[i % 3]} drift={i === active} />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/10 rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>
      <div className="guides" aria-hidden><div><div /></div></div>

      <div className="container-x relative">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <div>
            <p className="t-micro mb-6 text-ember">{pick(u.label, locale)}</p>
            <Headline lines={pick(u.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-mega !text-[clamp(2.6rem,8.4vw,10rem)]" />
          </div>
          <p className="t-lead max-w-xs text-paper/80">{pick(u.sub, locale)}</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <ul className="lg:col-span-7">
            {groups.map((g, i) => {
              const on = i === active;
              return (
                <li key={g.slug}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`group/r flex w-full items-baseline gap-4 border-t border-paper/20 py-3 text-start transition-colors duration-500 md:gap-6 md:py-4 ${on ? "text-paper" : "text-paper/55 hover:text-paper"}`}
                  >
                    <span className={`t-micro w-5 shrink-0 transition-colors ${on ? "text-ember" : ""}`}>{g.letter}</span>
                    <span className={`flex-1 font-display text-[clamp(1.5rem,3.7vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.045em] transition-transform duration-700 ease-[var(--ease-expo)] ${on ? "translate-x-2 rtl:-translate-x-2" : ""}`}>{pick(g.name, locale)}</span>
                    <span className="t-micro shrink-0" dir="ltr">{String(g.categories.length).padStart(2, "0")}</span>
                  </button>
                </li>
              );
            })}
            <li className="border-t border-paper/20" />
          </ul>

          <div className="lg:col-span-4 lg:col-start-9">
            <div key={cur.slug} className="lg:sticky lg:top-28">
              <p className="t-micro mb-4 text-ember">{cur.letter} / {pick(cur.tag, locale)}</p>
              <p className="mb-6 max-w-sm text-paper/85">{pick(cur.blurb, locale)}</p>
              <ul className="border-t border-paper/20">
                {cur.categories.map((c, i) => (
                  <li key={c.slug} className="border-b border-paper/20">
                    <TLink href={`/products/${cur.slug}/${c.slug}`} className="group/c flex items-baseline gap-3 py-2.5 text-[0.95rem] transition-colors hover:text-ember">
                      <span className="t-micro w-9 shrink-0 text-ember">{cur.letter}.{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1">{pick(c.name, locale)}</span>
                      <span aria-hidden className="opacity-0 transition-opacity group-hover/c:opacity-100 rtl:-scale-x-100">→</span>
                    </TLink>
                  </li>
                ))}
              </ul>
              <div className="mt-6"><Button href={`/products/${cur.slug}`}>{pick(u.open, locale)}</Button></div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex justify-end">
          <TLink href="/products" className="t-micro link-line py-2">{pick(u.all, locale)} →</TLink>
        </div>
      </div>
    </section>
  );
}
