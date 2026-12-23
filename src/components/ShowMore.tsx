"use client";

import { Children, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

type ShowMoreProps = {
  /** Number of grid items shown before the visitor expands the list. */
  initial: number;
  /** Plural noun used in the button label, e.g. "certifications". */
  noun: string;
  children: ReactNode;
};

/**
 * Shows the first `initial` grid items and folds the rest behind a
 * "Show all" button. Must be placed inside a CSS grid: the button row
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
      <div className="col-span-full flex justify-center pt-2">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          className="btn-ghost-mono justify-center"
        >
          <ChevronDown
            aria-hidden
            className={cn(
              "h-3.5 w-3.5 transition-transform",
              expanded && "rotate-180",
            )}
          />
          {expanded ? `Show fewer ${noun}` : `Show all ${items.length} ${noun}`}
        </button>
      </div>
    </>
  );
}
