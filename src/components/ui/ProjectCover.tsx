import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Project artwork. Uses a real screenshot when one exists, otherwise draws an abstract
 * vector cover for the project's theme (clearly illustrative, not a fake screenshot).
 */
export function ProjectCover({
  project,
  className,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const { cover } = project;
  return (
    <div className={cn("relative overflow-hidden bg-bg-2", className)}>
      {cover.image ? (
        <>
          <Image
            src={cover.image.src}
            alt={cover.image.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover object-top transition-transform duration-[1.2s] ease-premium group-hover:scale-[1.04]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
        </>
      ) : (
        <div
          role="img"
          aria-label={`Abstract illustration for ${project.title}`}
          className="absolute inset-0 transition-transform duration-[1.2s] ease-premium group-hover:scale-[1.04]"
        >
          <Art variant={cover.variant} />
        </div>
      )}
    </div>
  );
}

function Frame({ children, hueA = "#8B7CFF", hueB = "#65C9FF" }: { children: React.ReactNode; hueA?: string; hueB?: string }) {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="glowA" cx="70%" cy="30%" r="60%">
          <stop offset="0%" stopColor={hueA} stopOpacity="0.28" />
          <stop offset="100%" stopColor={hueA} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glowB" cx="20%" cy="90%" r="60%">
          <stop offset="0%" stopColor={hueB} stopOpacity="0.16" />
          <stop offset="100%" stopColor={hueB} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="stroke" x1="0" x2="1">
          <stop offset="0%" stopColor={hueA} />
          <stop offset="100%" stopColor={hueB} />
        </linearGradient>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="white" strokeOpacity="0.04" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill="#0B0E16" />
      <rect width="800" height="500" fill="url(#grid)" />
      <rect width="800" height="500" fill="url(#glowA)" />
      <rect width="800" height="500" fill="url(#glowB)" />
      {children}
    </svg>
  );
}

function Art({ variant }: { variant: Project["cover"]["variant"] }) {
  switch (variant) {
    case "estate":
      return (
        <Frame>
          <g fill="none" stroke="url(#stroke)" strokeWidth="1.4" opacity="0.9">
            {[0, 1, 2, 3].map((i) => {
              const x = 190 + i * 110;
              const h = 150 + ((i * 53) % 120);
              return (
                <g key={i}>
                  <path d={`M${x} 420V${420 - h}l60 -30v${h}z`} strokeOpacity="0.9" />
                  <path d={`M${x + 60} ${390 - h}l45 25v${h}l-45 25`} strokeOpacity="0.5" />
                  {Array.from({ length: Math.floor(h / 28) }).map((_, r) => (
                    <path key={r} d={`M${x + 10} ${410 - r * 28}h40`} strokeOpacity="0.25" />
                  ))}
                </g>
              );
            })}
          </g>
          <path d="M80 420H720" stroke="white" strokeOpacity="0.15" />
          <circle cx="600" cy="140" r="34" fill="none" stroke="#65C9FF" strokeOpacity="0.5" />
        </Frame>
      );
    case "voice":
      return (
        <Frame hueA="#65C9FF" hueB="#8B7CFF">
          {[60, 100, 140, 180].map((r, i) => (
            <circle key={r} cx="400" cy="250" r={r} fill="none" stroke="url(#stroke)" strokeOpacity={0.5 - i * 0.1} />
          ))}
          <g stroke="url(#stroke)" strokeWidth="5" strokeLinecap="round">
            {Array.from({ length: 23 }).map((_, i) => {
              const h = 12 + Math.abs(Math.sin(i * 0.9) * 70) * (1 - Math.abs(i - 11) / 14);
              const x = 290 + i * 10;
              return <path key={i} d={`M${x} ${250 - h / 2}V${250 + h / 2}`} />;
            })}
          </g>
        </Frame>
      );
    case "parking":
      return (
        <Frame>
          <g transform="translate(400 260) skewX(-28) scale(1 0.62) translate(-300 -220)" fill="none" stroke="white" strokeOpacity="0.18">
            {Array.from({ length: 7 }).map((_, i) => (
              <path key={i} d={`M${i * 90} 0V160M${i * 90} 280V440`} />
            ))}
            <path d="M0 0H540M0 440H540" />
            <rect x="92" y="20" width="86" height="120" rx="10" stroke="url(#stroke)" strokeOpacity="1" strokeWidth="2" />
            <rect x="362" y="300" width="86" height="120" rx="10" stroke="url(#stroke)" strokeOpacity="1" strokeWidth="2" />
          </g>
          <g transform="translate(600 90)" fill="#8B7CFF" opacity="0.7">
            {[0, 1, 2, 3, 4].flatMap((r) =>
              [0, 1, 2, 3, 4].map((c) =>
                (r * 7 + c * 3) % 3 !== 0 ? <rect key={`${r}${c}`} x={c * 12} y={r * 12} width="10" height="10" rx="2" /> : null,
              ),
            )}
          </g>
        </Frame>
      );
    case "restaurant":
      return (
        <Frame hueA="#8B7CFF" hueB="#65C9FF">
          <circle cx="330" cy="260" r="120" fill="none" stroke="url(#stroke)" strokeOpacity="0.7" />
          <circle cx="330" cy="260" r="80" fill="none" stroke="white" strokeOpacity="0.12" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${520 + i * 18} ${120 + i * 70})`}>
              <rect width="150" height="58" rx="10" fill="#151A25" stroke="white" strokeOpacity="0.12" />
              <rect x="14" y="14" width="70" height="6" rx="3" fill="white" fillOpacity="0.4" />
              <rect x="14" y="30" width="110" height="5" rx="2.5" fill="white" fillOpacity="0.14" />
              <circle cx="132" cy="17" r="4" fill={i === 0 ? "#65C9FF" : "#8B7CFF"} />
            </g>
          ))}
        </Frame>
      );
    case "inventory":
      return (
        <Frame>
          {[0, 1, 2].map((t) => {
            const floors = [7, 9, 6][t];
            return (
              <g key={t} transform={`translate(${175 + t * 160} ${420 - floors * 34})`}>
                <rect x="-10" y="-10" width="140" height={floors * 34 + 10} rx="8" fill="#151A25" stroke="white" strokeOpacity="0.12" />
                {Array.from({ length: floors * 4 }).map((_, i) => {
                  const state = (i * 7 + t * 5) % 9;
                  return (
                    <rect
                      key={i}
                      x={(i % 4) * 31}
                      y={Math.floor(i / 4) * 34}
                      width="27"
                      height="24"
                      rx="4"
                      fill={state < 3 ? "#8B7CFF" : state < 5 ? "#65C9FF" : "white"}
                      fillOpacity={state < 5 ? 0.55 : 0.07}
                    />
                  );
                })}
              </g>
            );
          })}
          <path d="M80 420H720" stroke="white" strokeOpacity="0.15" />
        </Frame>
      );
    case "market":
    default:
      return (
        <Frame>
          <path
            d="M60 380 C160 360 200 300 280 310 S420 220 480 240 S600 140 740 120"
            fill="none"
            stroke="url(#stroke)"
            strokeWidth="2.5"
          />
          {Array.from({ length: 16 }).map((_, i) => {
            const x = 90 + i * 42;
            const y = 360 - i * 14 + ((i * 37) % 50);
            const up = (i * 7) % 3 !== 0;
            return (
              <g key={i} stroke={up ? "#65C9FF" : "#8B7CFF"} strokeOpacity="0.6">
                <path d={`M${x} ${y - 30}V${y + 30}`} />
                <rect x={x - 6} y={y - 14} width="12" height="28" fill={up ? "#65C9FF" : "#8B7CFF"} fillOpacity="0.25" />
              </g>
            );
          })}
        </Frame>
      );
  }
}
