import Link from "next/link";
import { site } from "@/site";

export function Footer() {
  return (
    <footer className="wrap mt-24 text-muted md:mt-32">
      <div className="flex flex-col gap-4 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <nav aria-label="Footer" className="-mx-3 flex flex-wrap">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="flex h-11 items-center rounded-control px-3 hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
