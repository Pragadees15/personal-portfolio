"use client";

import Image from "next/image";
import { Medal } from "@phosphor-icons/react";

import { SimpleIcon } from "@/components/SimpleIcon";
import { simpleIcon } from "@/lib/simpleIcons";
import { cn } from "@/lib/utils";

export type CertificationCategory = "All" | "AWS" | "Oracle" | "NPTEL" | "Other";

export function getCertificationCategory(title: string): CertificationCategory {
  const t = title.toLowerCase();
  if (t.includes("aws")) return "AWS";
  if (t.includes("oracle")) return "Oracle";
  if (t.includes("nptel")) return "NPTEL";
  return "Other";
}

export function CertLogo({
  category,
  size = 36,
  className,
}: {
  category: CertificationCategory;
  size?: number;
  className?: string;
}) {
  const box = { width: size, height: size };

  if (category === "AWS" || category === "Oracle") {
    return (
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-lg border border-border bg-card",
          className,
        )}
        style={box}
      >
        <SimpleIcon
          src={simpleIcon(category === "AWS" ? "amazonaws" : "oracle")}
          fallback={Medal}
          className="text-foreground"
          style={{ width: size * 0.5, height: size * 0.5 }}
        />
      </div>
    );
  }

  if (category === "NPTEL") {
    return (
      <div
        className={cn(
          "logo-plate flex shrink-0 items-center justify-center overflow-hidden rounded-lg p-1.5",
          className,
        )}
        style={box}
      >
        <div className="relative h-full w-full">
          <Image
            src="/logos/nptel.jpeg"
            alt="NPTEL"
            fill
            sizes={`${size}px`}
            className="object-contain"
            unoptimized
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/50",
        className,
      )}
      style={box}
    >
      <Medal className="h-4 w-4 text-foreground" />
    </div>
  );
}
