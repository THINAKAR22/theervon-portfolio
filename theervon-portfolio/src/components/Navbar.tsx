"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/data";
import TheervonLogo from "./TheervonLogo";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const cls = (href: string) => `rounded-full px-3.5 py-2 text-[13px] font-medium transition ${path === href ? "bg-[#EAF2FF] text-[#1765D8]" : "text-[#526174] hover:bg-[#F2F5F9] hover:text-[#142238]"}`;
  return (
    <header className="sticky top-0 z-50 border-b border-[#E8EDF3]/90 bg-white/90 px-4 backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-1 sm:px-2">
        <Link href="/" className="flex items-center gap-2.5" aria-label="THEERVON home"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0D1B2D]"><TheervonLogo className="h-6 w-6 text-white" /></span><span className="font-display text-[1.3rem] font-bold tracking-[-.04em] text-[#101B2B]">THEERVON<span className="text-[#287BFF]">.</span></span></Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">{NAV.filter(([,href])=>href!=="/").map(([label,href])=><Link key={href} href={href} className={cls(href)} aria-current={path===href?"page":undefined}>{label}</Link>)}</nav>
        <div className="hidden lg:block"><Link href="/contact" className="inline-flex min-h-11 items-center rounded-full bg-[#287BFF] px-5 text-sm font-semibold text-white shadow-md shadow-blue-500/15 transition hover:-translate-y-0.5 hover:bg-[#1765D8]">Start a project <span className="ml-2">↗</span></Link></div>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-[#DCE4EE] text-[#172235] lg:hidden" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}><span className="text-xl">{open?"×":"☰"}</span></button>
      </div>
      {open&&<nav id="mobile-navigation" aria-label="Mobile navigation" className="mx-auto mb-4 flex max-w-7xl flex-col gap-1 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-xl lg:hidden">{NAV.filter(([,href])=>href!=="/").map(([label,href])=><Link key={href} href={href} className={`rounded-xl px-4 py-3 text-sm font-medium ${path===href?"bg-[#EAF2FF] text-[#1765D8]":"text-[#526174] hover:bg-[#F5F7FA]"}`}>{label}</Link>)}<Link href="/contact" className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-[#287BFF] px-5 text-sm font-semibold text-white">Start a project ↗</Link></nav>}
    </header>
  );
}
