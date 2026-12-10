import { useLocale } from "next-intl";
import TLink from "@/components/ui/TLink";
import Logo from "@/components/ui/Logo";
import { groups } from "@/content/catalogue";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { pick } from "@/lib/l";

const links = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "products", href: "/products" },
  { key: "industries", href: "/industries" },
  { key: "contact", href: "/contact" },
] as const;

export default function Footer() {
  const locale = useLocale();
  const f = copy.footer;
  return (
    <footer className="theme-dark section relative border-t border-paper/10">
      <div className="container-x pb-14 pt-16 md:pt-20">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <Logo className="text-paper" />
            <p className="t-sub mt-6 max-w-xs">{pick(f.tagline, locale)}</p>
            <address className="mt-6 not-italic text-concrete">
              {site.address.name}<br />
              {site.address.city}, {site.address.country}
            </address>
          </div>
          <div className="col-span-6 lg:col-span-2">
            <h2 className="t-label mb-5 text-ember">{pick(f.explore, locale)}</h2>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.key}><TLink href={l.href} className="link-line">{pick(copy.nav[l.key], locale)}</TLink></li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <h2 className="t-label mb-5 text-ember">{pick(f.catalogue, locale)}</h2>
            <ul className="space-y-2">
              {groups.map((g) => (
                <li key={g.slug}>
                  <TLink href={`/products/${g.slug}`} className="link-line text-concrete hover:text-paper">
                    <span className="t-label me-3 text-ember">{g.letter}</span>{pick(g.name, locale)}
                  </TLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <h2 className="t-label mb-5 text-ember">{pick(f.contact, locale)}</h2>
            <ul className="space-y-2">
              <li><a href={`mailto:${site.email}`} className="link-line">{site.email}</a></li>
              <li><a href={`tel:${site.phoneHref}`} className="link-line" dir="ltr">{site.phone}</a></li>
              <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="link-line">WhatsApp</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container-x t-label flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 py-6 text-concrete">
        <span>© {new Date().getFullYear()} {site.name}. {pick(f.rights, locale)}</span>
        <span className="flex gap-6">
          <TLink href="/privacy" className="link-line">{pick(f.privacy, locale)}</TLink>
          <TLink href="/terms" className="link-line">{pick(f.terms, locale)}</TLink>
        </span>
      </div>
    </footer>
  );
}
