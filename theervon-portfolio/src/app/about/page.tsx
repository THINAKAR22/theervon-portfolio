import type { Metadata } from "next";
import Link from "next/link";
import MascotImage from "@/components/MascotImage";
import PageHeader from "@/components/PageHeader";
import { SKILLS, WHY } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Theervon & Founder Thinakar K.",
  description: "THEERVON is a software development and digital solutions business founded by Thinakar K.",
  alternates: { canonical: "/about" },
};

const JOURNEY = [
  ["Founder of Theervon", "Building modern websites, full-stack web apps, and custom software for businesses and startups."],
  ["Software Development Intern", "AtumX Innovations — a role separate from THEERVON client work."],
  ["Computer Science Engineering", "Student focused on full-stack web technologies, AI/ML, and clean software engineering."],
] as const;

export default function About() {
  return (
    <>
      <PageHeader
        title="About Theervon"
        lead="A software development and digital solutions business that turns ideas and operational challenges into practical digital products."
        meta={["Founded by Thinakar K.", "Tamil Nadu, India", "Working worldwide"]}
      />

      <div className="wrap section space-y-24">
        <section className="grid gap-6 md:grid-cols-3">
          {[["Vision", "Useful technology within reach of growing businesses."], ["Mission", "Understand the requirement, then build a solution that serves it."], ["Values", "Clarity, honesty, practical choices and careful work."]].map(([t, d]) => (
            <div key={t} className="glass-panel p-6"><h2 className="text-2xl font-semibold text-white">{t}</h2><p className="mt-3 text-frost/75">{d}</p></div>
          ))}
        </section>

        {/* Founder + live interactive 3D Otter Mascot */}
        <section className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="h2 text-white">Thinakar K.</h2>
            <p className="mt-2 text-ice">Founder &amp; Proprietor</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-frost/72">
              Theervon started from a simple goal: build fast, maintainable software
              that genuinely solves a business problem without agency bloat. From
              responsive marketing sites to interactive 3D web experiences and AI-backed
              tools, every project is engineered directly and transparently.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-primary">
                Work with Thinakar
              </Link>
              <Link href="/projects" className="btn btn-ghost">
                See projects
              </Link>
            </div>
          </div>

          <div className="relative">
            <MascotImage sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </section>

        {/* Journey & Skills */}
        <section className="grid gap-10 border-t border-white/10 pt-20 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-white">Background</h2>
            <ol className="mt-8 space-y-4">
              {JOURNEY.map(([title, desc]) => (
                <li key={title} className="glass-panel p-6">
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-frost/68">{desc}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white">Technical skills</h2>
            <dl className="glass-panel mt-8 divide-y divide-white/10 overflow-hidden">
              {SKILLS.map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-4 p-5 text-sm">
                  <dt className="text-frost/55">{k}</dt>
                  <dd className="col-span-2 text-frost/90">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Studio Principles */}
        <section className="border-t border-white/10 pt-20">
          <h2 className="h2 text-white">How we think about craft</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map(([t, d], i) => (
              <li
                key={t}
                className={`border-l-2 pl-5 ${
                  i % 2 === 0 ? "border-cobalt" : "border-amber/80"
                }`}
              >
                <h3 className="text-lg font-semibold text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-frost/65">{d}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
