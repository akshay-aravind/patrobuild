import { setRequestLocale } from "next-intl/server";
import MaterialBand from "@/components/sections/MaterialBand";
import Hero from "@/components/sections/Hero";
import Proposition from "@/components/sections/Proposition";
import Universe from "@/components/sections/Universe";
import IndustriesEditorial from "@/components/sections/IndustriesEditorial";
import WhyPatro from "@/components/sections/WhyPatro";
import Procurement from "@/components/sections/Procurement";
import EnquirySection from "@/components/sections/EnquirySection";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <Proposition />
      <MaterialBand />
      <Universe />
      <IndustriesEditorial />
      <WhyPatro />
      <Procurement />
      <EnquirySection />
    </>
  );
}
