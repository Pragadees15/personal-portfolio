"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Check,
  CircleNotch,
  GithubLogo,
  LinkedinLogo,
  PaperPlaneTilt,
} from "@phosphor-icons/react";

import { profile } from "@/data/resume";
import { LazyMount } from "@/components/LazyMount";
import { SectionHeading } from "@/components/SectionHeading";
import { TurnstileWidget } from "@/components/TurnstileWidget";
import { cn } from "@/lib/utils";
import { trackContactFormSubmit, trackSocialLinkClick } from "@/lib/analytics";

type ContactProps = {
  avatarUrl?: string;
};

type StatusState = { tone: "info" | "success" | "error"; text: string } | null;

const STAMP_WIDTH = 120;
const STAMP_HEIGHT = 140;
const STAMP_NOTCH_RADIUS = 4;
const STAMP_NOTCH_STEP = 12;

function PostageStamp({ avatarUrl }: { avatarUrl?: string }) {
  // SVG <image> bypasses next/image, so resolve the optimizer URL explicitly:
  // a 256px WebP (~2KB) instead of the raw 512px GitHub PNG (~290KB).
  const stampSrc = avatarUrl
    ? getImageProps({ src: avatarUrl, alt: "", width: 256, height: 256, quality: 75 }).props.src
    : undefined;
  const notches: { cx: number; cy: number }[] = [];
  for (let x = 6; x < STAMP_WIDTH; x += STAMP_NOTCH_STEP) {
    notches.push({ cx: x, cy: 0 });
    notches.push({ cx: x, cy: STAMP_HEIGHT });
  }
  for (let y = 6; y < STAMP_HEIGHT; y += STAMP_NOTCH_STEP) {
    notches.push({ cx: 0, cy: y });
    notches.push({ cx: STAMP_WIDTH, cy: y });
  }

  return (
    <svg
      viewBox={`0 0 ${STAMP_WIDTH} ${STAMP_HEIGHT}`}
      className="h-28 w-auto shrink-0 -rotate-3 text-foreground sm:h-32"
      aria-hidden="true"
    >
      <defs>
        <mask id="postage-stamp-mask">
          <rect width={STAMP_WIDTH} height={STAMP_HEIGHT} fill="white" />
          {notches.map((notch, i) => (
            <circle
              key={i}
              cx={notch.cx}
              cy={notch.cy}
              r={STAMP_NOTCH_RADIUS}
              fill="black"
            />
          ))}
        </mask>
        <clipPath id="postage-stamp-photo">
          <rect x="10" y="10" width={STAMP_WIDTH - 20} height={STAMP_WIDTH - 20} rx="2" />
        </clipPath>
      </defs>
      <g mask="url(#postage-stamp-mask)">
        <rect width={STAMP_WIDTH} height={STAMP_HEIGHT} fill="var(--card)" />
        <rect
          x="6"
          y="6"
          width={STAMP_WIDTH - 12}
          height={STAMP_HEIGHT - 12}
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="0.75"
        />
        {stampSrc ? (
          <image
            href={stampSrc}
            x="10"
            y="10"
            width={STAMP_WIDTH - 20}
            height={STAMP_WIDTH - 20}
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#postage-stamp-photo)"
          />
        ) : (
          <rect
            x="10"
            y="10"
            width={STAMP_WIDTH - 20}
            height={STAMP_WIDTH - 20}
            fill="var(--secondary)"
          />
        )}
        <text
          x={STAMP_WIDTH / 2}
          y={STAMP_HEIGHT - 18}
          textAnchor="middle"
          className="fill-current font-mono text-[7px] uppercase"
          style={{ letterSpacing: "0.1em" }}
        >
          Pragadeeswaran K
        </text>
        <text
          x={STAMP_WIDTH / 2}
          y={STAMP_HEIGHT - 9}
          textAnchor="middle"
          className="fill-foreground/60 font-mono text-[5.5px] uppercase"
          style={{ letterSpacing: "0.16em" }}
        >
          AI/ML Engineer
        </text>
      </g>
    </svg>
  );
}

