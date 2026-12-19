import type { Skill } from "@/data/skills";
import { cn } from "@/lib/utils";

export function TechnologyCard({ skill, index }: { skill: Skill; index: number }) {
  return (
    <li
      className="group/tech relative flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] p-2.5 pr-4 transition-[transform,border-color,background-color] duration-500 ease-premium hover:-translate-y-1 hover:border-line-strong hover:bg-white/[0.045] motion-reduce:hover:translate-y-0"
      style={{ transitionDelay: `${index * 15}ms` }}
    >
      <span
        aria-hidden
        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-[linear-gradient(145deg,#232a3b,#121620)] font-mono text-[13px] font-medium text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_20px_-10px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-premium group-hover/tech:[transform:perspective(300px)_rotateX(12deg)_rotateY(-12deg)]"
      >
        {skill.mark}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-[15px] text-fg">{skill.name}</span>
        <span className={cn("font-mono text-[10px] uppercase tracking-[0.14em]", skill.level === "using" ? "text-accent-2/80" : "text-muted")}>
          {skill.level === "using" ? "Building with" : "Learning"}
        </span>
      </span>
    </li>
  );
}
