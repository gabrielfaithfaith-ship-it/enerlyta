import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md";

interface SharedProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-[4px] font-medium whitespace-nowrap " +
  "transition-[background-color,border-color,color,transform] duration-150 ease-out " +
  "enabled:active:scale-[0.96] disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-[var(--brand)] text-white hover:bg-[var(--brand-deep)] border border-[var(--brand)]",
  secondary:
    "bg-[var(--surface)] text-[var(--ink)] border border-[var(--line-strong)] hover:border-[var(--ink)]",
  ghost: "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-subtle)]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3 text-[13px]",
  md: "h-11 px-5 text-[14px]",
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: SharedProps & { href: string }) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: SharedProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
