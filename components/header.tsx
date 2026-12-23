"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { site } from "@/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  function closeOnEscape(event: React.KeyboardEvent) {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    button.current?.focus();
  }

  return (
    <header
      className="sticky top-0 z-20 border-b border-line bg-paper"
      onKeyDown={closeOnEscape}
    >
      <div className="mx-auto grid h-16 max-w-[1200px] grid-cols-[1fr_auto] items-center px-5 md:grid-cols-[1fr_auto_1fr] md:border-x md:border-line md:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex h-11 items-center gap-2.5 justify-self-start font-semibold tracking-[-0.02em]"
        >
          <span aria-hidden="true" className="grid size-6 grid-cols-2 grid-rows-2">
            <span className="bg-ink" />
            <span className="bg-accent" />
            <span className="col-span-2 bg-ink" />
          </span>
          {site.name}
        </Link>

        <nav aria-label="Main" className="flex max-md:hidden">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current(item.href)}
              className="flex h-11 items-center rounded-md px-3 text-[15px] text-muted transition-colors hover:text-ink aria-[current]:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="flex h-9 items-center justify-self-end rounded-md bg-ink px-4 text-[15px] font-medium text-white hover:bg-ink/85 max-md:hidden"
        >
          Contact
        </Link>

        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="h-11 rounded-md border border-line px-4 font-medium md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav id="menu" aria-label="Menu" hidden={!open} className="absolute inset-x-0 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-paper md:hidden">
        {[...site.nav, { label: "Contact", href: "/contact" }].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current(item.href)}
            onClick={() => setOpen(false)}
            className="block border-b border-line px-5 py-4 text-center text-lg font-medium -outline-offset-2 last:border-0 aria-[current]:bg-mist"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
