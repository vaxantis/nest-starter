import Link from "next/link";
import { site } from "@/site";

/** The last block on a page: an invitation to get in touch. */
export function Invite() {
  return (
    <section className="border-t border-line bg-accent px-5 py-20 text-center md:px-8 md:py-28">
      <h2 className="title-lg">{site.closing.title}</h2>
      <p className="mt-4 text-balance text-lg md:text-xl">{site.closing.text}</p>
      <Link href="/contact" className="button mt-8 bg-ink text-white hover:bg-white hover:text-ink">
        Get in touch
      </Link>
    </section>
  );
}
