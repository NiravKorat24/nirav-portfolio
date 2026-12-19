import { journey, journeyIntro } from "@/data/journey";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const kindLabel = { past: "Milestone", now: "Now", planned: "Planned" } as const;

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="section-y relative border-t border-line bg-bg-2/50">
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="journey-title" label={journeyIntro.label} heading={journeyIntro.heading} />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[38ch] text-fg-2">
              A simple map of where I&apos;ve been and where I&apos;m heading. Future years are plans, not claims.
            </p>
          </Reveal>
        </div>

        <ol className="relative">
          <span
            aria-hidden
            className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-accent via-accent-2/50 to-transparent"
          />
          {journey.map((entry, i) => (
            <Reveal as="li" key={entry.year} delay={i * 0.06} className="relative pb-12 pl-12 last:pb-0">
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 top-2 grid h-[15px] w-[15px] place-items-center rounded-full border",
                  entry.kind === "now"
                    ? "border-accent-2 bg-accent-2/20 shadow-[0_0_0_6px_rgba(101,201,255,0.1)]"
                    : entry.kind === "planned"
                      ? "border-dashed border-white/30 bg-bg"
                      : "border-accent bg-accent/30",
                )}
              >
                <span className={cn("h-1 w-1 rounded-full", entry.kind === "planned" ? "bg-white/30" : "bg-fg")} />
              </span>
              <div
                className={cn(
                  "surface rounded-[var(--radius-lg)] p-6 transition-colors duration-500 hover:border-line-strong sm:p-8",
                  entry.kind === "planned" && "bg-transparent [background:transparent] border-dashed",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-display text-4xl tracking-[-0.04em] text-fg sm:text-5xl">{entry.year}</span>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em]",
                      entry.kind === "now" ? "border-accent-2/30 text-accent-2" : "border-line text-muted",
                    )}
                  >
                    {kindLabel[entry.kind]}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl tracking-[-0.02em]">{entry.title}</h3>
                <p className="mt-2 text-fg-2">{entry.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
