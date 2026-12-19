import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Nirav Korat across FinTech, real estate technology, AI automation and SaaS: what is built, what is in development and what is still a concept.",
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", title: "Projects | Nirav Korat" },
};

export default function ProjectsPage() {
  return (
    <section className="relative pb-[var(--section-y)] pt-[calc(var(--nav-h)+clamp(56px,9vw,120px))]">
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-0 -z-10 h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(139,124,255,0.12),transparent_60%)]" />
      <div className="container-x">
        <p className="label-mono rise mb-6 flex items-center gap-3">
          <span aria-hidden className="inline-block h-px w-8 bg-accent/70" />
          Index / {String(projects.length).padStart(2, "0")} projects
        </p>
        <h1 className="text-hero rise max-w-[14ch]" style={{ "--d": "100ms" } as React.CSSProperties}>
          Work, experiments &amp; ideas.
        </h1>
        <p className="rise mt-6 max-w-[56ch] text-lg text-fg-2" style={{ "--d": "200ms" } as React.CSSProperties}>
          Every project carries an honest status: some are built and evolving, others are concepts I&apos;m
          researching before building.
        </p>
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08} className={i === 0 ? "md:col-span-2" : undefined}>
              <ProjectCard project={p} featured={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
