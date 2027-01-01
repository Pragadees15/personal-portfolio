"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";

import { SectionHeading } from "@/components/SectionHeading";
import { faqs } from "@/data/faq";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

export function Faq() {
  const [active, setActive] = useState(0);
  const total = faqs.length;

  const go = (next: number) => setActive(((next % total) + total) % total);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      next = (index + 1) % total;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      next = (index - 1 + total) % total;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = total - 1;
    }
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`faq-tab-${next}`)?.focus();
  };

  return (
    <section id="faq" className="site-container scroll-mt-24">
      <SectionHeading number="11" subtitle="FAQ — Quick answers">
        Questions, <em className="italic">answered</em>.
      </SectionHeading>

      <div
        data-reveal
        className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
      >
        <span className="section-label">The card catalogue</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
          {pad(total)} cards · {pad(total)} answers
        </span>
      </div>

      <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12">
        {/* Card stack */}
        <div data-reveal className="lg:col-span-7">
          <div className="relative">
            {/* Ghost cards behind the active one */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-y-3 rotate-[0.9deg] rounded-[6px] border border-border bg-card/70"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-y-1.5 -rotate-[0.5deg] rounded-[6px] border border-border bg-card/85"
            />

            {/* File tab */}
            <div
              aria-hidden="true"
              className="absolute -top-4 right-6 z-10 flex h-6 items-center rounded-t-[4px] border border-b-0 border-border bg-card px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums sm:right-8"
            >
              Card {pad(active + 1)}
            </div>

            {/* Cards */}
            {faqs.map((item, i) => (
              <div
                key={item.question}
                role="tabpanel"
                id={`faq-panel-${i}`}
                aria-labelledby={`faq-tab-${i}`}
                tabIndex={i === active ? 0 : -1}
                className={cn(
                  "relative min-h-[300px] flex-col rounded-[6px] border border-border bg-card shadow-[0_14px_36px_-24px_rgba(0,0,0,0.22)] focus-visible:outline-offset-4 sm:min-h-[340px]",
                  i === active ? "flex animate-fade-in-up" : "hidden",
                )}
              >
                <div className="grid flex-1 grid-cols-[1.75rem_1px_1fr] gap-x-4 p-5 pb-10 sm:grid-cols-[2.5rem_1px_1fr] sm:gap-x-7 sm:p-10">
                  {/* Margin number */}
                  <div className="pt-0.5 text-right font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground tabular-nums">
                    {pad(i + 1)}
                  </div>

                  {/* Red margin rule */}
                  <div
                    aria-hidden="true"
                    className="bg-[var(--pastel-red-fg)]/30"
                  />

                  {/* Card body */}
                  <div className="min-w-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                        Question
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                        Answered
                      </span>
                    </div>
                    <div className="mt-4 h-px w-full bg-border" />
                    <p className="mt-6 font-display text-balance text-[clamp(1.5rem,2.4vw,2.125rem)] leading-[1.12]">
                      {item.question}
                    </p>
                    <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-muted-foreground">
                      {item.answer}
                    </p>
                  </div>
                </div>

                {/* Punched hole */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-3 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-border bg-background shadow-[inset_0_1px_2px_rgba(0,0,0,0.14)]"
                />
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous question"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next question"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
              {pad(active + 1)} / {pad(total)}
            </span>
            <div aria-hidden="true" className="ml-auto flex items-center gap-1.5">
              {faqs.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1 w-5 rounded-full transition-colors duration-200",
                    i === active ? "bg-foreground" : "bg-border",
                  )}
                />
              ))}
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            Question {active + 1} of {total}: {faqs[active].question}
          </p>
        </div>

        {/* Index */}
        <div
          data-reveal
          style={{ "--index": 1 } as React.CSSProperties}
          className="lg:col-span-5"
        >
          <div className="flex items-baseline justify-between gap-4">
            <span className="section-label">The index</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Select a card
            </span>
          </div>

          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="FAQ questions"
            className="mt-4 border-t border-border"
          >
            {faqs.map((item, i) => (
              <button
                key={item.question}
                role="tab"
                id={`faq-tab-${i}`}
                aria-selected={active === i}
                aria-controls={`faq-panel-${i}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className={cn(
                  "group flex w-full items-start gap-4 border-b border-border py-4 text-left transition-colors duration-150",
                  active === i
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="mt-0.5 font-mono text-[10px] uppercase leading-[1.4] tracking-[0.14em] tabular-nums">
                  {pad(i + 1)}
                </span>
                <span className="flex-1 text-sm leading-snug sm:text-[15px]">
                  {item.question}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 h-3.5 w-3.5 shrink-0 transition-[opacity,transform] duration-200",
                    active === i
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-40",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Still curious */}
      <div
        data-reveal
        className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border pt-6"
      >
        <p className="font-display text-xl italic">Still curious?</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link href="#terminal" className="link-underline inline-flex min-h-6 items-center text-foreground">
            Ask the terminal
          </Link>
          <Link href="#contact" className="link-underline inline-flex min-h-6 items-center text-foreground">
            Ask a question
          </Link>
        </div>
      </div>
    </section>
  );
}
