import Image from "next/image";
import { images, type ImageKey } from "@/content/images";

type Props = {
  name: ImageKey;
  sizes: string;
  className?: string;
  priority?: boolean;
  position?: string;
  /** Subtle zoom on hover of the nearest .group/photo ancestor. */
  zoom?: boolean;
  /** Which side the warm light leak comes from. */
  light?: "right" | "left" | "low";
  alt?: string;
};

/** Monochrome photograph with a warm light leak and fine grain. Parent sets the aspect ratio. */
export default function Photo({ name, sizes, className = "", priority, position = "center", zoom = true, light = "right", alt }: Props) {
  const img = images[name];
  const leak = light === "left" ? "cine-left" : light === "low" ? "cine-low" : "";
  return (
    <div className={`cine ${leak} relative h-full w-full overflow-hidden ${className}`}>
      <div className="cine-img absolute inset-0">
        <Image
          src={img.src}
          alt={alt ?? img.alt}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectPosition: position }}
          className={`object-cover ${zoom ? "transition-transform duration-700 ease-[var(--ease-expo)] group-hover/photo:scale-[1.04]" : ""}`}
        />
      </div>
      <div aria-hidden className="cine-grain" />
    </div>
  );
}
