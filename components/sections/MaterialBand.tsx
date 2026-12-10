import { useLocale } from "next-intl";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

/**
 * Oversized band of materials in signal orange. It drifts on its own and speeds up and
 * leans while you scroll (MotionRoot, data-marquee). Forced LTR so the loop stays seamless in RTL.
 */
export default function MaterialBand() {
  const locale = useLocale();
  const words = pick(copy.band, locale);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <li key={`${w}-${i}`} className="flex items-center">
          <span className="px-5 font-display text-[clamp(2.4rem,6.4vw,6.5rem)] font-semibold uppercase leading-none tracking-[-0.05em] md:px-8">{w}</span>
          <span aria-hidden className="h-3 w-3 bg-ink md:h-4 md:w-4" />
        </li>
      ))}
    </ul>
  );
  return (
    <section dir="ltr" aria-label={words.join(", ")} className="overflow-hidden bg-ember py-4 text-ink md:py-6">
      <div data-marquee className="flex w-max will-change-transform">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
