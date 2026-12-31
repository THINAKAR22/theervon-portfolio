export default function PageHeader({
  title,
  lead,
  meta,
  compact = false,
}: {
  title: string;
  lead: string;
  meta?: string[];
  compact?: boolean;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="studio-grid absolute inset-0" aria-hidden="true" />
      <div
        className={`wrap relative grid items-center gap-8 ${
          compact ? "py-14 sm:py-16" : "py-16 sm:py-24"
        }`}
      >
        <div className="hero-in">
          <h1 className="text-4xl font-bold leading-[1.04] text-white sm:text-6xl">
            {title}
          </h1>
          <p className="lead mt-5">{lead}</p>
          {meta && meta.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-2.5">
              {meta.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-frost/75 backdrop-blur-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
