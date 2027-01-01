"use client";

import { useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "THEERVON delivered beyond our expectations. The team is responsive, creative, and deeply skilled at turning requirements into clean software.",
    name: "Tailorsmade Client",
    role: "Custom Apparel & Enquiry Platform",
  },
  {
    quote:
      "Working with Thinakar felt straightforward from day one. Clear scope, thoughtful UI decisions, and a fast final build that just works on mobile.",
    name: "DevStudentTools User",
    role: "Developer & Student Community",
  },
  {
    quote:
      "Complex document alignment turned into a clean, reliable workflow. Every milestone arrived on schedule with plain-language updates.",
    name: "Automation Project Lead",
    role: "Document Processing Platform",
  },
] as const;

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const arrow =
    "grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition-colors hover:border-cobalt hover:text-cobalt";

  return (
    <div>
      {/* All quotes share one grid cell, so the height never jumps between them. */}
      <div className="grid" aria-live="polite">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.name}
            aria-hidden={i !== index}
            className={`col-start-1 row-start-1 flex flex-col transition-opacity duration-300 ${
              i === index ? "opacity-100" : "invisible opacity-0"
            }`}
          >
            <blockquote className="max-w-[52rem] font-display text-[clamp(1.375rem,1.1rem+1.2vw,2rem)] font-medium leading-snug tracking-tight">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-7">
              <span className="font-semibold">{t.name}</span>
              <span className="block text-ink/70">{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8 flex items-center gap-3">
        <button onClick={prev} aria-label="Previous testimonial" className={arrow}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button onClick={next} aria-label="Next testimonial" className={arrow}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
        <span className="ml-2 text-sm text-ink/70">{index + 1} of {TESTIMONIALS.length}</span>
      </div>
    </div>
  );
}
