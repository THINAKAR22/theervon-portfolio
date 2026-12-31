import type { Metadata } from "next";
import Link from "next/link";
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
    <>
      <PageHeader
        title="Our process"
        lead="Six clear steps from your first message to a live, handed-over product — so you always know what comes next."
        meta={["Transparent milestones", "Direct communication", "Clean handover"]}
      />

      <div className="wrap section max-w-4xl">
        <ol className="relative space-y-5 before:absolute before:bottom-6 before:left-7 before:top-6 before:w-px before:bg-gradient-to-b before:from-cobalt/70 before:via-ice/35 before:to-amber/60 sm:before:left-9">
          {PROCESS.map(([t, d], i) => (
            <li key={t} className="relative flex gap-5 sm:gap-7">
              <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-ice/35 bg-surface font-display text-2xl font-bold text-ice shadow-cobalt sm:h-[4.5rem] sm:w-[4.5rem]">
                {i + 1}
              </span>
              <div className="glass-panel flex-1 p-6 sm:p-7">
                <h2 className="text-xl font-semibold text-white">{t}</h2>
                <p className="mt-2 text-frost/70">{d}</p>
                <p className="mt-4 inline-block rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-frost/75">
                  Output: {DELIVERABLES[i]}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="glass-panel mt-14 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">Ready to start step one?</h2>
            <p className="mt-1.5 text-sm text-frost/68">
              Tell us about your project and get a response within one working day.
            </p>
          </div>
          <Link href="/contact" className="btn btn-primary shrink-0">
            Start a project
          </Link>
        </div>
      </div>
    </>
  );
}
