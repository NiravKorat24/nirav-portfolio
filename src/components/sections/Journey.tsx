"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { journey, journeyIntro, journeyKindMeta, type JourneyEntry } from "@/data/journey";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

function Node({ kind, featured }: { kind: JourneyEntry["kind"]; featured?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden className="absolute left-0 top-7 grid h-[17px] w-[17px] place-items-center sm:top-9">
      {featured && !reduce && (
        <motion.span
          className="absolute inset-0 rounded-full bg-accent/50"
          animate={{ scale: [1, 2.6], opacity: [0.55, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <span
        className={cn(
          "relative grid h-full w-full place-items-center rounded-full border",
          kind === "now" &&
            "border-accent bg-accent/25 shadow-[0_0_0_6px_rgba(139,124,255,0.12),0_0_24px_rgba(139,124,255,0.75)]",
          kind === "past" && "border-accent/70 bg-bg shadow-[0_0_14px_rgba(139,124,255,0.35)]",
          kind === "planned" && "border-dashed border-white/30 bg-bg",
        )}
      >
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            kind === "now" ? "bg-white" : kind === "past" ? "bg-accent" : "bg-white/25",
          )}
        />
      </span>
    </span>
  );
}

function MilestoneCard({ entry, index }: { entry: JourneyEntry; index: number }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(Boolean(entry.featured));
  const panelId = useId();
  const buttonId = useId();
  const meta = journeyKindMeta[entry.kind];
  const hasDetails = Boolean(entry.highlights?.length || entry.technologies?.length);
  const current = entry.kind === "now";
  const planned = entry.kind === "planned";

  return (
    <motion.li
      className="relative pb-6 pl-10 last:pb-0 sm:pb-8 sm:pl-14"
      initial={reduce ? false : { opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.05 }}
    >
      <Node kind={entry.kind} featured={entry.featured} />

      <div
        className={cn(
          "group relative overflow-hidden rounded-[var(--radius-lg)] border transition-[border-color,background-color,box-shadow] duration-500",
          current
            ? "border-accent/35 bg-[linear-gradient(160deg,rgba(139,124,255,0.14),rgba(21,26,37,0.9)_45%)] shadow-[0_30px_90px_-45px_rgba(139,124,255,0.7)]"
            : planned
              ? "border-dashed border-line-strong bg-transparent hover:bg-white/[0.015]"
              : "surface hover:border-line-strong",
        )}
      >
        {current && (
          <span
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(139,124,255,0.28),transparent_65%)]"
          />
        )}

        <h3 className="relative">
          <button
            id={buttonId}
            type="button"
            aria-expanded={hasDetails ? open : undefined}
            aria-controls={hasDetails ? panelId : undefined}
            disabled={!hasDetails}
            onClick={() => setOpen((o) => !o)}
            className="relative flex w-full items-start gap-4 p-6 text-left focus-visible:outline-offset-[-4px] disabled:cursor-default sm:p-8"
          >
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-3">
                <span
                  className={cn(
                    "font-display text-4xl tracking-[-0.04em] sm:text-5xl",
                    current ? "gradient-text" : planned ? "text-fg-2" : "text-fg",
                  )}
                >
                  {entry.year}
                </span>
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em]",
                    current && "border-accent/40 bg-accent/10 text-[#c9c2ff]",
                    entry.kind === "past" && "border-line text-fg-2",
                    planned && "border-dashed border-line-strong text-muted",
                  )}
                >
                  <span className="sr-only">{meta.srLabel}: </span>
                  <span aria-hidden>{meta.label}</span>
                </span>
              </span>
              <span className="mt-5 block font-display text-xl tracking-[-0.02em] text-fg sm:text-[1.4rem]">
                {entry.title}
              </span>
              <span className="mt-2 block max-w-[60ch] text-[15px] leading-relaxed text-fg-2 sm:text-base">
                {entry.description}
              </span>
            </span>
            {hasDetails && (
              <span
                aria-hidden
                className={cn(
                  "absolute right-5 top-7 grid h-9 w-9 shrink-0 place-items-center rounded-full border sm:relative sm:right-auto sm:top-auto sm:mt-2 transition-[transform,background-color,border-color] duration-500 ease-premium",
                  open ? "rotate-180 border-accent/40 bg-accent/10 text-fg" : "border-line text-fg-2 group-hover:border-line-strong",
                )}
              >
                <ChevronDown size={16} />
              </span>
            )}
          </button>
        </h3>

        <AnimatePresence initial={false}>
          {hasDetails && open && (
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              key="details"
              initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="relative overflow-hidden"
            >
              <div className="mx-6 border-t border-line pb-7 pt-6 sm:mx-8">
                {entry.highlights?.length ? (
                  <>
                    <p className="label-mono text-[10px]">{planned ? "Goals" : "Highlights"}</p>
                    <ul className="mt-4 space-y-3">
                      {entry.highlights.map((h, i) => (
                        <motion.li
                          key={h}
                          initial={reduce ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.08 + i * 0.05, duration: 0.45, ease: EASE }}
                          className="flex gap-3 text-[15px] text-fg-2"
                        >
                          <span
                            aria-hidden
                            className={cn(
                              "mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full",
                              planned ? "border border-white/30" : "bg-accent shadow-[0_0_8px_rgba(139,124,255,0.8)]",
                            )}
                          />
                          {h}
                        </motion.li>
                      ))}
                    </ul>
                  </>
                ) : null}
                {entry.technologies?.length ? (
                  <>
                    <p className="label-mono mt-7 text-[10px]">{planned ? "Planning to explore" : "Tools & topics"}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {entry.technologies.map((t) => (
                        <li key={t}>
                          <Tag>{t}</Tag>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="section-y relative overflow-hidden border-t border-line bg-bg-2/50"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-15%] top-1/3 -z-0 h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle,rgba(139,124,255,0.09),transparent_60%)]"
      />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.45fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="journey-title" label={journeyIntro.label} heading={journeyIntro.heading} />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[40ch] text-fg-2">{journeyIntro.description}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3" aria-label="Timeline legend">
              {(["past", "now", "planned"] as const).map((k) => (
                <li key={k} className="label-mono flex items-center gap-2 text-[10px]">
                  <span
                    aria-hidden
                    className={cn(
                      "h-2.5 w-2.5 rounded-full border",
                      k === "now" && "border-accent bg-accent/40 shadow-[0_0_10px_rgba(139,124,255,0.8)]",
                      k === "past" && "border-accent/70",
                      k === "planned" && "border-dashed border-white/40",
                    )}
                  />
                  {journeyKindMeta[k].label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative" aria-label="Timeline, 2025 to 2028">
          {/* Track and scroll-linked glowing progress line, centred on the nodes. */}
          <span aria-hidden className="absolute bottom-6 left-[8px] top-9 w-px bg-white/[0.08]" />
          <motion.span
            aria-hidden
            style={{ scaleY: reduce ? 1 : progress }}
            className="absolute bottom-6 left-[8px] top-9 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent-2/40 shadow-[0_0_12px_rgba(139,124,255,0.8)]"
          />
          {journey.map((entry, i) => (
            <MilestoneCard key={entry.year} entry={entry} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
