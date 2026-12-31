import Link from "next/link";
import Image from "next/image";
import { visibleProjects, SERVICES, WHY, SKILLS } from "@/lib/data";

const serviceHighlights = SERVICES.slice(0, 6).map((s, i) => ({ n: `0${i + 1}`, slug: s.slug, title: s.title, desc: s.desc, tags: s.includes.slice(0, 3) }));
const industries = ["Retail", "Manufacturing", "Education", "Healthcare", "Professional services", "Trading", "Startups"];
const faqs = [
  ["What does a project cost?", "It depends on scope. After discussing your needs we send a written quotation."],
  ["How long does it take?", "The proposal sets out a timeline and milestones for your scope."],
  ["Do you maintain sites after launch?", "Yes, ongoing support can be arranged."],
];

const steps = ["Understand the problem", "Define scope and plan", "Design the experience", "Build and test", "Launch and support"];

export default function Home() {
  const projects = visibleProjects().slice(0, 3);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#091322] text-white">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-[#287BFF]/20 blur-[110px]" />
        <div className="wrap relative grid min-h-[690px] items-center gap-10 pb-16 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:pb-24 lg:pt-20">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#6DA8FF]/25 bg-[#287BFF]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-[#A9CBFF]"><span className="h-2 w-2 rounded-full bg-[#B8F36B]" /> Software development · Digital solutions</div>
            <h1 className="font-display text-[3.25rem] font-semibold leading-[.99] tracking-[-.055em] sm:text-6xl lg:text-[5.1rem]">Ideas into Digital Reality.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#C2CDDC] sm:text-xl">We design and develop websites, web applications and custom software that help businesses establish their digital presence, improve operations and move forward.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#287BFF] px-7 text-sm font-semibold text-white shadow-[0_12px_35px_-12px_rgba(40,123,255,.85)] transition hover:-translate-y-0.5 hover:bg-[#438BFF]">Start a Project <span className="ml-3 text-lg">↗</span></Link>
              <Link href="/projects" className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/20 px-7 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5">Explore our work</Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm text-[#A9B7C9]"><span>Based in India</span><span className="text-white/25">/</span><span>Working worldwide</span><span className="text-white/25">/</span><span>Built around your goals</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[560px] lg:mr-0">
            <div className="absolute -inset-5 rounded-[2.5rem] border border-[#6EA8FF]/15 bg-[#287BFF]/[.04] rotate-3" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#14243A] shadow-[0_35px_100px_-35px_rgba(0,0,0,.9)]">
              <Image src="/images/mascot.webp" alt="THEERVON otter mascot representing a curious, practical approach to technology" width={1536} height={1024} priority sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081321]/95 via-[#081321]/50 to-transparent p-6 pt-20 sm:p-8 sm:pt-24">
                <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#8FC0FF]">Curiosity meets engineering</p>
                <p className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">Good ideas deserve good execution.</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-white/10 bg-[#15243A] px-4 py-3 shadow-xl sm:-left-8"><p className="text-xs text-[#AAB9CC]">Our approach</p><p className="mt-1 text-sm font-semibold text-white">Think clearly. Build carefully.</p></div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7FB] py-20 text-[#101B2B] sm:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div><p className="eyebrow">A practical technology partner</p><h2 className="section-heading mt-4">Technology should move your business forward.</h2></div>
          <div className="max-w-2xl"><p className="text-lg leading-8 text-[#526174]">THEERVON is a software development and digital solutions brand helping businesses, startups and entrepreneurs bring their ideas online and improve the way they work.</p><p className="mt-5 leading-7 text-[#647286]">We start by understanding the real requirement, then shape the right solution around it. That might be a focused business website, an online catalogue or a custom application built for a specific workflow.</p><Link href="/about" className="text-link mt-8 inline-flex">Get to know THEERVON <span>↗</span></Link></div>
        </div>
      </section>

      <section className="bg-white py-20 text-[#101B2B] sm:py-28">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div className="max-w-2xl"><p className="eyebrow">What we do</p><h2 className="section-heading mt-4">The right digital solution for the job.</h2><p className="mt-5 max-w-xl leading-7 text-[#657387]">From your first online presence to the software behind your operations, we build around what your business actually needs.</p></div><Link href="/services" className="text-link shrink-0">Explore all services <span>↗</span></Link></div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {serviceHighlights.map((s) => <Link href={`/services/${s.slug}`} key={s.n} className="group rounded-[1.6rem] border border-[#E3E9F1] bg-[#FAFBFD] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#9FC4FF] hover:shadow-[0_22px_55px_-35px_rgba(26,73,135,.35)] sm:p-9"><div className="flex items-start justify-between"><span className="text-sm font-semibold tracking-widest text-[#287BFF]">{s.n}</span><span className="grid h-10 w-10 place-items-center rounded-full border border-[#DCE5F1] text-lg transition group-hover:border-[#287BFF] group-hover:bg-[#287BFF] group-hover:text-white">↗</span></div><h3 className="mt-9 font-display text-2xl font-semibold tracking-tight sm:text-[1.7rem]">{s.title}</h3><p className="mt-3 max-w-lg leading-7 text-[#657387]">{s.desc}</p><div className="mt-7 flex flex-wrap gap-2">{s.tags.map((tag) => <span key={tag} className="rounded-full bg-[#EDF2F8] px-3 py-1.5 text-xs font-medium text-[#536277]">{tag}</span>)}</div></Link>)}
          </div>
        </div>
      </section>

      <section className="bg-[#0D1929] py-20 text-white sm:py-28">
        <div className="wrap"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div className="max-w-2xl"><p className="eyebrow eyebrow-dark">Selected work</p><h2 className="section-heading section-heading-dark mt-4">Ideas made tangible.</h2><p className="mt-5 max-w-xl leading-7 text-[#AAB8CA]">A selection of platforms and development work. Explore the thinking, features and technologies behind each project.</p></div><Link href="/projects" className="text-link text-link-dark shrink-0">View all projects <span>↗</span></Link></div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">{projects.map((p, i) => <Link key={p.slug} href={`/projects/${p.slug}`} className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[.035] transition hover:-translate-y-1 hover:border-[#6CA7FF]/50"><div className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden ${i === 0 ? "bg-[#172B49]" : i === 1 ? "bg-[#26313B]" : "bg-[#172D3B]"}`}><div className="absolute h-40 w-40 rounded-full bg-[#287BFF]/20 blur-3xl"/><div className="relative rounded-2xl border border-white/15 bg-white/[.08] px-6 py-5 text-center shadow-2xl backdrop-blur"><span className="text-xs uppercase tracking-[.18em] text-[#9FC7FF]">{p.category}</span><p className="mt-2 font-display text-xl font-semibold text-white">{p.name}</p></div><span className="absolute bottom-4 right-5 text-2xl text-white/70 transition group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></div><div className="p-6"><h3 className="font-display text-xl font-semibold text-white">{p.name}</h3><p className="mt-3 line-clamp-3 text-sm leading-6 text-[#AAB8CA]">{p.summary}</p><div className="mt-5 flex flex-wrap gap-2">{p.tech.slice(0,3).map((t) => <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-[#C3D0E0]">{t}</span>)}</div></div></Link>)}</div>
        </div>
      </section>

      <section className="bg-[#F4F7FB] py-20 text-[#101B2B] sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20"><div><p className="eyebrow">How we work</p><h2 className="section-heading mt-4">A clear path from idea to launch.</h2><p className="mt-5 leading-7 text-[#657387]">Good delivery starts with clarity. We keep the process understandable, collaborative and focused on the outcome.</p><Link href="/process" className="text-link mt-8 inline-flex">See our process <span>↗</span></Link></div><div className="divide-y divide-[#DCE4EE] border-y border-[#DCE4EE]">{steps.map((step,i)=><div key={step} className="flex items-center gap-5 py-5"><span className="font-display text-sm font-semibold text-[#287BFF]">0{i+1}</span><p className="font-display text-xl font-semibold tracking-tight">{step}</p></div>)}</div></div>
      </section>

      <section className="bg-white py-20 text-[#101B2B] sm:py-28"><div className="wrap"><div className="max-w-2xl"><p className="eyebrow">Our foundation</p><h2 className="section-heading mt-4">Thoughtful work. Straightforward collaboration.</h2></div><div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{WHY.slice(0,3).map(([title,desc],i)=><div key={title} className="border-t-2 border-[#287BFF] pt-6"><span className="text-xs font-semibold tracking-widest text-[#287BFF]">0{i+1}</span><h3 className="mt-5 font-display text-xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-[#657387]">{desc}</p></div>)}</div><div className="mt-14 rounded-[1.5rem] bg-[#F4F7FB] p-7 sm:p-9"><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#287BFF]">Technology we work with</p><div className="mt-5 flex flex-wrap gap-2">{SKILLS.flatMap(([,list])=>list.split(", ")).filter((x,i,a)=>a.indexOf(x)===i).map((tech)=><span key={tech} className="rounded-full border border-[#DCE4EE] bg-white px-4 py-2 text-sm font-medium text-[#425168]">{tech}</span>)}</div></div></div></section>

      <section className="bg-[#F4F7FB] py-20 text-[#101B2B]"><div className="wrap grid gap-12 lg:grid-cols-2"><div><h2 className="section-heading">Industries we can help</h2><ul className="mt-8 flex flex-wrap gap-2">{industries.map((x) => <li key={x} className="rounded-full border border-[#DCE4EE] bg-white px-4 py-2 text-sm">{x}</li>)}</ul></div><div><h2 className="section-heading">Common questions</h2><div className="mt-8 divide-y divide-[#DCE4EE]">{faqs.map(([q, a]) => <details key={q} className="py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-[#526174]">{a}</p></details>)}</div></div></div></section>

      <section className="bg-[#287BFF] py-20 text-white sm:py-24"><div className="wrap grid items-center gap-8 lg:grid-cols-[1fr_auto]"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-white/75">Have a challenge in mind?</p><h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Let’s make something useful happen.</h2><p className="mt-5 max-w-xl leading-7 text-white/80">Tell us what you’re trying to achieve. We’ll help you work out a sensible next step.</p></div><Link href="/contact" className="inline-flex min-h-14 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-[#1454B8] transition hover:-translate-y-0.5 hover:bg-[#EDF4FF]">Start a conversation <span className="ml-3 text-lg">↗</span></Link></div></section>
    </>
  );
}
