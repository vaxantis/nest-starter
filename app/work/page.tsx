import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { PageTop } from "@/components/page-top";
import { ProjectGrid } from "@/components/project-grid";
import { projects } from "@/content/work";
import { site } from "@/site";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <PageTop title={site.work.title} intro={site.work.intro} />
      <div className="wrap mt-16">
        <h2 className="sr-only">Projects</h2>
        <ProjectGrid items={projects} />
      </div>
      <Closing />
    </>
  );
}
