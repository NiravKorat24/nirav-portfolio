"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Props = { quality: "high" | "low"; animate: boolean };

const PURPLE = new THREE.Color("#8B7CFF");
const BLUE = new THREE.Color("#65C9FF");

/**
 * Procedural centerpiece: a chrome core, translucent glass rings, a faint geometric cage
 * and an orbiting particle field. Everything is generated in code (no external models).
 */
export function FloatingObject({ quality, animate }: Props) {
  const root = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);
  const cage = useRef<THREE.LineSegments>(null);
  const dust = useRef<THREE.Points>(null);

  const seg = quality === "high" ? 128 : 64;
  const particleCount = quality === "high" ? 900 : 320;

  const cageGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.9, 1)), []);

  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    // Deterministic pseudo-random so SSR/CSR and reloads look identical.
    let s = 7;
    const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    const c = new THREE.Color();
    for (let i = 0; i < particleCount; i++) {
      const r = 2.3 + Math.pow(rand(), 1.6) * 3.2;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      // Flatten into a soft disc so particles read as an orbit, not a cloud.
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.38;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      c.copy(PURPLE).lerp(BLUE, rand()).lerp(new THREE.Color("#ffffff"), rand() * 0.35);
      colors.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [particleCount]);

  useFrame((state, delta) => {
    if (!root.current) return;
    const d = Math.min(delta, 1 / 30);
    const t = state.clock.elapsedTime;

    // Gentle pointer follow, eased so it never feels twitchy.
    const targetX = animate ? state.pointer.y * -0.22 : 0;
    const targetY = animate ? state.pointer.x * 0.32 : 0;
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, targetX, 2.2, d);
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, targetY, 2.2, d);
    root.current.position.x = THREE.MathUtils.damp(root.current.position.x, state.pointer.x * 0.12, 2, d);

    if (!animate) return;
    root.current.position.y = Math.sin(t * 0.7) * 0.08;
    if (core.current) core.current.rotation.y += d * 0.15;
    if (ringA.current) ringA.current.rotation.z += d * 0.18;
    if (ringB.current) ringB.current.rotation.z -= d * 0.12;
    if (ringC.current) ringC.current.rotation.z += d * 0.07;
    if (cage.current) {
      cage.current.rotation.y -= d * 0.05;
      cage.current.rotation.x += d * 0.02;
    }
    if (dust.current) dust.current.rotation.y += d * 0.03;
  });

  return (
    <group ref={root} scale={0.92}>
      {/* Chrome core */}
      <mesh ref={core}>
        <sphereGeometry args={[1, seg, seg]} />
        <meshPhysicalMaterial
          color="#e4e6f7"
          metalness={1}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={1.35}
        />
      </mesh>

      {/* Glass rings */}
      <group rotation={[1.15, 0.2, 0.1]}>
        <mesh ref={ringA}>
          <torusGeometry args={[1.55, 0.045, 24, seg * 2]} />
          <meshPhysicalMaterial
            color="#cfc8ff"
            metalness={0.1}
            roughness={0.12}
            transmission={1}
            thickness={0.6}
            ior={1.4}
            transparent
            opacity={0.9}
            envMapIntensity={1.4}
          />
        </mesh>
      </group>
      <group rotation={[0.35, -0.6, 0.4]}>
        <mesh ref={ringB}>
          <torusGeometry args={[1.95, 0.018, 16, seg * 2]} />
          <meshStandardMaterial color="#65C9FF" metalness={0.9} roughness={0.25} emissive="#2a6c99" emissiveIntensity={0.35} />
        </mesh>
      </group>
      <group rotation={[1.6, 0.5, -0.3]}>
        <mesh ref={ringC}>
          <torusGeometry args={[2.35, 0.012, 12, seg * 2]} />
          <meshStandardMaterial color="#8B7CFF" metalness={0.8} roughness={0.3} emissive="#4b3fb3" emissiveIntensity={0.4} transparent opacity={0.55} />
        </mesh>
      </group>

      {/* Geometric cage */}
      <lineSegments ref={cage} geometry={cageGeo}>
        <lineBasicMaterial color="#9aa3ff" transparent opacity={0.12} />
      </lineSegments>

      {/* Particle orbit */}
      <points ref={dust} geometry={particles}>
        <pointsMaterial
          size={quality === "high" ? 0.022 : 0.03}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.75}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
