import type { ReactNode } from "react";

interface PageHeroProps {
  kicker: string;
  title: string;
  description: string;
  aside?: ReactNode;
}

export function PageHero({ kicker, title, description, aside }: PageHeroProps) {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--bg-subtle)]">
      <div className="container-shell py-14 md:py-20">
        <p className="section-kicker">{kicker}</p>
        <div className="mt-6 grid gap-8 md:grid-cols-[1.35fr_0.65fr] md:items-end md:gap-14">
          <div>
            <h1 className="max-w-[20ch] text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-balance">
              {title}
            </h1>
            <p className="mt-5 max-w-[62ch] text-[16px] leading-[1.65] text-[var(--ink-muted)] text-pretty md:text-[17px]">
              {description}
            </p>
          </div>
          {aside && <div className="md:pb-1">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
