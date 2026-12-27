"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import type { Icon } from "@phosphor-icons/react";
import {
  Check,
  Copy,
  Envelope,
  FacebookLogo,
  LinkedinLogo,
  RedditLogo,
  TelegramLogo,
  WhatsappLogo,
  XLogo,
} from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

type ShareLinksProps = {
  url?: string;
  title?: string;
  description?: string;
  className?: string;
};

type ShareTarget = {
  id: string;
  label: string;
  Icon: Icon;
  href: (url: string, title: string) => string;
};

const FALLBACK_URL = "https://pragadeesportfolio.vercel.app/";

const subscribeToLocation = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("popstate", cb);
  window.addEventListener("hashchange", cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener("hashchange", cb);
  };
};

const getSnapshotUrl = () => {
  if (typeof window === "undefined") return FALLBACK_URL;
  return window.location.origin + window.location.pathname;
};

const getServerSnapshotUrl = () => FALLBACK_URL;

const SHARE_TARGETS: ShareTarget[] = [
  {
    id: "x",
    label: "Share on X",
    Icon: XLogo,
    href: (url, title) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  {
    id: "linkedin",
    label: "Share on LinkedIn",
    Icon: LinkedinLogo,
    href: (url) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
  {
    id: "facebook",
    label: "Share on Facebook",
    Icon: FacebookLogo,
    href: (url) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    id: "whatsapp",
    label: "Share on WhatsApp",
    Icon: WhatsappLogo,
    href: (url, title) =>
      `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
  },
  {
    id: "reddit",
    label: "Share on Reddit",
    Icon: RedditLogo,
    href: (url, title) =>
      `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
  },
  {
    id: "telegram",
    label: "Share on Telegram",
    Icon: TelegramLogo,
    href: (url, title) =>
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
];

export function ShareLinks({
  url,
  title = "Pragadeeswaran K — AI/ML Engineer Portfolio",
  description = "AI/ML engineer building human-centered AI: computer vision, deep learning and efficient ML systems.",
  className,
}: ShareLinksProps) {
  const liveUrl = useSyncExternalStore(
    subscribeToLocation,
    getSnapshotUrl,
    getServerSnapshotUrl,
  );
  const resolved = {
    url: url ?? liveUrl,
    title,
    description,
  };
  const [copied, setCopied] = useState(false);

  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(resolved.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — silently ignore
    }
  }, [resolved.url]);

  const emailHref = `mailto:?subject=${encodeURIComponent(resolved.title)}&body=${encodeURIComponent(
    `${resolved.description}\n\n${resolved.url}`,
  )}`;

  return (
    <div
      className={cn("flex flex-col gap-3", className)}
      itemScope
      itemType="https://schema.org/WebPage"
      itemID={resolved.url}
    >
      <meta itemProp="url" content={resolved.url} />
      <meta itemProp="name" content={resolved.title} />

      <span className="section-label" id="share-label">
        Share this page
      </span>

      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-labelledby="share-label"
      >
        <button
          type="button"
          onClick={onCopy}
          aria-label="Copy link to this page"
          title={copied ? "Link copied" : "Copy link"}
          className={cn(
            "inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-150 active:scale-[0.98]",
            copied
              ? "border-transparent bg-[var(--pastel-green-bg)] text-[var(--pastel-green-fg)]"
              : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
          )}
        >
          {copied ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
        </button>

        <a
          href={emailHref}
          title="Share via Email"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground transition-colors duration-150 hover:border-foreground/40 hover:text-foreground active:scale-[0.98]"
        >
          <Envelope className="h-3.5 w-3.5" />
          <span>Email</span>
        </a>

        {SHARE_TARGETS.map(({ id, label, Icon, href }) => (
          <a
            key={id}
            href={href(resolved.url, resolved.title)}
            target="_blank"
            rel="noopener noreferrer"
            title={label}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground transition-colors duration-150 hover:border-foreground/40 hover:text-foreground active:scale-[0.98]"
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default ShareLinks;
