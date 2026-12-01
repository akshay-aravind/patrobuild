"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname, useRouter } from "@/i18n/navigation";
import { lenisRef, prefersReducedMotion } from "@/lib/lenis";

type Ctx = { navigate: (href: string, opts?: { locale?: "en" | "ar" }) => void };
const TransitionCtx = createContext<Ctx>({ navigate: () => {} });
export const useTransition = () => useContext(TransitionCtx);

/** Panel wipe between routes. Covers the screen, swaps the route, then uncovers. */
export default function TransitionProvider({ children, brand }: { children: ReactNode; brand: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  const fallback = useRef<number | null>(null);

  const reveal = useCallback(() => {
    const el = panel.current;
    if (!el) return;
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
    gsap.to(el, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.9,
      ease: "expo.inOut",
      delay: 0.1,
      onComplete: () => {
        gsap.set(el, { clipPath: "inset(100% 0% 0% 0%)", visibility: "hidden" });
        pending.current = false;
        lenisRef.current?.start();
      },
    });
  }, []);

  useEffect(() => {
    if (pending.current) {
      if (fallback.current) window.clearTimeout(fallback.current);
      reveal();
    }
  }, [pathname, reveal]);

  const navigate = useCallback<Ctx["navigate"]>(
    (href, opts) => {
      if (pending.current) return;
      const go = () => router.push(href, opts?.locale ? { locale: opts.locale } : undefined);
      const el = panel.current;
      if (!el || prefersReducedMotion()) return go();
      pending.current = true;
      lenisRef.current?.stop();
      gsap.set(el, { visibility: "visible", clipPath: "inset(100% 0% 0% 0%)" });
      gsap.to(el, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.8,
        ease: "expo.inOut",
        onComplete: go,
      });
      fallback.current = window.setTimeout(reveal, 4000);
    },
    [router, reveal],
  );

  return (
    <TransitionCtx.Provider value={{ navigate }}>
      {children}
      <div
        ref={panel}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center bg-ink"
        style={{ clipPath: "inset(100% 0% 0% 0%)", visibility: "hidden" }}
      >
        <span className="font-mono text-xs tracking-[0.4em] text-ember">{brand}</span>
        <span className="absolute inset-x-0 top-1/2 h-px bg-ember" />
      </div>
    </TransitionCtx.Provider>
  );
}
