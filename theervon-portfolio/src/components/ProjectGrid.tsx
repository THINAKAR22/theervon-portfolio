"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { PROJECTS } from "@/lib/data";

const ALL = "All projects";

export default function ProjectGrid({ projects }: { projects: (typeof PROJECTS)[number][] }) {
  const categories = [ALL, ...Array.from(new Set(projects.map((p) => p.category)))];
  const [active, setActive] = useState(ALL);
  const shown = active === ALL ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={`min-h-[44px] rounded-full border px-5 text-[0.9375rem] font-medium transition-colors ${
              active === c
                ? "border-ink bg-ink text-white"
                : "border-ink/20 text-ink/80 hover:border-ink hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </>
  );
}
