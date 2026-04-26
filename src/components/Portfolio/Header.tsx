"use client";

import { RollingLink } from "@/components/RollingLink";
import Link from "next/link";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50" data-header>
      <div className="flex items-center justify-between text-[0.85rem] font-medium uppercase py-5 px-4">
        <Link className="select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg focus-visible:ring-offset-2 focus-visible:ring-offset-bg" href="/">
          Sebastian Engelbreth
        </Link>
        <nav className="flex items-center gap-6">
          <RollingLink href="mailto:sebastian.engelbreth@outlook.dk" rel="noreferrer" target="_blank">
            Contact
          </RollingLink>
          <RollingLink href="https://www.linkedin.com/in/sebastian-elias-engelbreth/" rel="noreferrer" target="_blank">
            Linkedin
          </RollingLink>
        </nav>
      </div>
    </header>
  );
}
