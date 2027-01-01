import Image from "next/image";
import Link from "next/link";
import { NAV, SERVICES, SITE } from "@/lib/data";

const link = "inline-block py-1 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="on-dark bg-obsidian text-[0.9375rem] text-frost/70">
      <div className="wrap grid gap-x-8 grid-cols-2 gap-y-10 py-16 lg:grid-cols-[1.5fr_1.4fr_.8fr_1.2fr] lg:py-20">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-3 font-display text-lg font-bold text-white">
            <Image src="/images/logo.jpg" alt="" width={44} height={41} className="mix-blend-screen" />
            THEERVON
          </Link>
          <p className="mt-4 max-w-[17rem] leading-relaxed">
            Websites, web applications and custom software. {SITE.tagline}
          </p>
        </div>

        <nav aria-label="Services">
          <h2 className="font-semibold text-white">Services</h2>
          <ul className="mt-3">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={link}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="font-semibold text-white">Company</h2>
          <ul className="mt-3">
            {NAV.slice(1).map(([label, href]) => (
              <li key={href}>
                <Link href={href} className={link}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-semibold text-white">Get in touch</h2>
          <ul className="mt-3">
            <li><a href={`mailto:${SITE.email}`} className={link}>{SITE.email}</a></li>
            <li><a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className={link}>{SITE.phone}</a></li>
            <li className="py-1">{SITE.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} THEERVON. All rights reserved.</p>
          <Link href="/privacy" className="transition-colors hover:text-white">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
