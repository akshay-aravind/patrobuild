import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/sections/Hero";
import Proposition from "@/components/sections/Proposition";
import Universe from "@/components/sections/Universe";
import IndustriesEditorial from "@/components/sections/IndustriesEditorial";
import Procurement from "@/components/sections/Procurement";
import EnquirySection from "@/components/sections/EnquirySection";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <Universe />
      <Proposition />
      <IndustriesEditorial />
      <Procurement />
      <EnquirySection />
    </>
  );
}
