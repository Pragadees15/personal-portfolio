"use client";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  children: React.ReactNode;
  subtitle?: string;
  number?: string;
  align?: "left" | "center";
  className?: string;
};

/**
 * Editorial section heading.
 * Hairline rule → numbered label → display serif headline.
 */
export function SectionHeading({
  children,
  subtitle,
  number,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn("relative mb-12 md:mb-16", className)}>
      <div data-reveal="rule" className="rule-h" />

      <div
        className={cn(
          "mt-6 flex flex-col gap-5",
          align === "center" && "items-center text-center",
        )}
      >
        <div
          data-reveal
          className={cn(
            "flex w-full items-baseline gap-3",
            align === "center" && "justify-center",
          )}
        >
          {number && (
            <span className="section-number tabular-nums">{number}</span>
          )}
          {subtitle && <span className="section-label">{subtitle}</span>}
        </div>

        <h2
          data-reveal="mask"
          style={{ "--index": 1 } as React.CSSProperties}
          className={cn(
            "display-serif text-balance",
            "text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[1.02]",
            align === "center" && "max-w-3xl mx-auto",
          )}
        >
          {children}
        </h2>
      </div>
    </header>
  );
}

export function SectionSubHeading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={cn(
        "display-serif text-2xl md:text-3xl text-foreground",
        className,
      )}
    >
      {children}
    </h3>
  );
}
