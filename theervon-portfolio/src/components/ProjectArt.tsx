import Image from "next/image";
import { PROJECTS } from "@/lib/data";

type Project = (typeof PROJECTS)[number];

const display = { fontFamily: "var(--font-display)", fontWeight: 700 };

function Illustration({ slug }: { slug: string }) {
  if (slug === "tailorsmade")
    return (
      <>
        <rect width="640" height="400" fill="#EFE5D8" />
        <rect x="372" width="268" height="400" fill="#33261B" />
        {/* Jacket: shirt, lapels, buttons and a running stitch */}
        <path d="M456 0h100l-50 190z" fill="#F7F1E8" />
        <path d="M506 62l12 22-12 120-12-120z" fill="#8A5A33" />
        <path d="M456 0L506 190 430 128l20-22-38-20L426 0z" fill="#4B3828" />
        <path d="M556 0L506 190l76-62-20-22 38-20L586 0z" fill="#4B3828" />
        <path d="M506 190v210" stroke="#1F160F" strokeWidth="3" />
        <circle cx="520" cy="236" r="7" fill="#C9A77F" />
        <circle cx="520" cy="306" r="7" fill="#C9A77F" />
        <path d="M392 0v400" stroke="#C9A77F" strokeWidth="2" strokeDasharray="12 9" />
        <text x="44" y="58" fontSize="20" fill="#33261B" style={display}>Tailorsmade</text>
        <text x="44" y="178" fontSize="44" fill="#33261B" letterSpacing="-1" style={display}>Made to</text>
        <text x="44" y="226" fontSize="44" fill="#33261B" letterSpacing="-1" style={display}>your measure</text>
        <rect x="44" y="262" width="140" height="44" rx="22" fill="#33261B" />
        <text x="114" y="290" fontSize="16" fill="#fff" textAnchor="middle">Send enquiry</text>
      </>
    );

  if (slug === "devstudenttools")
    return (
      <>
        <rect width="640" height="400" fill="#0B2350" />
        <text x="44" y="58" fontSize="20" fill="#fff" style={display}>DevStudentTools</text>
        <rect x="44" y="84" width="552" height="48" rx="24" fill="#fff" fillOpacity=".1" />
        <circle cx="72" cy="107" r="7" fill="none" stroke="#9CC9FF" strokeWidth="2.5" />
        <path d="M77 112l6 6" stroke="#9CC9FF" strokeWidth="2.5" strokeLinecap="round" />
        <text x="96" y="113" fontSize="16" fill="#9CC9FF">Find a tool</text>
        {["{ }", "Aa", "#", "01", "</>", "%"].map((g, i) => (
          <g key={g} transform={`translate(${44 + (i % 3) * 190} ${156 + Math.floor(i / 3) * 108})`}>
            <rect width="172" height="92" rx="16" fill={i === 1 ? "#1A73F8" : "#fff"} fillOpacity={i === 1 ? 1 : 0.08} />
            <text x="86" y="57" fontSize="32" fill="#fff" textAnchor="middle" style={display}>{g}</text>
          </g>
        ))}
      </>
    );

  // Document alignment: a skewed page becomes a straight one.
  const lines = [150, 176, 120, 176, 164, 96];
  const page = (stroke: string, head: string) => (
    <>
      <rect width="208" height="268" rx="12" fill="#fff" stroke={stroke} strokeWidth="2" />
      <rect x="16" y="24" width="84" height="14" rx="4" fill={head} />
      {lines.map((w, i) => (
        <rect key={i} x="16" y={64 + i * 30} width={w} height="8" rx="4" fill="#C6D6EA" />
      ))}
    </>
  );
  return (
    <>
      <rect width="640" height="400" fill="#D9E8FB" />
      <g transform="translate(62 82) rotate(-9 104 134)">{page("#B4C9E4", "#8FA9C9")}</g>
      <path d="M300 200h40M328 186l14 14-14 14" fill="none" stroke="#1A73F8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M372 46v308M600 46v308M356 66h260M356 334h260" stroke="#1A73F8" strokeWidth="1.5" strokeDasharray="6 6" />
      <g transform="translate(382 66)">{page("#1A73F8", "#1A73F8")}</g>
    </>
  );
}

/** Project screenshot when one is set in data.ts, otherwise a drawn illustration that scales to any size. */
export default function ProjectArt({ p, sizes, priority }: { p: Project; sizes: string; priority?: boolean }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden">
      {p.image ? (
        <Image src={p.image} alt={`${p.name} screenshot`} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      ) : (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <Illustration slug={p.slug} />
        </svg>
      )}
    </div>
  );
}
