import { cn } from "@/lib/utils";

/**
 * Static CSS rendition of the hero object. Shown while the 3D scene loads, when WebGL
 * is unavailable, and when the visitor prefers reduced motion on low-power devices.
 */
export function SceneFallback({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("absolute inset-0 grid place-items-center", className)}>
      <div className="relative aspect-square w-[62%] max-w-[420px]">
        {/* rings */}
        <div className="absolute inset-[-28%] rounded-full border border-accent/25 [transform:rotateX(72deg)_rotateZ(18deg)]" />
        <div className="absolute inset-[-14%] rounded-full border border-accent-2/30 [transform:rotateX(64deg)_rotateZ(-24deg)]" />
        {/* chrome sphere */}
        <div
          className="absolute inset-0 rounded-full shadow-[0_40px_120px_-20px_rgba(139,124,255,0.45)]"
          style={{
            background:
              "radial-gradient(circle at 32% 28%, #ffffff 0%, #d8dcf7 8%, #8f93b8 26%, #2a2d45 52%, #0b0c14 72%), radial-gradient(circle at 75% 80%, rgba(101,201,255,0.55), transparent 45%)",
            backgroundBlendMode: "screen",
          }}
        />
        <div
          className="absolute inset-0 rounded-full mix-blend-screen"
          style={{ background: "radial-gradient(circle at 18% 70%, rgba(139,124,255,0.55), transparent 42%)" }}
        />
      </div>
    </div>
  );
}
