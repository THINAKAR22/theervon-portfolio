import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { SERVICES, PROCESS } from "@/lib/data";

type Props = { params: { slug: string } };
const find = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }));
export function generateMetadata({ params }: Props): Metadata {
  const s = find(params.slug);
  return s ? { title: s.title, description: s.desc, alternates: { canonical: `/services/${s.slug}` } } : {};
}

export default function Service({ params }: Props) {
  const s = find(params.slug);
  if (!s) notFound();
  const blocks = [["Problems we address", s.problems], ["What we deliver", s.includes], ["Technology", s.tech], ["How we work", PROCESS.map(([t]) => t)]] as const;
  return (
    <>
      <PageHeader title={s.title} lead={s.desc} />
      <div className="wrap section">
        <div className="grid gap-6 md:grid-cols-2">
          {blocks.map(([title, items]) => (
            <section key={title} className="glass-panel p-7">
              <h2 className="text-2xl font-semibold text-white">{title}</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-frost/75">{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </section>
          ))}
        </div>
        <h2 className="h2 mt-16 text-white">{s.q}</h2>
        <p className="lead mt-4">{s.a}</p>
        <Link href={`/contact?type=${encodeURIComponent(s.type)}`} className="btn btn-primary mt-10">Request a quote</Link>
      </div>
    </>
  );
}
