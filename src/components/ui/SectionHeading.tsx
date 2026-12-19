import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  label: string;
  heading: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "split";
  id?: string;
};

/** Mono section label + large display heading, with an optional subtitle. */
export function SectionHeading({ label, heading, subtitle, className, align = "left", id }: Props) {
  return (
    <header
      className={cn(
        "grid gap-6",
        align === "split" && subtitle && "lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16",
        className,
      )}
    >
      <div>
        <Reveal>
          <p className="label-mono mb-6 flex items-center gap-3">
            <span aria-hidden className="inline-block h-px w-8 bg-accent/70" />
            {label}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id={id} className="text-section max-w-[16ch] text-balance">
            {heading}
          </h2>
        </Reveal>
      </div>
      {subtitle && (
        <Reveal delay={0.12}>
          <p className="max-w-[46ch] text-base text-fg-2 md:text-lg">{subtitle}</p>
        </Reveal>
      )}
    </header>
  );
}
