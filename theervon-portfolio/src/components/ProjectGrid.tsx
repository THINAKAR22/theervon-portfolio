"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { PROJECTS } from "@/lib/data";

export default function ProjectGrid({
  projects,
}: {
  projects: (typeof PROJECTS)[number][];
}) {
  const cats = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const list =
    cat === "All" ? projects : projects.filter((p) => p.category === cat);

  return (
    <>
      <div
        className="mb-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects"
      >
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={`min-h-[42px] rounded-full border px-5 text-sm font-medium transition ${
              cat === c
                ? "border-cobalt bg-cobalt text-white shadow-cobalt"
                : "border-white/15 bg-white/[0.03] text-frost/70 hover:border-ice/50 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </>
  );
}
