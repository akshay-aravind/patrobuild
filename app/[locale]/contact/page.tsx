import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import EnquirySection from "@/components/sections/EnquirySection";
import { copy } from "@/content/copy";
import { pageMeta } from "@/lib/seo";
import { pick } from "@/lib/l";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, "/contact", pick(copy.meta.pages.contact, locale), pick(copy.contact.sub, locale));
}

/** The form is the page: heading, then the form straight away, then direct contact details. */
export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = copy.contact;
  return (
    <EnquirySection
      as="h1"
      label={pick(c.label, locale)}
      lines={pick(c.title, locale)}
      sub={pick(c.sub, locale)}
      showAddress
      intro
      className="pb-16 pt-8 md:pb-24 md:pt-14"
    />
  );
}
