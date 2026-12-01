"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Headline from "@/components/ui/Headline";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";
import { prefersReducedMotion } from "@/lib/lenis";

/** Five steps on a measured line. The line draws and each step marks itself as you scroll. */
export default function Procurement() {
  const locale = useLocale();
  const c = copy.procurement;
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-ruler]", { scaleX: 0 }, { scaleX: 1, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 80%", once: true } });
      gsap.fromTo("[data-step]", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.14, scrollTrigger: { trigger: el, start: "top 80%", once: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="theme-graphite section pad relative overflow-hidden">
      <div className="guides" aria-hidden><div><div /></div></div>
      <div className="container-x relative">
        <p className="t-label mb-8 accent">{pick(c.label, locale)}</p>
        <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-mega !text-[clamp(2.4rem,8vw,9.5rem)] mb-16 md:mb-24" />

        <div className="relative">
          <span aria-hidden data-ruler className="absolute inset-x-0 top-0 hidden h-[3px] origin-left bg-paper md:block rtl:origin-right" />
          <ol ref={root} className="grid gap-10 md:grid-cols-5 md:gap-6">
            {c.steps.map((s, i) => (
              <li key={i} data-step className="relative border-t-[3px] border-paper pt-6 md:border-t-0 md:pt-8">
                <span aria-hidden className="absolute -top-[5px] start-0 hidden h-[13px] w-[13px] bg-ember md:block" />
                <span className="t-outline font-display text-[clamp(4rem,8.5vw,9rem)] font-semibold leading-none tracking-[-0.06em]" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-sub mt-6">{pick(s.t, locale)}</h3>
                <p className="mt-3 muted">{pick(s.d, locale)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
