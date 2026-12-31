import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { visibleProjects } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () =>
  visibleProjects().map((p) => ({ slug: p.slug }));

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const p = visibleProjects().find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: `${p.name} case study`,
    description: `${p.summary} Built with ${p.tech.join(", ")}.`,
    alternates: { canonical: `/projects/${p.slug}` },
  };
}

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const all = visibleProjects();
  const idx = all.findIndex((x) => x.slug === params.slug);
  const p = all[idx];
  if (!p) notFound();
  const next = all[(idx + 1) % all.length];

  return (
    <article className="wrap section">
      <Link href="/projects" className="text-sm text-ice hover:underline">
        Back to projects
      </Link>

      <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1.5fr_0.8fr]">
        <div>
          <p className="text-sm text-ice">{p.category}</p>
          <h1 className="mt-2 text-4xl font-bold text-white sm:text-6xl">
            {p.name}
          </h1>
          <p className="lead mt-5">{p.summary}</p>
        </div>

        <dl className="glass-panel grid gap-4 p-6 text-sm">
          <div>
            <dt className="text-frost/50">Category</dt>
            <dd className="mt-1 font-medium text-white">{p.category}</dd>
          </div>
          <div>
            <dt className="text-frost/50">Stack</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-frost/85"
                >
                  {t}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>

      <div className="relative mt-10 aspect-[16/8.5] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cobalt/35 via-surface to-obsidian">
        {p.image ? (
          <Image
            src={p.image}
            alt={`${p.name} screenshot`}
            fill
            priority
            sizes="(min-width:1024px) 1100px, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
            <span className="font-display text-3xl font-bold text-white sm:text-5xl">
              {p.name}
            </span>
            <span className="text-sm text-frost/60">{p.category}</span>
          </div>
        )}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section className="glass-panel p-7">
          <h2 className="text-2xl font-semibold text-white">The problem</h2>
          <p className="mt-3 leading-relaxed text-frost/70">{p.problem}</p>
        </section>
        <section className="glass-panel p-7">
          <h2 className="text-2xl font-semibold text-white">The solution</h2>
          <p className="mt-3 leading-relaxed text-frost/70">{p.solution}</p>
        </section>
        <section className="glass-panel p-7">
          <h2 className="text-2xl font-semibold text-white">Main features</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-frost/70">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-3 sm:flex-row">
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Live demo
            </a>
          )}
          {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Source on GitHub
            </a>
          )}
          <Link href="/contact" className="btn btn-primary">
            Start a similar project
          </Link>
        </div>

        {next && next.slug !== p.slug && (
          <Link
            href={`/projects/${next.slug}`}
            className="text-sm text-ice hover:underline"
          >
            Next project: {next.name}
          </Link>
        )}
      </div>
    </article>
  );
}
