"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { SceneFallback } from "./SceneFallback";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

let webglCache: boolean | null = null;
function hasWebGL() {
  if (webglCache !== null) return webglCache;
  try {
    const c = document.createElement("canvas");
    webglCache = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webglCache = false;
  }
  return webglCache;
}
const noop = () => () => {};

/**
 * Wraps the 3D scene: detects WebGL, picks a quality level, pauses rendering when off screen,
 * and keeps a static fallback visible until the first frame is ready.
 */
export function HeroVisual({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const webgl = useSyncExternalStore(noop, hasWebGL, () => false);
  const reduce = useReducedMotion();
  const small = useMediaQuery("(max-width: 767px)");
  const coarse = useMediaQuery("(pointer: coarse)");
  const [inView, setInView] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const quality = small || coarse ? "low" : "high";

  return (
    <div ref={ref} className={cn("relative", className)}>
      <SceneFallback className={cn("transition-opacity duration-1000", ready ? "opacity-0" : "opacity-100")} />
      {webgl && (
        <div className={cn("absolute inset-0 transition-opacity duration-[1400ms]", ready ? "opacity-100" : "opacity-0")}>
          <Suspense fallback={null}>
            <HeroScene quality={quality} animate={!reduce} active={inView} onReady={() => setReady(true)} />
          </Suspense>
        </div>
      )}
    </div>
  );
}
