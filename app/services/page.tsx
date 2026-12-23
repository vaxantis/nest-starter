import type { Metadata } from "next";
import { Cover, type CoverLook } from "@/components/cover";
import { Invite } from "@/components/invite";
import { PageTop } from "@/components/page-top";
import { site } from "@/site";

export const metadata: Metadata = { title: "Services", description: site.services.intro };

const looks: CoverLook[] = ["accent", "ink", "tint"];

export default function ServicesPage() {
  const { title, intro, items, steps } = site.services;

  return (
    <>
      <PageTop title={title} intro={intro} />

      {items.map((service, index) => (
        <section key={service.title} className="grid border-b border-line md:grid-cols-2">
          <Cover
            word={service.cover}
            look={looks[index % looks.length]}
            className={`min-h-64 md:min-h-[26rem] ${index % 2 ? "md:order-last" : ""}`}
          />
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <h2 className="title-lg">{service.title}</h2>
            <p className="mt-4 max-w-[24rem] text-balance text-lg text-muted">{service.text}</p>
            <ul className="mt-7 flex flex-wrap justify-center gap-2 text-[15px]">
              {service.points.map((point) => (
                <li key={point} className="rounded-md border border-line px-3 py-1.5">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="px-5 py-16 text-center md:px-8 md:py-24">
        <h2 className="title-lg">{steps.title}</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
          {steps.items.map((step, index) => (
            <li key={step.title}>
              <span
                aria-hidden="true"
                className="mx-auto flex size-9 items-center justify-center rounded-md bg-accent font-semibold"
              >
                {index + 1}
              </span>
              <h3 className="title-sm mt-4">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-[20rem] text-balance text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Invite />
    </>
  );
}
