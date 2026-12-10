"use client";

import { useEffect, useLayoutEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "@/i18n/navigation";
import { isFinePointer, lenisRef, motionOn } from "@/lib/motion";

/**
 * One place for the site's motion, driven by data attributes so sections stay server components:
 *   data-reveal / data-stagger  → .is-in when scrolled into view (CSS does the animation)
 *   data-parallax="6"           → image drifts inside its frame while scrolling
 *   data-scroll-out             → hero content lifts and fades as you scroll past
 *   data-marquee                → endless band that speeds up and leans while you scroll
 *   data-count="30"             → number counts up when it enters
 *   data-draw                   → line scales in, tied to scroll position
 *   data-fill                   → footer wordmark fills with orange, tied to scroll position
 *   data-magnetic               → element leans toward the pointer (mouse only)
 *   data-pointer-glow           → orange light follows the pointer across the section (mouse only)
 * Lenis gives wheel scrolling inertia on desktop; touch scrolling stays native.
 */
export default function MotionRoot() {
  const pathname = usePathname();

  // Switching language remounts the root layout and React rewrites <html class>, dropping the
  // class the boot script added. If motion was already running, put it back before paint.
  useLayoutEffect(() => {
    const booted = (window as Window & { __pbMotion?: boolean }).__pbMotion;
    if (booted && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("motion");
    }
  }, []);

  // Lenis + ticker: once per mount of the layout.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    (window as Window & { __pbMotion?: boolean }).__pbMotion = true;
    if (!motionOn()) return;
    const lenis = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      anchors: { offset: -80 },
      allowNestedScroll: true,
      prevent: (node) => !!node.closest?.("#site-menu, select, textarea"),
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Per-route wiring.
  useEffect(() => {
    if (!motionOn()) return;
    const cleanups: Array<() => void> = [];
    const q = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T & HTMLElement>(s));

    // Reveals
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    const pending = q("[data-reveal]:not(.is-in), [data-stagger]:not(.is-in)");
    pending.forEach((el) => io.observe(el));
    // A fast fling can carry an element from below the fold to above it between two frames,
    // which the observer never reports. Sweep for anything already passed and show it.
    let sweepRaf = 0;
    const sweep = () => {
      cancelAnimationFrame(sweepRaf);
      sweepRaf = requestAnimationFrame(() => {
        const edge = window.innerHeight * 0.94;
        for (const el of pending) {
          if (el.classList.contains("is-in")) continue;
          if (el.getBoundingClientRect().top < edge) {
            el.classList.add("is-in");
            io.unobserve(el);
          }
        }
      });
    };
    window.addEventListener("scroll", sweep, { passive: true });
    cleanups.push(() => {
      io.disconnect();
      cancelAnimationFrame(sweepRaf);
      window.removeEventListener("scroll", sweep);
    });

    const ctx = gsap.context(() => {
      // Parallax inside photo frames
      q("[data-parallax]").forEach((el) => {
        const amt = Number(el.dataset.parallax) || 6;
        gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // Hero: content lifts away, image pushes in
      q("[data-scroll-out]").forEach((el) => {
        const section = el.closest("section");
        gsap.to(el, { yPercent: -18, opacity: 0.15, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true } });
      });
      q("[data-scroll-zoom]").forEach((el) => {
        gsap.to(el, { scale: 1.12, ease: "none", scrollTrigger: { trigger: el.closest("section"), start: "top top", end: "bottom top", scrub: true } });
      });

      // Marquee: endless loop; scrolling speeds it up and leans it
      q("[data-marquee]").forEach((track) => {
        const loop = gsap.fromTo(track, { xPercent: 0 }, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
        const skew = gsap.quickTo(track, "skewX", { duration: 0.5, ease: "power3" });
        ScrollTrigger.create({
          trigger: track,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            gsap.to(loop, { timeScale: 1 + Math.min(Math.abs(v) / 260, 5), duration: 0.25, overwrite: true });
            skew(gsap.utils.clamp(-7, 7, v / -300));
          },
          onLeave: () => loop.pause(),
          onEnterBack: () => loop.resume(),
          onEnter: () => loop.resume(),
          onLeaveBack: () => loop.pause(),
        });
        // ease the speed back to a calm drift when scrolling stops
        const settle = () => {
          gsap.to(loop, { timeScale: 1, duration: 1.2, ease: "power2.out", overwrite: true });
          skew(0);
        };
        ScrollTrigger.addEventListener("scrollEnd", settle);
        cleanups.push(() => ScrollTrigger.removeEventListener("scrollEnd", settle));
      });

      // Count-up numbers
      q("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count) || 0;
        const pad = el.textContent?.trim().length ?? 2;
        const o = { v: 0 };
        el.textContent = "0".padStart(pad, "0");
        gsap.to(o, {
          v: to,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => void (el.textContent = String(Math.round(o.v)).padStart(pad, "0")),
        });
      });

      // Lines that draw with scroll
      q("[data-draw]").forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el.closest("section") ?? el, start: "top 70%", end: "center 45%", scrub: 0.6 } });
      });

      // Footer wordmark fill
      q("[data-fill]").forEach((el) => {
        gsap.fromTo(el, { "--fill": 0 }, { "--fill": 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.4 } });
      });
    });
    cleanups.push(() => ctx.revert());

    // Pointer-driven effects (mouse only)
    if (isFinePointer()) {
      q("[data-magnetic]").forEach((el) => {
        const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
        const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.28);
          y((e.clientY - r.top - r.height / 2) * 0.38);
        };
        const leave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.45)", overwrite: true });
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
          gsap.set(el, { clearProps: "transform" });
        });
      });

      q("[data-pointer-glow]").forEach((section) => {
        const glow = section.querySelector<HTMLElement>(".hero-glow");
        if (!glow) return;
        const gx = gsap.quickTo(glow, "--gx", { duration: 1.2, ease: "power3" });
        const gy = gsap.quickTo(glow, "--gy", { duration: 1.2, ease: "power3" });
        const img = section.querySelector<HTMLElement>("[data-pointer-shift]");
        const ix = img ? gsap.quickTo(img, "x", { duration: 1.4, ease: "power3" }) : null;
        const iy = img ? gsap.quickTo(img, "y", { duration: 1.4, ease: "power3" }) : null;
        const move = (e: PointerEvent) => {
          const r = section.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          gx(px * 100);
          gy(py * 100);
          ix?.((0.5 - px) * 28);
          iy?.((0.5 - py) * 18);
        };
        section.addEventListener("pointermove", move);
        cleanups.push(() => section.removeEventListener("pointermove", move));
      });
    }

    // Layout settles after images and fonts; keep trigger positions honest.
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    cleanups.push(() => window.clearTimeout(refresh));

    return () => cleanups.forEach((c) => c());
  }, [pathname]);

  return null;
}
