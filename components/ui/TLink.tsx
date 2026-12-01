"use client";

import type { ComponentProps, MouseEvent } from "react";
import { Link } from "@/i18n/navigation";
import { useTransition } from "@/components/providers/Transition";

type Props = ComponentProps<typeof Link>;

/** Locale-aware link that routes through the panel-wipe transition. */
export default function TLink({ href, onClick, ...rest }: Props) {
  const { navigate } = useTransition();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (typeof href !== "string" || /^(https?:|mailto:|tel:|#)/.test(href) || rest.target === "_blank") return;
    e.preventDefault();
    navigate(href);
  };
  return <Link href={href} onClick={handle} {...rest} />;
}
