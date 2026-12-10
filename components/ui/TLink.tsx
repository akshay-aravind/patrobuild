"use client";

import type { ComponentProps, MouseEvent } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useNavigate } from "@/components/motion/PageTransition";

type Props = ComponentProps<typeof Link>;

/** Locale-aware internal link that routes through the page wipe. Modifier clicks, new tabs and same-page links behave natively. */
export default function TLink({ href, onClick, ...rest }: Props) {
  const navigate = useNavigate();
  const pathname = usePathname();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!navigate || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (typeof href !== "string" || /^(https?:|mailto:|tel:|#)/.test(href) || rest.target === "_blank") return;
    const path = href.split(/[?#]/)[0] || "/";
    if (path === pathname) return; // same page (maybe a new query or hash): no wipe
    e.preventDefault();
    navigate(href);
  };
  return <Link href={href} onClick={handle} {...rest} />;
}
