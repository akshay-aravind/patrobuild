import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import Photo from "@/components/ui/Photo";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

/** What PatroBuild does, in one screen: statement, two paragraphs, one photograph. */
export default function Proposition() {
  const locale = useLocale();
  const c = copy.proposition;
  return (
    <section className="theme-light section pad relative">
      <div className="container-x grid-12 items-center gap-y-12">
        <div className="col-span-12 lg:col-span-6">
          <p className="t-label mb-6 accent">{pick(c.label, locale)}</p>
          <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-display" />
          <div className="mt-8 max-w-xl space-y-5">
            <p className="t-lead">{pick(c.p1, locale)}</p>
            <p className="muted">{pick(c.p2, locale)}</p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <div className="aspect-[4/3] lg:aspect-[4/5]">
            <Photo name="siteOverhead" sizes="(min-width:1024px) 40vw, 100vw" position="40% center" zoom={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
