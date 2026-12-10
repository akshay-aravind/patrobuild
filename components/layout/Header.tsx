"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import TLink from "@/components/ui/TLink";
import Button, { ExternalButton } from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { useNavigate } from "@/components/motion/PageTransition";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { pick } from "@/lib/l";
import { lenisRef } from "@/lib/motion";

const links = [
  { key: "products", href: "/products" },
  { key: "industries", href: "/industries" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

/**
 * Solid sticky bar. It slides away while you scroll down and comes back the moment you scroll
 * up; an orange hairline along its bottom shows how far down the page you are. The phone menu
 * drops as a curtain with its links rising in one after another.
 */
export default function Header() {
  const locale = useLocale();
  const t = (k: keyof typeof copy.nav) => pick(copy.nav[k], locale);
  const pathname = usePathname();
  const router = useRouter();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const other = locale === "en" ? "ar" : "en";
  const close = useCallback(() => setOpen(false), []);
  const switchLocale = () => {
    close();
    if (navigate) navigate(pathname, { locale: other, replace: true });
    else router.replace(pathname, { locale: other });
  };

  // Hide on scroll down, show on scroll up; progress hairline.
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        if (Math.abs(y - last) > 6) {
          setHidden(y > last && y > 160);
          last = y;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Let other sticky elements (products index) follow the header.
  useEffect(() => {
    document.documentElement.dataset.header = hidden && !open ? "hidden" : "shown";
  }, [hidden, open]);

  // Scroll lock, Escape and focus trap while the menu is open
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    lenisRef.current?.stop();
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
      lenisRef.current?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = (href: string) => pathname.startsWith(href);
  const up = hidden && !open;

  return (
    <>
      <a href="#main" className="skip-link t-label">{t("skip")}</a>
      <header
        className={`sticky top-0 z-[85] border-b border-paper/10 bg-ink text-paper transition-transform duration-500 ease-[var(--ease-expo)] ${up ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
          <TLink href="/" aria-label={`${site.name} — ${t("home")}`} onClick={close} className="group/logo">
            <Logo />
          </TLink>

          <nav aria-label="Primary" className="hidden gap-8 lg:flex">
            {links.map((l) => (
              <TLink
                key={l.key}
                href={l.href}
                aria-current={active(l.href) ? "page" : undefined}
                className={`t-label relative py-2 transition-colors hover:text-paper after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-ember after:transition-transform after:duration-500 after:ease-[var(--ease-expo)] rtl:after:origin-right ${active(l.href) ? "text-paper after:scale-x-100" : "text-paper/70 after:scale-x-0 hover:after:scale-x-100"}`}
              >
                {t(l.key)}
              </TLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-6">
            <button type="button" onClick={switchLocale} lang={other} className="t-label hidden py-2 text-paper/70 transition-colors hover:text-ember sm:block">
              {t("lang")}
            </button>
            <Button href="/contact" onClick={close} arrow={false} magnetic className="whitespace-nowrap !px-4 !py-3 md:!px-6">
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
                <span className={`absolute inset-x-0 h-[1.5px] bg-current transition-all duration-500 ease-[var(--ease-expo)] ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute inset-x-0 h-[1.5px] bg-current transition-all duration-500 ease-[var(--ease-expo)] ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
              </span>
            </button>
          </div>
        </div>
        <span ref={bar} aria-hidden className="absolute inset-x-0 -bottom-px h-[2px] origin-left scale-x-0 bg-ember rtl:origin-right" />
      </header>

      <div
        ref={menu}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t("menu")}
        inert={!open}
        data-open={open || undefined}
        className={`group/menu theme-dark fixed inset-x-0 bottom-0 top-16 z-[80] flex flex-col overflow-y-auto bg-ink text-paper md:top-[4.5rem] lg:hidden ${
          open
            ? "visible [clip-path:inset(0_0_0_0)] [transition:clip-path_700ms_var(--ease-expo)]"
            : "invisible [clip-path:inset(0_0_100%_0)] [transition:clip-path_500ms_var(--ease-expo),visibility_0s_500ms]"
        }`}
      >
        <div className="container-x flex flex-1 flex-col justify-between gap-10 pb-8 pt-6">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-paper/15 border-y border-paper/15">
              {links.map((l, i) => (
                <li key={l.key} className="overflow-hidden">
                  <TLink
                    href={l.href}
                    onClick={close}
                    aria-current={active(l.href) ? "page" : undefined}
                    style={{ transitionDelay: open ? `${180 + i * 70}ms` : "0ms" }}
                    className="flex translate-y-full items-baseline justify-between gap-4 py-4 opacity-0 transition-[transform,opacity] duration-700 ease-[var(--ease-expo)] aria-[current=page]:text-ember group-data-[open]/menu:translate-y-0 group-data-[open]/menu:opacity-100"
                  >
                    <span className="t-display !text-[clamp(2.2rem,10vw,4rem)]">{t(l.key)}</span>
                    <span className="t-label text-concrete" dir="ltr">0{i + 1}</span>
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-4 opacity-0 transition-opacity delay-300 duration-500 group-data-[open]/menu:opacity-100">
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
