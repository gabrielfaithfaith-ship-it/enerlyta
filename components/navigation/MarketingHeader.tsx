"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { marketingNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function MarketingHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="container-shell flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <BrandMark />

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {marketingNav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-[14px] transition-colors duration-150",
                  active
                    ? "font-medium text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ButtonLink href={siteConfig.secondaryCta.href} variant="ghost" size="sm">
            Contact the team
          </ButtonLink>
          <ButtonLink href={siteConfig.primaryCta.href} variant="primary" size="sm">
            Explore the demo
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center border border-[var(--line)] rounded-[4px] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="marketing-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="marketing-mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[var(--line)] bg-[var(--bg)] px-6 pb-6 pt-3 lg:hidden"
        >
          <div className="flex flex-col">
            {marketingNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-[var(--line)] py-3 text-[15px] text-[var(--ink)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-3 md:hidden">
            <ButtonLink href={siteConfig.primaryCta.href} size="md">
              Explore the demo
            </ButtonLink>
            <ButtonLink href={siteConfig.secondaryCta.href} variant="secondary" size="md">
              Contact the team
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
