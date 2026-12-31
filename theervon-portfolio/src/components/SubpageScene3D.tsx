"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function AccentSculpture() {
  const outer = useRef<THREE.Mesh>(null!);
  const inner = useRef<THREE.Mesh>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const group = useRef<THREE.Group>(null!);

  useFrame(({ pointer, clock }, delta) => {
    const t = clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    inner.current.rotation.y = t * 0.35;
    inner.current.rotation.x = t * 0.22;
    outer.current.rotation.y = -t * 0.2;
    outer.current.rotation.z = t * 0.14;
    ring.current.rotation.z = t * 0.3;

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      pointer.x * 0.5,
      dt * 4
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -pointer.y * 0.35,
      dt * 4
    );
    group.current.position.y = Math.sin(t * 1.4) * 0.1;
  });

  return (
    <group ref={group}>
      <mesh ref={inner}>
        <dodecahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial
          color="#2E6BFF"
          metalness={0.82}
          roughness={0.18}
          emissive="#123080"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh ref={outer} scale={1.42}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#7CC4FF" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh ref={ring} rotation={[1.25, 0.3, 0]}>
        <torusGeometry args={[1.65, 0.022, 12, 80]} />
        <meshStandardMaterial
          color="#E89B54"
          emissive="#E89B54"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

export default function SubpageScene3D() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 4.6], fov: 44 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.65} />
      <pointLight position={[4, 4, 4]} intensity={55} color="#7CC4FF" />
      <pointLight position={[-3, -2, 3]} intensity={32} color="#E89B54" />
      <AccentSculpture />
    </Canvas>
  );
}
