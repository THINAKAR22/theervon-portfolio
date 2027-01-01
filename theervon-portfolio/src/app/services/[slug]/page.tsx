import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import { SERVICES } from "@/lib/data";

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
  const blocks = [
    ["Problems we address", s.problems],
    ["What we deliver", s.includes],
    ["Technology", s.tech],
  ] as const;
  const quote = `/contact?type=${encodeURIComponent(s.type)}`;
  return (
    <div className="bg-white">
      <PageHeader title={s.title} lead={s.desc}>
        <Link href={quote} className="btn btn-primary">Request a quote</Link>
        <Link href="/services" className="btn btn-ghost">All services</Link>
      </PageHeader>

      <div className="wrap section grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
        {blocks.map(([title, items]) => (
          <section key={title}>
            <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
            <ul className="mt-5 border-b border-line">
              {items.map((i) => (
                <li key={i} className="border-t border-line py-3.5 text-ink/80">{i}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="bg-mist">
        <div className="wrap section grid gap-4 lg:grid-cols-2 lg:gap-16">
          <h2 className="h2">{s.q}</h2>
          <p className="lead text-ink/80 lg:pt-2">{s.a}</p>
        </div>
      </section>

      <div className="pt-16 sm:pt-20 lg:pt-28">
        <CtaBand title="Get a quote for your project" href={quote} action="Request a quote" />
      </div>
    </div>
  );
}
