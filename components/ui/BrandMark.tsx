import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  href?: string;
  compact?: boolean;
  className?: string;
}

export function BrandMark({ href = "/", compact = false, className }: BrandMarkProps) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5 text-[var(--ink)]", className)}
      aria-label="Enerlyta home"
    >
      <span
        aria-hidden="true"
        className="relative inline-flex size-7 items-center justify-center bg-[var(--brand)]"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none">
          <path
            d="M4 17.5 9.2 7l3.6 6.4L16.4 6l3.6 11.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path d="M3.5 20h17" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      </span>
      {!compact && (
        <span className="text-[17px] font-semibold leading-none tracking-[-0.02em]">Enerlyta</span>
      )}
    </Link>
  );
}
