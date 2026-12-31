import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";

import { ConsentResetButton } from "@/components/ConsentResetButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/resume";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const description =
  "How this portfolio handles personal data: controller details, purposes and lawful bases, recipients, transfers, retention, your UK GDPR and India DPDP rights, cookies and contact options.";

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

const sectionClass = "space-y-3";
const headingClass =
  "font-mono text-xs uppercase tracking-[0.18em] text-foreground";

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
              Last updated · 31 December 2026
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
          The short version: this is my personal portfolio. I don&apos;t sell
          data, run ads or use advertising trackers. Google Analytics loads only
          if you allow it; Vercel Web Analytics and Speed Insights are cookieless
          and always on. This note explains what data is processed, why, who
          receives it, how long it is kept and the rights you have under the UK
          GDPR/PECR and India&apos;s Digital Personal Data Protection Act
          (DPDP).
        </p>

        <section data-reveal aria-labelledby="privacy-controller" className={sectionClass}>
          <h2 id="privacy-controller" className={headingClass}>
            Who is responsible
          </h2>
          <p>
            This site is operated by <strong className="text-foreground">{profile.name}</strong>{" "}
            as an individual personal portfolio, based between Edinburgh, United
            Kingdom and Tiruvannamalai, Tamil Nadu, India. For UK GDPR purposes I
            am the data controller; for India DPDP purposes I am the data
            fiduciary for this site. You can reach me about privacy at{" "}
            <a href={`mailto:${profile.email}`} className={linkClass}>
              {profile.email}
            </a>
            .
          </p>
        </section>

        <section data-reveal aria-labelledby="privacy-data" className={sectionClass}>
          <h2 id="privacy-data" className={headingClass}>
            What I process, why and on what basis
          </h2>
          <p>
            For UK GDPR I rely on the lawful bases set out below; for India DPDP
            I rely on the corresponding legitimate uses or your consent where
            indicated.
          </p>
          <ul className="list-disc space-y-3 pl-5">
            <li>
              <strong className="text-foreground">Contact form.</strong> If you
              send a message, I process your name, email address and message.
              The purpose is to reply to your enquiry and manage our
              correspondence. The lawful basis is my
              legitimate interests in responding to messages and, where your
              enquiry concerns a contract or potential contract, steps taken at
              your request before entering a contract. The message is relayed
              by Formspree to my email inbox, currently hosted by Google
              (Gmail), and Formspree stores the submission in its dashboard
              until I delete it. Please don&apos;t include sensitive information.
            </li>
            <li>
              <strong className="text-foreground">Google Analytics 4.</strong>{" "}
              Only after you click <strong className="text-foreground">Allow analytics</strong>,
              Google Analytics may set first-party cookies (such as <code className={codeClass}>_ga</code> and{" "}
              <code className={codeClass}>_ga_*</code>) and sends page views and
              interaction events (for example résumé downloads, project and
              social link clicks, and contact-form submissions) to Google. The
              lawful basis is your consent. You can withdraw consent at any time
              using the reset control below.
            </li>
            <li>
              <strong className="text-foreground">Vercel Web Analytics &amp; Speed Insights.</strong>{" "}
              These are cookieless and first-party: they are served from this
              domain, set no cookies and, in the current implementation, store
              nothing on your device. Vercel receives page URLs, referrer,
              device and browser details, country and Core Web Vitals (LCP, INP,
              CLS), identified only by a daily-rotating hash rather than a
              persistent identifier. Because they do not store or access
              information on your device, UK PECR consent is not required; the
              lawful basis is my legitimate interests in understanding which
              pages are useful and keeping the site fast and reliable. They are
              always on; you can object by contacting me.
            </li>
            <li>
              <strong className="text-foreground">Developer terminal.</strong>{" "}
              Commands you type in the terminal are sent to a serverless API
              route and then to Groq&apos;s API to generate a reply. I don&apos;t
              store prompts or replies, though Groq processes them under its own
              privacy policy. If Cloudflare Turnstile is enabled, a verification
              token and IP address are also processed to prevent automated
              abuse. The route applies IP-keyed rate limiting (see spam
              protection below). The lawful basis is my legitimate interests in
              providing the feature and preventing abuse. Please don&apos;t type
              sensitive information into the terminal.
            </li>
            <li>
              <strong className="text-foreground">Hosting and security logs.</strong>{" "}
              Vercel, as host, may keep standard server logs (IP address, user
              agent, timestamps, requested URL) for security, reliability and
              abuse prevention. The lawful basis is my legitimate interests in
              operating a secure and reliable site.
            </li>
            <li>
              <strong className="text-foreground">Spam protection (if enabled).</strong>{" "}
              Cloudflare Turnstile protects the AI terminal: Cloudflare
              processes your IP address and browser challenge data to
              distinguish people from bots. The contact and terminal endpoints
              also use IP-keyed rate limiting; when Upstash Redis is configured,
              IP-derived rate-limit keys are stored there for the duration of
              the window, otherwise they are held in memory on the server
              instance. The contact form is additionally protected by a honeypot
              field, same-origin checks and Formspree&apos;s spam filtering. The
              lawful basis is my legitimate interests in preventing spam and
              abuse.
            </li>
          </ul>
        </section>

        <section data-reveal aria-labelledby="privacy-recipients" className={sectionClass}>
          <h2 id="privacy-recipients" className={headingClass}>
            Recipients and international transfers
          </h2>
          <p>
            Depending on how you use the site, personal data may be received by
            the following service providers:{" "}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={linkClass}>Vercel</a>{" "}
            (hosting, analytics and Speed Insights),{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>Google</a>{" "}
            (Google Analytics, if you consent, and Gmail for contact messages),{" "}
            <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer" className={linkClass}>Formspree</a>{" "}
            (contact-form relay),{" "}
            <a href="https://groq.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className={linkClass}>Groq</a>{" "}
            (terminal AI replies),{" "}
            <a href="https://upstash.com/trust/privacy.pdf" target="_blank" rel="noopener noreferrer" className={linkClass}>Upstash</a>{" "}
            (rate limiting, if configured), and{" "}
            <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className={linkClass}>Cloudflare</a>{" "}
            (Turnstile spam protection on the AI terminal, if enabled).
          </p>
          <p>
            Some of these providers process data outside the UK, European
            Economic Area or India, mainly in the United States. Where required,
            I rely on the safeguards offered by those providers for
            international transfers (for example the UK International Data
            Transfer Addendum, UK extension to the EU-US Data Privacy Framework,
            or Standard Contractual Clauses) and their data processing terms.
            For India, cross-border transfers are subject to the restrictions in
            the DPDP Act. Contact me if you would like more detail.
          </p>
        </section>

        <section data-reveal aria-labelledby="privacy-retention" className={sectionClass}>
          <h2 id="privacy-retention" className={headingClass}>
            How long I keep data
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-foreground">Contact messages</strong> stay
              in my email inbox only as long as needed to respond and for
              reasonable follow-up or record-keeping, normally no longer than 24
              months after our correspondence ends, unless an ongoing
              relationship or legal claim requires longer. Formspree also stores
              submissions in its dashboard until I delete them; I delete them
              periodically and no later than that 24-month period. You can ask me
              to delete them sooner.
            </li>
            <li>
              <strong className="text-foreground">Google Analytics data</strong>{" "}
              is retained for the period configured in the Google Analytics
              property. Withdrawing consent stops further collection and clears
              the stored choice and cookies set by this site, but does not affect
              processing that already happened; you can ask me to delete it.
            </li>
            <li>
              <strong className="text-foreground">Vercel Analytics and Speed Insights</strong>{" "}
              data is retained according to Vercel&apos;s settings and policies.
            </li>
            <li>
              <strong className="text-foreground">Terminal prompts and replies</strong>{" "}
              are not stored by this site (Groq processes them under its own
              policy). Rate-limit keys for the contact and terminal endpoints are
              kept only for the rate-limit window (one minute, one day, or the
              global daily window).
            </li>
            <li>
              <strong className="text-foreground">Hosting logs and Turnstile data</strong>{" "}
              are retained according to Vercel&apos;s and Cloudflare&apos;s
              settings and policies.
            </li>
          </ul>
        </section>

        <section data-reveal aria-labelledby="privacy-analytics" className={sectionClass}>
          <h2 id="privacy-analytics" className={headingClass}>
            Google Analytics — only with your consent
          </h2>
          <p>
            Google Analytics 4 loads only after you click{" "}
            <strong className="text-foreground">Allow analytics</strong> in the
            consent banner. Until then, no Google Analytics script, cookie or
            network request is made. Your choice is stored in your browser&apos;s
            local storage under the key{" "}
            <code className={codeClass}>analytics-consent</code> and is never
            sent to this site&apos;s server.
          </p>
          <p>
            Once allowed, Google Analytics sets first-party cookies and sends
            page views and interaction events to Google. Resetting removes the
            stored choice and the Google Analytics cookies set by this site,
            then reloads the page so the banner appears again. Withdrawing
            consent stops further collection; it does not affect processing that
            already happened.
          </p>
          <ConsentResetButton />
        </section>

        <section data-reveal aria-labelledby="privacy-cookies" className={sectionClass}>
          <h2 id="privacy-cookies" className={headingClass}>
            Cookies and local storage
          </h2>
          <p>
            This site sets no cookies of its own. The only cookies come from
            Google Analytics and only after you allow it. Vercel Web Analytics
            and Speed Insights are cookieless and, in the current implementation,
            store nothing on your device. If Cloudflare Turnstile is enabled,
            Cloudflare may set strictly necessary challenge data to protect the
            terminal.
          </p>
          <p>
            In your browser&apos;s local storage, this site keeps{" "}
            <code className={codeClass}>analytics-consent</code> to remember your
            Allow/Decline choice and{" "}
            <code className={codeClass}>theme</code> to remember your light or
            dark theme preference. Both are strictly necessary to provide the
            choice or theme you asked for, so they are used without a separate
            PECR consent prompt. Google Analytics is loaded only after you allow
            it. You can clear both entries at any time through your browser
            settings; clearing the theme entry resets the theme to your system
            setting.
          </p>
        </section>

        <section data-reveal aria-labelledby="privacy-rights" className={sectionClass}>
          <h2 id="privacy-rights" className={headingClass}>
            Your rights
          </h2>
          <p>
            <strong className="text-foreground">If you are in the UK or EEA:</strong>{" "}
            you have the right to access your personal data, have inaccurate
            data corrected, have data erased, restrict processing, object to
            processing based on legitimate interests, receive data you provided
            in a portable format, and withdraw consent at any time (without
            affecting processing before withdrawal). You
            also have the right to complain to the UK Information
            Commissioner&apos;s Office (ICO) at{" "}
            <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer" className={linkClass}>
              ico.org.uk/make-a-complaint
            </a>{" "}
            or on 0303 123 1113, or to your local supervisory authority in the
            EEA.
          </p>
          <p>
            <strong className="text-foreground">If you are in India:</strong>{" "}
            under the Digital Personal Data Protection Act, you have the right
            to access information about your personal data, request correction,
            completion or erasure, withdraw consent, nominate another person to
            exercise your rights in the event of death or incapacity, and have
            grievances redressed. Send any request or grievance to{" "}
            <a href={`mailto:${profile.email}`} className={linkClass}>
              {profile.email}
            </a>{" "}
            with the subject &ldquo;Privacy request&rdquo;. I will acknowledge
            and respond within the time required by applicable law. You can also
            complain to the Data Protection Board of India.
          </p>
          <p>
            To exercise any right, email{" "}
            <a href={`mailto:${profile.email}`} className={linkClass}>
              {profile.email}
            </a>
            . I may need to verify your identity before acting on a request. I
            do not make automated decisions with legal or similarly significant
            effects about you, and I do not sell personal data.
          </p>
        </section>

        <section data-reveal aria-labelledby="privacy-security" className={sectionClass}>
          <h2 id="privacy-security" className={headingClass}>
            Security and children
          </h2>
          <p>
            The site is served over HTTPS and access to my inbox and service
            accounts is protected by passwords and multi-factor authentication
            where available. No method of transmission or storage is completely
            secure. This portfolio is intended for a professional audience and
            is not directed at children; I do not knowingly collect children&apos;s
            personal data. If you believe a child has sent me personal data,
            contact me and I will delete it.
          </p>
        </section>

        <section data-reveal aria-labelledby="privacy-changes" className={sectionClass}>
          <h2 id="privacy-changes" className={headingClass}>
            Changes and questions
          </h2>
          <p>
            I may update this note when the site or the law changes; the
            &ldquo;Last updated&rdquo; date above shows the latest revision. For
            any privacy question or request, email{" "}
            <a href={`mailto:${profile.email}`} className={linkClass}>
              {profile.email}
            </a>
            .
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
