import Link from "next/link";
import { site } from "@/site";

export function Footer() {
  return (
    <footer className="wrap flex flex-col items-center gap-3 pb-10 pt-14 text-center text-muted">
      <nav aria-label="Footer" className="flex flex-wrap justify-center">
        {[...site.nav, { label: "Contact", href: "/contact" }].map((item) => (
          <Link key={item.href} href={item.href} className="flex h-11 items-center rounded-control px-3 hover:text-ink">
            {item.label}
          </Link>
        ))}
      </nav>
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
