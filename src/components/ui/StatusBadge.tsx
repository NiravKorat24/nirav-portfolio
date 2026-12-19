import type { ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/utils";

const tone: Record<ProjectStatus, string> = {
  Completed: "text-emerald-300 bg-emerald-400/10 border-emerald-300/20",
  "In Development": "text-accent-2 bg-accent-2/10 border-accent-2/20",
  Prototype: "text-amber-200 bg-amber-300/10 border-amber-200/20",
  Concept: "text-[#c4bcff] bg-accent/10 border-accent/25",
};

export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em]",
        tone[status],
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("h-1.5 w-1.5 rounded-full bg-current", status === "In Development" && "animate-pulse")}
      />
      {status}
    </span>
  );
}
