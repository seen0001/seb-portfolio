"use client";

import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/motion/usePrefersReducedMotion";

type Props = {
  children: ReactNode;
  href: string;
  rel?: string;
  target?: string;
};

export function RollingLink({ children, href, rel, target }: Props) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <a className="group inline-flex font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg focus-visible:ring-offset-2 focus-visible:ring-offset-bg" href={href} rel={rel} target={target}>
      <span className="relative block h-[1em] overflow-hidden leading-none">
        <span className={prefersReducedMotion ? "block" : "block transition-transform duration-300 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full"}>{children}</span>
        <span aria-hidden="true" className={prefersReducedMotion ? "sr-only" : "absolute left-0 top-0 block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0"}>
          {children}
        </span>
      </span>
    </a>
  );
}
