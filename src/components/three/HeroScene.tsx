"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";
import { FloatingObject } from "./FloatingObject";

/** Large inverted sphere with a vertical purple-to-blue gradient, used only to light reflections. */
function GradientDome() {
  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 4;
    c.height = 256;
    const ctx = c.getContext("2d")!;
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#3b3274");
    g.addColorStop(0.35, "#141728");
    g.addColorStop(0.55, "#06070b");
    g.addColorStop(0.8, "#10283b");
    g.addColorStop(1, "#1f4a6b");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 4, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <mesh scale={40}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} toneMapped={false} />
    </mesh>
  );
}

type Props = {
  quality: "high" | "low";
  animate: boolean;
  active: boolean;
  onReady?: () => void;
};

/**
 * WebGL hero scene. Lighting comes from procedural Lightformers baked into an environment map,
 * so there are no network requests for HDR files.
 * The render loop stops entirely when the hero is off screen (`active` = false).
 */
export default function HeroScene({ quality, animate, active, onReady }: Props) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0, 8.4], fov: 38 }}
      gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
      frameloop={active && animate ? "always" : "demand"}
      onCreated={() => onReady?.()}
      aria-hidden
    >
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 5, 3]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-4, -1, 2]} intensity={18} color="#8B7CFF" distance={12} />
      <pointLight position={[4, 1, -2]} intensity={14} color="#65C9FF" distance={12} />

      <FloatingObject quality={quality} animate={animate} />

      <ContactShadows
        position={[0, -2.6, 0]}
        opacity={0.5}
        scale={9}
        blur={2.8}
        far={4}
        resolution={quality === "high" ? 512 : 256}
        color="#1b1440"
        frames={1}
      />

      <Environment resolution={quality === "high" ? 256 : 128} frames={1}>
        <GradientDome />
        {/* Soft key from above gives the chrome a bright crown. */}
        <Lightformer form="circle" intensity={2.4} color="#ffffff" position={[0, 7, 2]} rotation-x={Math.PI / 2} scale={7} />
        {/* Long diagonal rim strips read as streaks on the sphere, not hotspots. */}
        <Lightformer form="rect" intensity={3.2} color="#8B7CFF" position={[-6, 1, -2]} rotation={[0, Math.PI / 3, Math.PI / 5]} scale={[16, 0.5, 1]} />
        <Lightformer form="rect" intensity={2.6} color="#65C9FF" position={[6, -1, -2]} rotation={[0, -Math.PI / 3, -Math.PI / 6]} scale={[16, 0.35, 1]} />
        <Lightformer form="rect" intensity={1.1} color="#ffffff" position={[2, 2, 7]} rotation={[0, Math.PI, Math.PI / 7]} scale={[10, 0.12, 1]} />
      </Environment>
    </Canvas>
  );
}
