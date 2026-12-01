import type { ReactNode } from "react";
import Headline from "@/components/ui/Headline";
import Photo from "@/components/ui/Photo";
import TLink from "@/components/ui/TLink";
import type { ImageKey } from "@/content/images";

type Crumb = { label: string; href?: string };

export default function PageHero({
  label, lines, accentLine, sub, crumbs, image, locale, children,
}: {
  label: string; lines: string[]; accentLine?: number; sub?: string; crumbs?: Crumb[]; image?: ImageKey; locale: string; children?: ReactNode;
}) {
  return (
    <section className="theme-dark section relative overflow-hidden bg-ink pb-14 pt-36 md:pb-24 md:pt-52">
      {image && (
        <div aria-hidden className="absolute inset-0">
          <Photo name={image} sizes="100vw" reveal={false} zoom={false} priority drift />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/60 to-transparent rtl:bg-gradient-to-l" />
        </div>
      )}
      <div className="guides" aria-hidden><div><div /></div></div>
      <div className="container-x relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="t-label mb-8 flex flex-wrap items-center gap-2 text-concrete">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                {c.href ? <TLink href={c.href} className="link-line hover:text-paper">{c.label}</TLink> : <span aria-current="page" className="text-paper">{c.label}</span>}
                {i < crumbs.length - 1 && <span aria-hidden className="text-ember">/</span>}
              </span>
            ))}
          </nav>
        )}
        <p className="t-label mb-6 text-ember">{label}</p>
        <Headline as="h1" lines={lines} accentLine={locale === "ar" ? undefined : accentLine} immediate className="t-mega !text-[clamp(2.5rem,8.6vw,10rem)] max-w-[18ch]" />
        {sub && <p className="t-lead mt-8 max-w-2xl text-paper/85">{sub}</p>}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
