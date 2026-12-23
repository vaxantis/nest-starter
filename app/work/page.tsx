import type { Metadata } from "next";
import Link from "next/link";
import { Cover } from "@/components/cover";
import { Invite } from "@/components/invite";
import { PageTop } from "@/components/page-top";
import { projects } from "@/content/work";
import { site } from "@/site";

export const metadata: Metadata = { title: "Work", description: site.work.intro };

export default function WorkPage() {
  return (
    <>
      <PageTop title={site.work.title} intro={site.work.intro} />
      {/* The 1px gaps show the background, which draws the lines between the projects. */}
      <ul className="grid gap-px bg-line md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug} className="bg-paper">
            <Link href={`/work/${project.slug}`} className="group block text-center -outline-offset-2">
              <Cover {...project.cover} />
              <div className="border-t border-line px-6 pb-10 pt-7">
                <h2 className="text-2xl tracking-[-0.035em] decoration-accent decoration-4 underline-offset-4 group-hover:underline">
                  {project.title}
                </h2>
                <p className="mt-2 text-balance text-muted">{project.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <Invite />
    </>
  );
}
