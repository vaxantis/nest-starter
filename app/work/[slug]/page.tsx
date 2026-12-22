import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { Mosaic } from "@/components/mosaic";
import { PageTop } from "@/components/page-top";
import { projects } from "@/content/work";

type Props = PageProps<"/work/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.title, description: project?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <PageTop title={project.title} intro={project.summary} />
      <article className="wrap mt-16">
        <Mosaic seed={project.seed} tiles={32} tilesOnPhone={16} className="grid-cols-4 md:grid-cols-8" />
        <div className="prose mt-14">
          {project.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
      <div className="wrap mt-14 flex flex-wrap justify-center gap-3">
        <ButtonLink href={`/work/${next.slug}`}>Next: {next.title}</ButtonLink>
        <ButtonLink href="/work" look="secondary">
          All projects
        </ButtonLink>
      </div>
    </>
  );
}
