"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { lenisRef, motionOn } from "@/lib/motion";

type Navigate = (href: string, opts?: { locale?: "en" | "ar"; replace?: boolean }) => void;
const Ctx = createContext<Navigate | null>(null);

/** Returns the transition-aware navigate, or null outside the provider. */
export const useNavigate = () => useContext(Ctx);

const COVER = 0.42;
const REVEAL = 0.6;
/** Safety net only: lift the panel even if the route never reports in. */
const MAX_WAIT = 7000;

// Survives a remount of the layout (switching language swaps the [locale] root layout), so the
// new instance can pick up a wipe the old one started.
let carry = false;

/**
 * Route change as a quick panel wipe: an ink panel with an orange leading edge sweeps up over
 * the page (0.42s), the route swaps underneath, then the panel sweeps off the top (0.6s).
 * Routes are prefetched, so the swap itself is near-instant.
 */
export default function PageTransition({ children, brand }: { children: ReactNode; brand: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const panel = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  const fallback = useRef<number>(0);

  const reveal = useCallback(() => {
    const el = panel.current;
    window.clearTimeout(fallback.current);
    carry = false;
    if (!el) return;
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    gsap.to(el, {
      yPercent: -100,
      duration: REVEAL,
      ease: "expo.inOut",
      onComplete: () => {
        gsap.set(el, { y: 0, yPercent: 100, visibility: "hidden", pointerEvents: "none" });
        pending.current = false;
        lenisRef.current?.start();
      },
    });
  }, []);

  // Mounted mid-wipe (language switch remounted the layout): start covered, then uncover.
  useLayoutEffect(() => {
    const el = panel.current;
    if (!carry || !el) return;
    pending.current = true;
    gsap.set(el, { visibility: "visible", pointerEvents: "auto", y: 0, yPercent: 0 });
    requestAnimationFrame(reveal);
  }, [reveal]);

  // The new route has rendered: uncover it.
  useEffect(() => {
    if (pending.current) reveal();
  }, [pathname, locale, reveal]);

  const navigate = useCallback<Navigate>(
    (href, opts) => {
      let went = false;
      const go = () => {
        if (went) return;
        went = true;
        const o = opts?.locale ? { locale: opts.locale } : undefined;
        if (opts?.replace) router.replace(href, o);
        else router.push(href, o);
      };
      const el = panel.current;
      if (!el || !motionOn()) return go();
      if (pending.current) return;
      pending.current = true;
      carry = true;
      lenisRef.current?.stop();
      // y:0 matters: GSAP reads the SSR translateY(100%) as a pixel offset and would stack it.
      gsap.set(el, { visibility: "visible", pointerEvents: "auto", y: 0, yPercent: 100 });
      gsap.to(el, { yPercent: 0, duration: COVER, ease: "expo.in", onComplete: go });
      // Navigation must never wait on animation frames (hidden tab, throttled rAF).
      window.setTimeout(go, COVER * 1000 + 120);
      fallback.current = window.setTimeout(reveal, MAX_WAIT);
    },
    [router, reveal],
  );

  return (
    <Ctx.Provider value={navigate}>
      {children}
      <div
        ref={panel}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center bg-ink"
        style={{ visibility: "hidden", transform: "translateY(100%)" }}
      >
        <span className="absolute inset-x-0 top-0 h-1 bg-ember" />
        <span className="font-mono text-xs tracking-[0.4em] text-ember">{brand}</span>
      </div>
    </Ctx.Provider>
  );
}
