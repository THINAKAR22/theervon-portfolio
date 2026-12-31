import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { SERVICES, PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Website, Web App & Custom Software Development Services",
  description:
    "Business websites, landing pages, e-commerce, web applications, custom software and AI/ML applications built by Theervon. See what's included and get a quote.",
  alternates: { canonical: "/services" },
};

const FAQS = [
  [
    "How do projects usually start?",
    "Share your idea on the contact page or WhatsApp. We review it, ask clarifying questions, and send a scoped proposal with timeline and cost.",
  ],
  [
    "Can you build both design and backend?",
    "Yes. Theervon delivers end to end, from responsive interfaces and 3D visuals to REST APIs, databases, deployment, and handover.",
  ],
  [
    "Do you work with clients outside India?",
    "Yes. All planning, milestone previews, and handovers happen smoothly online with clients worldwide.",
  ],
  [
    "What happens after launch?",
    "You receive clean code, agreed documentation, and full ownership. Optional ongoing updates or feature additions can be scheduled anytime.",
  ],
] as const;

export default function Services() {
  return (
    <>
      <PageHeader
        title="Services"
        lead="Everything you can hire Theervon for, what is included in each build, and the technology behind it."
        meta={[
          `${SERVICES.length} services`,
          "End-to-end delivery",
          "Fixed-scope proposals",
        ]}
      />

      <div className="wrap section">
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.slug} className="rounded-3xl">
              <section
                id={s.slug}
                className="glass-panel flex h-full scroll-mt-24 flex-col p-7 transition hover:border-ice/40 sm:p-8"
              >
                <h2 className="text-2xl font-semibold text-white"><Link href={`/services/${s.slug}`} className="hover:underline">{s.title} →</Link></h2>
                <p className="mt-3 text-frost/70">{s.desc}</p>
                <h3 className="mt-6 text-sm font-semibold text-ice">
                  What&apos;s included
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-frost/70">
                  {s.includes.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <p className="mt-6 flex flex-wrap gap-2">
                  {s.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-frost/70"
                    >
                      {t}
                    </span>
                  ))}
                </p>
                <div className="mt-auto pt-7">
                  <Link
                    href={`/contact?type=${encodeURIComponent(s.type)}`}
                    className="btn btn-primary"
                  >
                    Get a quote
                  </Link>
                </div>
              </section>
            </div>
          ))}
        </div>

        {/* Common questions */}
        <section className="mt-24 border-t border-white/10 pt-20">
          <h2 className="h2 text-white">Common questions</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {FAQS.map(([q, a]) => (
              <details
                key={q}
                className="glass-panel group p-6 transition hover:border-ice/30"
              >
                <summary className="cursor-pointer list-none font-display text-lg font-semibold text-white">
                  {q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-frost/70">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-sm text-frost/55">
            See examples on the{" "}
            <Link className="text-ice underline" href="/projects">
              projects page
            </Link>{" "}
            ({PROJECTS.filter((p) => p.visible).length} case studies).
          </p>
        </section>
      </div>
    </>
  );
}
