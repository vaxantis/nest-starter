import { ButtonLink } from "@/components/button-link";
import { Mosaic } from "@/components/mosaic";
import { site } from "@/site";

export default function HomePage() {
  const { title, intro, services, about, questions, closing } = site.home;

  return (
    <>
      <section className="wrap pt-10 md:pt-16">
        <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1.9fr_1fr]">
          <h1 className="title-xl">{title}</h1>
          <div>
            <p className="lede">{intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Get in touch</ButtonLink>
              <ButtonLink href="/#services" look="secondary">
                See what we do
              </ButtonLink>
            </div>
          </div>
        </div>
        <Mosaic seed={7} tiles={48} tilesOnPhone={20} className="mt-12 grid-cols-4 md:mt-16 md:grid-cols-12" />
      </section>

      <section id="services" className="wrap section scroll-mt-4">
        <h2 className="title-lg">{services.title}</h2>
        <ul className="mt-10 grid gap-x-6 gap-y-12 md:mt-14 md:grid-cols-3">
          {services.items.map((service, index) => (
            <li key={service.title}>
              <Mosaic seed={21 + index} tiles={6} className="grid-cols-3" />
              <h3 className="mt-6 text-xl">{service.title}</h3>
              <p className="mt-2 text-muted">{service.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section bg-mist py-20 md:py-28">
        <div className="wrap grid items-center gap-12 md:grid-cols-2 lg:gap-20">
          <Mosaic seed={12} tiles={16} className="grid-cols-4" />
          <div>
            <h2 className="title-lg">{about.title}</h2>
            <p className="lede mt-6">{about.text}</p>
            <div className="mt-8">
              <ButtonLink href="/about" look="secondary">
                More about us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <h2 className="title-lg">{questions.title}</h2>
        <div className="divide-y divide-line border-y border-line">
          {questions.items.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-control py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-5 shrink-0 fill-none stroke-brand stroke-2 transition-transform group-open:rotate-45"
                >
                  <path d="M10 3v14M3 10h14" />
                </svg>
              </summary>
              <p className="max-w-prose pb-6 pr-10 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="grid items-center gap-10 rounded-panel bg-brand-tint p-8 md:grid-cols-[1.4fr_1fr] md:p-14">
          <div>
            <h2 className="title-lg">{closing.title}</h2>
            <p className="lede mt-4">{closing.text}</p>
            <div className="mt-8">
              <ButtonLink href="/contact">Get in touch</ButtonLink>
            </div>
          </div>
          <Mosaic seed={33} tiles={9} className="grid-cols-3 max-md:hidden" />
        </div>
      </section>
    </>
  );
}
