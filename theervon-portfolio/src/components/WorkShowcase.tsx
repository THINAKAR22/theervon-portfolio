import ProjectCard from "@/components/ProjectCard";
import { PROJECTS } from "@/lib/data";

type Project = (typeof PROJECTS)[number];

/** One large project beside two smaller ones. */
export default function WorkShowcase({ projects }: { projects: Project[] }) {
  const lead = projects.find((p) => p.slug === "tailorsmade") ?? projects[0];
  const rest = projects.filter((p) => p !== lead).slice(0, 2);
  if (!lead) return null;
  return (
    <div className="grid gap-x-10 gap-y-12 lg:grid-cols-[2.75fr_1fr]">
      <ProjectCard p={lead} dark sizes="(min-width: 1024px) 800px, 100vw" />
      <div className="grid content-between gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-1 lg:gap-y-8">
        {rest.map((p) => (
          <ProjectCard key={p.slug} p={p} dark />
        ))}
      </div>
    </div>
  );
}
