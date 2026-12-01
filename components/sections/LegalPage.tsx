import PageHero from "@/components/sections/PageHero";
import { pick, type L } from "@/lib/l";

export default function LegalPage({ locale, title, sections }: { locale: string; title: L; sections: { h: L; p: L }[] }) {
  return (
    <>
      <PageHero locale={locale} label="PatroBuild" lines={[pick(title, locale)]} />
      <section className="theme-light section pad !pt-16">
        <div className="container-x">
          <div className="max-w-3xl space-y-12">
            {sections.map((s, i) => (
              <div key={i}>
                <h2 className="t-title !text-[clamp(1.4rem,2.2vw,2rem)]">{pick(s.h, locale)}</h2>
                <p className="mt-3 muted">{pick(s.p, locale)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
