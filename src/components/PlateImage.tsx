"use client";

import Image from "next/image";
import { useState } from "react";

// Intrinsic dimensions chosen so each plate image keeps its source aspect
// ratio inside the 44x32 plate (34x22 content box).
const PLATE_SIZES: Record<string, { width: number; height: number }> = {
  "/logos/heriot-watt.svg": { width: 34, height: 17 },
  "/logos/SRM.png": { width: 22, height: 22 },
  "/logos/nptel.jpeg": { width: 19, height: 22 },
};

const DEFAULT_SIZE = { width: 22, height: 22 };

export function PlateImage({ src, alt }: { src: string | string[]; alt: string }) {
  const sources = Array.isArray(src) ? src : [src];
  const [index, setIndex] = useState(0);
  const [hasError, setHasError] = useState(false);
  const currentSrc = sources[Math.min(index, sources.length - 1)];
  const size = PLATE_SIZES[currentSrc] ?? DEFAULT_SIZE;

  return (
    <span className="logo-plate inline-flex h-8 w-11 items-center justify-center overflow-hidden rounded-[4px] p-1 opacity-80 grayscale transition duration-200 group-hover:opacity-100 group-hover:grayscale-0">
      {hasError || index >= sources.length ? (
        <span className="font-mono text-[8px] uppercase leading-tight tracking-[0.06em] text-foreground">
          {alt}
        </span>
      ) : (
        <span className="flex h-full w-full items-center justify-center">
          <Image
            src={currentSrc}
            alt={alt}
            width={size.width}
            height={size.height}
            className="h-auto w-auto max-h-full max-w-full object-contain"
            onError={() => {
              if (index + 1 < sources.length) setIndex(index + 1);
              else setHasError(true);
            }}
          />
        </span>
      )}
    </span>
  );
}
