import type { Metadata } from "next";
import Link from "next/link";
import { Invite } from "@/components/invite";
import { PageTop } from "@/components/page-top";
import { site } from "@/site";

export const metadata: Metadata = { title: "Pricing", description: site.pricing.intro };

export default function PricingPage() {
  const { title, intro, plans, questions } = site.pricing;

  return (
    <>
      <PageTop title={title} intro={intro} />

      <div className="grid divide-line border-b border-line text-center max-lg:divide-y lg:grid-cols-3 lg:divide-x">
        {plans.map((plan) => (
          <section key={plan.name} className={`flex flex-col px-6 py-12 ${plan.highlight ? "bg-accent" : ""}`}>
            <h2 className="text-2xl tracking-[-0.035em]">{plan.name}</h2>
            <p className={`mt-1 ${plan.highlight ? "" : "text-muted"}`}>{plan.text}</p>
            <p className="mt-10 text-8xl font-semibold leading-none tracking-[-0.06em]">{plan.price}</p>
            <p className={`mt-3 ${plan.highlight ? "" : "text-muted"}`}>{plan.unit}</p>
            <ul className={`mx-auto my-10 w-full max-w-[18rem] divide-y ${plan.highlight ? "divide-ink/20" : "divide-line"}`}>
              {plan.points.map((point) => (
                <li key={point} className="py-2.5">
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/contact" className={`button mx-auto mt-auto ${plan.highlight ? "button-ink" : "button-line"}`}>
              Choose {plan.name}
            </Link>
          </section>
        ))}
      </div>

      <section className="px-5 py-16 text-center md:px-8 md:py-24">
        <h2 className="title-lg">{questions.title}</h2>
        <div className="mx-auto mt-12 max-w-[44rem] divide-y divide-line rounded-xl border border-line">
          {questions.items.map((item) => (
            <details key={item.question} className="group">
              <summary className="relative cursor-pointer list-none rounded-xl px-12 py-5 text-lg font-medium tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="absolute right-5 top-6 size-5 fill-none stroke-current stroke-2 transition-transform group-open:rotate-45"
                >
                  <path d="M10 3v14M3 10h14" />
                </svg>
              </summary>
              <p className="mx-auto max-w-[32rem] text-balance px-5 pb-6 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <Invite />
    </>
  );
}
