"use client";

import { useState } from "react";
import { PROJECT_TYPES, waLink } from "@/lib/data";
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
      <div role="status" className="mt-6 rounded-2xl bg-mist p-10 text-center">
        <h2 className="h3">Enquiry received</h2>
        <p className="mt-2 text-ink/70">
          Thank you. We will review your details and get back to you.
        </p>
      </div>
    );

  const E = ({ k }: { k: string }) =>
    errs[k] ? (
      <p role="alert" className="mt-1.5 text-sm font-normal text-red-700">
        {errs[k]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2"
    >
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="text-[0.9375rem] font-medium">
        Your name
        <input
          name="name"
          autoComplete="name"
          className="field h-[50px]"
        />
        <E k="name" />
      </label>
      <label className="text-[0.9375rem] font-medium">
        Your email
        <input
          name="email"
          type="email"
          autoComplete="email"
          className="field h-[50px]"
        />
        <E k="email" />
      </label>
      <label className="text-[0.9375rem] font-medium sm:col-span-2">
        What do you need?
        <select
          name="projectType"
          defaultValue={defaultType}
          className="field h-[50px]"
        >
          <option value="" disabled>
            Choose a service
          </option>
          {PROJECT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <E k="projectType" />
      </label>
      <label className="text-[0.9375rem] font-medium sm:col-span-2">
        About your project
        <textarea
          name="message"
          rows={5}
          className="field min-h-[150px] resize-y"
          placeholder="What are you building, who is it for, and when do you need it?"
        />
        <E k="message" />
      </label>
      {state === "fail" && (
        <p role="alert" className="text-[0.9375rem] text-red-700 sm:col-span-2">
          {msg}. Please try again.
        </p>
      )}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button
          disabled={state === "sending"}
          className="btn btn-primary disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
        {process.env.NEXT_PUBLIC_WHATSAPP && <a href={waLink()} className="btn btn-outline">Chat on WhatsApp</a>}
      </div>
    </form>
  );
}
