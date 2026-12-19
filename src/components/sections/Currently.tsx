import { BookOpen, Hammer, Telescope } from "lucide-react";
import { currently, currentlyIntro } from "@/data/currently";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";

const icons = { learning: BookOpen, building: Hammer, exploring: Telescope } as const;

export function Currently() {
  return (
    <section id="exploring" aria-labelledby="exploring-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading id="exploring-title" label={currentlyIntro.label} heading={currentlyIntro.heading} />
        <ul className="mt-16 grid gap-5 md:grid-cols-3">
          {currently.map((c, i) => {
            const Icon = icons[c.icon];
            return (
              <Reveal as="li" key={c.title} delay={i * 0.08}>
                <TiltCard className="h-full rounded-[var(--radius-lg)]">
                  <article className="surface group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-[var(--radius-lg)] p-7 transition-colors duration-500 hover:border-line-strong">
                    <div
                      aria-hidden
                      className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/[0.06] transition-transform duration-[1.2s] ease-premium group-hover:scale-110"
                    />
                    <div
                      aria-hidden
                      className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(139,124,255,0.22),transparent_70%)]"
                    />
                    <div className="relative flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full border border-line text-accent-2">
                        <Icon size={19} strokeWidth={1.6} aria-hidden />
                      </span>
                      <span className="font-mono text-xs text-muted">0{i + 1} / 0{currently.length}</span>
                    </div>
                    <h3 className="relative mt-auto pt-16 font-display text-[2rem] tracking-[-0.03em]">{c.title}</h3>
                    <p className="relative mt-3 text-fg-2">{c.description}</p>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
