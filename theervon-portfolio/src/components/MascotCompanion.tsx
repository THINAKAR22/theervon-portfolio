"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/data";

export default function MascotCompanion() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Theervon mascot assistant"
          className="w-72 overflow-hidden rounded-3xl border border-ice/25 bg-navy/95 shadow-card-3d backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-cobalt/30 to-transparent px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-ice/40">
                <Image
                  src="/images/otter-avatar.png"
                  alt="Theervon otter mascot"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">Theervon</p>
                <p className="text-[11px] text-ice">Ideas into Digital Reality</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="grid h-7 w-7 place-items-center rounded-full bg-white/[0.06] text-xs text-frost/80 transition hover:bg-white/[0.14] hover:text-white"
            >
              ✕
            </button>
          </div>
          <div className="space-y-3 p-4">
            <p className="text-xs leading-relaxed text-frost/75">
              Have a website, web app, or custom software idea? Let&apos;s scope it clearly together.
            </p>
            <div className="grid gap-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-full bg-cobalt text-xs font-semibold text-white shadow-cobalt transition hover:bg-[#3182FA]"
              >
                Start a Project →
              </Link>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-frost transition hover:border-ice/50 hover:bg-white/[0.1]"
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
        aria-label={open ? "Hide Theervon assistant" : "Open Theervon assistant"}
        className="group relative grid h-14 w-14 place-items-center rounded-full border-2 border-ice/50 bg-obsidian shadow-cobalt transition duration-200 hover:-translate-y-0.5 hover:scale-105"
      >
        {!open && (
          <span
            aria-hidden="true"
            className="pulse-ring absolute inset-0 rounded-full border border-cobalt"
          />
        )}
        <span className="relative h-12 w-12 overflow-hidden rounded-full">
          <Image
            src="/images/otter-avatar.png"
            alt="Theervon otter mascot"
            fill
            sizes="48px"
            className="object-cover transition duration-300 group-hover:scale-110"
          />
        </span>
      </button>
    </div>
  );
}
