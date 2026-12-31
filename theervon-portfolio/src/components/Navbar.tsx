"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/data";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return <header className="site-header sticky top-0 z-50 px-4 sm:px-6"><div className="mx-auto flex h-[62px] max-w-7xl items-center justify-between px-1 sm:px-2">
    <Link href="/" className="flex items-center gap-2" aria-label="THEERVON home"><span className="mascot-mark">🦦</span><span className="font-display text-[17px] font-bold tracking-[-.035em] text-white">THEERVON</span></Link>
    <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">{NAV.map(([label,href])=><Link key={href} href={href} className={`nav-link ${path===href?"nav-active":""}`} aria-current={path===href?"page":undefined}>{label}{label==="Services"&&<span className="ml-1">⌄</span>}</Link>)}</nav>
    <Link href="/contact" className="header-cta hidden lg:inline-flex">Start a Project <span className="ml-2">→</span></Link>
    <button className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white lg:hidden" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}><span className="text-xl">{open?"×":"☰"}</span></button>
  </div>{open&&<nav id="mobile-navigation" aria-label="Mobile navigation" className="mx-auto mb-4 flex max-w-7xl flex-col gap-1 rounded-2xl border border-white/10 bg-[#07162D] p-3 shadow-xl lg:hidden">{NAV.filter(([,href])=>href!=="/").map(([label,href])=><Link key={href} href={href} className={`rounded-xl px-4 py-3 text-sm font-medium ${path===href?"bg-white/10 text-[#39B8FF]":"text-white/85 hover:bg-white/10"}`}>{label}</Link>)}<Link href="/contact" className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-[#058EFF] px-5 text-sm font-semibold text-white">Start a project →</Link></nav>}</header>;
}
