import { ArrowDown } from "lucide-react";
import { hero, personal } from "@/data/personal";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "@/components/three/HeroVisual";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[var(--nav-h)]"
    >
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[8%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(139,124,255,0.16),transparent_60%)]" />
        <div className="absolute bottom-[-30%] left-[-20%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(101,201,255,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:88px_88px] [mask-image:radial-gradient(ellipse_at_70%_40%,black_10%,transparent_65%)]" />
      </div>

      <div className="container-x relative grid flex-1 items-center gap-6 py-10 lg:grid-cols-[1.05fr_1fr] lg:gap-0 lg:py-0">
        <div className="relative z-10 max-w-[720px]">
          <p className="label-mono rise flex items-center gap-3" style={d(100)}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2/60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-2" />
            </span>
            {hero.label}
          </p>

          <h1 id="hero-title" className="text-hero rise mt-7" style={d(200)}>
            {hero.greeting}
          </h1>

          <p
            className="rise mt-6 max-w-[22ch] font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.12] tracking-[-0.03em] text-fg-2"
            style={d(330)}
          >
            I build <span className="gradient-text">intelligent</span> digital experiences.
          </p>

          <p className="rise mt-6 max-w-[44ch] text-base text-muted md:text-lg" style={d(450)}>
            {hero.description}
          </p>

          <div className="rise mt-10 flex flex-wrap gap-3" style={d(560)}>
            <ButtonLink href="#projects" icon={<ArrowDown size={16} strokeWidth={1.8} />}>
              Explore My Work
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              Let&apos;s Connect
            </ButtonLink>
          </div>
        </div>

        <HeroVisual className="fade-in relative -mx-[var(--gutter)] h-[min(92vw,420px)] sm:h-[460px] lg:mx-0 lg:h-[min(78vh,720px)] lg:-mr-[6%]" />
      </div>

      <div className="container-x relative z-10 pb-8">
        <div className="hairline mb-5" />
        <div className="fade-in flex flex-wrap items-center justify-between gap-x-8 gap-y-3" style={d(800)}>
          <ul className="flex flex-wrap gap-x-8 gap-y-2" aria-label="About Nirav at a glance">
            {hero.meta.map((m) => (
              <li key={m} className="label-mono text-[11px] text-fg-2">
                {m}
              </li>
            ))}
          </ul>
          <a href="#about" className="label-mono hidden items-center gap-3 text-[11px] hover:text-fg sm:flex">
            Scroll
            <span aria-hidden className="scroll-cue relative block h-8 w-px overflow-hidden bg-white/15" />
          </a>
        </div>
      </div>
      <span className="sr-only">{personal.taglinePrimary}</span>
    </section>
  );
}
