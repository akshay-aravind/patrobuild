import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { ExternalButton } from "@/components/ui/Button";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { pick } from "@/lib/l";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, "/contact", pick(copy.nav.contact, locale), pick(copy.contact.sub, locale));
}

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = copy.contact;
  return (
    <>
      <PageHero locale={locale} label={`06 / ${pick(c.label, locale)}`} lines={pick(c.title, locale)} accentLine={1} sub={pick(c.sub, locale)} image="electrician" crumbs={[{ label: pick(copy.nav.home, locale), href: "/" }, { label: pick(c.label, locale) }]} />
      <section id="enquiry" className="theme-dark section pad relative scroll-mt-20">
        <div className="guides" aria-hidden><div><div /></div></div>
        <div className="container-x relative grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="t-label mb-8 accent">{pick(c.details, locale)}</h2>
            <dl className="space-y-8">
              <div>
                <dt className="t-label muted">{pick(c.email, locale)}</dt>
                <dd className="t-sub mt-1"><a href={`mailto:${site.email}`} className="link-line break-all">{site.email}</a></dd>
              </div>
              <div>
                <dt className="t-label muted">{pick(c.phone, locale)}</dt>
                <dd className="t-sub mt-1"><a href={`tel:${site.phoneHref}`} className="link-line" dir="ltr">{site.phone}</a></dd>
              </div>
              <div>
                <dt className="t-label muted">{pick(c.address, locale)}</dt>
                <dd className="mt-1"><address className="not-italic">{site.address.name}<br />{site.address.city}, {site.address.country}</address></dd>
              </div>
            </dl>
            <div className="mt-10">
              <ExternalButton href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" variant="outline" className="w-full sm:w-auto sm:min-w-[15rem]">{pick(c.chat, locale)}</ExternalButton>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <div className="theme-light section p-6 md:p-10">
              <h2 className="t-sub mb-8">{pick(copy.form.title, locale)}</h2>
              <Suspense fallback={<div className="min-h-[30rem]" />}>
                <EnquiryForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
