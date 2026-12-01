import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import LegalPage from "@/components/sections/LegalPage";
import { copy } from "@/content/copy";
import { pageMeta } from "@/lib/seo";
import { pick } from "@/lib/l";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, "/privacy", pick(copy.legal.privacy, locale), pick(copy.legal.privacyBody[1].p, locale));
}

export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LegalPage locale={locale} title={copy.legal.privacy} sections={copy.legal.privacyBody} />;
}
