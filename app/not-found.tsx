import type { Metadata } from "next";
import Link from "next/link";
import { Cover } from "@/components/cover";
import { PageTop } from "@/components/page-top";

export const metadata: Metadata = { title: "Page not found", alternates: { canonical: null } };

export default function NotFound() {
  return (
    <>
      <PageTop title="This page doesn’t exist" intro="It may have moved, or the link has a typo.">
        <Link href="/" className="button button-ink mt-8">
          Go to the home page
        </Link>
      </PageTop>
      <Cover word="404" look="accent" className="h-[46vw] max-h-[30rem]" />
    </>
  );
}
