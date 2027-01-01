"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/data";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className="on-dark sticky top-0 z-50 border-b border-white/10 bg-obsidian/95 backdrop-blur-xl">
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-[0.04em] text-white"
          aria-label="Theervon home"
        >
          <span className="relative h-9 w-9 overflow-hidden">
            <Image
              src="/images/logo.jpg"
              alt="Theervon official logo"
              fill
              sizes="36px"
              className="scale-110 object-contain mix-blend-screen"
              priority
            />
          </span>
          <span>THEERVON</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV.map(([label, href]) => {
            const active =
              href === "/" ? path === "/" : path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-[0.9375rem] font-medium transition ${
                  active ? "text-white" : "text-frost/70 hover:text-white"
                }`}
              >
                {label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-cobalt"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="btn btn-primary !min-h-[44px] !px-6 !py-2"
          >
            Start a project
          </Link>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mnav"
          onClick={() => setOpen(!open)}
        >
          <span className="relative block h-3.5 w-4">
            <span
              className={`absolute left-0 h-0.5 w-4 bg-frost transition ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-4 bg-frost transition ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-4 bg-frost transition ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="mnav"
          aria-label="Mobile"
          className="wrap absolute inset-x-0 top-full flex flex-col gap-1 border-t border-white/10 bg-obsidian pb-6 pt-3 shadow-2xl lg:hidden"
        >
          {NAV.map(([label, href]) => {
            const active = href === "/" ? path === "/" : path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-xl px-4 py-3 text-base font-medium transition ${
                  active
                    ? "bg-cobalt/20 text-white"
                    : "text-frost/80 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <Link href="/contact" className="btn btn-primary mt-2">
            Start a project
          </Link>
        </nav>
      )}
    </header>
  );
}
