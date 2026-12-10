import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { copy } from "@/content/copy";
import { pageMeta } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import MaterialBand from "@/components/sections/MaterialBand";
import Proposition from "@/components/sections/Proposition";
import Universe from "@/components/sections/Universe";
import IndustriesEditorial from "@/components/sections/IndustriesEditorial";
import Procurement from "@/components/sections/Procurement";
import EnquirySection from "@/components/sections/EnquirySection";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ar = locale === "ar";
  return pageMeta(locale, "", ar ? copy.meta.titleAr : copy.meta.title, ar ? copy.meta.descriptionAr : copy.meta.description, { absolute: true });
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <MaterialBand />
      <Universe />
      <Proposition />
      <IndustriesEditorial />
      <Procurement />
      <EnquirySection />
    </>
  );
}
