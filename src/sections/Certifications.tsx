"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import {
  ArrowSquareOut,
  CheckCircle,
  FileText,
  MagnifyingGlass,
  WarningCircle,
  X,
} from "@phosphor-icons/react";

import type { CertificationItem } from "@/data/resume";
import { portfolioCertifications } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import {
  CertLogo,
  getCertificationCategory,
  type CertificationCategory,
} from "@/components/CertLogo";
import { cn } from "@/lib/utils";

// The viewer (and its PDF renderer) only loads when a certification is opened.
const CertificationViewer = dynamic(
  () =>
    import("@/components/CertificationViewer").then(
      (mod) => mod.CertificationViewer,
    ),
  { ssr: false },
);

const ALL_CERTIFICATIONS = portfolioCertifications.map((cert) => ({
  ...cert,
  category: getCertificationCategory(cert.title),
}));

const COUNTS: Partial<Record<CertificationCategory, number>> = {
  All: ALL_CERTIFICATIONS.length,
};
for (const cert of ALL_CERTIFICATIONS) {
  COUNTS[cert.category] = (COUNTS[cert.category] ?? 0) + 1;
}

const CATEGORIES: CertificationCategory[] = (
  ["All", "AWS", "Oracle", "NPTEL"] as CertificationCategory[]
).filter((category) => category === "All" || (COUNTS[category] ?? 0) > 0);

const VALID_COUNT = ALL_CERTIFICATIONS.filter(
  (cert) => cert.link && !cert.expired,
).length;

function validityLabel(cert: CertificationItem) {
  if (!cert.expires) return "—";
  if (cert.expires.toLowerCase() === "no expiry") return "No expiry";
  return cert.expired ? `Expired ${cert.expires}` : `Valid until ${cert.expires}`;
}

function StatusChip({ cert }: { cert: CertificationItem }) {
  if (!cert.link) {
    return (
      <span className="chip-mono">
        <FileText className="h-3 w-3" />
        No PDF
      </span>
    );
  }
  if (cert.expired) {
    return (
      <span className="chip-red">
        <WarningCircle className="h-3 w-3" />
        Expired
      </span>
    );
  }
  return (
    <span className="chip-accent">
      <CheckCircle className="h-3 w-3" />
      Verified
    </span>
  );
}

export function Certifications() {
  const [activeCategory, setActiveCategory] =
    useState<CertificationCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredCertifications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ALL_CERTIFICATIONS.filter((cert) => {
      const matchesCategory =
        activeCategory === "All" || cert.category === activeCategory;
      const matchesSearch =
        !query ||
        cert.title.toLowerCase().includes(query) ||
        (cert.issuer ?? "").toLowerCase().includes(query) ||
        (cert.credentialId ?? "").toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="certifications" className="site-container scroll-mt-24">
      <SectionHeading number="07" subtitle="Credentials — Verified skills">
        Things I&apos;ve <em className="italic">studied</em>
        {" & passed."}
      </SectionHeading>

      {/* Register controls */}
      <div data-reveal className="border-y border-border">
        <div className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-baseline gap-3">
            <span className="section-label">Register</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
              {String(ALL_CERTIFICATIONS.length).padStart(2, "0")} credentials ·{" "}
              {String(VALID_COUNT).padStart(2, "0")} valid
            </span>
          </div>
          <div className="flex items-center gap-3 sm:w-72">
            <MagnifyingGlass className="h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search certifications…"
              aria-label="Search certifications"
              id="certifications-search"
              name="certifications-search"
              className="w-full flex-1 bg-transparent py-1 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-offset-2 sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-border py-3">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={active}
                className={cn(
                  "chip-mono transition-colors duration-150",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "hover:border-foreground/40 hover:text-foreground",
                )}
              >
                {category}
                <span className="tabular-nums opacity-60">
                  {COUNTS[category] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Register rows */}
      <div className="mt-2">
        {filteredCertifications.map((cert, i) => (
          <article
            key={cert.title}
            data-reveal
            style={{ "--index": i % 3 } as React.CSSProperties}
            className="border-b border-border py-5"
          >
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
              <span className="hidden w-7 shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums lg:block">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="flex min-w-0 flex-1 items-start gap-4">
                <CertLogo
                  category={cert.category}
                  size={36}
                  className="mt-0.5"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <p className="font-display text-balance text-xl italic leading-tight sm:text-[1.375rem]">
                      {cert.title}
                    </p>
                    <StatusChip cert={cert} />
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                    <span className="lg:hidden">
                      {String(i + 1).padStart(2, "0")} ·{" "}
                    </span>
                    {cert.issuer}
                    {cert.credentialId
                      ? ` · ${cert.credentialVia ?? "ID"} ${cert.credentialId}`
                      : ""}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 pl-[3.25rem] lg:w-[300px] lg:justify-end lg:pl-0">
                <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  {cert.issued ?? "—"}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {validityLabel(cert)}
                </span>
                {cert.link && (
                  <button
                    type="button"
                    onClick={() => setOpenIndex(i)}
                    aria-label={`View ${cert.title} certificate`}
                    className="inline-flex min-h-6 items-center gap-1.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground underline-offset-4 transition-colors hover:underline"
                  >
                    View
                    <ArrowSquareOut className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}

        {filteredCertifications.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-muted-foreground">No certifications found.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="link-underline mt-3 font-mono text-sm uppercase tracking-[0.12em]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {openIndex !== null && filteredCertifications[openIndex] && (
        <CertificationViewer
          items={filteredCertifications}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}
