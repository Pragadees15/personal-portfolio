"use client";

import { useSyncExternalStore } from "react";

type CurrentYearProps = {
  fallback: number;
  format?: "full" | "short";
  className?: string;
};

function msUntilNextLocalMidnight() {
  const now = new Date();
  const next = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  );
  return Math.max(1_000, next.getTime() - now.getTime());
}

const subscribe = (listener: () => void) => {
  let timer: number | undefined;

  const schedule = () => {
    timer = window.setTimeout(() => {
      listener();
      schedule();
    }, msUntilNextLocalMidnight());
  };

  schedule();
  return () => {
    if (timer !== undefined) window.clearTimeout(timer);
  };
};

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
