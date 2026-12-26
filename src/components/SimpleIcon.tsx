"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Globe, type Icon } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

type SimpleIconProps = {
  /** Mask image URL from `simpleIcon()`. */
  src: string;
  /**
   * Classes shared by the mask and the fallback: size, colour, transitions.
   * Do not pass `icon-mask` or display utilities; the component sets those.
   */
  className?: string;
  style?: CSSProperties;
  /** Accessible name. Leave undefined for decorative icons. */
  label?: string;
  /** Phosphor icon shown when the SVG cannot be loaded. */
  fallback?: Icon;
  /** Called when the SVG fails to load (for components that cycle logo candidates). */
  onError?: () => void;
};

// Shared probe per icon URL (result or in-flight) so repeated icons probe once.
const probeCache = new Map<string, Promise<boolean>>();

function probeIcon(src: string): Promise<boolean> {
  const existing = probeCache.get(src);
  if (existing) return existing;
  const pending = fetch(src, { mode: "cors", cache: "force-cache" })
    .then((res) => res.ok)
    .catch(() => false);
  probeCache.set(src, pending);
  return pending;
}

/**
 * Monochrome brand mark painted with currentColor (CSS mask), with a Phosphor
 * fallback when the CDN request fails so a broken icon is never shown.
 */
export function SimpleIcon({
  src,
  className,
  style,
  label,
  fallback: Fallback = Globe,
  onError,
}: SimpleIconProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onErrorRef.current = onError;
  });

  useEffect(() => {
    // Inlined data URIs cannot fail; skip the network probe for them.
    if (src.startsWith("data:")) return;
    let cancelled = false;

    // Wait for the CSS mask request to reach the HTTP cache first, then verify
    // it once per URL; probing immediately would fetch every unique icon twice.
    const timer = window.setTimeout(() => {
      probeIcon(src).then((ok) => {
        if (ok || cancelled) return;
        setFailedSrc(src);
        onErrorRef.current?.();
      });
    }, 700);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [src]);

  const a11y = label
    ? ({ role: "img", "aria-label": label } as const)
    : ({ "aria-hidden": true } as const);

  if (failedSrc === src) {
    return (
      <span
        {...a11y}
        className={cn(
          "inline-flex shrink-0 items-center justify-center",
          className,
        )}
        style={style}
      >
        <Fallback className="h-full w-full" aria-hidden />
      </span>
    );
  }

  return (
    <span
      {...a11y}
      className={cn("icon-mask shrink-0", className)}
      style={{
        ...style,
        maskImage: `url("${src}")`,
        WebkitMaskImage: `url("${src}")`,
      }}
    />
  );
}
