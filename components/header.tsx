"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <header
      className="on-sky absolute inset-x-0 top-0 z-10 text-white"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <div className="wrap grid grid-cols-[1fr_auto] items-center py-4 md:grid-cols-[1fr_auto_1fr] md:py-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex h-11 items-center gap-2.5 justify-self-start text-lg font-semibold tracking-[-0.02em]"
        >
          <svg aria-hidden="true" viewBox="0 0 100 100" className="size-7 fill-white">
            <path d="M0 0A100 100 0 0 1 100 100A100 100 0 0 1 0 0Z" />
          </svg>
          {site.name}
        </Link>

        <nav aria-label="Main" className="flex max-md:hidden">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current(item.href)}
              className="flex h-11 items-center rounded-control px-3 underline-offset-8 hover:underline aria-[current]:underline lg:px-4"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="flex h-11 items-center justify-self-end rounded-control bg-white px-5 font-medium text-ink transition-colors hover:bg-brand-tint max-md:hidden"
        >
          Contact
        </Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="h-11 rounded-control bg-white px-5 font-medium text-ink md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav id="menu" aria-label="Menu" hidden={!open} className="mx-5 rounded-card bg-white p-3 text-center text-ink md:hidden">
        {[...site.nav, { label: "Contact", href: "/contact" }].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current(item.href)}
            onClick={() => setOpen(false)}
            className="block rounded-control py-3 text-xl font-medium aria-[current]:bg-brand-tint"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
