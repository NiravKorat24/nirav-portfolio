import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./ProjectCover";
import { StatusBadge } from "./StatusBadge";
import { Tag } from "./Tag";
import { TiltCard } from "./TiltCard";

/** Whole card is a single link to the project page (one tab stop, clear name). */
export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <TiltCard max={featured ? 2.5 : 4} className="h-full rounded-[var(--radius-lg)]">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`${project.title}: ${project.category}. Status: ${project.status}. View project`}
        className={cn(
          "group surface relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] transition-[border-color,transform,box-shadow] duration-500 ease-premium hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_80px_-40px_rgba(139,124,255,0.45)]",
          featured && "lg:grid lg:grid-cols-[1.35fr_1fr]",
        )}
      >
        <ProjectCover
          project={project}
          priority={featured}
          className={cn("aspect-[16/10] border-b border-line", featured && "lg:aspect-auto lg:min-h-[440px] lg:border-b-0 lg:border-r")}
          sizes={featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
        />
        <div className={cn("flex flex-1 flex-col p-6 sm:p-8", featured && "lg:p-10")}>
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-muted">{project.index}</span>
            <StatusBadge status={project.status} />
          </div>
          <p className="label-mono mt-8 text-[11px] text-accent-2/90">{project.category}</p>
          <h3
            className={cn(
              "mt-3 font-display tracking-[-0.03em]",
              featured ? "text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.05]" : "text-[1.75rem] leading-tight",
            )}
          >
            {project.title}
          </h3>
          <p className="mt-4 text-fg-2">{project.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={project.stackLabel}>
            {project.stack.slice(0, featured ? 7 : 4).map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
          <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-medium text-fg">
            View project
            <span className="grid h-8 w-8 place-items-center rounded-full border border-line transition-all duration-500 ease-premium group-hover:border-transparent group-hover:bg-fg group-hover:text-bg">
              <ArrowUpRight
                size={15}
                aria-hidden
                className="transition-transform duration-500 ease-premium group-hover:-translate-y-px group-hover:translate-x-px group-hover:rotate-45"
              />
            </span>
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}
