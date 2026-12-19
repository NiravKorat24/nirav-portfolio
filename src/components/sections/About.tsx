import Image from "next/image";
import { BrainCircuit, ChartCandlestick, CodeXml } from "lucide-react";
import { about, personal } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { ButtonLink } from "@/components/ui/Button";
import { Download } from "lucide-react";

const icons = { brain: BrainCircuit, chart: ChartCandlestick, code: CodeXml } as const;

function AboutVisual() {
  if (personal.portrait) {
    return (
      <div className="surface relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)]">
        <Image
          src={personal.portrait}
          alt={`Portrait of ${personal.name}`}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }
  // Abstract identity card used until a real portrait is added (see src/data/personal.ts).
  return (
    <div className="surface relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] p-7 sm:p-9">
      <div aria-hidden className="absolute inset-0">
        <div className="absolute left-1/2 top-[42%] aspect-square w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05]" />
        <div className="absolute left-1/2 top-[42%] aspect-square w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />
        <div className="absolute left-1/2 top-[42%] aspect-square w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20" />
        <div className="absolute left-1/2 top-[42%] aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#b9b2ff_18%,#4a3fa6_55%,#0d0f1a_80%)] shadow-[0_0_80px_rgba(139,124,255,0.35)]" />
        {["AI", "FIN", "TECH"].map((t, i) => (
          <span
            key={t}
            className="absolute font-mono text-[10px] tracking-[0.2em] text-fg-2"
            style={{
              left: `${50 + 34 * Math.cos((i * 2 * Math.PI) / 3 - Math.PI / 2)}%`,
              top: `${42 + 27 * Math.sin((i * 2 * Math.PI) / 3 - Math.PI / 2)}%`,
              transform: "translate(-50%,-50%)",
            }}
          >
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent-2 align-middle" />
            {t}
          </span>
        ))}
      </div>
      <div className="relative flex h-full flex-col justify-between">
        <p className="label-mono text-[11px]">ID / {personal.name.toUpperCase()}</p>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 text-sm">
          <div>
            <dt className="label-mono text-[10px]">Studying</dt>
            <dd className="mt-1 text-fg">{personal.education.short}</dd>
          </div>
          <div>
            <dt className="label-mono text-[10px]">Class of</dt>
            <dd className="mt-1 text-fg">{personal.education.graduation}</dd>
          </div>
          <div>
            <dt className="label-mono text-[10px]">Based in</dt>
            <dd className="mt-1 text-fg">{personal.location}</dd>
          </div>
          <div>
            <dt className="label-mono text-[10px]">Focus</dt>
            <dd className="mt-1 text-fg">AI · Finance · Tech</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <SectionHeading id="about-title" label={about.label} heading={about.heading} />
            <div className="mt-10 space-y-5 text-[17px] leading-[1.75] text-fg-2 md:text-lg">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p className={i === about.paragraphs.length - 1 ? "text-fg" : undefined}>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <ul className="mt-10 flex flex-wrap gap-2">
                {personal.roles.map((r) => (
                  <li key={r} className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-fg-2">
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.25} className="mt-10">
              <ButtonLink href={personal.resumePath} variant="ghost" download icon={<Download size={16} strokeWidth={1.8} />}>
                Download Résumé
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:pt-24">
            <AboutVisual />
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-4 md:grid-cols-3 md:gap-5">
          {about.interests.map((card, i) => {
            const Icon = icons[card.icon];
            return (
              <Reveal as="li" key={card.title} delay={0.08 * i}>
                <TiltCard className="surface h-full rounded-[var(--radius-lg)] p-7 transition-colors duration-500 hover:border-line-strong">
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-gradient-to-b from-white/[0.06] to-transparent text-accent">
                      <Icon size={22} strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 font-display text-2xl tracking-[-0.02em]">{card.title}</h3>
                  <p className="mt-3 text-fg-2">{card.description}</p>
                </TiltCard>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
