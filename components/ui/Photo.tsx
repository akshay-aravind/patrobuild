import type { CSSProperties } from "react";
import Image from "next/image";
import { images, type ImageKey } from "@/content/images";

type Props = {
  name: ImageKey;
  sizes: string;
  className?: string;
  priority?: boolean;
  position?: string;
  /** Wipe up and settle from a zoom when scrolled into view. */
  reveal?: boolean;
  /** Delay for the reveal, in ms. */
  delay?: number;
  /** Drift inside the frame while scrolling (percent of travel; 0 = off). */
  parallax?: number;
  /** Slow cinematic zoom drift (full-bleed backgrounds). */
  drift?: boolean;
  /** Subtle zoom on hover of the nearest .group/photo ancestor. */
  zoom?: boolean;
  /** Which side the warm light leak comes from. */
  light?: "right" | "left" | "low";
  alt?: string;
};

/** Monochrome photograph with a warm light leak and fine grain. Parent sets the aspect ratio. */
export default function Photo({ name, sizes, className = "", priority, position = "center", reveal = true, delay, parallax = 0, drift, zoom = true, light = "right", alt }: Props) {
  const img = images[name];
  const leak = light === "left" ? "cine-left" : light === "low" ? "cine-low" : "";
  const picture = (
    <Image
      src={img.src}
      alt={alt ?? img.alt}
      fill
      sizes={sizes}
      priority={priority}
      style={{ objectPosition: position }}
      className={`object-cover ${zoom ? "transition-transform duration-[1200ms] ease-[var(--ease-expo)] group-hover/photo:scale-[1.06]" : ""}`}
    />
  );
  return (
    <div
      data-reveal={reveal ? "photo" : undefined}
      style={delay ? ({ "--d": `${delay}ms` } as CSSProperties) : undefined}
      className={`cine ${leak} relative h-full w-full overflow-hidden ${className}`}
    >
      <div className={`cine-img absolute inset-0 ${drift ? "drift" : ""}`}>
        {parallax ? <div data-parallax={parallax}>{picture}</div> : picture}
      </div>
      <div aria-hidden className="cine-grain" />
    </div>
  );
}
