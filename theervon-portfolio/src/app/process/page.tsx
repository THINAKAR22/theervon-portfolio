import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import { PROCESS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Development Process",
  description:
    "How Theervon delivers websites and software: discovery, proposal, design, development, testing and deployment, in six clear steps.",
  alternates: { canonical: "/process" },
};

const DELIVERABLES = [
  "Shared notes & project brief",
  "Scope, stack, timeline & cost quote",
  "Interactive layouts & design sign-off",
  "Staging links & milestone builds",
  "Cross-device & speed verification",
  "Live deploy, docs & handover",
] as const;

export default function Process() {
  return (
    <div className="bg-white">
      <PageHeader
        title="Our process"
        lead="Six clear steps from your first message to a live, handed-over product, so you always know what comes next."
      />

      <section className="wrap section" aria-label="Steps">
        <ol className="border-b border-line">
          {PROCESS.map(([t, d], i) => (
            <li
              key={t}
              className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-line py-8 sm:grid-cols-[5rem_1fr] lg:grid-cols-[6rem_1.5fr_1fr] lg:gap-x-10 lg:py-10"
            >
              <span aria-hidden="true" className="font-display text-4xl font-bold leading-none text-cobalt sm:text-5xl">
                {i + 1}
              </span>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">{t}</h2>
                <p className="mt-2 max-w-[34rem] leading-relaxed text-ink/70">{d}</p>
              </div>
              <div className="col-start-2 mt-5 lg:col-start-3 lg:mt-0">
                <p className="text-sm text-ink/70">You receive</p>
                <p className="mt-1 font-medium">{DELIVERABLES[i]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand
        title="Ready to start step one?"
        text="Tell us about your project and get a response within one working day."
      />
    </div>
  );
}
