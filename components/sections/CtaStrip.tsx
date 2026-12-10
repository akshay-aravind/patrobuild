import Headline from "@/components/ui/Headline";
import Button, { ExternalButton } from "@/components/ui/Button";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { pick } from "@/lib/l";

/** Compact conversion band for inner pages. */
export default function CtaStrip({ locale }: { locale: string }) {
  const c = copy.cta;
  return (
    <section className="theme-dark section py-16 md:py-24">
      <div className="container-x grid-12 items-end gap-y-8">
        <div className="col-span-12 lg:col-span-8">
          <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-display !text-[clamp(2rem,4.4vw,4.25rem)]" />
        </div>
        <div className="col-span-12 flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
          <Button href="/contact" magnetic>{pick(copy.nav.quote, locale)}</Button>
          <ExternalButton href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" variant="outline" magnetic>WhatsApp</ExternalButton>
        </div>
      </div>
    </section>
  );
}
