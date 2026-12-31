import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Theervon handles information submitted through its enquiry form.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <PageHeader
        title="Privacy policy"
        lead="Plain-language details on how Theervon handles information submitted through this website."
        compact
      />
      <div className="wrap section max-w-3xl space-y-5 text-frost/75">
        <div className="glass-panel p-7">
          <h2 className="text-xl font-semibold text-white">What we collect</h2>
          <p className="mt-3 leading-relaxed">
            When you submit the enquiry form we collect the details you enter (name,
            email, optional phone and company, project type, budget and description)
            only to reply to your enquiry and prepare a proposal.
          </p>
        </div>
        <div className="glass-panel p-7">
          <h2 className="text-xl font-semibold text-white">How it is used</h2>
          <p className="mt-3 leading-relaxed">
            Your information is sent by email to Theervon, is not sold or shared with
            third parties for marketing, and is deleted on request. If analytics is
            enabled, anonymous usage data is collected to improve the site.
          </p>
        </div>
        <div className="glass-panel p-7">
          <h2 className="text-xl font-semibold text-white">Your data requests</h2>
          <p className="mt-3 leading-relaxed">
            To ask about or delete your data, email{" "}
            <a className="text-ice underline" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </div>
    </>
  );
}
