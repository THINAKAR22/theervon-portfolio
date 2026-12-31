import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE, waLink } from "@/lib/data";

const ICONS = {
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 3.4 3.2 14.6 0 18M12 3c-3.2 3.4-3.2 14.6 0 18"/></>,
  cart: <><path d="M3 4h2.2l2.3 11h10.2L20 7.5H6"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="16.5" cy="19.5" r="1.3"/></>,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12.5l9 5 9-5M3 16.5l9 5 9-5"/>,
  sliders: <><path d="M4 7h8M16 7h4M4 17h4M12 17h8"/><circle cx="14" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></>,
  spark: <path d="M11 4l1.9 5.1L18 11l-5.1 1.9L11 18l-1.9-5.1L4 11l5.1-1.9L11 4ZM19 16v5M16.5 18.5h5"/>,
  phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></>,
  shield: <path d="M12 3l8 3v5.5c0 4.6-3.2 7.9-8 9.5-4.8-1.6-8-4.9-8-9.5V6l8-3ZM8.5 12l2.5 2.5 4.5-5"/>,
  chat: <path d="M4 5h16v11h-8l-4.5 4v-4H4V5ZM8 9h8M8 12.5h5"/>,
  search: <><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></>,
  plan: <><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2.5h6v3H9zM9 11h6M9 15h4"/></>,
  pencil: <path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19 4 20ZM13.5 7l3.5 3.5"/>,
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5"/>,
  send: <path d="M21 3 3 10.5l7 3.5 3.5 7L21 3ZM10 14l4.5-4.5"/>,
  scissors: <><circle cx="6" cy="6.5" r="2.5"/><circle cx="6" cy="17.5" r="2.5"/><path d="M8.2 7.8 20 16.5M8.2 16.2 20 7.5"/></>,
  pin: <><path d="M12 21.5s7-6.4 7-11.7A7 7 0 0 0 5 9.8c0 5.3 7 11.7 7 11.7Z"/><circle cx="12" cy="9.8" r="2.5"/></>,
} satisfies Record<string, ReactNode>;
type IconName = keyof typeof ICONS;

const Icon = ({ name }: { name: IconName }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
);
const Arrow = () => <span aria-hidden="true">→</span>;

const services: { title: string; desc: string; icon: IconName; href: string }[] = [
  { title: "Website Development", desc: "Modern & responsive websites.", icon: "globe", href: "/services/website-development" },
  { title: "E-commerce Development", desc: "Sell and grow online.", icon: "cart", href: "/services/ecommerce-development" },
  { title: "Web Application Development", desc: "Build powerful apps.", icon: "layers", href: "/services/web-application-development" },
  { title: "Custom Software Development", desc: "Tailored solutions.", icon: "sliders", href: "/services/custom-software-development" },
  { title: "AI & Machine Learning Solutions", desc: "Intelligent solutions.", icon: "spark", href: "/services/ai-ml-solutions" },
  { title: "Mobile Application Development", desc: "Bring your ideas to mobile.", icon: "phone", href: "/services/mobile-app-development" },
  { title: "Maintenance & Technical Support", desc: "Keep your platform secure.", icon: "shield", href: "/services/maintenance-support" },
  { title: "Not sure what you need?", desc: "Tell us your idea.", icon: "chat", href: "/contact" },
];

const reasons = ["Business-First Approach", "Scalable Technology", "Custom-Built Solutions", "End-to-End Delivery", "Clear Communication", "Ongoing Support"];

// A project without a slug has no detail page yet, so its card is not a link.
const projects: { slug?: string; name: string; client: string; icon: IconName; style: string }[] = [
  { slug: "tailorsmade", name: "Tailorsmade", client: "Client Project", icon: "scissors", style: "project-tailor" },
  { name: "GoldPin Mercantile LLP", client: "Client Project", icon: "pin", style: "project-goldpin" },
  { slug: "devstudenttools", name: "DevStudentTools", client: "Our Product", icon: "code", style: "project-devtools" },
];

const steps: { title: string; desc: string; icon: IconName }[] = [
  { title: "Discover", desc: "Understand your needs", icon: "search" },
  { title: "Plan", desc: "Define scope and timeline", icon: "plan" },
  { title: "Design", desc: "Create the experience", icon: "pencil" },
  { title: "Develop", desc: "Build with precision", icon: "code" },
  { title: "Test", desc: "Ensure quality", icon: "check" },
  { title: "Deploy", desc: "Launch and support", icon: "send" },
];

const tech = ["Next.js", "React", "Tailwind CSS", "Node.js", "Python", "Firebase"];

const faqs = [
  ["What services does THEERVON provide?", "We build websites, e-commerce stores, web applications and custom software for growing businesses."],
  ["Do you work with international clients?", "Yes, we work with businesses in India and worldwide."],
  ["How much does a website cost?", "We provide a clear quote after learning about your goals, features and timeline."],
];

