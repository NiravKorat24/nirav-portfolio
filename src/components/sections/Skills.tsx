import { skillGroups, skillsIntro } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnologyCard } from "@/components/ui/TechnologyCard";
import { TiltCard } from "@/components/ui/TiltCard";

export function Skills() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section-y relative">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-40 -z-10 h-[50vmax] w-[50vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,124,255,0.07),transparent_60%)]" />
      <div className="container-x">
        <SectionHeading
          id="expertise-title"
          label={skillsIntro.label}
          heading={skillsIntro.heading}
          subtitle={skillsIntro.note}
          align="split"
        />
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.id} delay={(gi % 2) * 0.08}>
              <TiltCard max={2} className="h-full rounded-[var(--radius-lg)]">
                <article
                  aria-labelledby={`skills-${group.id}`}
                  className="surface relative h-full overflow-hidden rounded-[var(--radius-lg)] p-6 sm:p-8"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-10 font-display text-[160px] font-semibold leading-none text-white/[0.025]"
                  >
                    {group.index}
                  </span>
                  <div className="relative flex items-baseline justify-between gap-4">
                    <h3 id={`skills-${group.id}`} className="font-display text-2xl tracking-[-0.02em]">
                      {group.title}
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {String(group.skills.length).padStart(2, "0")} tools
                    </span>
                  </div>
                  <p className="relative mt-2 text-sm text-fg-2">{group.blurb}</p>
                  <ul className="relative mt-8 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
                    {group.skills.map((s, i) => (
                      <TechnologyCard key={s.name} skill={s} index={i} />
                    ))}
                  </ul>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
