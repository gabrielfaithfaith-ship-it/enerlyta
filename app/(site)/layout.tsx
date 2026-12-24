import { MarketingHeader } from "@/components/navigation/MarketingHeader";
import { MarketingFooter } from "@/components/navigation/MarketingFooter";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <MarketingHeader />
      <main className="flex-1">{children}</main>
      <MarketingFooter />
    </div>
  );
}
