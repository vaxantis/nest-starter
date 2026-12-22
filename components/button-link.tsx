import Link from "next/link";

const looks = {
  primary: "bg-brand text-white hover:bg-brand-hover",
  secondary: "border border-line bg-paper text-ink hover:bg-mist",
  sky: "bg-white text-ink hover:bg-brand-tint",
  outline: "border border-white text-white hover:bg-brand-hover",
};

type ButtonLinkProps = { href: string; look?: keyof typeof looks; children: React.ReactNode };

export function ButtonLink({ href, look = "primary", children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center rounded-control px-6 font-medium transition-colors ${looks[look]}`}
    >
      {children}
    </Link>
  );
}
