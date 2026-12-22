import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <section className="wrap pt-10 md:pt-16">
      <h1 className="title-xl">Page not found</h1>
      <p className="lede mt-6">It may have moved, or the link has a typo.</p>
      <div className="mt-8">
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </div>
    </section>
  );
}
