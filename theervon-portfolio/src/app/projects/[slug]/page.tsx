import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import ProjectArt from "@/components/ProjectArt";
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
    <article className="bg-white">
      <PageHeader title={p.name} lead={p.summary}>
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            View live site
          </a>
        )}
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Source on GitHub
          </a>
        )}
        <Link href="/projects" className="btn btn-ghost">All projects</Link>
      </PageHeader>

      <div className="wrap section grid gap-12 lg:grid-cols-[1.9fr_1fr] lg:gap-16">
        <div>
          <div className="overflow-hidden rounded-[20px] ring-1 ring-ink/10">
            <ProjectArt p={p} priority sizes="(min-width: 1024px) 720px, 100vw" />
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <section>
              <h2 className="text-2xl font-semibold tracking-tight">The problem</h2>
              <p className="mt-3 leading-relaxed text-ink/80">{p.problem}</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold tracking-tight">The solution</h2>
              <p className="mt-3 leading-relaxed text-ink/80">{p.solution}</p>
            </section>
          </div>
        </div>

        <dl className="self-start border-b border-line lg:sticky lg:top-28">
          {(
            [
              ["Type", [p.category]],
              ["Main features", p.features],
              ["Built with", p.tech],
            ] as const
          ).map(([label, items]) => (
            <div key={label} className="border-t border-line py-5">
              <dt className="text-sm text-ink/70">{label}</dt>
              {items.map((x) => (
                <dd key={x} className="mt-1.5 font-medium">{x}</dd>
              ))}
            </div>
          ))}
          {next && next.slug !== p.slug && (
            <div className="border-t border-line py-5">
              <dt className="text-sm text-ink/70">Next project</dt>
              <dd className="mt-1.5">
                <Link href={`/projects/${next.slug}`} className="text-link">{next.name}</Link>
              </dd>
            </div>
          )}
        </dl>
      </div>

      <CtaBand title="Need something similar?" />
    </article>
  );
}
