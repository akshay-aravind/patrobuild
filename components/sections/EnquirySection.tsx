import { Suspense, type CSSProperties, type ElementType } from "react";
import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { ExternalButton } from "@/components/ui/Button";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { pick } from "@/lib/l";

type Props = {
  id?: string;
  /** h1 on the Contact page, h2 everywhere else. */
  as?: ElementType;
  label?: string;
  lines?: string[];
  sub?: string;
  /** Category slug to pre-select in the form. */
  category?: string;
  showAddress?: boolean;
  /** Animate the heading on page load (top of the Contact page) rather than on scroll. */
  intro?: boolean;
  className?: string;
};

/**
 * Intro, then the form, then direct contact. On large screens the form sits on the right
 * and starts level with the heading; on phones it comes straight after the heading.
 */
export default function EnquirySection({ id = "enquiry", as = "h2", label, lines, sub, category, showAddress, intro, className = "pad" }: Props) {
  const fade = intro ? { "data-intro": "up" } : { "data-reveal": "up" };
  const locale = useLocale();
  const c = copy.cta;
  const k = copy.contact;
  return (
    <section id={id} className={`theme-dark section relative scroll-mt-16 md:scroll-mt-[4.5rem] ${className}`}>
      <div className="container-x grid-12 gap-y-10 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="col-span-12 lg:col-span-5">
          <p {...fade} className="t-label mb-5 accent">{label ?? pick(c.label, locale)}</p>
          <Headline as={as} intro={intro} delay={intro ? 120 : 0} lines={lines ?? pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-display !text-[clamp(2.1rem,4.4vw,4.25rem)]" />
          <p {...fade} style={{ "--d": "260ms" } as CSSProperties} className="t-lead mt-6 max-w-md muted">{sub ?? pick(c.sub, locale)}</p>
        </div>

        <div className="col-span-12 lg:col-span-7 lg:col-start-6 lg:row-span-2">
          <div className="theme-light section p-5 sm:p-8 md:p-10">
            <h2 className="t-sub mb-6">{pick(copy.form.title, locale)}</h2>
            <Suspense fallback={<div className="min-h-[30rem]" />}>
              <EnquiryForm defaultCategory={category} />
            </Suspense>
          </div>
        </div>

        <div {...fade} style={{ "--d": "360ms" } as CSSProperties} className="col-span-12 lg:col-span-5">
          <p className="t-label mb-5 muted">{pick(k.details, locale)}</p>
          <dl className="space-y-5">
            <div>
              <dt className="t-label muted">{pick(k.phone, locale)}</dt>
              <dd className="t-sub mt-1"><a href={`tel:${site.phoneHref}`} className="link-line" dir="ltr">{site.phone}</a></dd>
            </div>
            <div>
              <dt className="t-label muted">{pick(k.email, locale)}</dt>
              <dd className="t-sub mt-1"><a href={`mailto:${site.email}`} className="link-line break-all">{site.email}</a></dd>
            </div>
            {showAddress && (
              <div>
                <dt className="t-label muted">{pick(k.address, locale)}</dt>
                <dd className="mt-1"><address className="not-italic">{site.address.name}<br />{site.address.city}, {site.address.country}</address></dd>
              </div>
            )}
          </dl>
          <ExternalButton href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" variant="outline" magnetic className="mt-8 w-full sm:w-auto sm:min-w-[15rem]">
            {pick(k.chat, locale)}
          </ExternalButton>
        </div>
      </div>
    </section>
  );
}
