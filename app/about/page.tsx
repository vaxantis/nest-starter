import type { Metadata } from "next";
import { Mosaic } from "@/components/mosaic";
import { site } from "@/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const { title, intro, values } = site.about;

  return (
    <>
      <section className="wrap pt-10 md:pt-16">
        <h1 className="title-xl max-w-[14ch]">{title}</h1>
        <p className="lede mt-6 max-w-prose">{intro}</p>
        <Mosaic seed={5} tiles={24} tilesOnPhone={12} className="mt-12 grid-cols-4 md:mt-16 md:grid-cols-8" />
      </section>

      <section className="wrap section grid gap-x-10 gap-y-12 md:grid-cols-3">
        {values.map((value) => (
          <div key={value.title}>
            <h2 className="text-2xl">{value.title}</h2>
            <p className="mt-3 text-muted">{value.text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
