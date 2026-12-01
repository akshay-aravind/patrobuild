import Headline from "@/components/ui/Headline";
import Button, { ExternalButton } from "@/components/ui/Button";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { pick } from "@/lib/l";

/** Compact conversion band for inner pages. */
export default function CtaStrip({ locale, category }: { locale: string; category?: string }) {
  const c = copy.cta;
  return (
    <section className="theme-dark section pad relative overflow-hidden !py-20 md:!py-28">
      <div className="guides" aria-hidden><div><div /></div></div>
      <div className="container-x relative grid-12 items-end gap-y-10">
        <div className="col-span-12 lg:col-span-8">
          <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-display !text-[clamp(2.2rem,5.2vw,5.5rem)]" />
        </div>
        <div className="col-span-12 flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
          <Button href={category ? `/contact?category=${category}#enquiry` : "/contact#enquiry"}>{pick(copy.nav.quote, locale)}</Button>
          <ExternalButton href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" variant="outline">WhatsApp</ExternalButton>
        </div>
      </div>
    </section>
  );
}
