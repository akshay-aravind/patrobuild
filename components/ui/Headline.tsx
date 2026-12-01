"use client";

import { useEffect, useRef, type ElementType } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/lenis";

type Props = {
  lines: string[];
  as?: ElementType;
  className?: string;
  /** Play at once (hero) instead of on scroll-into-view. */
  immediate?: boolean;
  delay?: number;
  /** Index of the line whose text uses the italic serif accent. */
  accentLine?: number;
};

/** Line-by-line masked slide-up. Each line sits in an overflow mask; screen readers get the full sentence. */
export default function Headline({ lines, as: Tag = "h2", className = "", immediate, delay = 0, accentLine }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const inner = el.querySelectorAll<HTMLElement>("[data-line]");
    if (prefersReducedMotion()) {
      gsap.set(inner, { clearProps: "transform" });
      return;
    }
    const tween = gsap.fromTo(inner, { yPercent: 110, y: 0 }, { yPercent: 0, duration: 1.25, ease: "expo.out", stagger: 0.12, delay, paused: true, immediateRender: true });
    if (immediate) {
      tween.play();
      return () => {
        tween.kill();
      };
    }
    const st = ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => tween.play() });
    return () => {
      st.kill();
      tween.kill();
    };
  }, [lines, immediate, delay]);

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, i) => (
        <span key={i} aria-hidden className="block overflow-hidden pb-[0.12em] [margin-bottom:-0.12em]">
          <span data-line style={{ transform: "translateY(110%)" }} className={`block will-change-transform ${accentLine === i ? "t-serif" : ""}`}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
