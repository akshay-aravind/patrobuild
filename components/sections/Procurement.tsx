import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

/** Five steps from enquiry to supply, so a buyer knows what happens after they send the form. */
export default function Procurement() {
  const locale = useLocale();
  const c = copy.procurement;
  return (
    <section className="theme-graphite section pad relative">
      <div className="container-x">
        <p className="t-label mb-6 accent">{pick(c.label, locale)}</p>
        <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-display mb-12 md:mb-16" />
        <ol className="grid gap-8 sm:grid-cols-2 md:grid-cols-5 md:gap-6">
          {c.steps.map((s, i) => (
            <li key={i} className="border-t-2 border-paper pt-5">
              <span className="t-label accent" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-sub mt-3">{pick(s.t, locale)}</h3>
              <p className="mt-2 muted">{pick(s.d, locale)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
