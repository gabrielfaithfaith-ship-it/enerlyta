import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { ContactForm } from "@/components/marketing/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Enerlyta team to discuss AI-powered energy intelligence, enterprise access, your facilities, and your reporting requirements.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Enterprise AI enquiry"
        title="Contact the team."
        description="Official access to the AI-powered customer workspace is reviewed and approved by the team, then invited. Share a little about your organisation to start the conversation."
      />

      <section className="container-shell py-16 md:py-20" id="enterprise-access">
        <div className="grid gap-14 md:grid-cols-[0.75fr_1.25fr] md:gap-20">
          <div>
            <h2 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.01em]">
              How access works
            </h2>
            <ol className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {[
                "Explore the AI platform and interactive demo.",
                "Contact the team with your organisation's requirements.",
                "Discuss facilities, energy sources, and data availability.",
                "Receive an invitation if the platform is a suitable fit.",
              ].map((step, index) => (
                <li key={step} className="flex gap-4 py-4 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
                  <span className="font-mono text-[11px] text-[var(--brand-deep)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <p className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Direct email</p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="mt-2 inline-block text-[15px] font-medium text-[var(--brand-deep)] hover:underline"
              >
                {siteConfig.contactEmail}
              </a>
              <p className="mt-2 text-[12px] text-[var(--ink-soft)]">
                Placeholder address for this preview site.
              </p>
            </div>

            <div className="mt-8">
              <ButtonLink href="/demo" variant="secondary" size="sm">
                Explore the demo
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-6 md:p-9">
            <h2 className="text-[18px] font-semibold leading-[1.3]">Send an enquiry</h2>
            <p className="mt-1.5 text-[13px] text-[var(--ink-muted)]">
              Fields marked with an asterisk are required.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
