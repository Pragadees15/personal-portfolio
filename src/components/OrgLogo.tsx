"use client";

import Image from "next/image";
import { useState } from "react";
import { Briefcase } from "@phosphor-icons/react";

import { SimpleIcon } from "@/components/SimpleIcon";
import { simpleIcon } from "@/lib/simpleIcons";

type LogoCandidate = {
  src: string;
  alt: string;
  kind: "mask" | "plate";
  ratio?: number;
};

function getOrgLogoCandidates(title: string, org: string): LogoCandidate[] {
  const titleLower = title.toLowerCase();
  const orgLower = org.toLowerCase();

  if (
    titleLower.includes("internship") ||
    titleLower.includes("virtual program") ||
    titleLower.includes("internships") ||
    titleLower.includes("virtual programs")
  ) {
    return [{ src: simpleIcon("amazonaws"), alt: "AWS", kind: "mask" }];
  }
  if (
    titleLower.includes("ai/ml student researcher") ||
    (titleLower.includes("ai/ml") && titleLower.includes("researcher"))
  ) {
    return [{ src: "/logos/SRM.png", alt: "SRMIST", kind: "plate", ratio: 1 }];
  }
  if (titleLower.includes("embedded firmware engineer")) {
    return [{ src: "/logos/Protechme.png", alt: "Protechme", kind: "plate", ratio: 557 / 518 }];
  }
  if (orgLower.includes("srm")) {
    return [{ src: "/logos/SRM.png", alt: "SRMIST", kind: "plate", ratio: 1 }];
  }
  if (orgLower.includes("protechme")) {
    return [{ src: "/logos/Protechme.png", alt: "Protechme", kind: "plate", ratio: 557 / 518 }];
  }
  if (
    orgLower.includes("independent") ||
    orgLower.includes("open source") ||
    orgLower.includes("open-source")
  ) {
    return [{ src: simpleIcon("github"), alt: "GitHub", kind: "mask" }];
  }
  if (orgLower.includes("aicte")) {
    return [
      {
        src: "https://logo.clearbit.com/aicte-india.org",
        alt: "AICTE",
        kind: "plate",
        ratio: 1,
      },
    ];
  }
  if (orgLower.includes("android")) {
    return [
      {
        src: "https://logo.clearbit.com/android.com",
        alt: "Android",
        kind: "plate",
        ratio: 1,
      },
    ];
  }
  if (orgLower.includes("altair")) {
    return [
      {
        src: "https://logo.clearbit.com/altair.com",
        alt: "Altair",
        kind: "plate",
        ratio: 1,
      },
    ];
  }
  return [];
}

export function OrgLogo({
  title,
  org,
  size = 56,
}: {
  title: string;
  org: string;
  size?: number;
}) {
  const candidates = getOrgLogoCandidates(title, org);
  const [index, setIndex] = useState(0);
  const [exhausted, setExhausted] = useState(candidates.length === 0);
  const boxStyle = { width: size, height: size };

  if (exhausted) {
    return (
      <div
        className="flex shrink-0 items-center justify-center rounded-lg border border-border bg-card"
        style={boxStyle}
      >
        <Briefcase className="h-5 w-5 text-muted-foreground" />
      </div>
    );
  }

  const candidate = candidates[index];
  if (candidate.kind === "mask") {
    return (
      <div
        className="flex shrink-0 items-center justify-center rounded-lg border border-border bg-card"
        style={boxStyle}
      >
        <SimpleIcon
          src={candidate.src}
          label={candidate.alt}
          fallback="briefcase"
          className="text-foreground"
          style={{ width: size * 0.5, height: size * 0.5 }}
          onError={() => {
            if (index + 1 < candidates.length) setIndex(index + 1);
            else setExhausted(true);
          }}
        />
      </div>
    );
  }

  const inner = Math.max(1, size - 18);
  const imageWidth = inner;
  const imageHeight = Math.max(1, Math.round(inner / (candidate.ratio ?? 1)));

  return (
    <div
      className="logo-plate relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg p-2"
      style={boxStyle}
    >
      <Image
        src={candidate.src}
        alt={candidate.alt}
        width={imageWidth}
        height={imageHeight}
        className="h-auto w-auto max-h-full max-w-full object-contain"
        onError={() => {
          if (index + 1 < candidates.length) setIndex(index + 1);
          else setExhausted(true);
        }}
      />
    </div>
  );
}
