import Link from "next/link";

const looks = {
  primary: "bg-brand text-white hover:bg-brand-hover",
  secondary: "border border-line bg-paper text-ink hover:bg-mist",
};

type ButtonLinkProps = { href: string; look?: keyof typeof looks; children: React.ReactNode };

export function ButtonLink({ href, look = "primary", children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex h-11 items-center rounded-control px-5 font-medium transition-colors ${looks[look]}`}
    >
      {children}
    </Link>
  );
}
