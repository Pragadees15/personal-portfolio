"use client";

import { Children, useState, type ReactNode } from "react";
import { Minus, Plus } from "@phosphor-icons/react";

type ShowMoreProps = {
  /** Number of grid items shown before the visitor expands the list. */
  initial: number;
  /** Plural noun used in the button label, e.g. "certifications". */
  noun: string;
  children: ReactNode;
};

/**
 * Shows the first `initial` grid items and folds the rest behind a
 * minimal + / − toggle. Must be placed inside a CSS grid: the button row
 * spans the full grid width.
 */
export function ShowMore({ initial, noun, children }: ShowMoreProps) {
  const items = Children.toArray(children);
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = items.length - initial;

  if (hiddenCount <= 0) return <>{children}</>;

  return (
    <>
      {expanded ? items : items.slice(0, initial)}
      <div className="col-span-full flex justify-center pt-4">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          className="inline-flex items-center gap-2 border-b border-border pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-150 hover:border-foreground hover:text-foreground active:scale-[0.98]"
        >
          {expanded ? (
            <Minus aria-hidden className="h-3.5 w-3.5" />
          ) : (
            <Plus aria-hidden className="h-3.5 w-3.5" />
          )}
          {expanded ? `Show fewer ${noun}` : `Show all ${items.length} ${noun}`}
        </button>
      </div>
    </>
  );
}
