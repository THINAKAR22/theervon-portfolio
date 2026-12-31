"use client";

import { useState } from "react";
import { BUDGETS, PROJECT_TYPES, waLink } from "@/lib/data";
import { contactSchema } from "@/lib/validation";

export default function ContactForm({
  defaultType = "",
}: {
  defaultType?: string;
}) {
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "fail">(
    "idle"
  );
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const f: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (f[String(i.path[0])] = i.message));
      setErrs(f);
      return;
    }
    setErrs({});
    setState("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website: data.website }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      setState("done");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setState("fail");
      setMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (state === "done")
    return (
      <div role="status" className="glass-panel p-10 text-center">
        <h2 className="text-2xl font-bold text-white">Enquiry received</h2>
        <p className="mt-3 text-frost/70">
          Thank you. We will review your details and get back to you.
        </p>
      </div>
    );

  const E = ({ k }: { k: string }) =>
    errs[k] ? (
      <p role="alert" className="mt-1 text-xs text-red-300">
        {errs[k]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="glass-panel grid gap-5 p-6 sm:grid-cols-2 sm:p-8"
    >
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="text-sm text-frost/85">
        Name
        <input
          name="name"
          autoComplete="name"
          className="field mt-1.5"
          placeholder="Your name"
        />
        <E k="name" />
      </label>
      <label className="text-sm text-frost/85">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          className="field mt-1.5"
          placeholder="you@company.com"
        />
        <E k="email" />
      </label>
      <label className="text-sm text-frost/85">
        Phone or WhatsApp (optional)
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          className="field mt-1.5"
          placeholder="+91 98765 43210"
        />
        <E k="phone" />
      </label>
      <label className="text-sm text-frost/85">
        Company (optional)
        <input
          name="company"
          autoComplete="organization"
          className="field mt-1.5"
          placeholder="Company name"
        />
      </label>
      <label className="text-sm text-frost/85">
        Project type
        <select
          name="projectType"
          defaultValue={defaultType}
          className="field mt-1.5"
        >
          <option value="" disabled>
            Select one
          </option>
          {PROJECT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <E k="projectType" />
      </label>
      <label className="text-sm text-frost/85">
        Budget range (optional)
        <select name="budget" defaultValue="" className="field mt-1.5">
          <option value="" disabled>
            Select one
          </option>
          {BUDGETS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <E k="budget" />
      </label>
      <label className="text-sm text-frost/85 sm:col-span-2">
        Project description
        <textarea
          name="message"
          rows={6}
          className="field mt-1.5"
          placeholder="What do you want to build, who is it for, and when do you need it?"
        />
        <E k="message" />
      </label>
      {state === "fail" && (
        <p role="alert" className="text-sm text-red-300 sm:col-span-2">
          {msg}. Please try again.
        </p>
      )}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button
          disabled={state === "sending"}
          className="btn btn-primary disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        {process.env.NEXT_PUBLIC_WHATSAPP && <a href={waLink()} className="btn btn-ghost">Chat on WhatsApp</a>}
      </div>
    </form>
  );
}
