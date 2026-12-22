import { ButtonLink } from "@/components/button-link";
import { Closing } from "@/components/closing";
import { ColourPicker } from "@/components/colour-picker";
import { Mosaic } from "@/components/mosaic";
import { PageTop } from "@/components/page-top";
import { ProjectGrid } from "@/components/project-grid";
import { Section } from "@/components/section";
import { projects } from "@/content/work";
import { site } from "@/site";

export default function HomePage() {
  const { title, intro, services, colours, work } = site.home;

  return (
    <>
      <PageTop title={title} intro={intro}>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/contact" look="sky">
            Get in touch
          </ButtonLink>
          <ButtonLink href="/work" look="outline">
            See the work
          </ButtonLink>
        </div>
      </PageTop>

      <Section title={services.title} intro={services.intro}>
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
          {site.services.items.map((service, index) => (
            <li key={service.title} className="text-center">
              <Mosaic seed={21 + index} tiles={6} className="grid-cols-3" />
              <h3 className="mt-6 text-xl">{service.title}</h3>
              <p className="mt-2 text-balance text-muted">{service.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <ButtonLink href="/services" look="secondary">
            All services
          </ButtonLink>
        </div>
      </Section>

      {/* Handy while you set up the site. Remove this section before you launch. */}
      <Section title={colours.title} intro={colours.intro}>
        <ColourPicker />
      </Section>

      <Section title={work.title} intro={work.intro}>
        <ProjectGrid items={projects.slice(0, 2)} />
        <div className="mt-12 text-center">
          <ButtonLink href="/work" look="secondary">
            All projects
          </ButtonLink>
        </div>
      </Section>

      <Closing />
    </>
  );
}
