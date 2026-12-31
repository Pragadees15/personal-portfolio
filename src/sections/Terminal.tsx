"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { SectionHeading } from "@/components/SectionHeading";
import { LazyMount } from "@/components/LazyMount";

const TerminalSkeleton = () => (
  <div className="mx-auto h-[440px] w-full max-w-3xl animate-pulse rounded-[22px] border border-border bg-secondary/40" />
);

const DevTerminal = dynamic(() => import("@/components/DevTerminal"), {
  ssr: false,
  loading: TerminalSkeleton,
});

const COMMANDS = [
  { cmd: "help", desc: "List commands" },
  { cmd: "whoami", desc: "About me" },
  { cmd: "projects", desc: "Recent work" },
  { cmd: "contact", desc: "Reach me" },
  { cmd: "clear", desc: "Clear screen" },
];

export function Terminal() {
  const [pendingCommand, setPendingCommand] = useState<string | null>(null);

  const runInTerminal = (cmd: string) => {
    const event = new CustomEvent("terminal:run", {
      detail: cmd,
      cancelable: true,
    });
    const unhandled = window.dispatchEvent(event);
    if (unhandled) setPendingCommand(cmd);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("terminal")
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  };

  return (
    <section id="terminal" className="site-container scroll-mt-24">
      <SectionHeading number="—" subtitle="Console — A nostalgic detour">
        Try the <em className="italic">$ help</em> command.
      </SectionHeading>

      <div className="grid grid-cols-1 items-start gap-x-10 gap-y-8 lg:grid-cols-12">
        {/* Operator's manual */}
        <div data-reveal className="order-2 lg:order-1 lg:col-span-4">
          <div className="rounded-[4px] border border-border bg-card p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-3 border-b border-border pb-3">
              <span className="section-label">Operator&apos;s manual</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                Rev. 2.6
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A small, on-page terminal — built because nothing communicates
              engineer-energy quite like a blinking caret. Ask it anything
              about my work, or run a command from the index.
            </p>

            <div className="mt-5">
              <div className="flex items-baseline justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                <span>Command index</span>
                <span>Click to run</span>
              </div>
              <ul className="mt-1.5">
                {COMMANDS.map((c) => (
                  <li key={c.cmd}>
                    <button
                      type="button"
                      onClick={() => runInTerminal(c.cmd)}
                      className="group flex w-full items-baseline gap-2 border-b border-border py-2.5 text-left font-mono text-xs transition-colors"
                    >
                      <span className="text-[var(--pastel-green-fg)]">$</span>
                      <span className="text-foreground">{c.cmd}</span>
                      <span
                        aria-hidden="true"
                        className="mx-1 min-w-3 flex-1 self-center border-b border-dotted border-border"
                      />
                      <span className="text-muted-foreground transition-colors group-hover:text-foreground">
                        {c.desc}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 self-center text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <kbd className="kbd">↑</kbd>
                <kbd className="kbd">↓</kbd> history
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="kbd">Tab</kbd> complete
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="kbd">Esc</kbd> restore
              </span>
            </div>
          </div>
        </div>

        {/* CRT console */}
        <div
          data-reveal="crt"
          style={{ "--index": 1 } as React.CSSProperties}
          className="order-1 lg:order-2 lg:col-span-8"
        >
          <LazyMount fallback={<TerminalSkeleton />}>
            <DevTerminal
              pendingCommand={pendingCommand}
              onPendingCommandHandled={() => setPendingCommand(null)}
            />
          </LazyMount>
        </div>
      </div>
    </section>
  );
}

export default Terminal;
