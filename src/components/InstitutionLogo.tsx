"use client";

import Image from "next/image";
import { useState } from "react";

type LogoCandidate = { src: string; alt: string; ratio: number };

function getInstitutionLogoCandidates(name: string): LogoCandidate[] {
  const k = name.toLowerCase();
  if (k.includes("heriot-watt") || k.includes("heriot watt")) {
    return [{ src: "/logos/heriot-watt.svg", alt: "Heriot-Watt University", ratio: 2 }];
  }
  if (k.includes("srm")) {
    return [{ src: "/logos/SRM.png", alt: "SRMIST", ratio: 1 }];
  }
  return [];
}

export function InstitutionLogo({ name, size = 56 }: { name: string; size?: number }) {
  const candidates = getInstitutionLogoCandidates(name);
  const [index, setIndex] = useState(0);
  const [exhausted, setExhausted] = useState(candidates.length === 0);

  if (exhausted) {
    return (
      <div
        className="logo-plate flex items-center justify-center rounded-lg"
        style={{ width: size, height: size }}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
          {name.slice(0, 2)}
        </span>
      </div>
    );
  }

  const { src, alt, ratio } = candidates[index];
  const inner = size - 2;
  const width = inner;
  const height = Math.max(1, Math.round(inner / ratio));
  return (
    <div
      className="logo-plate flex shrink-0 items-center justify-center overflow-hidden rounded-lg"
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-auto max-h-full max-w-full object-contain"
        onError={() => {
          if (index + 1 < candidates.length) setIndex(index + 1);
          else setExhausted(true);
        }}
      />
    </div>
  );
}
