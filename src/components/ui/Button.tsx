import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "subtle";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-premium active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

const sizes = {
  md: "h-12 px-6 text-[15px]",
  sm: "h-9 px-4 text-sm",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-fg text-bg hover:bg-white hover:shadow-[0_0_0_6px_rgba(139,124,255,0.16),0_10px_40px_-10px_rgba(139,124,255,0.6)]",
  ghost: "border border-line-strong text-fg hover:border-white/30 hover:bg-white/[0.04]",
  subtle: "bg-white/[0.06] text-fg hover:bg-white/[0.1]",
};

type CommonProps = {
  variant?: Variant;
  size?: keyof typeof sizes;
  icon?: ReactNode | false;
  className?: string;
  children: ReactNode;
};

export function buttonClasses(variant: Variant = "primary", size: keyof typeof sizes = "md", className?: string) {
  return cn(base, sizes[size], variants[variant], className);
}

function Arrow({ icon }: { icon?: ReactNode | false }) {
  if (icon === false) return null;
  return (
    <span
      aria-hidden
      className="inline-flex transition-transform duration-300 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      {icon ?? <ArrowUpRight size={16} strokeWidth={1.8} />}
    </span>
  );
}

export function ButtonLink({
  href,
  variant,
  size,
  icon,
  className,
  children,
  external,
  ...rest
}: CommonProps & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "className" | "children">) {
  const cls = buttonClasses(variant, size, className);
  const isExternal = external ?? /^(https?:|mailto:)/.test(href);
  if (isExternal || href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
        <Arrow icon={icon} />
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
      <Arrow icon={icon} />
    </Link>
  );
}

export function Button({
  variant,
  size,
  icon,
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={buttonClasses(variant, size, className)} {...rest}>
      {children}
      <Arrow icon={icon} />
    </button>
  );
}
