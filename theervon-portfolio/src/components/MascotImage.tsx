import Image from "next/image";

export default function MascotImage({ priority = false, sizes = "(min-width: 1024px) 50vw, 100vw" }: { priority?: boolean; sizes?: string }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 shadow-card-3d">
      <Image src="/images/mascot.webp" alt="Theervon's otter mascot at a developer desk" width={1536} height={1024} priority={priority} sizes={sizes} className="h-auto w-full" />
    </div>
  );
}
