"use client";

import Image from "next/image";
import { useState } from "react";

export function PlateImage({ src, alt }: { src: string | string[]; alt: string }) {
  const sources = Array.isArray(src) ? src : [src];
  const [index, setIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  return (
    <span className="logo-plate inline-flex h-8 w-11 items-center justify-center overflow-hidden rounded-[4px] p-1 opacity-80 grayscale transition duration-200 group-hover:opacity-100 group-hover:grayscale-0">
      {hasError || index >= sources.length ? (
        <span className="font-mono text-[8px] uppercase leading-tight tracking-[0.06em] text-foreground">
          {alt}
        </span>
      ) : (
        <span className="relative h-full w-full">
          <Image
            src={sources[index]}
            alt={alt}
            fill
            sizes="44px"
            className="object-contain"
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
