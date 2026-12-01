"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/lenis";

/** Fade-and-rise on scroll. Pass `stagger` to animate direct children in sequence. */
export default function Reveal({ children, as: Tag = "div", className = "", delay = 0, y = 28, stagger, immediate }: { children: ReactNode; as?: ElementType; className?: string; delay?: number; y?: number; stagger?: number; immediate?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const targets = stagger ? Array.from(el.children) : el;
    gsap.set(targets, { opacity: 0, y });
    const tween = gsap.to(targets, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", delay, stagger: stagger ?? 0, paused: true });
    if (immediate) {
      tween.play();
      return () => {
        tween.kill();
      };
    }
    const st = ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => tween.play() });
    return () => {
      st.kill();
      tween.kill();
    };
  }, [delay, y, stagger, immediate]);
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
