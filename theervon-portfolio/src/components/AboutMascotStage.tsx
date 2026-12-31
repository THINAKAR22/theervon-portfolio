"use client";

import dynamic from "next/dynamic";

const Mascot3D = dynamic(() => import("./Mascot3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[340px] w-full items-center justify-center">
      <div className="h-44 w-44 animate-pulse rounded-full bg-cobalt/20 blur-3xl" />
    </div>
  ),
});

export default function AboutMascotStage({
  className = "h-[380px] sm:h-[440px]",
  showMiniBot = false,
  cameraZ = 5.0,
  scale = 1.0,
}: {
  className?: string;
  showMiniBot?: boolean;
  cameraZ?: number;
  scale?: number;
}) {
  return (
    <Mascot3D
      className={`w-full ${className}`}
      showMiniBot={showMiniBot}
      cameraZ={cameraZ}
      scale={scale}
    />
  );
}
