import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";

type P = (typeof PROJECTS)[number];

function ProjectArt({ p }: { p: P }) {
  if (p.slug === "devstudenttools") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0E1E42] via-surface to-obsidian">
        <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-cobalt/40 blur-2xl" />
        <div className="relative grid grid-cols-3 gap-2.5 p-6 opacity-90 transition duration-500 group-hover:scale-105">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`h-10 w-14 rounded-xl border border-white/15 backdrop-blur-md ${
                i === 1 ? "bg-cobalt/50" : i === 4 ? "bg-amber/30" : "bg-white/[0.06]"
              }`}
            />
          ))}
        </div>
        <span className="absolute bottom-3 left-4 font-display text-sm font-semibold text-white/90">
          {p.name}
        </span>
      </div>
    );
  }

  if (p.slug === "tailorsmade") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#231914] via-surface to-obsidian">
        <div className="absolute -bottom-8 -left-6 h-36 w-36 rounded-full bg-amber/30 blur-2xl" />
        <div className="relative flex items-center gap-4 transition duration-500 group-hover:scale-105">
          <div className="h-24 w-20 rounded-2xl border border-amber/30 bg-white/[0.04] shadow-lg backdrop-blur-md" />
          <div className="-mt-5 h-28 w-24 rounded-2xl border border-white/15 bg-gradient-to-br from-amber/20 to-cobalt/15 shadow-xl backdrop-blur-md" />
        </div>
        <span className="absolute bottom-3 left-4 font-display text-sm font-semibold text-white/90">
          {p.name}
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1F3D] via-surface to-obsidian">
      <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ice/25 blur-2xl" />
      <div className="relative flex flex-col gap-2 rounded-2xl border border-ice/25 bg-white/[0.05] p-5 backdrop-blur-md transition duration-500 group-hover:scale-105">
        <div className="h-2 w-24 rounded-full bg-ice/70" />
        <div className="h-2 w-16 rounded-full bg-white/30" />
        <div className="h-2 w-20 rounded-full bg-cobalt/80" />
      </div>
      <span className="absolute bottom-3 left-4 font-display text-sm font-semibold text-white/90">
        {p.name}
      </span>
    </div>
  );
}

export default function ProjectCard({ p }: { p: P }) {
  return (
    <div className="h-full rounded-3xl">
      <Link
        href={`/projects/${p.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface/80 p-3 backdrop-blur-md transition hover:border-ice/40"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
          {p.image ? (
            <Image
              src={p.image}
              alt={`${p.name} screenshot`}
              fill
              sizes="(min-width:1024px) 380px, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <ProjectArt p={p} />
          )}
        </div>
        <div className="flex flex-1 flex-col p-3 pt-5">
          <p className="text-xs text-ice">{p.category}</p>
          <h3 className="mt-1.5 text-xl font-semibold text-white">{p.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-frost/65">{p.summary}</p>
          <p className="mt-auto flex flex-wrap gap-2 pt-5">
            {p.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-frost/70"
              >
                {t}
              </span>
            ))}
          </p>
        </div>
      </Link>
    </div>
  );
}
