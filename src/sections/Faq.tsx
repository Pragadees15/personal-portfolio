"use client";

import Link from "next/link";
import { Plus } from "@phosphor-icons/react";

import { SectionHeading } from "@/components/SectionHeading";
import { faqs } from "@/data/faq";

export function Faq() {
  return (
    <section id="faq" className="site-container scroll-mt-24">
      <SectionHeading number="11" subtitle="FAQ — Quick answers">
        Questions, <em className="italic">answered</em>.
      </SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {faqs.map((item, i) => (
          <details
            key={item.question}
            data-reveal
            style={{ "--index": i % 2 } as React.CSSProperties}
            className="card-flat group p-6 sm:p-7 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
              <h3 className="font-display text-xl sm:text-2xl leading-snug">
                {item.question}
              </h3>
              <span
                aria-hidden="true"
                className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-[transform,color,border-color] duration-200 ease-[var(--ease-out)] group-open:rotate-45 group-open:border-foreground group-open:text-foreground"
              >
                <Plus className="h-3.5 w-3.5" />
              </span>
            </summary>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
              {item.answer}
            </p>
          </details>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        Still curious?{" "}
        <Link href="#terminal" className="link-underline text-foreground">
          Ask the terminal
        </Link>{" "}
        or{" "}
        <Link href="#contact" className="link-underline text-foreground">
          send a message
        </Link>
        .
      </p>
    </section>
  );
}
