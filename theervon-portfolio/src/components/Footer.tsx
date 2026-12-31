import Link from "next/link";
import { NAV, SITE, waLink } from "@/lib/data";
import TheervonLogo from "./TheervonLogo";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#091322] text-white">
      <div className="wrap grid gap-8 py-10 md:grid-cols-[1.35fr_.7fr_.7fr_.9fr] md:py-12">
        <div>
          <Link href="/" className="inline-flex items-center gap-2"><TheervonLogo className="h-9 w-9 text-white"/><span className="font-display text-xl font-bold tracking-tight">THEERVON</span></Link>
          <p className="mt-3 max-w-[280px] text-xs leading-5 text-[#AAB8CA]">Ideas into Digital Reality.<br/>Websites, applications and custom software shaped around real business needs.</p>
        </div>
        <div><p className="text-xs font-bold text-[#A9CFFF]">Services</p><div className="mt-3 grid gap-1.5 text-[11px] text-[#C7D2E2]"><Link href="/services/website-development">Website Development</Link><Link href="/services/ecommerce-development">E-commerce Development</Link><Link href="/services/web-application-development">Web Applications</Link><Link href="/services/custom-software-development">Custom Software</Link></div></div>
        <div><p className="text-xs font-bold text-[#A9CFFF]">Company</p><nav aria-label="Footer navigation" className="mt-3 grid gap-1.5 text-[11px] text-[#C7D2E2]">{NAV.filter(([,href])=>href!=="/").map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav></div>
        <div><p className="text-xs font-bold text-[#A9CFFF]">Get in Touch</p>{SITE.email && <a className="mt-3 block text-[11px] text-[#C7D2E2]" href={`mailto:${SITE.email}`}>{SITE.email}</a>}<a className="mt-2 block text-[11px] text-[#C7D2E2]" href={waLink()} target="_blank" rel="noopener noreferrer">{SITE.whatsapp ? "Chat on WhatsApp" : "Send an enquiry"}</a></div>
      </div>
      <div className="border-t border-white/10"><div className="wrap flex flex-col gap-2 py-4 text-[10px] text-[#8290A4] sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} THEERVON. All rights reserved.</p><div className="flex gap-4"><Link href="/privacy">Privacy Policy</Link><Link href="/contact">Terms &amp; Conditions</Link><Link href="/projects">Sitemap</Link></div></div></div>
    </footer>
  );
}
