"use client";

import dynamic from "next/dynamic";
import { SectionHeading } from "@/components/SectionHeading";

const DevTerminal = dynamic(() => import("@/components/DevTerminal"), {
  ssr: false,
  loading: () => (
    <div className="h-[380px] w-full max-w-3xl mx-auto rounded-xl border border-border bg-secondary/40 animate-pulse" />
  ),
});

export function Terminal() {
  return (
    <section id="terminal" className="site-container scroll-mt-24">
      <SectionHeading number="—" subtitle="Console — A nostalgic detour">
        Try the <em className="italic">$ help</em> command.
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-8 items-start">
        <div
          data-reveal
          className="lg:col-span-4 order-2 lg:order-1 space-y-6"
        >
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            A small, on-page terminal — built because nothing communicates
            engineer-energy quite like a blinking caret. Try{" "}
            <code className="font-mono text-[13px] text-foreground">whoami</code>,{" "}
            <code className="font-mono text-[13px] text-foreground">projects</code>{" "}
            or{" "}
            <code className="font-mono text-[13px] text-foreground">contact</code>{" "}
            to start.
          </p>
          <div className="grid grid-cols-2 gap-2.5 max-w-xs">
            {[
              { cmd: "help", desc: "List commands" },
              { cmd: "whoami", desc: "About me" },
              { cmd: "projects", desc: "Recent work" },
              { cmd: "contact", desc: "Reach me" },
            ].map((c) => (
              <div
                key={c.cmd}
                className="rounded-lg border border-border bg-card px-3 py-2.5"
              >
                <div className="font-mono text-xs text-foreground">
                  <span className="text-muted-foreground">$ </span>
                  {c.cmd}
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  {c.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          data-reveal
          style={{ "--index": 1 } as React.CSSProperties}
          className="lg:col-span-8 order-1 lg:order-2"
        >
          <DevTerminal />
        </div>
      </div>
    </section>
  );
}

export default Terminal;
