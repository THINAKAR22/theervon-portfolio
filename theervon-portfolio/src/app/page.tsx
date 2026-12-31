import Link from "next/link";
import Image from "next/image";
import { visibleProjects, SERVICES, SKILLS, waLink } from "@/lib/data";

const serviceCards = [
  { title: "Website Development", text: "Modern, responsive websites.", icon: "globe", href: "/services/website-development" },
  { title: "E-commerce Development", text: "Sell and grow online.", icon: "cart", href: "/services/ecommerce-development" },
  { title: "Web Application Development", text: "Build powerful apps.", icon: "layers", href: "/services/web-application-development" },
  { title: "Custom Software Development", text: "Tailored solutions.", icon: "gear", href: "/services/custom-software-development" },
];

const faqs = [
  ["What services does THEERVON provide?", "We build websites, e-commerce stores, web applications and custom software for growing businesses."],
  ["Do you work with international clients?", "Yes. We work with businesses locally and worldwide, with a clear online communication process."],
  ["How much does a website cost?", "It depends on the features, content and integrations required. We provide a clear quote after discovery."],
];

const processSteps = [
  ["Discover", "Understand your needs"],
  ["Plan", "Define scope and timeline"],
  ["Design", "Create the experience"],
  ["Develop", "Build with precision"],
  ["Test", "Ensure quality"],
  ["Deploy", "Launch and support"],
];

function ServiceIcon({ name }: { name: string }) {
  const shared = "h-7 w-7 fill-none stroke-current stroke-[1.8]";
  if (name === "globe") return <svg viewBox="0 0 24 24" className={shared} aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>;
  if (name === "cart") return <svg viewBox="0 0 24 24" className={shared} aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>;
  if (name === "layers") return <svg viewBox="0 0 24 24" className={shared} aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>;
  return <svg viewBox="0 0 24 24" className={shared} aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.6V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L7.6 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 6.4 14H6.2v-2.6H6.4a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L9.4 6l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2H15v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v2.6H21a1.7 1.7 0 0 0-1.6 1.4Z"/></svg>;
}

function Arrow({ light = false }: { light?: boolean }) {
  return <span className={`grid h-6 w-6 place-items-center rounded-full border ${light ? "border-white/35" : "border-[#79A8FF]"} text-[14px] leading-none`}>→</span>;
}