function SectionIntro({ title, text, href, cta }: { title: string; text: string; href: string; cta: string }) {
  return (
    <div className="section-intro">
      <span className="section-rule" />
      <h2>{title}</h2>
      <p>{text}</p>
      <Link href={href} className="dark-button">{cta} <Arrow /></Link>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="wrap home-hero-inner">
          <div className="hero-copy">
            <div className="hero-badge"><i />Software Development &amp; Digital Solutions</div>
            <h1>Ideas into<br /><span className="hero-accent">Digital</span> Reality<span className="hero-dot">.</span></h1>
            <p>We design and develop websites, web applications and custom software that help businesses grow, innovate and stay ahead.</p>
            <div className="hero-actions">
              <Link href="/contact" className="blue-button">Start a Project <Arrow /></Link>
              <Link href="/projects" className="outline-button">Explore Our Work <Arrow /></Link>
            </div>
            <div className="location-note">Based in India. Collaborating with businesses worldwide.</div>
          </div>
        </div>
        <div className="home-hero-media">
          <Image src="/images/ottor.png" alt="THEERVON otter mascot working on a laptop above the Earth" fill priority sizes="(max-width: 600px) 640px, 100vw" />
        </div>
      </section>

      <section className="home-section services-section">
        <div className="wrap split-content">
          <SectionIntro title="Our Services" text="Comprehensive development services to power your business." href="/services" cta="View All Services" />
          <div className="service-grid">
            {services.map((s) => (
              <Link href={s.href} key={s.title} className="service-card">
                <span className="service-icon"><Icon name={s.icon} /></span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className="circle-arrow"><Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section why-section">
        <div className="wrap">
          <div className="why-banner">
            <div className="why-copy">
              <span className="section-rule" />
              <h2>Why <span>THEERVON?</span></h2>
              <p>A technology partner that understands your business needs.</p>
              <ul className="why-points">
                {reasons.map((r) => <li key={r}><Icon name="check" />{r}</li>)}
              </ul>
              <Link href="/about" className="white-button">Learn More <Arrow /></Link>
            </div>
            <div className="why-laptop" aria-hidden="true">
              <div className="laptop-screen">
                <Image src="/images/ottor.png" alt="" fill sizes="460px" />
                <div className="screen-copy"><b>THEERVON</b><strong>Ideas into<br /><em>Digital Reality.</em></strong></div>
              </div>
              <div className="laptop-base" />
            </div>
          </div>
        </div>
      </section>

      <section className="home-section work-section">
        <div className="wrap split-content">
          <SectionIntro title="Our Work" text="Real projects. Real impact." href="/projects" cta="View All Projects" />
          <div className="project-grid">
            {projects.map((p) => {
              const body = (
                <>
                  <div className="project-art"><Icon name={p.icon} /></div>
                  <div className="project-caption">
                    <div><h3>{p.name}</h3><p>{p.client}</p></div>
                    {p.slug && <span className="circle-arrow"><Arrow /></span>}
                  </div>
                </>
              );
              return p.slug
                ? <Link href={`/projects/${p.slug}`} key={p.name} className={`project-card ${p.style}`}>{body}</Link>
                : <div key={p.name} className={`project-card ${p.style}`}>{body}</div>;
            })}
          </div>
        </div>
      </section>

      <section className="home-section process-section">
        <div className="wrap split-content">
          <SectionIntro title="Our Process" text="A structured approach to turn your ideas into success." href="/process" cta="Learn More" />
          <ol className="process-grid">
            {steps.map((s, i) => (
              <li className="process-step" key={s.title}>
                <span className="process-icon"><Icon name={s.icon} /></span>
                <h3>{i + 1}. {s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-section extras-section">
        <div className="wrap extras-grid">
          <div className="extra-panel tech-panel">
            <h2>Our Technology Stack</h2>
            <p>Modern tools for powerful solutions.</p>
            <ul className="tech-list">{tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="extra-panel faq-panel">
            <h2>Frequently Asked Questions</h2>
            <p>Find answers to common questions.</p>
            {faqs.map(([q, a]) => <details key={q}><summary>{q}<b aria-hidden="true">+</b></summary><p>{a}</p></details>)}
          </div>
          <div className="extra-panel cta-panel">
            <h2>Have a Project in Mind?</h2>
            <p>Let&apos;s build something amazing together.</p>
            {SITE.whatsapp
              ? <a className="white-button" href={waLink()} target="_blank" rel="noopener noreferrer">Contact Us <Arrow /></a>
              : <Link className="white-button" href="/contact">Contact Us <Arrow /></Link>}
          </div>
        </div>
      </section>
    </>
  );
}
