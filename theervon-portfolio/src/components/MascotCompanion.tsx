"use client";

import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/data";

function MiniBotIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <line x1="20" y1="5" x2="20" y2="11" stroke="#7CC4FF" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="20" cy="4.5" r="2.5" fill="#2E6BFF" />
      <rect x="7" y="11" width="26" height="20" rx="6" fill="#EAF0FA" />
      <rect x="10.5" y="15" width="19" height="11" rx="3.5" fill="#07090F" />
      <circle cx="16" cy="20.5" r="2.6" fill="#58B4FF" />
      <circle cx="24" cy="20.5" r="2.6" fill="#58B4FF" />
      <rect x="15" y="32" width="10" height="4" rx="2" fill="#2E6BFF" />
    </svg>
  );
}

export default function MascotCompanion() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Theervon quick assistant"
          className="w-72 overflow-hidden rounded-3xl border border-ice/25 bg-obsidian/92 shadow-card-3d backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-cobalt/25 to-transparent px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <MiniBotIcon className="h-7 w-7" />
              <div>
                <p className="font-display text-sm font-semibold text-white">Theervon Bot</p>
                <p className="text-[11px] text-ice">Stay curious</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close quick menu"
              className="grid h-7 w-7 place-items-center rounded-full bg-white/[0.06] text-xs text-frost/80 transition hover:bg-white/[0.12] hover:text-white"
            >
              ✕
            </button>
          </div>
          <div className="space-y-3 p-4">
            <p className="text-xs leading-relaxed text-frost/70">
              Need a website, web app, or custom tool? Send a brief or start a quick WhatsApp chat.
            </p>
            <div className="grid gap-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-full bg-cobalt text-xs font-semibold text-white shadow-cobalt transition hover:bg-[#427BFF]"
              >
                Start a project
              </Link>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-xs font-medium text-frost transition hover:border-ice/50 hover:bg-white/[0.08]"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Hide quick assistant" : "Open quick assistant"}
        className="group relative grid h-14 w-14 place-items-center rounded-full border border-ice/40 bg-surface/95 shadow-cobalt backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:scale-105"
      >
        {!open && (
          <span
            aria-hidden="true"
            className="pulse-ring absolute inset-0 rounded-full border border-cobalt"
          />
        )}
        <MiniBotIcon className="h-8 w-8 transition duration-300 group-hover:scale-110" />
      </button>
    </div>
  );
}
