"use client";

import Image from "next/image";
import { useState } from "react";

type LogoCandidate = { src: string; alt: string };

function getInstitutionLogoCandidates(name: string): LogoCandidate[] {
  const k = name.toLowerCase();
  if (k.includes("heriot-watt") || k.includes("heriot watt")) {
    return [{ src: "/logos/heriot-watt.svg", alt: "Heriot-Watt University" }];
  }
  if (k.includes("srm")) {
    return [{ src: "/logos/SRM.png", alt: "SRMIST" }];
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

  const { src, alt } = candidates[index];
  return (
    <div
      className="logo-plate relative overflow-hidden rounded-lg p-2"
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`${size}px`}
        className="object-contain"
        onError={() => {
          if (index + 1 < candidates.length) setIndex(index + 1);
          else setExhausted(true);
        }}
      />
    </div>
  );
}