export default function Home() {
  const projects = visibleProjects().slice(0, 3);
  const tech = SKILLS.flatMap(([, list]) => list.split(", ")).filter((v, i, a) => a.indexOf(v) === i);

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-[#DCE9F7] bg-[#EEF5FF] text-[#0F1C38]">
        <div className="pointer-events-none absolute right-[-12%] top-[-20%] h-[520px] w-[520px] rounded-full bg-[#9EC8FF]/45 blur-3xl"/>
        <div className="wrap relative grid min-h-[560px] items-center gap-6 py-12 lg:grid-cols-[44%_56%] lg:py-8">
          <div className="relative z-10 max-w-xl pb-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C6DDF7] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#2675D8]">
              <span className="h-2 w-2 rounded-full bg-[#2E9C79]"/> Software Development &amp; Digital Solutions
            </div>
            <h1 className="mt-5 max-w-[620px] font-display text-[3.25rem] font-semibold leading-[.96] tracking-[-.055em] sm:text-[4.25rem] lg:text-[5.15rem]">
              Ideas into<br/>Digital <span className="text-[#287BFF]">Reality.</span>
            </h1>
            <p className="mt-5 max-w-[530px] text-[15px] font-medium leading-6 text-[#354760] sm:text-base">We design and develop websites, web applications and custom software that help businesses grow, innovate and stay ahead.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex h-12 items-center rounded-full bg-[#173C91] px-6 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgba(23,60,145,.8)] transition hover:-translate-y-0.5 hover:bg-[#2457B8]">Start a Project <span className="ml-3">→</span></Link>
              <Link href="/projects" className="inline-flex h-12 items-center rounded-full border border-[#6F91C1] bg-white/40 px-6 text-sm font-semibold text-[#173C91] transition hover:bg-white">Explore Our Work <span className="ml-3">›</span></Link>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["#EAC4A8","#9DBBE6","#D79A73","#7DA5A2"].map((color,i)=><span key={color} style={{backgroundColor:color}} className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#EEF5FF] text-[9px] font-bold text-[#173C91]">{["TK","RJ","SM","A"][i]}</span>)}
              </div>
              <p className="text-xs font-semibold text-[#45536A]">Trusted by forward-thinking businesses worldwide.</p>
            </div>
          </div>
          <div className="relative -mb-12 -mr-16 ml-auto w-[110%] max-w-[680px] lg:-mb-8 lg:-mr-8">
            <div className="absolute bottom-6 left-10 h-28 w-[90%] rounded-full bg-[#79A8FF]/25 blur-2xl"/>
            <Image src="/images/mascot.webp" alt="The THEERVON mascot working on a laptop" width={1536} height={1024} priority sizes="(min-width: 1024px) 55vw, 100vw" className="relative h-auto w-full object-contain"/>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-6 text-[#101B2B]">
        <div className="wrap">
          <div className="grid overflow-hidden rounded-[18px] border border-[#E1E7EF] bg-white lg:grid-cols-[220px_repeat(4,minmax(0,1fr))]">
            <div className="px-6 py-7 lg:border-r lg:border-[#E6ECF3]">
              <div className="mb-2 h-1 w-9 rounded-full bg-[#2E70FF]"/>
              <h2 className="font-display text-[25px] font-bold leading-tight">Our Services</h2>
              <p className="mt-2 text-xs leading-5 text-[#5C6B7F]">Comprehensive development services to power your business.</p>
              <Link href="/services" className="mt-5 inline-flex h-9 items-center rounded-full bg-[#173C91] px-4 text-xs font-semibold text-white">View All Services <span className="ml-2">→</span></Link>
            </div>
            {serviceCards.map((service) => (
              <Link key={service.title} href={service.href} className="group border-t border-[#E6ECF3] px-5 py-7 first:border-t-0 lg:border-l lg:border-t-0 lg:px-6">
                <div className="text-[#2E70FF]"><ServiceIcon name={service.icon}/></div>
                <h3 className="mt-4 max-w-[150px] font-display text-[15px] font-bold leading-[1.15]">{service.title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#627087]">{service.text}</p>
                <div className="mt-5 ml-auto w-fit text-[#287BFF] transition group-hover:translate-x-1"><Arrow/></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] pb-10 text-white">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-[16px] bg-[#123C86] px-7 py-8 lg:min-h-[210px] lg:px-9">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(75,143,255,.35),transparent_35%),linear-gradient(120deg,#092864_0%,#164D9C_65%,#0F74C9_100%)]"/>
            <div className="relative z-10 max-w-[430px]">
              <h2 className="font-display text-[28px] font-bold leading-tight">Why THEERVON?</h2>
              <p className="mt-1 text-sm font-medium text-[#DDEAFF]">A technology partner that understands your business needs.</p>
              <div className="mt-5 grid gap-x-7 gap-y-2 text-xs sm:grid-cols-2">
                {["Business-First Approach","Scalable Technology","Custom-Built Solutions","End-to-End Delivery","Clear Communication","Ongoing Support"].map((item)=><div key={item} className="flex items-center gap-2"><span className="grid h-4 w-4 place-items-center rounded-full bg-[#8FBEFF] text-[10px] text-[#123C86]">✓</span>{item}</div>)}
              </div>
              <Link href="/about" className="mt-5 inline-flex h-9 items-center rounded-full bg-white px-4 text-xs font-bold text-[#173C91]">Learn More <span className="ml-2">→</span></Link>
            </div>
            <div className="absolute bottom-[-20px] right-[7%] hidden h-[220px] w-[350px] items-end justify-center lg:flex">
              <div className="absolute bottom-0 h-[120px] w-[270px] rounded-t-xl border border-white/20 bg-[#C8DDF7]/15 shadow-2xl"/>
              <div className="absolute bottom-[72px] h-[150px] w-[300px] rounded-lg border border-white/30 bg-[#EAF3FF]/90 p-3 text-[#173C91] shadow-[0_20px_50px_rgba(0,0,0,.25)]">
                <div className="h-2 w-16 rounded-full bg-[#9DBBE8]"/><div className="mt-5 grid grid-cols-3 gap-2"><span className="h-16 rounded bg-[#7DA9E8]/35"/><span className="h-16 rounded bg-[#7DA9E8]/55"/><span className="h-16 rounded bg-[#7DA9E8]/25"/></div>
              </div>
              <div className="absolute -bottom-1 right-[-8px] h-[150px] w-[120px] overflow-hidden rounded-t-full bg-[#E9F3FF]/95">
                <Image src="/images/mascot.png" alt="" width={600} height={600} className="h-full w-full object-cover object-top"/>
              </div>
              <div className="-mr-[-10px] absolute right-[-25px] top-7 rotate-[-8deg] font-display text-3xl font-bold italic text-[#173C91]">Build<br/>Grow<br/>Innovate</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-8 text-[#101B2B]">
        <div className="wrap">
          <div className="grid items-end gap-5 sm:grid-cols-[180px_1fr]">
            <div>
              <div className="mb-2 h-1 w-9 rounded-full bg-[#2E70FF]"/>
              <h2 className="font-display text-[25px] font-bold leading-tight">Our Work</h2>
              <p className="mt-2 text-xs text-[#5C6B7F]">Real projects. Real impact.</p>
              <Link href="/projects" className="mt-5 inline-flex h-9 items-center rounded-full bg-[#173C91] px-4 text-xs font-semibold text-white">View All Projects <span className="ml-2">→</span></Link>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {projects.map((project, index) => (
                <Link key={project.slug} href={`/projects/${project.slug}`} className="group overflow-hidden rounded-[12px] border border-[#DDE5EF] bg-white">
                  <div className={`relative h-24 overflow-hidden ${index === 0 ? "bg-[#F1E8DB]" : index === 1 ? "bg-[#8EC1EA]" : "bg-[#0D1A33]"}`}>
                    {index === 0 && <div className="absolute inset-0 flex"><div className="w-[42%] bg-[#F8F5EF] p-3 text-[9px] text-[#20314A]"><b>Tailorsmade</b><div className="mt-2 h-1 w-16 rounded bg-[#C9BBA7]"/><div className="mt-4 h-12 rounded bg-[#DFD0BD]"/></div><div className="flex-1 bg-[linear-gradient(135deg,#C9A173_20%,#3E5D86_21%,#3E5D86_50%,#EAE4DA_51%)]"/></div>}
                    {index === 1 && <div className="absolute inset-x-5 bottom-[-10px] h-28 rounded-t-lg border-4 border-[#F1F7FC] bg-[#377DA8] shadow-xl"><div className="mx-3 mt-4 grid grid-cols-[1fr_1.5fr] gap-2"><span className="h-16 rounded bg-[#173C91]"/><span className="h-16 rounded bg-[#E8F3FA]"/></div></div>}
                    {index === 2 && <div className="absolute inset-0 p-3"><div className="h-full rounded border border-[#7AA7DF]/40 bg-[#101F3B]"><div className="flex h-5 items-center gap-1 px-2"><span className="h-1.5 w-1.5 rounded-full bg-[#7B9AC8]"/><span className="h-1.5 w-1.5 rounded-full bg-[#7B9AC8]"/><span className="h-1.5 w-1.5 rounded-full bg-[#7B9AC8]"/></div><div className="grid grid-cols-[50px_1fr] gap-2 px-2"><span className="h-12 rounded bg-[#1B2C50]"/><span className="h-12 rounded border border-[#5F82B6]/30 bg-[#E9EFF8]"/></div></div></div>}
                  </div>
                  <div className="relative flex items-end justify-between px-4 py-3">
                    <div><h3 className="font-display text-xs font-bold">{project.name}</h3><p className="mt-1 text-[10px] text-[#56677D]">{project.category}</p></div><span className="text-[#287BFF]"><Arrow/></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-8 text-[#101B2B]">
        <div className="wrap grid gap-5 lg:grid-cols-[310px_1fr]">
          <div>
            <div className="mb-2 h-1 w-9 rounded-full bg-[#2E70FF]"/>
            <h2 className="font-display text-[25px] font-bold leading-tight">Our Process</h2>
            <p className="mt-2 max-w-[220px] text-xs leading-5 text-[#5C6B7F]">A structured approach to turn ideas into successful solutions.</p>
            <Link href="/process" className="mt-5 inline-flex h-9 items-center rounded-full bg-[#173C91] px-4 text-xs font-semibold text-white">Learn More <span className="ml-2">→</span></Link>
          </div>
          <div className="grid grid-cols-2 items-start gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
            {processSteps.map(([title,text], index)=>(
              <div key={title} className="relative text-center">
                {index < processSteps.length - 1 && <div className="absolute left-[58%] top-5 hidden h-px w-[84%] bg-[#AFC7EA] lg:block"/>}
                <div className="relative z-10 mx-auto grid h-10 w-10 place-items-center rounded-full bg-[#287BFF] text-white shadow-[0_7px_18px_-8px_rgba(40,123,255,.8)]">
                  {index === 0 && "⌕"}{index === 1 && "▤"}{index === 2 && "◇"}{index === 3 && "⌘"}{index === 4 && "✓"}{index === 5 && "↗"}
                </div>
                <p className="mt-2 text-xs font-bold">{title}</p><p className="mx-auto mt-1 max-w-[100px] text-[10px] leading-4 text-[#64748A]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] pb-10 pt-5 text-[#101B2B]">
        <div className="wrap grid gap-4 lg:grid-cols-[1fr_1.15fr_1fr]">
          <div className="relative overflow-hidden rounded-[12px] bg-[#0D2C61] p-6 text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_80%,#2667C8_0%,transparent_45%)]"/>
            <div className="relative"><h3 className="font-display text-lg font-bold">Our Technology Stack</h3><p className="mt-1 text-xs text-[#BED0EC]">Modern tools for powerful solutions.</p><div className="mt-5 flex flex-wrap gap-2">{tech.slice(0,8).map((item)=><span key={item} className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[10px]">{item}</span>)}</div><Link href="/services" className="mt-5 inline-flex h-8 items-center rounded-full border border-white/20 px-3 text-[10px] font-semibold">Explore Technologies <span className="ml-2">→</span></Link></div>
          </div>
          <div className="rounded-[12px] border border-[#E0E6EE] bg-white p-6">
            <h3 className="font-display text-lg font-bold">Frequently Asked Questions</h3><p className="mt-1 text-xs text-[#68788C]">Find answers to common questions.</p>
            <div className="mt-4 divide-y divide-[#EDF1F5]">{faqs.map(([q,a])=><details key={q} className="group py-2"><summary className="flex cursor-pointer list-none items-center justify-between text-[11px] font-semibold">{q}<span className="text-base text-[#287BFF] group-open:rotate-45">+</span></summary><p className="pr-5 pt-2 text-[10px] leading-4 text-[#65758A]">{a}</p></details>)}</div>
          </div>
          <div className="relative overflow-hidden rounded-[12px] bg-[#287BFF] p-6 text-white">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_30%,rgba(255,255,255,.12)_31%,transparent_32%)]"/>
            <div className="relative z-10"><h3 className="font-display text-lg font-bold">Have a Project in Mind?</h3><p className="mt-2 text-xs text-white/85">Let&apos;s build something great together.</p><a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex h-9 items-center rounded-full bg-white px-4 text-xs font-bold text-[#173C91]">Contact Us <span className="ml-2">→</span></a></div>
            <div className="absolute -bottom-8 right-3 text-[70px] opacity-90">▦</div>
          </div>
        </div>
      </section>
    </>
  );
}
