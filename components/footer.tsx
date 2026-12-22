import Link from "next/link";
import { site } from "@/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-2 px-5 py-8 text-[15px] text-muted md:flex-row md:justify-between md:border-x md:border-line md:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <nav aria-label="Footer" className="-mx-3 flex flex-wrap justify-center">
          {[...site.nav, { label: "Contact", href: "/contact" }].map((item) => (
            <Link key={item.href} href={item.href} className="flex h-11 items-center rounded-md px-3 hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
