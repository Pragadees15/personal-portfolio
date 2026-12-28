"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type LazyMountProps = {
  children: ReactNode;
  /** Placeholder shown until the wrapper approaches the viewport. */
  fallback: ReactNode;
  /** How far ahead of the viewport to mount (IntersectionObserver rootMargin). */
  rootMargin?: string;
  className?: string;
};

/**
 * Defers mounting its children until the wrapper is near the viewport, so
 * below-the-fold client components (and their JS chunks) stay off the
 * critical path.
 */
export function LazyMount({
  children,
  fallback,
  rootMargin = "200px 0px",
  className,
}: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted, rootMargin]);

  return (
    <div ref={ref} className={className}>
      {mounted ? children : fallback}
    </div>
  );
}
