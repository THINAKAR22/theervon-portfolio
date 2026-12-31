"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive 3D Mini-Bot companion inspired by the shelf robot
 * in Theervon's otter mascot studio artwork.
 */
function MiniBot({ position = [1.55, 0.95, 0.6] as [number, number, number] }) {
  const botRef = useRef<THREE.Group>(null!);
  const headRef = useRef<THREE.Group>(null!);
  const leftEye = useRef<THREE.Mesh>(null!);
  const rightEye = useRef<THREE.Mesh>(null!);

  useFrame(({ pointer, clock }, delta) => {
    const t = clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    // Gentle floating bob on absolute time
    botRef.current.position.y = position[1] + Math.sin(t * 2.1) * 0.14;
    botRef.current.rotation.z = Math.sin(t * 1.1) * 0.05;

    // Smooth head tracking toward cursor
    const targetY = THREE.MathUtils.clamp(pointer.x * 0.65, -0.55, 0.55);
    const targetX = THREE.MathUtils.clamp(-pointer.y * 0.35, -0.35, 0.35);
    headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetY, dt * 5);
    headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetX, dt * 5);

    // Occasional cute blink
    const blinkCycle = t % 4.2;
    const blinkScale = blinkCycle > 4.02 && blinkCycle < 4.16 ? 0.12 : 1;
    leftEye.current.scale.y = blinkScale;
    rightEye.current.scale.y = blinkScale;
  });

  return (
    <group ref={botRef} position={position} scale={0.58}>
      {/* Head */}
      <group ref={headRef} position={[0, 0.42, 0]}>
        <mesh>
          <boxGeometry args={[0.92, 0.72, 0.72]} />
          <meshStandardMaterial color="#EAF0FA" metalness={0.25} roughness={0.22} />
        </mesh>
        {/* Rounded visor */}
        <mesh position={[0, 0.02, 0.34]}>
          <boxGeometry args={[0.74, 0.44, 0.08]} />
          <meshStandardMaterial color="#0A0F1A" metalness={0.85} roughness={0.12} />
        </mesh>
        {/* Glowing blue eyes */}
        <mesh ref={leftEye} position={[-0.17, 0.03, 0.39]}>
          <sphereGeometry args={[0.085, 16, 16]} />
          <meshBasicMaterial color="#58B4FF" />
        </mesh>
        <mesh ref={rightEye} position={[0.17, 0.03, 0.39]}>
          <sphereGeometry args={[0.085, 16, 16]} />
          <meshBasicMaterial color="#58B4FF" />
        </mesh>
        {/* Antenna */}
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.025, 0.035, 0.24, 12]} />
          <meshStandardMaterial color="#9BB6D9" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial color="#2E6BFF" />
        </mesh>
      </group>

      {/* Body */}
      <mesh position={[0, -0.22, 0]}>
        <capsuleGeometry args={[0.31, 0.22, 8, 18]} />
        <meshStandardMaterial color="#DCE6F5" metalness={0.22} roughness={0.28} />
      </mesh>
      {/* Chest badge */}
      <mesh position={[0, -0.18, 0.31]}>
        <boxGeometry args={[0.18, 0.12, 0.04]} />
        <meshBasicMaterial color="#2E6BFF" />
      </mesh>
      {/* Arms */}
      <mesh position={[-0.44, -0.18, 0]} rotation={[0, 0, 0.35]}>
        <capsuleGeometry args={[0.09, 0.22, 6, 12]} />
        <meshStandardMaterial color="#DCE6F5" metalness={0.22} roughness={0.28} />
      </mesh>
      <mesh position={[0.44, -0.18, 0]} rotation={[0, 0, -0.35]}>
        <capsuleGeometry args={[0.09, 0.22, 6, 12]} />
        <meshStandardMaterial color="#DCE6F5" metalness={0.22} roughness={0.28} />
      </mesh>
    </group>
  );
}

function OrbitalRings() {
  const ring1 = useRef<THREE.Mesh>(null!);
  const ring2 = useRef<THREE.Mesh>(null!);
  const groupRef = useRef<THREE.Group>(null!);

  useFrame(({ pointer, clock }, delta) => {
    const t = clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    ring1.current.rotation.z = t * 0.18;
    ring2.current.rotation.z = -t * 0.14;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.35, dt * 3);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -pointer.y * 0.25, dt * 3);
  });

  return (
    <group ref={groupRef}>
      <mesh ref={ring1} rotation={[1.18, 0.35, 0]}>
        <torusGeometry args={[2.15, 0.018, 16, 120]} />
        <meshStandardMaterial
          color="#2E6BFF"
          emissive="#2E6BFF"
          emissiveIntensity={0.6}
          metalness={0.7}
          roughness={0.2}
          transparent
          opacity={0.75}
        />
      </mesh>
      <mesh ref={ring2} rotation={[1.38, -0.45, 0.6]}>
        <torusGeometry args={[2.55, 0.012, 16, 120]} />
        <meshStandardMaterial
          color="#E89B54"
          emissive="#E89B54"
          emissiveIntensity={0.45}
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.55}
        />
      </mesh>
    </group>
  );
}

function FloatingSparks() {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 90;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#2E6BFF"),
      new THREE.Color("#7CC4FF"),
      new THREE.Color("#E89B54"),
    ];
    for (let i = 0; i < count; i++) {
      const r = 1.9 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pos[i * 3] = Math.cos(theta) * Math.cos(phi) * r;
      pos[i * 3 + 1] = Math.sin(phi) * r * 0.85;
      pos[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * r;
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame(({ clock }) => {
    pointsRef.current.rotation.y = clock.elapsedTime * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} vertexColors transparent opacity={0.85} sizeAttenuation />
    </points>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.2, 5.4], fov: 44 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.65} />
      {/* Cool cobalt key light mirroring the studio window */}
      <pointLight position={[4, 4, 4]} intensity={65} color="#7CC4FF" />
      {/* Warm amber rim light mirroring the desk lamp */}
      <pointLight position={[-4, -2, 3]} intensity={35} color="#E89B54" />
      <directionalLight position={[0, 5, 2]} intensity={0.9} color="#FFFFFF" />

      <OrbitalRings />
      <FloatingSparks />
      <MiniBot position={[1.55, 1.15, 0.7]} />
    </Canvas>
  );
}
