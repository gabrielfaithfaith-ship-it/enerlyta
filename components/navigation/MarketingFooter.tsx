import Link from "next/link";
import { footerGroups } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";

export function MarketingFooter() {
  return (
    <footer className="bg-[var(--ink)] text-[#F5F3F0]">
      <div className="container-shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <div className="[&_a]:text-white">
              <BrandMark />
            </div>
            <p className="mt-5 text-[14px] leading-[1.6] text-[#B5BBBF]">
              An energy intelligence platform for organisations with complex facilities and multiple
              energy sources.
            </p>
            <p className="mt-6 font-mono text-[12px] leading-[1.6] text-[#8E959C]">
              The interactive demo runs on a built-in dataset and is not connected to live energy systems.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E959C]">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-[14px] text-[#E5E7E9] transition-colors duration-150 hover:text-[#F3A264]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-[12px] text-[#8E959C] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {siteConfig.legalName}. Placeholder brand for product demonstration.</span>
          <a href={`mailto:${siteConfig.contactEmail}`} className="text-[#E5E7E9] hover:text-[#F3A264]">
            {siteConfig.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
