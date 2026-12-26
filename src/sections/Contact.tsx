"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Check,
  CircleNotch,
  Clock,
  Envelope,
  GithubLogo,
  LinkedinLogo,
  MapPin,
  PaperPlaneTilt,
  Phone,
} from "@phosphor-icons/react";

import { profile } from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";
import { trackContactFormSubmit, trackSocialLinkClick } from "@/lib/analytics";

type ContactProps = {
  avatarUrl?: string;
};

type StatusState = { tone: "info" | "success" | "error"; text: string } | null;

export function Contact({ avatarUrl }: ContactProps) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<StatusState>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tnTime, setTnTime] = useState<string>("");
  const [ediTime, setEdiTime] = useState<string>("");
  const [isWorkingHours, setIsWorkingHours] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTnTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now),
      );
      setEdiTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Europe/London",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now),
      );
      const tnHours = parseInt(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          hour12: false,
        }).format(now),
      );
      const ediHours = parseInt(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/London",
          hour: "numeric",
          hour12: false,
        }).format(now),
      );
      setIsWorkingHours(
        (tnHours >= 10 && tnHours <= 23) || (ediHours >= 9 && ediHours <= 20),
      );
    };
    updateTime();
    const t = setInterval(updateTime, 10_000);
    return () => clearInterval(t);
  }, []);

  const messageLimit = 1500;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmed = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (!trimmed.name || !/.+@.+\..+/.test(trimmed.email) || !trimmed.message) {
      setStatus({ tone: "error", text: "Please fill all fields correctly." });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmed.name,
          email: trimmed.email,
          message: trimmed.message,
          _honey: honeypot || undefined,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; message?: string; error?: string }
        | null;

      if (res.ok && data?.success) {
        setStatus({
          tone: "success",
          text: "Message received. I'll be in touch soon.",
        });
        setForm({ name: "", email: "", message: "" });
        if (!honeypot) {
          trackContactFormSubmit();
        }
        setTimeout(() => setStatus(null), 5000);
      } else {
        const hint =
          data?.message ||
          data?.error ||
          (res.status === 429
            ? "Too many requests. Please wait and try again."
            : "Something went wrong. Please try again.");
        setStatus({ tone: "error", text: hint });
      }
    } catch {
      setStatus({ tone: "error", text: "Network error. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-input bg-secondary/40 px-3.5 py-3 text-base transition-colors duration-150 placeholder:text-muted-foreground focus:border-foreground focus:bg-card focus-visible:outline-offset-2 disabled:opacity-60 aria-[invalid=true]:border-[var(--pastel-red-fg)]";
  const hasError = status?.tone === "error";
  const invalid = {
    name: hasError && !form.name.trim(),
    email: hasError && !/.+@.+\..+/.test(form.email.trim()),
    message: hasError && !form.message.trim(),
  };

  return (
    <section id="contact" className="site-container scroll-mt-24">
      <SectionHeading number="10" subtitle="Contact — Say hello">
        Let&apos;s build <em className="italic">something</em>.
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Profile card */}
        <div
          data-reveal
          className="lg:col-span-5 card-flat p-7 sm:p-9 flex flex-col gap-6"
        >
          <header className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-border">
                {avatarUrl ? (
                  <Image
                    src={avatarUrl}
                    alt={`Avatar of ${profile.name} — ${profile.role}`}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center bg-secondary font-display text-xl">
                    {profile.name.charAt(0)}
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <p className="font-display text-2xl leading-tight">
                  {profile.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground mt-1">
                  {profile.role}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className="chip-mono"
                title="Tamil Nadu Time (Asia/Kolkata · IST)"
              >
                <Clock className="h-3 w-3" />
                <span className="text-foreground">TN</span> {tnTime || "—"}
              </span>
              <span
                className="chip-mono"
                title="Edinburgh Time (Europe/London · GMT/BST)"
              >
                <Clock className="h-3 w-3" />
                <span className="text-foreground">EDI</span> {ediTime || "—"}
              </span>
            </div>
          </header>

          <div className="flex items-center gap-2">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                isWorkingHours
                  ? "bg-[var(--pastel-green-fg)]"
                  : "bg-[var(--pastel-yellow-fg)]",
              )}
            />
            <span className="font-mono text-xs uppercase tracking-[0.1em]">
              {isWorkingHours
                ? "Online · Replying within hours"
                : "Resting · Replying within a day"}
            </span>
          </div>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            I&apos;m open to AI/ML projects, research collaborations and
            full-stack engineering — say hi, ask anything, or just tell me
            what you&apos;re building.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-xs text-muted-foreground font-mono uppercase tracking-[0.1em]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-foreground/80 shrink-0" />
              Tamil Nadu, IN
            </span>
            <span className="hidden sm:inline opacity-30">·</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-foreground/80 shrink-0" />
              Edinburgh, UK
            </span>
          </div>

          <div className="flex flex-col gap-2 text-xs sm:text-sm font-mono">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 text-foreground/85 hover:text-foreground transition-colors break-all"
            >
              <Envelope className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <span>{profile.email}</span>
            </a>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              {profile.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="inline-flex items-center gap-1.5 text-foreground/85 hover:text-foreground transition-colors tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <span className="text-[10px] text-muted-foreground font-semibold">
                    {phone.label}
                  </span>
                  <span>{phone.number}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="rule-h" />

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer me"
              onClick={() =>
                trackSocialLinkClick({
                  network: "github",
                  url: profile.github,
                  location: "contact_section",
                })
              }
              className="btn-secondary"
              aria-label={`Open ${profile.name}'s GitHub profile in a new tab`}
            >
              <GithubLogo className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              onClick={() =>
                trackSocialLinkClick({
                  network: "linkedin",
                  url: profile.linkedin,
                  location: "contact_section",
                })
              }
              className="btn-secondary"
              aria-label={`Open ${profile.name}'s LinkedIn profile in a new tab`}
            >
              <LinkedinLogo className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Form */}
        <div
          data-reveal
          style={{ "--index": 1 } as React.CSSProperties}
          className="lg:col-span-7 card-flat p-7 sm:p-10"
        >
          <h3 className="font-display text-3xl italic mb-8">Send a message.</h3>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <input
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
            />

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                >
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  aria-required="true"
                  aria-invalid={invalid.name || undefined}
                  aria-describedby={hasError ? "contact-form-status" : undefined}
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Jane Doe"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  aria-required="true"
                  aria-invalid={invalid.email || undefined}
                  aria-describedby={hasError ? "contact-form-status" : undefined}
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="jane@example.com"
                  disabled={isSubmitting}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                autoComplete="off"
                aria-required="true"
                aria-invalid={invalid.message || undefined}
                aria-describedby={hasError ? "contact-form-status" : undefined}
                value={form.message}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Tell me about your idea, project or question…"
                rows={6}
                maxLength={messageLimit}
                disabled={isSubmitting}
                className={cn(inputClass, "resize-none")}
              />
              <div className="text-right font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground tabular-nums">
                {form.message.length} / {messageLimit}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
              <div
                id="contact-form-status"
                className="min-h-[1.5rem] flex-1"
                aria-live="polite"
                aria-atomic="true"
              >
                {status && (
                  <div
                    className={cn(
                      "text-sm font-mono uppercase tracking-[0.1em] inline-flex items-center gap-2 animate-fade-in",
                      status.tone === "error"
                        ? "text-[var(--pastel-red-fg)]"
                        : "text-foreground",
                    )}
                  >
                    {status.tone === "error" ? (
                      <span className="h-2 w-2 rounded-full bg-[var(--pastel-red-fg)]" />
                    ) : (
                      <Check className="h-4 w-4" />
                    )}
                    {status.text}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <CircleNotch className="h-3.5 w-3.5 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <PaperPlaneTilt className="h-3.5 w-3.5" />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
