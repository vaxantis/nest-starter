import type { Metadata } from "next";
import { Cover } from "@/components/cover";
import { Invite } from "@/components/invite";
import { PageTop } from "@/components/page-top";
import { site } from "@/site";

export const metadata: Metadata = { title: "About", description: site.about.intro };

export default function AboutPage() {
  const { title, intro, cover, values } = site.about;

  return (
    <>
      <PageTop title={title} intro={intro} />
      <Cover word={cover} look="ink" className="h-[46vw] max-h-[30rem]" />
      <div className="grid divide-line text-center max-md:divide-y md:grid-cols-3 md:divide-x">
        {values.map((value) => (
          <section key={value.title} className="px-6 py-14 md:py-20">
            <h2 className="text-2xl tracking-[-0.035em]">{value.title}</h2>
            <p className="mx-auto mt-3 max-w-[20rem] text-balance text-muted">{value.text}</p>
          </section>
        ))}
      </div>
      <Invite />
    </>
  );
}
