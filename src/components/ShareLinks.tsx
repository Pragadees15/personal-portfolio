"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { Check, Copy, Mail } from "lucide-react";

import { cn } from "@/lib/utils";

type ShareLinksProps = {
  /**
   * Default URL/title to share. Both are also resolved at runtime from the
   * actual document so the share works even when the site is mounted under a
   * different host (preview deploys, custom domains, etc).
   */
  url?: string;
  title?: string;
  description?: string;
  className?: string;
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
        / Share this page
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
            "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
            copied
              ? "border-[var(--accent-lime)] text-[var(--accent-lime-ink)]"
              : "border-foreground/15 text-muted-foreground hover:border-foreground/40 hover:text-foreground",
          )}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? "Copied" : "Copy link"}</span>
        </button>

        <a
          href={emailHref}
          aria-label="Share via Email — Pragadeeswaran K portfolio"
          title="Share via Email"
          className="inline-flex h-9 items-center gap-2 rounded-full border border-foreground/15 px-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:text-foreground"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Email</span>
        </a>
      </div>
    </div>
  );
}

export default ShareLinks;
