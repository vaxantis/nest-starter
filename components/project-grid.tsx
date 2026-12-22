import Link from "next/link";
import type { projects } from "@/content/work";
import { Mosaic } from "./mosaic";

export function ProjectGrid({ items }: { items: typeof projects }) {
  return (
    <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
      {items.map((project) => (
        <li key={project.slug} className="group relative text-center">
          <Mosaic seed={project.seed} tiles={15} className="grid-cols-5" />
          <h3 className="mt-6 text-2xl">
            <Link href={`/work/${project.slug}`} className="card-link group-hover:text-brand">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-muted">{project.summary}</p>
        </li>
      ))}
    </ul>
  );
}
