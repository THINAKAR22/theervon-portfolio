import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import { SITE, SKILLS, WHY } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Theervon & Founder Thinakar K.",
  description:
    "Theervon is a modern software development company founded by Thinakar K., focused on building scalable, innovative digital solutions.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  ["Our mission", "To empower businesses with innovative and scalable digital solutions."],
  ["Our vision", "To be a trusted partner in software development and digital innovation."],
  ["Our values", "Innovation, integrity, collaboration and excellence."],
] as const;

export default function About() {
  return (
    <div className="bg-white">
      <PageHeader
        title="About Theervon"
        lead="A software development studio building scalable, practical digital products for businesses in India and worldwide."
        art={{
          src: "/images/mascot.webp",
          alt: "Theervon's otter mascot in sunglasses at a studio desk, holding a mug",
        }}
        artWidth={760}
        artPosition="center 30%"
      >
        <a href="#founder" className="btn btn-primary">Meet the founder</a>
      </PageHeader>

      <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <h2 className="h2">Our story</h2>
        <div>
          <div className="max-w-[42rem] space-y-5 text-lg leading-relaxed text-ink/80 sm:text-xl sm:leading-relaxed">
            <p>
              THEERVON was born from a simple belief: technology has the power to transform
              ideas into extraordinary possibilities.
            </p>
            <p>
              What started as a passion for full-stack development has grown into a focused
              studio committed to delivering fast, maintainable software that helps
              businesses move forward.
            </p>
          </div>
          <dl className="mt-12 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
            {PILLARS.map(([t, d]) => (
              <div key={t}>
                <dt className="h3 font-display">{t}</dt>
                <dd className="mt-2 leading-relaxed text-ink/70">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="founder" className="on-dark scroll-mt-16 bg-obsidian text-white">
        <div className="wrap section grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <h2 className="h2">{SITE.founder}</h2>
            <p className="mt-2 text-lg text-ice">Founder and full-stack developer, Chennai</p>
            <p className="lead mt-6 text-frost/80">
              A Computer Science Engineering student and Software Development Intern at AtumX
              Innovations, focused on AI/ML, web technologies and building practical software
              that moves businesses forward.
            </p>
            <blockquote className="mt-8 max-w-[34rem] border-l-2 border-cobalt pl-6 font-display text-xl font-medium leading-snug sm:text-2xl">
              “Technology should simplify, empower and inspire. That&apos;s what THEERVON
              stands for.”
            </blockquote>
            <Link href="/contact" className="btn btn-white mt-10">Get in touch</Link>
          </div>
          <dl className="self-start border-b border-white/15">
            {SKILLS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-white/15 py-4">
                <dt className="text-frost/70">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <h2 className="h2">Why work with us</h2>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {WHY.map(([t, d]) => (
            <div key={t}>
              <dt className="h3 font-display">{t}</dt>
              <dd className="mt-2 leading-relaxed text-ink/70">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CtaBand />
    </div>
  );
}
