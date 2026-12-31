import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProjectGrid from "@/components/ProjectGrid";
import { visibleProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Websites and web applications built by Theervon: DevStudentTools, Tailorsmade and more, with technologies, features and features.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  const list = visibleProjects();
  return (
    <>
      <PageHeader
        title="Projects"
        lead="Real work, with the problem, the solution, and the engineering behind each build."
        meta={[`${list.length} featured case studies`, "Web, AI/ML & full-stack"]}
      />

      <div className="wrap section">
        <ProjectGrid projects={list} />

        <div className="glass-panel mt-20 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Have a project like these in mind?
            </h2>
            <p className="mt-2 text-sm text-frost/68">
              Share your goals and get a practical scope with timeline and cost.
            </p>
          </div>
          <Link href="/contact" className="btn btn-primary shrink-0">
            Start a project
          </Link>
        </div>
      </div>
    </>
  );
}
