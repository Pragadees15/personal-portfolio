"use client";

import { useSyncExternalStore } from "react";

type CurrentYearProps = {
  fallback: number;
  format?: "full" | "short";
  className?: string;
};

const subscribe = () => () => {};

export function CurrentYear({
  fallback,
  format = "full",
  className,
}: CurrentYearProps) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => fallback,
  );

  const value = format === "short" ? String(year).slice(-2) : String(year);

  return (
    <time dateTime={String(year)} className={className}>
      {value}
    </time>
  );
}
