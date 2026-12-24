"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete your name, email address, and message before opening your email app.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    const subject = `Enterprise enquiry${organisation.trim() ? ` — ${organisation.trim()}` : ""}`;
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      organisation.trim() ? `Organisation: ${organisation.trim()}` : null,
      "",
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join("\n");
    const href = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="contact-name" required>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 w-full rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] px-3 text-[16px] sm:text-[14px]"
            placeholder="Your name"
          />
        </Field>
        <Field label="Work email" htmlFor="contact-email" required>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 w-full rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] px-3 text-[16px] sm:text-[14px]"
            placeholder="name@organisation.com"
          />
        </Field>
      </div>

      <Field label="Organisation" htmlFor="contact-organisation">
        <input
          id="contact-organisation"
          name="organisation"
          type="text"
          autoComplete="organization"
          value={organisation}
          onChange={(e) => setOrganisation(e.target.value)}
          className="h-11 w-full rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] px-3 text-[16px] sm:text-[14px]"
          placeholder="Organisation name"
        />
      </Field>

      <Field label="What would you like to discuss?" htmlFor="contact-message" required>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-2.5 text-[16px] sm:text-[14px]"
          placeholder="Tell us about your facilities, energy sources, AI intelligence goals, or reporting needs"
        />
      </Field>

      {error && (
        <p role="alert" className="text-[13px] text-[var(--critical)]">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button type="submit">Prepare enquiry email</Button>
        <p className="max-w-[36ch] text-[12px] leading-[1.5] text-[var(--ink-muted)]">
          This preview site has no submission backend — the button opens your email app with the
          details filled in.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-medium text-[var(--ink)]">
        {label}
        {required && <span className="ml-1 text-[var(--brand-deep)]" aria-hidden="true">*</span>}
      </label>
      {children}
    </div>
  );
}
