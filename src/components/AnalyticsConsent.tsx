"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ANALYTICS_CONSENT_KEY } from "@/lib/analytics";

type ConsentState = "unknown" | "undecided" | "granted" | "denied";

const listeners = new Set<() => void>();
let fallbackChoice: "granted" | "denied" | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readConsent(): ConsentState {
  try {
    const stored = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    if (stored === "granted" || stored === "denied") return stored;
  } catch {
    // Storage blocked; fall back to the in-memory choice for this page view.
  }
  return fallbackChoice ?? "undecided";
}

function getServerConsent(): ConsentState {
  return "unknown";
}

function writeConsent(value: "granted" | "denied") {
  fallbackChoice = value;
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
  } catch {
    // ignore
  }
  for (const listener of listeners) listener();
}

export function AnalyticsConsent({ gaId }: { gaId?: string }) {
  const consent = useSyncExternalStore(subscribe, readConsent, getServerConsent);

  if (!gaId) return null;

  return (
    <>
      {consent === "granted" ? <GoogleAnalytics gaId={gaId} /> : null}
      {consent === "undecided" ? (
        <aside
          role="region"
          aria-label="Analytics consent"
          className="fixed bottom-20 left-4 right-4 z-[70] max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground shadow-[0_16px_48px_-12px_rgba(0,0,0,0.18)] sm:bottom-4 sm:right-auto"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Privacy
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">
            May I use Google Analytics to see which pages are useful? Nothing loads unless you allow it.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => writeConsent("granted")}
              className="btn-primary px-3 py-2 text-[11px]"
            >
              Allow analytics
            </button>
            <button
              type="button"
              onClick={() => writeConsent("denied")}
              className="btn-secondary px-3 py-2 text-[11px]"
            >
              Decline
            </button>
            <Link
              href="/privacy"
              className="link-underline ml-auto inline-flex min-h-6 items-center font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
            >
              Privacy
            </Link>
          </div>
        </aside>
      ) : null}
    </>
  );
}