export function Contact({ avatarUrl }: ContactProps) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<StatusState>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tnTime, setTnTime] = useState<string>("");
  const [ediTime, setEdiTime] = useState<string>("");
  const [isWorkingHours, setIsWorkingHours] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  const handleTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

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
      if (!trimmed.name) nameRef.current?.focus();
      else if (!/.+@.+\..+/.test(trimmed.email)) emailRef.current?.focus();
      else messageRef.current?.focus();
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      setStatus({ tone: "error", text: "Please complete the verification check." });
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
          turnstileToken: turnstileToken || undefined,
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
      if (turnstileSiteKey) {
        setTurnstileToken("");
        setTurnstileResetKey((key) => key + 1);
      }
    }
  }

  const lineInputClass =
    "w-full border-b border-border bg-transparent px-0 py-2 text-base text-foreground transition-colors duration-150 placeholder:text-muted-foreground focus:border-foreground focus-visible:outline-offset-4 disabled:opacity-60 aria-[invalid=true]:border-[var(--pastel-red-fg)]";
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

      <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12">
        {/* Calling card */}
        <div data-reveal className="lg:col-span-5">
          <div className="flex items-start gap-5">
            <PostageStamp avatarUrl={avatarUrl} />
            <div className="min-w-0 pt-1">
              <p className="font-display text-2xl leading-tight">
                {profile.name}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {profile.role}
              </p>
              <div className="mt-4 flex items-start gap-2">
                <span
                  className={cn(
                    "mt-1 h-2 w-2 shrink-0 rounded-full",
                    isWorkingHours
                      ? "bg-[var(--pastel-green-fg)]"
                      : "bg-[var(--pastel-yellow-fg)]",
                  )}
                />
                <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em]">
                  {isWorkingHours
                    ? "Online · Replying within hours"
                    : "Resting · Replying within a day"}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            I&apos;m open to AI/ML projects, research collaborations and
            full-stack engineering — say hi, ask anything, or just tell me
            what you&apos;re building.
          </p>

          {/* Two clocks */}
          <div className="mt-8 grid grid-cols-2 gap-px border-y border-border bg-border">
            <div className="bg-background py-4 pr-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Tamil Nadu, IN
              </p>
              <p className="mt-1.5 font-display text-3xl leading-none tabular-nums">
                {tnTime || "—"}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                IST · UTC+05:30
              </p>
            </div>
            <div className="bg-background py-4 pl-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Edinburgh, UK
              </p>
              <p className="mt-1.5 font-display text-3xl leading-none tabular-nums">
                {ediTime || "—"}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                GMT/BST
              </p>
            </div>
          </div>

          {/* Direct lines */}
          <dl className="mt-2">
            <div className="flex items-baseline justify-between gap-4 border-b border-border py-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Email
              </dt>
              <dd className="min-w-0 text-right">
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline break-all text-sm text-foreground/90 transition-colors hover:text-foreground"
                >
                  {profile.email}
                </a>
              </dd>
            </div>
            {profile.phones.map((phone) => (
              <div
                key={phone.href}
                className="flex items-baseline justify-between gap-4 border-b border-border py-3"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {phone.label === "UK" ? "UK phone" : "India phone"}
                </dt>
                <dd className="min-w-0 text-right">
                  <a
                    href={phone.href}
                    className="link-underline text-sm tabular-nums text-foreground/90 transition-colors hover:text-foreground"
                  >
                    {phone.number}
                  </a>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-5">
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
              className="link-underline inline-flex items-center gap-2 text-sm"
              aria-label={`Open ${profile.name}'s GitHub profile in a new tab`}
            >
              <GithubLogo className="h-4 w-4" />
              GitHub — profile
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
              className="link-underline inline-flex items-center gap-2 text-sm"
              aria-label={`Open ${profile.name}'s LinkedIn profile in a new tab`}
            >
              <LinkedinLogo className="h-4 w-4" />
              LinkedIn — profile
            </a>
          </div>
        </div>

        {/* Letter */}
        <div
          data-reveal
          style={{ "--index": 1 } as React.CSSProperties}
          className="lg:col-span-7"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <span className="section-label">A letter to me</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Relayed to my inbox
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6">
            <input
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
            />

            <p className="font-display text-2xl italic leading-tight sm:text-3xl">
              Dear Pragadeeswaran,
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                >
                  Your name
                </label>
                <input
                  ref={nameRef}
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  aria-required="true"
                  aria-invalid={invalid.name || undefined}
                  aria-describedby={hasError ? "contact-form-status" : undefined}
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Jane Doe"
                  disabled={isSubmitting}
                  className={lineInputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                >
                  Email
                </label>
                <input
                  ref={emailRef}
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-required="true"
                  aria-invalid={invalid.email || undefined}
                  aria-describedby={hasError ? "contact-form-status" : undefined}
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="jane@example.com"
                  disabled={isSubmitting}
                  className={lineInputClass}
                />
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="message"
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
              >
                Message
              </label>
              <textarea
                ref={messageRef}
                id="message"
                name="message"
                autoComplete="off"
                required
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
                className="mt-1 w-full resize-none border-0 bg-transparent px-0 py-0 text-base leading-7 text-foreground placeholder:text-muted-foreground focus-visible:outline-offset-4 disabled:opacity-60"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, transparent 0, transparent calc(1.75rem - 1px), var(--border) calc(1.75rem - 1px), var(--border) 1.75rem)",
                }}
              />
              <div className="mt-1 text-right font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground tabular-nums">
                {form.message.length} / {messageLimit}
              </div>
            </div>

            {turnstileSiteKey && (
              <LazyMount
                fallback={<div className="mt-4 h-[65px]" aria-hidden="true" />}
              >
                <TurnstileWidget
                  key={turnstileResetKey}
                  siteKey={turnstileSiteKey}
                  onToken={handleTurnstileToken}
                />
              </LazyMount>
            )}

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div
                id="contact-form-status"
                className="min-h-[1.5rem] flex-1"
                aria-live="polite"
                aria-atomic="true"
              >
                {status && (
                  <div
                    className={cn(
                      "inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.1em] animate-fade-in",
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
                disabled={isSubmitting || (!!turnstileSiteKey && !turnstileToken)}
                aria-busy={isSubmitting}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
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

            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              By sending a message you agree to the{" "}
              <Link href="/privacy" className="link-underline text-foreground">
                privacy note
              </Link>
              . Please don&apos;t include sensitive information.
            </p>

            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              If the form fails, email{" "}
              <a
                href={`mailto:${profile.email}`}
                className="link-underline text-foreground"
              >
                {profile.email}
              </a>{" "}
              directly.
            </p>

            <p className="mt-6 text-right font-display text-xl italic text-muted-foreground">
              — talk soon.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
