import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CheckList } from "@/components/check-list";
import { Closing } from "@/components/closing";
import { PageTop } from "@/components/page-top";
import { Section } from "@/components/section";
import { site } from "@/site";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  const { title, intro, plans, questions } = site.pricing;

  return (
    <>
      <PageTop title={title} intro={intro} />

      <div className="wrap mt-16 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <section
            key={plan.name}
            className={`flex flex-col items-center rounded-panel border p-8 text-center md:p-10 ${
              plan.highlight ? "border-brand bg-brand-tint" : "border-line"
            }`}
          >
            <h2 className="text-2xl">{plan.name}</h2>
            <p className="mt-2 text-muted">{plan.text}</p>
            <p className="mt-8 text-6xl font-semibold tracking-[-0.04em]">{plan.price}</p>
            <p className="mb-8 mt-2 text-muted">{plan.unit}</p>
            <CheckList items={plan.points} />
            <div className="mt-auto pt-10">
              <ButtonLink href="/contact" look={plan.highlight ? "primary" : "secondary"}>
                Choose {plan.name}
              </ButtonLink>
            </div>
          </section>
        ))}
      </div>

      <Section title={questions.title}>
        <div className="mx-auto max-w-[44rem] divide-y divide-line border-y border-line">
          {questions.items.map((item) => (
            <details key={item.question} className="group text-center">
              <summary className="relative cursor-pointer list-none rounded-control px-10 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="absolute right-1 top-6 size-5 fill-none stroke-brand stroke-2 transition-transform group-open:rotate-45"
                >
                  <path d="M10 3v14M3 10h14" />
                </svg>
              </summary>
              <p className="mx-auto max-w-[32rem] text-balance pb-6 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Closing />
    </>
  );
}
