import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, Manrope, Instrument_Serif, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { site } from "@/content/site";
import { copy } from "@/content/copy";
import SmoothScroll from "@/components/providers/SmoothScroll";
import TransitionProvider from "@/components/providers/Transition";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import JsonLd from "@/components/ui/JsonLd";
import "../globals.css";
import "../cine.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--nf-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--nf-body", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--nf-serif", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--nf-mono", display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["300", "400", "500", "600"], variable: "--nf-arabic", display: "swap" });

export const viewport: Viewport = { themeColor: "#171918", width: "device-width", initialScale: 1 };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ar = locale === "ar";
  const title = ar ? copy.meta.titleAr : copy.meta.title;
  const description = ar ? copy.meta.descriptionAr : copy.meta.description;
  return {
    ...(site.url ? { metadataBase: new URL(site.url) } : {}),
    title: { default: title, template: `%s | ${site.name}` },
    description,
    applicationName: site.name,
    openGraph: { title, description, siteName: site.name, locale: ar ? "ar_AE" : "en_AE", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${display.variable} ${body.variable} ${serif.variable} ${mono.variable} ${arabic.variable}`} suppressHydrationWarning>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            legalName: site.legalName,
            email: site.email,
            telephone: site.phone,
            ...(site.url ? { url: site.url } : {}),
            address: { "@type": "PostalAddress", addressLocality: site.address.city, addressCountry: "AE" },
            description: copy.meta.description,
          }}
        />
        <NextIntlClientProvider locale={locale} messages={{}}>
          <TransitionProvider brand={site.upper}>
            <SmoothScroll />
            <Header />
            <main id="main" tabIndex={-1} className="outline-none">{children}</main>
            <Footer />
            <WhatsAppButton />
          </TransitionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
