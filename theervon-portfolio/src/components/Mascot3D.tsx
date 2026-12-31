"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Generates crisp canvas textures for the hoodie/mug Theervon logo
 * and the glowing blue code reflection on the otter's sunglasses.
 */
function createLogoTexture(bg: string, scale = 1): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.translate(256, 232);
  ctx.scale(scale, scale);

  // Split-T geometric mark matching Theervon brand
  ctx.fillStyle = "#F3F6FB";
  ctx.beginPath();
  ctx.moveTo(-78, -62);
  ctx.lineTo(-10, -62);
  ctx.lineTo(-10, -14);
  ctx.lineTo(-50, -14);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#2E6BFF";
  ctx.beginPath();
  ctx.moveTo(6, -62);
  ctx.lineTo(82, -62);
  ctx.lineTo(54, -14);
  ctx.lineTo(18, -14);
  ctx.lineTo(18, 60);
  ctx.lineTo(-22, 84);
  ctx.lineTo(-22, -14);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#F3F6FB";
  ctx.beginPath();
  ctx.moveTo(6, -62);
  ctx.lineTo(82, -62);
  ctx.lineTo(54, -14);
  ctx.lineTo(6, -14);
  ctx.closePath();
  ctx.fill();

  // Wordmark
  ctx.fillStyle = "#F3F6FB";
  ctx.font = "700 44px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Theervon", 0, 128);
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createCodeLensTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 256, 128);
  grad.addColorStop(0, "#050914");
  grad.addColorStop(0.5, "#0B1630");
  grad.addColorStop(1, "#04070F");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);

  // Subtle glowing code lines reflected on the dark glasses
  const lines = [
    { x: 18, y: 24, w: 92, color: "rgba(124,196,255,0.85)" },
    { x: 34, y: 40, w: 128, color: "rgba(46,107,255,0.9)" },
    { x: 34, y: 56, w: 76, color: "rgba(232,155,84,0.75)" },
    { x: 52, y: 72, w: 140, color: "rgba(124,196,255,0.7)" },
    { x: 34, y: 88, w: 102, color: "rgba(180,220,255,0.55)" },
    { x: 18, y: 104, w: 58, color: "rgba(46,107,255,0.65)" },
  ];
  for (const l of lines) {
    ctx.fillStyle = l.color;
    ctx.fillRect(l.x, l.y, l.w, 6);
  }

  // Diagonal glass sheen
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.beginPath();
  ctx.moveTo(150, 0);
  ctx.lineTo(196, 0);
  ctx.lineTo(120, 128);
  ctx.lineTo(74, 128);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function SteamWisps({ basePos }: { basePos: [number, number, number] }) {
  const w1 = useRef<THREE.Mesh>(null!);
  const w2 = useRef<THREE.Mesh>(null!);
  const w3 = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const items = [
      { m: w1.current, o: 0 },
      { m: w2.current, o: 0.33 },
      { m: w3.current, o: 0.66 },
    ];
    for (const { m, o } of items) {
      if (!m) continue;
      const p = (t * 0.45 + o) % 1;
      m.position.y = basePos[1] + 0.32 + p * 0.72;
      m.position.x = basePos[0] + Math.sin(t * 2.5 + o * 10) * 0.06;
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(p * Math.PI) * 0.32;
      const s = 0.07 + p * 0.14;
      m.scale.set(s, s * 1.4, s);
    }
  });

  return (
    <group>
      {[w1, w2, w3].map((ref, idx) => (
        <mesh key={idx} ref={ref} position={basePos}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color="#E6F0FF" transparent opacity={0.2} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function MiniBotCompanion() {
  const botRef = useRef<THREE.Group>(null!);
  const headRef = useRef<THREE.Group>(null!);
  const leftEye = useRef<THREE.Mesh>(null!);
  const rightEye = useRef<THREE.Mesh>(null!);

  useFrame(({ pointer, clock }, delta) => {
    const t = clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    botRef.current.position.y = 1.05 + Math.sin(t * 2.4 + 0.8) * 0.14;
    botRef.current.position.x = -1.62 + Math.cos(t * 0.9) * 0.06;
    botRef.current.rotation.z = Math.sin(t * 1.2) * 0.08;

    headRef.current.rotation.y = THREE.MathUtils.lerp(
      headRef.current.rotation.y,
      THREE.MathUtils.clamp(pointer.x * 0.65, -0.5, 0.5),
      dt * 5
    );
    headRef.current.rotation.x = THREE.MathUtils.lerp(
      headRef.current.rotation.x,
      THREE.MathUtils.clamp(-pointer.y * 0.4, -0.35, 0.35),
      dt * 5
    );

    const b = t % 3.8;
    const sy = b > 3.62 && b < 3.75 ? 0.12 : 1;
    leftEye.current.scale.y = sy;
    rightEye.current.scale.y = sy;
  });

  return (
    <group ref={botRef} position={[-1.62, 1.05, 0.55]} scale={0.56}>
      <group ref={headRef} position={[0, 0.42, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.92, 0.72, 0.72]} />
          <meshStandardMaterial color="#EEF3FC" metalness={0.22} roughness={0.24} />
        </mesh>
        <mesh position={[0, 0.02, 0.34]}>
          <boxGeometry args={[0.74, 0.44, 0.08]} />
          <meshStandardMaterial color="#0A0F1A" metalness={0.85} roughness={0.1} />
        </mesh>
        <mesh ref={leftEye} position={[-0.17, 0.03, 0.39]}>
          <sphereGeometry args={[0.088, 16, 16]} />
          <meshBasicMaterial color="#58B4FF" />
        </mesh>
        <mesh ref={rightEye} position={[0.17, 0.03, 0.39]}>
          <sphereGeometry args={[0.088, 16, 16]} />
          <meshBasicMaterial color="#58B4FF" />
        </mesh>
        <mesh position={[0, 0.46, 0]}>
          <cylinderGeometry args={[0.025, 0.035, 0.25, 12]} />
          <meshStandardMaterial color="#9BB6D9" metalness={0.75} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.62, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#2E6BFF" />
        </mesh>
      </group>
      <mesh position={[0, -0.22, 0]}>
        <capsuleGeometry args={[0.31, 0.2, 8, 16]} />
        <meshStandardMaterial color="#DCE6F5" metalness={0.2} roughness={0.28} />
      </mesh>
      <mesh position={[0, -0.17, 0.31]}>
        <boxGeometry args={[0.2, 0.12, 0.04]} />
        <meshBasicMaterial color="#2E6BFF" />
      </mesh>
      <mesh position={[-0.43, -0.18, 0]} rotation={[0, 0, 0.35]}>
        <capsuleGeometry args={[0.09, 0.2, 6, 12]} />
        <meshStandardMaterial color="#DCE6F5" metalness={0.2} roughness={0.28} />
      </mesh>
      <mesh position={[0.43, -0.18, 0]} rotation={[0, 0, -0.35]}>
        <capsuleGeometry args={[0.09, 0.2, 6, 12]} />
        <meshStandardMaterial color="#DCE6F5" metalness={0.2} roughness={0.28} />
      </mesh>
    </group>
  );
}

function OtterMascot({
  spinTarget,
  hopTimer,
  showMiniBot = true,
}: {
  spinTarget: React.MutableRefObject<number>;
  hopTimer: React.MutableRefObject<number>;
  showMiniBot?: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null!);
  const headRef = useRef<THREE.Group>(null!);
  const waveArmRef = useRef<THREE.Group>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);

  const { hoodieTex, mugTex, lensTex } = useMemo(() => {
    return {
      hoodieTex: createLogoTexture("#151822", 1.15),
      mugTex: createLogoTexture("#10131B", 0.95),
      lensTex: createCodeLensTexture(),
    };
  }, []);

  useEffect(() => {
    return () => {
      hoodieTex.dispose();
      mugTex.dispose();
      lensTex.dispose();
    };
  }, [hoodieTex, mugTex, lensTex]);

  useFrame(({ pointer, clock }, delta) => {
    const t = clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    // Click bounce decay
    if (hopTimer.current > 0) {
      hopTimer.current = Math.max(0, hopTimer.current - dt * 1.9);
    }
    const hop = Math.sin(hopTimer.current * Math.PI) * 0.32;

    // Gentle floating breath + drag rotation
    rootRef.current.position.y = -0.32 + Math.sin(t * 1.65) * 0.065 + hop;
    const desiredRotY = spinTarget.current + pointer.x * 0.22;
    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, desiredRotY, dt * 4.5);

    // Head tracks cursor smoothly
    headRef.current.rotation.y = THREE.MathUtils.lerp(
      headRef.current.rotation.y,
      THREE.MathUtils.clamp(pointer.x * 0.38, -0.42, 0.42),
      dt * 6
    );
    headRef.current.rotation.x = THREE.MathUtils.lerp(
      headRef.current.rotation.x,
      THREE.MathUtils.clamp(-pointer.y * 0.22, -0.25, 0.25),
      dt * 6
    );
    headRef.current.rotation.z = Math.sin(t * 1.3) * 0.028;

    // Friendly waving / finger-gun idle + faster wave on click
    const waveBoost = hopTimer.current > 0 ? Math.sin(t * 18) * 0.26 : Math.sin(t * 2.2) * 0.06;
    waveArmRef.current.rotation.z = 0.24 + waveBoost;

    if (ringRef.current && ring2Ref.current) {
      ringRef.current.rotation.z = t * 0.22;
      ring2Ref.current.rotation.z = -t * 0.16;
    }
  });

  const furColor = "#7B5033";
  const creamColor = "#E6CCB1";
  const hoodieColor = "#151822";

  return (
    <group>
      {/* Subtle floating studio rings around the mascot */}
      <mesh ref={ringRef} position={[0, 0.25, -0.3]} rotation={[1.26, 0.28, 0]}>
        <torusGeometry args={[2.25, 0.018, 14, 110]} />
        <meshStandardMaterial
          color="#2E6BFF"
          emissive="#2E6BFF"
          emissiveIntensity={0.8}
          transparent
          opacity={0.7}
        />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0.15, -0.4]} rotation={[1.4, -0.35, 0.4]}>
        <torusGeometry args={[2.65, 0.012, 14, 110]} />
        <meshStandardMaterial
          color="#E89B54"
          emissive="#E89B54"
          emissiveIntensity={0.55}
          transparent
          opacity={0.5}
        />
      </mesh>

      {showMiniBot && <MiniBotCompanion />}

      {/* 3D Otter Mascot Group */}
      <group ref={rootRef} position={[0, -0.32, 0]}>
        {/* ===== HEAD ===== */}
        <group ref={headRef} position={[0, 1.02, 0.06]}>
          {/* Main skull */}
          <mesh scale={[1.18, 0.96, 1.02]} castShadow>
            <sphereGeometry args={[0.72, 32, 28]} />
            <meshStandardMaterial color={furColor} roughness={0.82} metalness={0.02} />
          </mesh>

          {/* Cream lower face & cheeks */}
          <mesh position={[0, -0.17, 0.28]} scale={[1.12, 0.72, 0.85]}>
            <sphereGeometry args={[0.56, 28, 24]} />
            <meshStandardMaterial color={creamColor} roughness={0.88} metalness={0.0} />
          </mesh>

          {/* Rounded muzzle puff left & right */}
          <mesh position={[-0.22, -0.14, 0.62]} scale={[1.05, 0.78, 0.7]}>
            <sphereGeometry args={[0.2, 20, 18]} />
            <meshStandardMaterial color={creamColor} roughness={0.85} />
          </mesh>
          <mesh position={[0.22, -0.14, 0.62]} scale={[1.05, 0.78, 0.7]}>
            <sphereGeometry args={[0.2, 20, 18]} />
            <meshStandardMaterial color={creamColor} roughness={0.85} />
          </mesh>

          {/* Cute dark glossy otter nose */}
          <mesh position={[0, -0.02, 0.75]} scale={[1.3, 0.85, 0.9]}>
            <sphereGeometry args={[0.105, 20, 18]} />
            <meshStandardMaterial color="#171210" roughness={0.18} metalness={0.2} />
          </mesh>

          {/* Smile curve */}
          <mesh position={[0, -0.19, 0.72]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.16, 0.018, 10, 24, Math.PI]} />
            <meshStandardMaterial color="#2C1B12" roughness={0.5} />
          </mesh>

          {/* Ears */}
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.74, 0.28, -0.08]} rotation={[0, 0, side * -0.35]}>
              <mesh scale={[0.9, 1, 0.55]}>
                <sphereGeometry args={[0.18, 18, 16]} />
                <meshStandardMaterial color={furColor} roughness={0.84} />
              </mesh>
              <mesh position={[0, 0, 0.06]} scale={[0.65, 0.7, 0.4]}>
                <sphereGeometry args={[0.14, 14, 12]} />
                <meshStandardMaterial color="#C8A284" roughness={0.9} />
              </mesh>
            </group>
          ))}

          {/* Whiskers */}
          {[-1, 1].map((side) =>
            [-0.08, -0.15, -0.22].map((wy, i) => (
              <mesh
                key={`${side}-${i}`}
                position={[side * 0.56, wy, 0.54]}
                rotation={[0, side * -0.32, side * (0.08 - i * 0.14)]}
              >
                <cylinderGeometry args={[0.008, 0.004, 0.42, 6]} />
                <meshBasicMaterial color="#F2E6DA" transparent opacity={0.8} />
              </mesh>
            ))
          )}

          {/* Sleek Sunglasses with live code reflection */}
          <group position={[0, 0.16, 0.58]}>
            {/* Outer frame left */}
            <mesh position={[-0.29, 0, 0.03]}>
              <boxGeometry args={[0.48, 0.3, 0.08]} />
              <meshStandardMaterial color="#0E1016" roughness={0.22} metalness={0.55} />
            </mesh>
            {/* Code lens left */}
            <mesh position={[-0.29, 0, 0.075]}>
              <planeGeometry args={[0.4, 0.22]} />
              <meshStandardMaterial
                map={lensTex}
                emissiveMap={lensTex}
                emissive="#4DA6FF"
                emissiveIntensity={0.65}
                roughness={0.08}
                metalness={0.9}
              />
            </mesh>
            {/* Outer frame right */}
            <mesh position={[0.29, 0, 0.03]}>
              <boxGeometry args={[0.48, 0.3, 0.08]} />
              <meshStandardMaterial color="#0E1016" roughness={0.22} metalness={0.55} />
            </mesh>
            {/* Code lens right */}
            <mesh position={[0.29, 0, 0.075]}>
              <planeGeometry args={[0.4, 0.22]} />
              <meshStandardMaterial
                map={lensTex}
                emissiveMap={lensTex}
                emissive="#4DA6FF"
                emissiveIntensity={0.65}
                roughness={0.08}
                metalness={0.9}
              />
            </mesh>
            {/* Bridge */}
            <mesh position={[0, 0.05, 0.04]}>
              <boxGeometry args={[0.16, 0.06, 0.06]} />
              <meshStandardMaterial color="#0E1016" roughness={0.22} metalness={0.55} />
            </mesh>
            {/* Arms / temples */}
            <mesh position={[-0.56, 0.04, -0.32]} rotation={[0, 0.24, 0]}>
              <boxGeometry args={[0.05, 0.06, 0.78]} />
              <meshStandardMaterial color="#0E1016" roughness={0.25} metalness={0.5} />
            </mesh>
            <mesh position={[0.56, 0.04, -0.32]} rotation={[0, -0.24, 0]}>
              <boxGeometry args={[0.05, 0.06, 0.78]} />
              <meshStandardMaterial color="#0E1016" roughness={0.25} metalness={0.5} />
            </mesh>
          </group>
        </group>

        {/* ===== BLACK THEERVON HOODIE TORSO ===== */}
        <group position={[0, -0.35, 0]}>
          {/* Thick cozy torso */}
          <mesh scale={[1.15, 1.05, 0.82]} castShadow>
            <capsuleGeometry args={[0.72, 0.65, 12, 28]} />
            <meshStandardMaterial color={hoodieColor} roughness={0.92} metalness={0.04} />
          </mesh>

          {/* Hood collar rim */}
          <mesh position={[0, 0.78, -0.02]} rotation={[Math.PI / 2 - 0.12, 0, 0]}>
            <torusGeometry args={[0.62, 0.18, 16, 36]} />
            <meshStandardMaterial color="#181C28" roughness={0.92} metalness={0.04} />
          </mesh>

          {/* Hoodie drawstrings + silver aglets */}
          {[-0.22, 0.22].map((dx, i) => (
            <group key={i} position={[dx, 0.44, 0.64]}>
              <mesh rotation={[0.08, 0, dx * 0.18]}>
                <cylinderGeometry args={[0.022, 0.022, 0.42, 8]} />
                <meshStandardMaterial color="#252A38" roughness={0.7} />
              </mesh>
              <mesh position={[dx * 0.04, -0.22, 0.015]}>
                <cylinderGeometry args={[0.026, 0.024, 0.07, 10]} />
                <meshStandardMaterial color="#B8C4D8" metalness={0.85} roughness={0.2} />
              </mesh>
            </group>
          ))}

          {/* Printed Theervon Logo Patch on chest */}
          <mesh position={[0, 0.18, 0.61]}>
            <planeGeometry args={[0.68, 0.68]} />
            <meshBasicMaterial map={hoodieTex} transparent />
          </mesh>

          {/* Kangaroo pocket contour */}
          <mesh position={[0, -0.35, 0.57]} scale={[1.3, 0.65, 0.3]}>
            <boxGeometry args={[0.66, 0.52, 0.24]} />
            <meshStandardMaterial color="#191D29" roughness={0.94} />
          </mesh>
        </group>

        {/* ===== RIGHT ARM (viewer's left) — friendly finger-gun / wave ===== */}
        <group ref={waveArmRef} position={[-0.96, -0.1, 0.12]} rotation={[0.25, 0, 0.24]}>
          {/* Sleeve */}
          <mesh position={[-0.14, -0.12, 0.25]} rotation={[1.15, 0, 0.3]}>
            <capsuleGeometry args={[0.26, 0.55, 8, 18]} />
            <meshStandardMaterial color={hoodieColor} roughness={0.92} />
          </mesh>
          {/* Otter paw */}
          <group position={[-0.18, 0.08, 0.66]}>
            <mesh scale={[1.05, 0.9, 1.1]}>
              <sphereGeometry args={[0.21, 18, 16]} />
              <meshStandardMaterial color={furColor} roughness={0.84} />
            </mesh>
            {/* Thumb up */}
            <mesh position={[0.06, 0.24, 0.03]} rotation={[0.1, 0, -0.22]}>
              <capsuleGeometry args={[0.075, 0.18, 6, 12]} />
              <meshStandardMaterial color={furColor} roughness={0.84} />
            </mesh>
            {/* Pointing finger (finger-gun vibe) */}
            <mesh position={[-0.02, 0.04, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
              <capsuleGeometry args={[0.068, 0.22, 6, 12]} />
              <meshStandardMaterial color={furColor} roughness={0.84} />
            </mesh>
          </group>
        </group>

        {/* ===== LEFT ARM (viewer's right) — holding Theervon coffee mug ===== */}
        <group position={[0.96, -0.12, 0.15]} rotation={[0.1, 0, -0.22]}>
          {/* Sleeve */}
          <mesh position={[0.12, -0.1, 0.24]} rotation={[1.1, 0, -0.28]}>
            <capsuleGeometry args={[0.26, 0.55, 8, 18]} />
            <meshStandardMaterial color={hoodieColor} roughness={0.92} />
          </mesh>

          {/* Matte-black Theervon Coffee Mug */}
          <group position={[0.02, 0.04, 0.72]} rotation={[0.05, -0.35, 0]}>
            <mesh>
              <cylinderGeometry args={[0.26, 0.24, 0.52, 28]} />
              <meshStandardMaterial color="#10131B" roughness={0.32} metalness={0.25} />
            </mesh>
            {/* Coffee inside */}
            <mesh position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.22, 24]} />
              <meshStandardMaterial color="#3A2112" roughness={0.18} metalness={0.1} />
            </mesh>
            {/* Mug handle */}
            <mesh position={[0.26, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.13, 0.036, 10, 22, Math.PI]} />
              <meshStandardMaterial color="#10131B" roughness={0.32} metalness={0.25} />
            </mesh>
            {/* Mug Theervon logo */}
            <mesh position={[0, 0, 0.258]}>
              <planeGeometry args={[0.3, 0.3]} />
              <meshBasicMaterial map={mugTex} transparent />
            </mesh>
          </group>

          {/* Steam rising from coffee */}
          <SteamWisps basePos={[0.02, 0.04, 0.72]} />

          {/* Otter paw wrapped near handle */}
          <mesh position={[0.24, 0.02, 0.68]} scale={[0.95, 0.9, 1.05]}>
            <sphereGeometry args={[0.17, 16, 14]} />
            <meshStandardMaterial color={furColor} roughness={0.84} />
          </mesh>
        </group>

        {/* Subtle glowing base disc halo under the floating otter */}
        <mesh position={[0, -1.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.7, 1.38, 48]} />
          <meshBasicMaterial color="#2E6BFF" transparent opacity={0.16} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

