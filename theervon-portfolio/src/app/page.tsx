import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import ProcessSteps from "@/components/ProcessSteps";
import ServiceIcon from "@/components/ServiceIcon";
import TestimonialSlider from "@/components/TestimonialSlider";
import WorkShowcase from "@/components/WorkShowcase";
import { SERVICES, visibleProjects } from "@/lib/data";

export default function Home() {
  return (
    <div className="bg-white">
      <PageHeader
        size="home"
        title="Ideas into Digital Reality."
        lead="We design and develop websites, web applications and custom software that help businesses grow."
        art={{
          src: "/images/hero-otter.jpg",
          alt: "Theervon's otter mascot in a blue hoodie, coding on a laptop above the Earth",
        }}
        artWidth={1180}
      >
        <Link href="/contact" className="btn btn-primary">Start a project</Link>
        <Link href="/projects" className="btn btn-ghost">See our work</Link>
      </PageHeader>

      <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="h2">What we build</h2>
          <p className="lead mt-4 text-ink/70">
            From a first website to the software that runs your operations.
          </p>
          <Link href="/services" className="btn btn-outline mt-8">View all services</Link>
        </div>
        <ul className="border-b border-line">
          {SERVICES.map((s) => (
            <li key={s.slug} className="border-t border-line">
              <Link
                href={`/services/${s.slug}`}
                className="group flex items-start gap-5 py-5 transition-colors hover:text-cobalt sm:items-center"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#EAF3FF] text-cobalt">
                  <ServiceIcon slug={s.slug} />
                </span>
                <span>
                  <span className="h3 block font-display">{s.title}</span>
                  <span className="mt-0.5 block text-ink/70">{s.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-dark bg-obsidian text-white">
        <div className="wrap section">
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="h2">Recent work</h2>
              <p className="lead mt-4 text-frost/70">
                A client website, a tools platform and a document automation project.
              </p>
            </div>
            <Link href="/projects" className="btn btn-ghost shrink-0">View all projects</Link>
          </div>
          <WorkShowcase projects={visibleProjects()} />
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="h2">How a project runs</h2>
              <p className="lead mt-4 text-ink/70">
                Six steps, so you always know what comes next.
              </p>
            </div>
            <Link href="/process" className="btn btn-outline shrink-0">See the full process</Link>
          </div>
          <ProcessSteps />
        </div>
      </section>

      <section className="wrap section" aria-label="Testimonials">
        <TestimonialSlider />
      </section>

      <CtaBand />
    </div>
  );
}
