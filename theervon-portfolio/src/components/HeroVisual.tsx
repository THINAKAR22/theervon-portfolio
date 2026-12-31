"use client";

import dynamic from "next/dynamic";

const Mascot3D = dynamic(() => import("./Mascot3D"), {
  ssr: false,
  loading: () => (
    <div className="flex aspect-square w-full max-w-[560px] items-center justify-center">
      <div className="h-56 w-56 animate-pulse rounded-full bg-cobalt/20 blur-3xl" />
    </div>
  ),
});

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <Mascot3D className="h-[420px] w-full sm:h-[520px] lg:h-[580px]" cameraZ={5.3} scale={1.06} />
    </div>
  );
}
