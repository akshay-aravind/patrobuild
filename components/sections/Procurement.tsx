import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

/**
 * Five steps on a measured line. The line draws across with your scroll and the steps rise in
 * one after another, each marked by an orange square and an outline numeral.
 */
export default function Procurement() {
  const locale = useLocale();
  const c = copy.procurement;
  return (
    <section className="theme-graphite section pad relative overflow-hidden">
      <div className="container-x">
        <p data-reveal="up" className="t-label mb-6 accent">{pick(c.label, locale)}</p>
        <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-display mb-12 md:mb-20" />
        <div className="relative">
          <span aria-hidden className="absolute inset-x-0 top-0 hidden h-[3px] bg-paper/15 md:block" />
          <span aria-hidden data-draw className="absolute inset-x-0 top-0 hidden h-[3px] origin-left bg-paper md:block rtl:origin-right" />
          <ol data-stagger className="grid gap-10 sm:grid-cols-2 md:grid-cols-5 md:gap-6">
            {c.steps.map((s, i) => (
              <li key={i} className="group/step relative border-t-[3px] border-paper pt-6 md:border-t-0 md:pt-8">
                <span aria-hidden className="absolute -top-[5px] start-0 hidden h-[13px] w-[13px] bg-ember transition-transform duration-500 group-hover/step:scale-150 md:block" />
                <span className="t-outline font-display text-[clamp(3.4rem,6vw,6rem)] font-semibold leading-none tracking-[-0.06em] group-hover/step:[--stroke:var(--color-ember)]" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-sub mt-5">{pick(s.t, locale)}</h3>
                <p className="mt-2 muted">{pick(s.d, locale)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
