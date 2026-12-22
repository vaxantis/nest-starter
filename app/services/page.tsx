import type { Metadata } from "next";
import { CheckList } from "@/components/check-list";
import { Closing } from "@/components/closing";
import { Mosaic } from "@/components/mosaic";
import { PageTop } from "@/components/page-top";
import { Section } from "@/components/section";
import { site } from "@/site";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  const { title, intro, items, steps } = site.services;

  return (
    <>
      <PageTop title={title} intro={intro} />

      <div className="wrap mt-16 space-y-20 md:space-y-28">
        {items.map((service, index) => (
          <section key={service.title} className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
            <Mosaic seed={21 + index} tiles={12} className={`grid-cols-4 ${index % 2 ? "md:order-last" : ""}`} />
            <div className="text-center">
              <h2 className="title-lg">{service.title}</h2>
              <p className="lede mx-auto mb-8 mt-4 max-w-[28rem] text-balance">{service.text}</p>
              <CheckList items={service.points} />
            </div>
          </section>
        ))}
      </div>

      <Section title={steps.title}>
        <ol className="grid gap-10 text-center md:grid-cols-3">
          {steps.items.map((step, index) => (
            <li key={step.title}>
              <span aria-hidden="true" className="text-6xl font-semibold tracking-[-0.04em] text-brand">
                {index + 1}
              </span>
              <h3 className="mt-4 text-2xl">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-[22rem] text-balance text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Closing />
    </>
  );
}
