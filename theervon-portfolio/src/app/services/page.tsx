import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import ServiceIcon from "@/components/ServiceIcon";
import { SERVICES, WHY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Website, Web App & Custom Software Development Services",
  description:
    "Business websites, landing pages, e-commerce, web applications, custom software and AI/ML applications built by Theervon. See what's included and get a quote.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <div className="bg-white">
      <PageHeader
        title="Services"
        lead="End-to-end development, from strategy to deployment, scoped to what your business needs."
        art={{
          src: "/images/ottor.png",
          alt: "Theervon's otter mascot with a laptop, surrounded by code, cloud and chart panels",
        }}
      >
        <Link href="/contact" className="btn btn-primary">Start a project</Link>
      </PageHeader>

      <section className="wrap section">
        <h2 className="h2">What you can hire us for</h2>
        {/* Seven services: the first spans the row so the remaining six fill a clean grid. */}
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const lead = i === 0;
            return (
              <li key={s.slug} className={lead ? "sm:col-span-2 lg:col-span-3" : ""}>
                <Link
                  href={`/services/${s.slug}`}
                  className={`flex h-full flex-col rounded-[20px] p-7 transition-colors sm:p-8 ${
                    lead
                      ? "on-dark bg-obsidian text-white hover:bg-navy-soft lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-10"
                      : "bg-mist hover:bg-[#E3EEFC]"
                  }`}
                >
                  <div>
                    <span className={`grid h-12 w-12 place-items-center rounded-xl ${lead ? "bg-cobalt text-white" : "bg-white text-cobalt"}`}>
                      <ServiceIcon slug={s.slug} />
                    </span>
                    <h3 className={`mt-6 ${lead ? "h2" : "h3"}`}>{s.title}</h3>
                    <p className={`mt-2 leading-relaxed ${lead ? "text-frost/80" : "text-ink/70"}`}>{s.desc}</p>
                  </div>
                  <ul
                    className={`text-[0.9375rem] ${
                      lead
                        ? "mt-7 grid shrink-0 gap-x-10 gap-y-3 sm:grid-cols-2 lg:mt-0"
                        : "mt-auto space-y-2 pt-6"
                    }`}
                  >
                    {s.includes.map((x) => (
                      <li key={x} className="flex items-center gap-2.5">
                        <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 ${lead ? "text-ice" : "text-cobalt"}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 13l4.5 4.5L19 8" />
                        </svg>
                        {x}
                      </li>
                    ))}
                  </ul>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-mist">
        <div className="wrap section grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <h2 className="h2">What you can expect</h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {WHY.map(([t, d]) => (
              <div key={t}>
                <dt className="h3 font-display">{t}</dt>
                <dd className="mt-2 leading-relaxed text-ink/70">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="pt-16 sm:pt-20 lg:pt-28">
        <CtaBand title="Not sure which one you need?" text="Describe the problem and we'll suggest the simplest thing that solves it." action="Ask us" />
      </div>
    </div>
  );
}
