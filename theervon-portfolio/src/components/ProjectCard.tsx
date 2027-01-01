import Link from "next/link";
import ProjectArt from "@/components/ProjectArt";
import { PROJECTS } from "@/lib/data";

type Project = (typeof PROJECTS)[number];

export default function ProjectCard({
  p,
  dark = false,
  sizes = "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw",
}: {
  p: Project;
  dark?: boolean;
  sizes?: string;
}) {
  return (
    <Link href={`/projects/${p.slug}`} className="group block">
      <div className={`overflow-hidden rounded-[20px] ring-1 ${dark ? "ring-white/10" : "ring-ink/10"}`}>
        <ProjectArt p={p} sizes={sizes} />
      </div>
      <h3 className="h3 mt-5 decoration-2 underline-offset-4 group-hover:underline">{p.name}</h3>
      <p className={`mt-1.5 ${dark ? "text-frost/70" : "text-ink/70"}`}>{p.summary}</p>
    </Link>
  );
}
