import Image from "next/image";

/** The shared page hero. Every page uses it, so headings always share one left edge and scale. */
export default function PageHeader({
  title,
  lead,
  art,
  artWidth = 860,
  artPosition = "right center",
  tone = "navy",
  size = "page",
  children,
}: {
  title: React.ReactNode;
  lead: string;
  art?: { src: string; alt: string };
  artWidth?: number;
  artPosition?: string;
  tone?: "navy" | "blue";
  size?: "home" | "page";
  children?: React.ReactNode;
}) {
  const height = !art ? "" : size === "home" ? "lg:min-h-[660px]" : "lg:min-h-[480px]";
  return (
    <section
      className={`on-dark relative isolate overflow-hidden text-white ${
        tone === "blue" ? "bg-[#1A66E6]" : "bg-obsidian"
      }`}
    >
      <div
        className={`wrap relative z-10 flex flex-col justify-center pt-14 sm:pt-20 lg:py-20 ${height} ${
          art ? "pb-4" : "pb-14 sm:pb-20"
        }`}
      >
        <div className={`hero-in ${art ? "lg:max-w-[25rem] xl:max-w-[33rem]" : "max-w-[46rem]"}`}>
          <h1 className="h1">{title}</h1>
          <p className={`lead mt-6 ${tone === "blue" ? "text-white" : "text-frost/80"}`}>{lead}</p>
          {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
      </div>
      {art && (
        <div className="hero-art" style={{ "--art-w": `${artWidth}px` } as React.CSSProperties}>
          <Image
            src={art.src}
            alt={art.alt}
            fill
            priority
            sizes={`(min-width: 1024px) ${artWidth}px, 120vw`}
            className="object-cover"
            style={{ objectPosition: artPosition }}
          />
        </div>
      )}
    </section>
  );
}