export default function Mascot3D({
  className = "",
  showMiniBot = true,
  cameraZ = 5.4,
  scale = 1,
}: {
  className?: string;
  showMiniBot?: boolean;
  cameraZ?: number;
  scale?: number;
}) {
  const spinTarget = useRef(0);
  const hopTimer = useRef(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const [interacted, setInteracted] = useState(false);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    lastX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    spinTarget.current += dx * 0.012;
    if (!interacted) setInteracted(true);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const onClick = () => {
    hopTimer.current = 1;
    if (!interacted) setInteracted(true);
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onClick={onClick}
      className={`relative cursor-grab select-none active:cursor-grabbing ${className}`}
      role="img"
      aria-label="Interactive 3D Theervon otter mascot wearing sunglasses and a black Theervon hoodie, holding a coffee mug. Drag to rotate or click to wave."
    >
      {/* Pure atmospheric ambient glow — no box or background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt/25 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] left-[18%] h-[42%] w-[42%] rounded-full bg-amber/18 blur-[80px]"
      />

      <Canvas
        dpr={[1, 1.85]}
        camera={{ position: [0, 0.25, cameraZ], fov: 44 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        {/* Studio lighting: cool cobalt key + warm amber desk rim + crisp top fill */}
        <ambientLight intensity={0.72} />
        <directionalLight position={[4, 6, 5]} intensity={1.7} color="#E6F2FF" />
        <pointLight position={[3.8, 2.5, 3.8]} intensity={55} color="#4F8CFF" />
        <pointLight position={[-3.8, 0.6, 2.8]} intensity={42} color="#FFAA5B" />
        <pointLight position={[0, -3.5, 2.5]} intensity={18} color="#2E6BFF" />

        <group scale={scale}>
          <OtterMascot
            spinTarget={spinTarget}
            hopTimer={hopTimer}
            showMiniBot={showMiniBot}
          />
        </group>
      </Canvas>

      {/* Subtle interaction hint that fades after first interaction */}
      {!interacted && (
        <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-obsidian/65 px-3.5 py-1 text-[11px] text-frost/60 backdrop-blur-md">
          Drag to spin · Click to wave
        </p>
      )}
    </div>
  );
}
