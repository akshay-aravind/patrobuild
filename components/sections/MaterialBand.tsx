import { useLocale } from "next-intl";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

/** Oversized, slowly moving band of materials in signal orange. Direction is forced LTR so the loop stays seamless in RTL. */
export default function MaterialBand() {
  const locale = useLocale();
  const words = pick(copy.band, locale);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <li key={`${w}-${i}`} className="flex items-center">
          <span className="px-6 font-display text-[clamp(3.2rem,9.5vw,10rem)] font-semibold uppercase leading-none tracking-[-0.05em] md:px-10">{w}</span>
          <span aria-hidden className="h-[0.9vw] min-h-2 w-[0.9vw] min-w-2 bg-ink" />
        </li>
      ))}
    </ul>
  );
  return (
    <section dir="ltr" aria-label={words.join(", ")} className="overflow-hidden bg-ember py-5 text-ink md:py-8">
      <div className="flex w-max animate-[marquee_48s_linear_infinite] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
