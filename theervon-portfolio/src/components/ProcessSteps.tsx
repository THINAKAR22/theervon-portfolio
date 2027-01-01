import { PROCESS } from "@/lib/data";

/** The six delivery steps on one line; each rule continues into the next step. */
export default function ProcessSteps() {
  return (
    <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {PROCESS.map(([title, desc], i) => (
        <li key={title} className="border-t-2 border-cobalt pt-5">
          <h3 className="h3">
            <span className="mr-2.5 text-cobalt">{i + 1}</span>
            {title}
          </h3>
          <p className="mt-2 max-w-[22rem] leading-relaxed text-ink/70">{desc}</p>
        </li>
      ))}
    </ol>
  );
}
