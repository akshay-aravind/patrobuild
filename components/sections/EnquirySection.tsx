import { Suspense } from "react";
import { useLocale } from "next-intl";
import Headline from "@/components/ui/Headline";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { ExternalButton } from "@/components/ui/Button";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { pick } from "@/lib/l";

/** The conversion section: big statement on the left, the enquiry form on a paper panel on the right. */
export default function EnquirySection({ id = "enquiry" }: { id?: string }) {
  const locale = useLocale();
  const c = copy.cta;
  return (
    <section id={id} className="theme-dark section pad relative scroll-mt-16 overflow-hidden">
      <div className="guides" aria-hidden><div><div /></div></div>
      <div className="container-x relative grid-12 gap-y-14">
        <div className="col-span-12 lg:col-span-6">
          <p className="t-label mb-8 accent">{pick(c.label, locale)}</p>
          <Headline lines={pick(c.title, locale)} accentLine={locale === "ar" ? undefined : 1} className="t-display !text-[clamp(2.3rem,5.6vw,6rem)]" />
          <p className="t-lead mt-10 max-w-md muted">{pick(c.sub, locale)}</p>
          <div className="mt-10 space-y-5">
            <a href={`tel:${site.phoneHref}`} className="t-sub link-line block w-fit" dir="ltr">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="t-sub link-line block w-fit">{site.email}</a>
            <ExternalButton href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" variant="outline" className="mt-2 w-full sm:w-auto sm:min-w-[14rem]">
              WhatsApp
            </ExternalButton>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6">
          <div className="theme-light section p-6 md:p-10">
            <h2 className="t-sub mb-8">{pick(copy.form.title, locale)}</h2>
            <Suspense fallback={<div className="min-h-[30rem]" />}>
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
