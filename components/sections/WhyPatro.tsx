import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import Reveal from "@/components/ui/Reveal";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

export default function WhyPatro() {
  const locale = useLocale();
  const c = copy.why;
  return (
    <section className="theme-light section pad relative">
      <div className="guides" aria-hidden><div><div /></div></div>
      <div className="container-x relative grid-12 gap-y-14">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="t-label mb-8 accent">{pick(c.label, locale)}</p>
            <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-mega !text-[clamp(2.4rem,6.2vw,7.5rem)]" />
          </div>
        </div>
        <ol className="col-span-12 border-t rule lg:col-span-7">
          {c.points.map((p, i) => (
            <Reveal as="li" key={i} y={20} className="group/w grid grid-cols-[3rem_1fr] gap-x-4 border-b rule py-7 md:grid-cols-[4.5rem_1fr_1.2fr] md:py-9">
              <span className="t-micro pt-2 accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-sub transition-colors duration-500 group-hover/w:text-ember">{pick(p.t, locale)}</h3>
              <p className="col-start-2 mt-2 muted md:col-start-3 md:mt-0">{pick(p.d, locale)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
