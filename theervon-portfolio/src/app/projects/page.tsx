import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import ProjectArt from "@/components/ProjectArt";
import ProjectGrid from "@/components/ProjectGrid";
import { visibleProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Work & Case Studies",
  description:
    "Websites and web applications built by Theervon: Tailorsmade, DevStudentTools, Student Document Alignment Platform and more.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  const list = visibleProjects();
  const featured = list.find((p) => p.slug === "tailorsmade") ?? list[0];

  return (
    <div className="bg-white">
      <PageHeader
        title="Our work"
        lead="Websites, web platforms and automation we've designed and built."
        art={{
          src: "/images/projects-hero.jpg",
          alt: "A laptop and a phone showing an analytics dashboard",
        }}
      >
        <a href="#projects" className="btn btn-primary">Browse projects</a>
      </PageHeader>

      <section id="projects" className="wrap section scroll-mt-16" aria-label="Projects">
        <ProjectGrid projects={list} />
      </section>

      {featured && (
        <section className="bg-mist">
          <div className="wrap section grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="hidden overflow-hidden rounded-[20px] ring-1 ring-ink/10 lg:block">
              <ProjectArt p={featured} sizes="(min-width: 1024px) 560px, 100vw" />
            </div>
            <div>
              <h2 className="h2">Inside the {featured.name} project</h2>
              <p className="lead mt-4 text-ink/70">{featured.problem}</p>
              <p className="lead mt-4 text-ink/70">{featured.solution}</p>
              <Link href={`/projects/${featured.slug}`} className="btn btn-primary mt-8">
                Read the case study
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className="pt-16 sm:pt-20 lg:pt-28">
        <CtaBand />
      </div>
    </div>
  );
}
