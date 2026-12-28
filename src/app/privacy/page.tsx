import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";

import { ConsentResetButton } from "@/components/ConsentResetButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/resume";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const description =
  "How this portfolio handles data: analytics only after consent, contact messages relayed by FormSubmit, no advertising or tracking cookies.";

export const metadata: Metadata = {
  title: "Privacy",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy — Pragadeeswaran K",
    description,
    url: "/privacy",
    type: "website",
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Pragadeeswaran K — AI/ML Engineer Portfolio",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy — Pragadeeswaran K",
    description,
    images: [
      {
        url: `${siteUrl}/twitter-image`,
        width: 1200,
        height: 630,
        alt: "Pragadeeswaran K — AI/ML Engineer",
      },
    ],
  },
};

const linkClass = "link-underline text-foreground";
const codeClass =
  "rounded border border-border bg-secondary/60 px-1.5 py-0.5 font-mono text-[11px] text-foreground";

export default function PrivacyPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="site-container py-16 sm:py-24 focus:outline-none"
    >
      <nav
        aria-label="Privacy navigation"
        className="mb-8 flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 h-10 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground transition-colors duration-150 hover:border-foreground/40 hover:text-foreground active:scale-[0.98]"
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
          <span>Back to portfolio</span>
        </Link>
        <ThemeToggle />
      </nav>

      <header className="mb-12 md:mb-16">
        <div data-reveal="rule" className="rule-h" />
        <div className="mt-6 flex flex-col gap-5">
          <div
            data-reveal
            className="flex w-full items-baseline justify-between gap-4"
          >
            <span className="section-label">Privacy note</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
              Last updated · December 2026
            </span>
          </div>
          <h1
            data-reveal="mask"
            style={{ "--index": 1 } as React.CSSProperties}
            className="display-serif text-balance text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[1.02]"
          >
            Privacy, in <em className="italic">plain</em> terms.
          </h1>
        </div>
      </header>

      <div className="max-w-2xl space-y-10 text-sm leading-relaxed text-muted-foreground">
        <p data-reveal className="text-base text-foreground/85">
          The short version: this is a personal portfolio. It doesn&apos;t sell
          data, doesn&apos;t run ads, and only loads Google Analytics if you
          allow it.
        </p>

        <section
          data-reveal
          aria-labelledby="privacy-analytics"
          className="space-y-3"
        >
          <h2
            id="privacy-analytics"
            className="font-mono text-xs uppercase tracking-[0.18em] text-foreground"
          >
            Google Analytics — only with your consent
          </h2>
          <p>
            Google Analytics 4 loads only after you click{" "}
            <strong className="text-foreground">Allow analytics</strong> in the
            consent banner. Until then, no Google script, cookie, or network
            request is made. Your choice is stored in your browser&apos;s local
            storage under the key{" "}
            <code className={codeClass}>analytics-consent</code> and is never
            sent to this site&apos;s server.
          </p>
          <p>
            Once allowed, Google Analytics sets first-party cookies (
            <code className={codeClass}>_ga</code>,{" "}
            <code className={codeClass}>_ga_*</code>) and sends page views and
            interaction events — such as résumé downloads and outbound link
            clicks — to Google. See{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Google&apos;s privacy policy
            </a>
            .
          </p>
          <p>
            You can change your mind at any time. Resetting clears the stored
            choice and reloads the page so the banner appears again:
          </p>
          <ConsentResetButton />
        </section>

        <section
          data-reveal
          aria-labelledby="privacy-vercel"
          className="space-y-3"
        >
          <h2
            id="privacy-vercel"
            className="font-mono text-xs uppercase tracking-[0.18em] text-foreground"
          >
            Vercel Web Analytics &amp; Speed Insights
          </h2>
          <p>
            These are cookieless and first-party — served from this domain, with
            no cookies and nothing stored on your device. They record page views
            and real-visitor Core Web Vitals (LCP, INP, CLS) using a
            daily-rotating hash rather than a persistent identifier, so they
            don&apos;t need consent and are always on. See{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Vercel&apos;s privacy policy
            </a>
            .
          </p>
        </section>

        <section
          data-reveal
          aria-labelledby="privacy-contact"
          className="space-y-3"
        >
          <h2
            id="privacy-contact"
            className="font-mono text-xs uppercase tracking-[0.18em] text-foreground"
          >
            Contact form
          </h2>
          <p>
            Messages sent through the contact form are relayed by{" "}
            <a
              href="https://formsubmit.co/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              FormSubmit
            </a>{" "}
            to {profile.name}&apos;s email inbox. The site itself doesn&apos;t
            store form submissions. Please don&apos;t include sensitive
            information.
          </p>
        </section>

        <section
          data-reveal
          aria-labelledby="privacy-terminal"
          className="space-y-3"
        >
          <h2
            id="privacy-terminal"
            className="font-mono text-xs uppercase tracking-[0.18em] text-foreground"
          >
            Developer terminal
          </h2>
          <p>
            Commands you type in the terminal are sent to a serverless API
            route to generate a reply through Groq&apos;s API. They aren&apos;t
            stored. The route applies short-lived, in-memory rate limiting keyed
            by IP address to prevent abuse.
          </p>
        </section>

        <section
          data-reveal
          aria-labelledby="privacy-hosting"
          className="space-y-3"
        >
          <h2
            id="privacy-hosting"
            className="font-mono text-xs uppercase tracking-[0.18em] text-foreground"
          >
            Hosting &amp; server logs
          </h2>
          <p>
            The site is hosted on Vercel, which may keep standard server logs
            (IP address, user agent, timestamps) for security and reliability
            under{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Vercel&apos;s privacy policy
            </a>
            .
          </p>
        </section>

        <section
          data-reveal
          aria-labelledby="privacy-cookies"
          className="space-y-3"
        >
          <h2
            id="privacy-cookies"
            className="font-mono text-xs uppercase tracking-[0.18em] text-foreground"
          >
            Cookies
          </h2>
          <p>
            This site sets no cookies of its own. The only cookies come from
            Google Analytics, and only after you allow it.
          </p>
        </section>

        <section
          data-reveal
          aria-labelledby="privacy-questions"
          className="space-y-3"
        >
          <h2
            id="privacy-questions"
            className="font-mono text-xs uppercase tracking-[0.18em] text-foreground"
          >
            Questions
          </h2>
          <p>
            Email{" "}
            <a href={`mailto:${profile.email}`} className={linkClass}>
              {profile.email}
            </a>{" "}
            with any questions about this note.
          </p>
        </section>
      </div>

      <div data-reveal className="mt-16 border-t border-border pt-8">
        <Link href="/" className="btn-secondary">
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
