import type { Metadata } from "next";
import MascotImage from "@/components/MascotImage";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { SITE, waLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact & Start a Project",
  description:
    "Tell Theervon about your website or software project. Get a clear proposal with scope, timeline and cost. Reach us by form, email or WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function Contact({
  searchParams,
}: {
  searchParams: { type?: string };
}) {
  return (
    <>
      <PageHeader
        title="Start a project"
        lead="Share a few details about what you want to build."
        meta={["Tamil Nadu, India", "Clear scoped quote", "Email or WhatsApp"]}
        compact
      />

      <div className="wrap section">
        <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr]">
          <ContactForm defaultType={searchParams.type ?? ""} />

          <aside className="space-y-5 text-sm text-frost/75">
            <div className="glass-panel overflow-hidden p-4">
              <MascotImage sizes="(min-width: 1024px) 40vw, 100vw" />
              <p className="mt-2 text-center text-xs text-frost/60">
                Stay curious. Good products start with a clear conversation.
              </p>
            </div>

            {(SITE.email || SITE.whatsapp) && (
              <div className="glass-panel space-y-2 p-6">
                {SITE.whatsapp && <p><a className="text-ice underline" href={waLink()}>Message on WhatsApp</a></p>}
                {SITE.email && <p><a className="text-ice underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
              </div>
            )}

            <div className="glass-panel p-6">
              <h2 className="text-lg font-semibold text-white">What happens next</h2>
              <ol className="mt-3 space-y-2.5 text-frost/70">
                <li>1. We review your brief and note any open questions.</li>
                <li>2. We align on goals, features, and preferred timeline.</li>
                <li>3. You receive a clear proposal with scope and cost.</li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
