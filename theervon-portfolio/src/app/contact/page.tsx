import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { SITE, waLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact & Start a Project",
  description:
    "Tell Theervon about your website or software project. Get a clear proposal with scope, timeline and cost. Reach us by form, email or WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function Contact({ searchParams }: { searchParams: { type?: string } }) {
  const details = [
    ["Email", SITE.email, `mailto:${SITE.email}`],
    ["Phone", SITE.phone, `tel:${SITE.phone.replace(/\s/g, "")}`],
    ...(SITE.whatsapp ? [["WhatsApp", "Chat with us", waLink()]] : []),
    ["Hours", SITE.hours],
    ["Location", SITE.location],
  ];

  return (
    <div className="bg-white">
      <PageHeader
        tone="blue"
        title="Let's build something great together"
        lead="Have a project idea, a question, or just want to say hello? We'd love to hear from you."
        art={{
          src: "/images/cta-otter.jpg",
          alt: "Theervon's otter mascot giving a thumbs up",
        }}
      >
        <a href="#message" className="btn btn-white">Tell us about your project</a>
      </PageHeader>

      <section className="wrap section grid gap-14 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <div id="message" className="scroll-mt-28 lg:order-2">
          <h2 className="h2">Send us a message</h2>
          <p className="lead mt-3 text-ink/70">
            We&apos;ll reply with questions or a clear proposal.
          </p>
          <ContactForm defaultType={searchParams.type ?? ""} />
        </div>
        <aside>
          <h2 className="h3">Contact details</h2>
          <dl className="mt-6 border-b border-line">
            {details.map(([label, value, href]) => (
              <div key={label} className="border-t border-line py-4">
                <dt className="text-sm text-ink/70">{label}</dt>
                <dd className="mt-0.5 break-words font-medium">
                  {href ? <a href={href} className="transition-colors hover:text-cobalt">{value}</a> : value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>
    </div>
  );
}
