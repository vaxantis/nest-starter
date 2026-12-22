import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/cover";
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
      <Cover {...project.cover} className="h-[50vw] max-h-[34rem]" />
      <div className="border-t border-line px-5 py-16 md:py-24">
        <div className="prose">
          {project.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <Link
        href={`/work/${next.slug}`}
        className="block border-t border-line bg-accent px-6 py-16 text-center -outline-offset-2 transition-colors hover:bg-ink hover:text-white"
      >
        <span className="block">Next project</span>
        <span className="title-lg mt-2 block font-semibold">{next.title}</span>
      </Link>
    </>
  );
}
