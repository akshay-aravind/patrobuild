"use client";

import type { ReactNode, ComponentProps } from "react";
import TLink from "./TLink";

type Variant = "solid" | "dark" | "outline" | "light";
/** magnetic: leans toward the mouse pointer (see MotionRoot). */
type Common = { variant?: Variant; children: ReactNode; className?: string; arrow?: boolean; magnetic?: boolean };
type AsLink = Common & { href: string } & Omit<ComponentProps<typeof TLink>, "href" | "children" | "className">;
type AsButton = Common & { href?: undefined } & Omit<ComponentProps<"button">, "children" | "className">;

const base =
  "group/btn relative inline-flex items-center justify-between gap-6 overflow-hidden px-6 py-4 font-mono text-[0.72rem] uppercase tracking-[0.14em] leading-none select-none transition-colors duration-500 ease-[var(--ease-expo)] disabled:opacity-60";

// bg / text / wipe (the layer that slides in on hover) / hover text
const variants: Record<Variant, { cls: string; wipe: string }> = {
  solid: { cls: "bg-ember text-ink hover:text-paper", wipe: "bg-ink" },
  dark: { cls: "bg-ink text-paper hover:text-ink", wipe: "bg-ember" },
  light: { cls: "bg-paper text-ink hover:text-paper", wipe: "bg-ink" },
  outline: { cls: "border border-current text-inherit hover:text-[var(--bg)]", wipe: "bg-[var(--fg)]" },
};

function Arrow() {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden className="shrink-0 transition-transform duration-500 ease-[var(--ease-expo)] group-hover/btn:translate-x-1 rtl:-scale-x-100 rtl:group-hover/btn:-translate-x-1">
      <path d="M0 6h16M11 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Square-cornered action: an ink/orange wipe slides up on hover. */
export default function Button(props: AsLink | AsButton) {
  const { variant = "solid", children, className = "", arrow = true, magnetic, ...rest } = props;
  const mag = magnetic ? { "data-magnetic": "" } : {};
  const v = variants[variant];
  const inner = (
    <>
      <span aria-hidden className={`absolute inset-0 translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0 ${v.wipe}`} />
      <span className="relative">{children}</span>
      {arrow && <span className="relative"><Arrow /></span>}
    </>
  );
  const cls = `${base} ${v.cls} ${className}`;
  if (rest.href !== undefined) {
    const { href, ...linkRest } = rest as Omit<AsLink, keyof Common>;
    return (
      <TLink href={href} className={cls} {...mag} {...linkRest}>
        {inner}
      </TLink>
    );
  }
  return (
    <button className={cls} {...mag} {...(rest as Omit<AsButton, keyof Common>)}>
      {inner}
    </button>
  );
}

/** Plain anchor styled as a button: same-page hashes, mailto:, tel:, wa.me. */
export function ExternalButton({ href, children, variant = "solid", className = "", arrow = true, magnetic, ...rest }: Common & { href: string } & Omit<ComponentProps<"a">, "children" | "className" | "href">) {
  const v = variants[variant];
  return (
    <a href={href} className={`${base} ${v.cls} ${className}`} {...(magnetic ? { "data-magnetic": "" } : {})} {...rest}>
      <span aria-hidden className={`absolute inset-0 translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0 ${v.wipe}`} />
      <span className="relative">{children}</span>
      {arrow && <span className="relative"><Arrow /></span>}
    </a>
  );
}
