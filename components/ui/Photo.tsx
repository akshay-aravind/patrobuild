"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { images, type ImageKey } from "@/content/images";
import { prefersReducedMotion } from "@/lib/lenis";

type Props = {
  name: ImageKey;
  sizes: string;
  className?: string;
  priority?: boolean;
  position?: string;
  /** Clip-path wipe + settle on first scroll into view. */
  reveal?: boolean;
  /** Subtle zoom on hover of the nearest .group/photo ancestor. */
  zoom?: boolean;
  /** Which side the warm light leak comes from. */
  light?: "right" | "left" | "low";
  /** Slow cinematic drift (hero-scale images). */
  drift?: boolean;
  alt?: string;
};

/** Cinematic photograph: monochrome, high contrast, warm light leak and fine grain. Parent sets the aspect ratio. */
export default function Photo({ name, sizes, className = "", priority, position = "center", reveal = true, zoom = true, light = "right", drift, alt }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const img = images[name];

  useEffect(() => {
    const el = wrap.current;
    if (!el || !reveal || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const inner = el.querySelector<HTMLElement>(".cine-img");
    gsap.set(el, { clipPath: "inset(100% 0% 0% 0%)" });
    if (inner) gsap.set(inner, { scale: 1.2 });
    const tl = gsap.timeline({ paused: true });
    tl.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.out" });
    if (inner) tl.to(inner, { scale: 1, duration: 1.8, ease: "expo.out" }, 0);
    const st = ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => tl.play() });
    return () => {
      st.kill();
      tl.kill();
    };
  }, [reveal]);

  const leak = light === "left" ? "cine-left" : light === "low" ? "cine-low" : "";

  return (
    <div ref={wrap} className={`cine ${leak} relative h-full w-full overflow-hidden ${className}`}>
      <div className={`cine-img absolute inset-0 ${drift ? "cine-drift [animation:drift_24s_ease-in-out_infinite_alternate]" : ""}`}>
        <Image
          src={img.src}
          alt={alt ?? img.alt}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectPosition: position }}
          className={`object-cover ${zoom ? "transition-transform duration-[1400ms] ease-[var(--ease-expo)] group-hover/photo:scale-[1.05]" : ""}`}
        />
      </div>
      <div aria-hidden className="cine-grain" />
    </div>
  );
}
