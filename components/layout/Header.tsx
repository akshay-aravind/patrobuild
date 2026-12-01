"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { gsap } from "gsap";
import { usePathname } from "@/i18n/navigation";
import TLink from "@/components/ui/TLink";
import Button, { ExternalButton } from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { useTransition } from "@/components/providers/Transition";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { pick } from "@/lib/l";
import { lenisRef, prefersReducedMotion } from "@/lib/lenis";

const links = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "products", href: "/products" },
  { key: "industries", href: "/industries" },
  { key: "contact", href: "/contact" },
] as const;

export default function Header() {
  const locale = useLocale();
  const t = (k: keyof typeof copy.nav) => pick(copy.nav[k], locale);
  const pathname = usePathname();
  const { navigate } = useTransition();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const other = locale === "en" ? "ar" : "en";
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!header.current || prefersReducedMotion()) return;
    gsap.fromTo(header.current, { opacity: 0 }, { opacity: 1, duration: 1, delay: 0.9, ease: "power2.out" });
  }, []);

  // Menu open/close animation, scroll lock, Escape and focus trap
  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      gsap.set(el, { clipPath: "inset(0% 0% 100% 0%)", visibility: "hidden" });
      return;
    }
    const reduce = prefersReducedMotion();
    const items = el.querySelectorAll("[data-m]");
    if (open) {
      lenisRef.current?.stop();
      document.body.style.overflow = "hidden";
      gsap.set(el, { visibility: "visible" });
      if (reduce) gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)" });
      else {
        gsap.set(items, { yPercent: 40, opacity: 0 });
        gsap.timeline().to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "expo.inOut" }).to(items, { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.06 }, "-=0.3");
      }
      (el.querySelector("a") as HTMLElement | null)?.focus({ preventScroll: true });
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = "";
      gsap.to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: reduce ? 0.01 : 0.7, ease: "expo.inOut", onComplete: () => void gsap.set(el, { visibility: "hidden" }) });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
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
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled && !open;
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a href="#main" className="skip-link t-label">{t("skip")}</a>
      <header
        ref={header}
        className={`fixed inset-x-0 top-0 z-[85] transition-[background-color,color,border-color] duration-500 ease-[var(--ease-expo)] ${solid ? "border-b border-paper/10 bg-ink text-paper" : "border-b border-transparent text-paper"}`}
      >
        <div className="container-x grid h-[4.5rem] grid-cols-[auto_1fr_auto] items-center gap-6 md:h-20">
          <TLink href="/" aria-label={`${site.name} — ${t("home")}`} onClick={close}>
            <Logo />
          </TLink>

          <nav aria-label="Primary" className="hidden justify-center gap-9 lg:flex">
            {links.map((l) => (
              <TLink
                key={l.key}
                href={l.href}
                aria-current={active(l.href) ? "page" : undefined}
                className={`t-label relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-ember after:transition-transform after:duration-500 after:ease-[var(--ease-expo)] rtl:after:origin-right ${active(l.href) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}
              >
                {t(l.key)}
              </TLink>
            ))}
          </nav>

          <div className="col-start-3 flex items-center gap-4 md:gap-6">
            <button type="button" onClick={() => navigate(pathname, { locale: other })} lang={other} className="t-label hidden py-2 hover:text-ember sm:block">
              {t("lang")}
            </button>
            <span className="hidden md:block">
              <Button href="/contact" onClick={close} className="!py-3">{t("quote")}</Button>
            </span>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="t-label flex items-center gap-3 py-2 lg:hidden"
            >
              <span>{open ? t("close") : t("menu")}</span>
              <span className="relative block h-3 w-6" aria-hidden>
                <span className={`absolute inset-x-0 h-[1.5px] bg-current transition-all duration-500 ease-[var(--ease-expo)] ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute inset-x-0 h-[1.5px] bg-current transition-all duration-500 ease-[var(--ease-expo)] ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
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
        aria-hidden={!open}
        inert={!open}
        className="theme-dark fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-ink text-paper"
        style={{ visibility: "hidden", clipPath: "inset(0% 0% 100% 0%)" }}
      >
        <div className="container-x flex flex-1 flex-col justify-between gap-10 pb-8 pt-28">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-paper/15 border-y border-paper/15">
              {links.map((l, i) => (
                <li key={l.key} data-m>
                  <TLink href={l.href} onClick={close} aria-current={active(l.href) ? "page" : undefined} className="group/l flex items-baseline justify-between gap-4 py-4">
                    <span className="t-display !text-[clamp(2.2rem,11vw,5rem)] transition-colors group-hover/l:text-ember group-aria-[current=page]/l:text-ember">{t(l.key)}</span>
                    <span className="t-label text-concrete">0{i + 1}</span>
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
          <div data-m className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col items-start gap-3">
              <Button href="/contact" onClick={close}>{t("quote")}</Button>
              <button type="button" onClick={() => { close(); navigate(pathname, { locale: other }); }} lang={other} className="t-label py-2 text-concrete">{t("lang")}</button>
            </div>
            <div className="space-y-2 text-sm text-concrete">
              <a href={`mailto:${site.email}`} className="link-line block text-paper">{site.email}</a>
              <a href={`tel:${site.phoneHref}`} className="link-line block text-paper" dir="ltr">{site.phone}</a>
              <ExternalButton href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" variant="outline" className="mt-3 !py-3">WhatsApp</ExternalButton>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
