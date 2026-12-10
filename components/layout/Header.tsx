"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import TLink from "@/components/ui/TLink";
import Button, { ExternalButton } from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { pick } from "@/lib/l";

const links = [
  { key: "products", href: "/products" },
  { key: "industries", href: "/industries" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

export default function Header() {
  const locale = useLocale();
  const t = (k: keyof typeof copy.nav) => pick(copy.nav[k], locale);
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const other = locale === "en" ? "ar" : "en";
  const close = useCallback(() => setOpen(false), []);
  const switchLocale = () => {
    close();
    router.replace(pathname, { locale: other });
  };

  // Scroll lock, Escape and focus trap while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    (menu.current?.querySelector("a") as HTMLElement | null)?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !menu.current) return;
      const f = Array.from(menu.current.querySelectorAll<HTMLElement>("a[href], button"));
      const a = f[0];
      const z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = (href: string) => pathname.startsWith(href);

  return (
    <>
      <a href="#main" className="skip-link t-label">{t("skip")}</a>
      <header className="sticky top-0 z-[85] border-b border-paper/10 bg-ink text-paper">
        <div className="container-x flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
          <TLink href="/" aria-label={`${site.name} — ${t("home")}`} onClick={close}>
            <Logo />
          </TLink>

          <nav aria-label="Primary" className="hidden gap-8 lg:flex">
            {links.map((l) => (
              <TLink
                key={l.key}
                href={l.href}
                aria-current={active(l.href) ? "page" : undefined}
                className={`t-label relative py-2 transition-colors hover:text-ember after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-ember ${active(l.href) ? "text-paper after:block" : "text-paper/75 after:hidden"}`}
              >
                {t(l.key)}
              </TLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-6">
            <button type="button" onClick={switchLocale} lang={other} className="t-label hidden py-2 text-paper/75 hover:text-ember sm:block">
              {t("lang")}
            </button>
            <Button href="/contact" onClick={close} arrow={false} className="whitespace-nowrap !px-4 !py-3 md:!px-6">
              <span className="sm:hidden">{t("quoteShort")}</span>
              <span className="max-sm:hidden">{t("quote")}</span>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? t("close") : t("menu")}
              className="flex h-10 w-10 items-center justify-center lg:hidden"
            >
              <span className="relative block h-3 w-6" aria-hidden>
                <span className={`absolute inset-x-0 h-[1.5px] bg-current transition-all duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute inset-x-0 h-[1.5px] bg-current transition-all duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menu}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t("menu")}
        inert={!open}
        className={`theme-dark fixed inset-x-0 bottom-0 top-16 z-[80] flex flex-col overflow-y-auto bg-ink text-paper md:top-[4.5rem] lg:hidden ${open ? "visible opacity-100 [transition:opacity_200ms]" : "invisible opacity-0 [transition:opacity_200ms,visibility_0s_200ms]"}`}
      >
        <div className="container-x flex flex-1 flex-col justify-between gap-10 pb-8 pt-6">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-paper/15 border-y border-paper/15">
              {links.map((l) => (
                <li key={l.key}>
                  <TLink href={l.href} onClick={close} aria-current={active(l.href) ? "page" : undefined} className="flex items-center justify-between gap-4 py-4 aria-[current=page]:text-ember">
                    <span className="t-title">{t(l.key)}</span>
                    <span aria-hidden className="rtl:-scale-x-100">→</span>
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <a href={`tel:${site.phoneHref}`} className="t-sub border border-paper/20 px-5 py-4" dir="ltr">{site.phone}</a>
              <ExternalButton href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" variant="outline">WhatsApp</ExternalButton>
            </div>
            <a href={`mailto:${site.email}`} className="link-line block w-fit text-paper/80">{site.email}</a>
            <button type="button" onClick={switchLocale} lang={other} className="t-label py-2 text-concrete">{t("lang")}</button>
          </div>
        </div>
      </div>
    </>
  );
}
