import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { Mosaic } from "@/components/mosaic";
import { PageTop } from "@/components/page-top";
import { site } from "@/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const { title, intro, values } = site.about;

  return (
    <>
      <PageTop title={title} intro={intro} />
      <div className="wrap mt-16">
        <Mosaic seed={5} tiles={24} tilesOnPhone={12} className="grid-cols-4 md:grid-cols-8" />
      </div>
      <div className="wrap mt-16 grid gap-10 text-center md:mt-24 md:grid-cols-3">
        {values.map((value) => (
          <section key={value.title}>
            <h2 className="text-2xl">{value.title}</h2>
            <p className="mx-auto mt-3 max-w-[22rem] text-balance text-muted">{value.text}</p>
          </section>
        ))}
      </div>
      <Closing />
    </>
  );
}
