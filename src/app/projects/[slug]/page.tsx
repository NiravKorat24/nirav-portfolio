import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getProject, isPlaceholder, projects, type Project } from "@/data/projects";
import { personal } from "@/data/personal";
import { ButtonLink } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Reveal } from "@/components/ui/Reveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tag } from "@/components/ui/Tag";
import { absoluteUrl, cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: `${project.title} | Nirav Korat`,
      description: project.summary,
    },
    twitter: { card: "summary_large_image", title: `${project.title} | Nirav Korat`, description: project.summary },
  };
}

function Block({ index, title, children, className }: { index: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <Reveal as="section" className={cn("grid gap-6 border-t border-line py-12 md:grid-cols-[220px_1fr] md:gap-12 md:py-16", className)}>
      <h2 className="label-mono flex items-start gap-3 text-[11px]">
        <span className="text-accent">{index}</span>
        {title}
      </h2>
      <div>{children}</div>
    </Reveal>
  );
}

function Text({ children }: { children: string }) {
  return <p className={cn("max-w-[64ch] text-lg leading-relaxed text-fg-2", isPlaceholder(children) && "placeholder-text")}>{children}</p>;
}

function LinkSlot({ href, label, kind, note }: { href: string; label: string; kind: "github" | "demo"; note?: string }) {
  if (!href) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-dashed border-line-strong p-4 text-sm">
        {kind === "github" ? <GithubIcon size={18} /> : <ExternalLink size={18} aria-hidden />}
        <div>
          <p className="text-fg">{label}</p>
          {note ? (
            <p className="text-xs text-muted">{note}</p>
          ) : (
            <p className="placeholder-text text-xs">Not available yet. Add the URL in src/data/projects.ts.</p>
          )}
        </div>
      </div>
    );
  }
  return (
    <ButtonLink href={href} variant={kind === "demo" ? "primary" : "ghost"} icon={kind === "github" ? <GithubIcon size={16} /> : undefined}>
      {label}
    </ButtonLink>
  );
}

function jsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    genre: project.category,
    keywords: project.stack.join(", "),
    creativeWorkStatus: project.status,
    url: absoluteUrl(personal.siteUrl, `/projects/${project.slug}`),
    author: { "@type": "Person", name: personal.name },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <article className="relative pt-[calc(var(--nav-h)+clamp(40px,7vw,96px))]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(project)) }} />
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-0 -z-10 h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(139,124,255,0.12),transparent_60%)]" />

      {/* 1–2. Introduction & status */}
      <header className="container-x">
        <Link
          href="/projects"
          className="rise label-mono group inline-flex items-center gap-2 text-[11px] transition-colors hover:text-fg"
        >
          <ArrowLeft size={14} aria-hidden className="transition-transform group-hover:-translate-x-0.5" /> All projects
        </Link>
        <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ "--d": "80ms" } as React.CSSProperties}>
          <span className="font-mono text-xs text-muted">{project.index}</span>
          <StatusBadge status={project.status} />
          <span className="label-mono text-[11px] text-accent-2/90">{project.category}</span>
        </div>
        <h1 className="text-hero rise mt-6 max-w-[16ch]" style={{ "--d": "140ms" } as React.CSSProperties}>
          {project.title}
        </h1>
        <p className="rise mt-6 max-w-[60ch] text-lg text-fg-2 md:text-xl" style={{ "--d": "220ms" } as React.CSSProperties}>
          {project.summary}
        </p>
        {project.note && (
          <p className="rise mt-5 max-w-[60ch] rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-sm text-muted" style={{ "--d": "260ms" } as React.CSSProperties}>
            {project.note.replace(/`/g, "")}
          </p>
        )}
        <div className="rise mt-8 flex flex-wrap gap-3" style={{ "--d": "300ms" } as React.CSSProperties}>
          {project.demo && <ButtonLink href={project.demo}>{project.demoLabel ?? "Live demo"}</ButtonLink>}
          {project.github && (
            <ButtonLink href={project.github} variant="ghost" icon={<GithubIcon size={16} />}>
              Source on GitHub
            </ButtonLink>
          )}
        </div>
      </header>

      <div className="container-x mt-14">
        <Reveal>
          <ProjectCover
            project={project}
            priority
            sizes="(min-width: 1320px) 1200px, 100vw"
            className="aspect-[16/9] rounded-[var(--radius-lg)] border border-line sm:aspect-[2/1]"
          />
        </Reveal>
      </div>

      <div className="container-x mt-16">
        <Block index={num()} title="Status">
          <div className="flex flex-wrap items-center gap-4">
            <StatusBadge status={project.status} />
            <span className="text-fg-2">
              {project.status === "Concept"
                ? "Researching and designing. Not built yet."
                : project.status === "Prototype"
                  ? "An early working version."
                  : project.status === "In Development"
                    ? "Actively being built and improved."
                    : "Built and shipped."}
            </span>
          </div>
        </Block>
        <Block index={num()} title="Problem">
          <Text>{project.problem}</Text>
        </Block>
        <Block index={num()} title="Objective">
          <Text>{project.objective}</Text>
        </Block>
        <Block index={num()} title="Solution">
          <Text>{project.solution}</Text>
        </Block>
        <Block index={num()} title={project.status === "Concept" ? "Planned features" : "Key features"}>
          <ul className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2">
            {project.features.map((f, fi) => (
              <li key={f.title} className="bg-bg p-6 transition-colors duration-300 hover:bg-card">
                <span className="font-mono text-[11px] text-muted">{String(fi + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-lg tracking-[-0.01em]">{f.title}</h3>
                <p className="mt-1.5 text-sm text-fg-2">{f.description}</p>
              </li>
            ))}
          </ul>
        </Block>
        <Block index={num()} title={project.stackLabel === "Planned stack" ? "Planned stack" : "Technology stack"}>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <li key={t}>
                <Tag className="px-3.5 py-2 text-xs">{t}</Tag>
              </li>
            ))}
          </ul>
        </Block>
        <Block index={num()} title="Screenshots & visuals">
          {project.screenshots.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {project.screenshots.map((s) => (
                <figure key={s.src}>
                  <div className="relative aspect-[900/625] overflow-hidden rounded-2xl border border-line bg-bg-2">
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-top" />
                  </div>
                  <figcaption className="mt-3 font-mono text-xs text-muted">{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="placeholder-text max-w-[60ch]">
              [PLACEHOLDER: no screenshots yet. Add images to public/images/projects/{project.slug}/ and list them in
              src/data/projects.ts.]
            </p>
          )}
        </Block>
        {project.architecture && (
          <Block index={num()} title="Architecture">
            <ol className="relative space-y-3">
              {project.architecture.map((a, ai) => (
                <li key={a.layer} className="surface flex flex-col gap-2 rounded-2xl p-5 sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="flex w-40 shrink-0 items-center gap-3 font-display text-lg">
                    <span className="font-mono text-[11px] text-accent">L{ai + 1}</span>
                    {a.layer}
                  </span>
                  <span className="text-fg-2">{a.detail}</span>
                </li>
              ))}
            </ol>
          </Block>
        )}
        <Block index={num()} title="Challenges & learnings">
          <div className="grid gap-10 md:grid-cols-2">
            {[
              { h: "Challenges", items: project.challenges },
              { h: "Learnings", items: project.learnings },
            ].map((col) => (
              <div key={col.h}>
                <h3 className="font-display text-xl">{col.h}</h3>
                <ul className="mt-4 space-y-3">
                  {col.items.map((c) => (
                    <li key={c} className={cn("flex gap-3 text-fg-2", isPlaceholder(c) && "placeholder-text")}>
                      <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>
        <Block index={num()} title="Links">
          <div className="flex flex-wrap gap-4">
            <LinkSlot href={project.github} label="Source on GitHub" kind="github" note={project.githubNote} />
            <LinkSlot href={project.demo} label={project.demoLabel ?? "Live demo"} kind="demo" />
          </div>
        </Block>
      </div>

      {/* Prev / next */}
      <nav aria-label="More projects" className="container-x mt-10 grid gap-px overflow-hidden border-y border-line sm:grid-cols-2">
        {[
          { p: prev, dir: "Previous", Icon: ArrowLeft },
          { p: next, dir: "Next", Icon: ArrowRight },
        ].map(({ p, dir, Icon }) => (
          <Link
            key={dir}
            href={`/projects/${p.slug}`}
            className={cn("group py-10 sm:py-14", dir === "Next" && "sm:border-l sm:border-line sm:pl-10 sm:text-right")}
          >
            <span className={cn("label-mono flex items-center gap-2 text-[11px]", dir === "Next" && "sm:justify-end")}>
              {dir === "Previous" && <Icon size={14} aria-hidden className="transition-transform group-hover:-translate-x-1" />}
              {dir} project
              {dir === "Next" && <Icon size={14} aria-hidden className="transition-transform group-hover:translate-x-1" />}
            </span>
            <span className="mt-3 block font-display text-[clamp(1.6rem,3vw,2.5rem)] tracking-[-0.03em] text-fg-2 transition-colors group-hover:text-fg">
              {p.title}
            </span>
          </Link>
        ))}
      </nav>
      <div className="h-[var(--section-y)]" />
    </article>
  );
}
