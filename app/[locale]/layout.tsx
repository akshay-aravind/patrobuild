import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, Manrope, Instrument_Serif, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { site } from "@/content/site";
import { copy } from "@/content/copy";
import PageTransition from "@/components/motion/PageTransition";
import MotionRoot from "@/components/motion/MotionRoot";
import MotionBoot from "@/components/motion/MotionBoot";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import JsonLd from "@/components/ui/JsonLd";
import { orgId, websiteId } from "@/lib/seo";
import "../globals.css";
import "../cine.css";
import "../motion.css";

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
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${site.name}` },
    description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    publisher: site.legalName,
    formatDetection: { telephone: false, email: false, address: false },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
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
      <head>
        <MotionBoot />
      </head>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": orgId,
                name: site.name,
                legalName: site.legalName,
                url: site.url,
                logo: { "@type": "ImageObject", url: `${site.url}/icons/icon-512.png`, width: 512, height: 512 },
                image: `${site.url}/icons/icon-512.png`,
                description: locale === "ar" ? copy.meta.descriptionAr : copy.meta.description,
                email: site.email,
                telephone: site.phone,
                address: { "@type": "PostalAddress", addressLocality: site.address.city, addressRegion: site.address.city, addressCountry: "AE" },
                areaServed: { "@type": "Country", name: "United Arab Emirates" },
                contactPoint: [
                  { "@type": "ContactPoint", contactType: "sales", telephone: site.phone, email: site.email, areaServed: "AE", availableLanguage: ["English", "Arabic"] },
                ],
                parentOrganization: { "@type": "Organization", name: site.parent.name, url: site.parent.url },
              },
              {
                "@type": "WebSite",
                "@id": websiteId,
                url: site.url,
                name: site.name,
                inLanguage: ["en", "ar"],
                publisher: { "@id": orgId },
              },
            ],
          }}
        />
        <NextIntlClientProvider locale={locale} messages={{}}>
          <PageTransition brand={site.upper}>
            <MotionRoot />
            <Header />
            <main id="main" tabIndex={-1} className="outline-none">{children}</main>
            <Footer />
            <WhatsAppButton />
          </PageTransition>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
