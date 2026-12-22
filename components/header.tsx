import Link from "next/link";
import { site } from "@/site";

export function Header() {
  return (
    <header className="wrap flex flex-wrap items-center justify-between gap-x-6 py-3 sm:py-5">
      <Link href="/" className="flex h-11 items-center gap-2.5 text-lg font-semibold tracking-[-0.02em]">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="size-7 fill-brand">
          <path d="M0 0A100 100 0 0 1 100 100A100 100 0 0 1 0 0Z" />
        </svg>
        {site.name}
      </Link>
      <nav aria-label="Main" className="-mx-3 flex">
        {site.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex h-11 items-center rounded-control px-3 text-muted transition-colors hover:text-ink"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
