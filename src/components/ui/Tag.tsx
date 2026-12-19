import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] tracking-[0.04em] text-fg-2",
        className,
      )}
    >
      {children}
    </span>
  );
}
