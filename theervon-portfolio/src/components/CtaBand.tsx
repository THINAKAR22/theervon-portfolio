import Image from "next/image";
import Link from "next/link";

export default function CtaBand({
  title = "Have a project in mind?",
  text = "Tell us what you need. You'll get back a clear scope, timeline and cost.",
  href = "/contact",
  action = "Start a project",
}: {
  title?: string;
  text?: string;
  href?: string;
  action?: string;
}) {
  return (
    <section className="wrap pb-16 sm:pb-20 lg:pb-28">
      <div className="on-dark relative overflow-hidden rounded-[28px] bg-[#1A66E6] text-white">
        <div className="relative z-10 p-8 pb-4 sm:max-w-[58%] sm:p-12 lg:p-16">
          <h2 className="h2">{title}</h2>
          <p className="lead mt-4">{text}</p>
          <Link href={href} className="btn btn-white mt-8">
            {action}
          </Link>
        </div>
        <div className="relative h-56 [mask-image:linear-gradient(to_bottom,transparent,#000_35%)] sm:absolute sm:inset-y-0 sm:right-0 sm:h-auto sm:w-[60%] sm:[mask-image:linear-gradient(to_right,transparent,#000_50%)]">
          <Image
            src="/images/cta-otter.jpg"
            alt="Theervon's otter mascot giving a thumbs up"
            fill
            sizes="(min-width: 1200px) 720px, 120vw"
            className="object-cover object-[92%_20%]"
          />
        </div>
      </div>
    </section>
  );
}
