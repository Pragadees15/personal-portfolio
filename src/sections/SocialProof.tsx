"use client";

import { useState } from "react";
import { Globe } from "@phosphor-icons/react";

import { SimpleIcon } from "@/components/SimpleIcon";
import { simpleIcon } from "@/lib/simpleIcons";
import { cn } from "@/lib/utils";
/* eslint-disable @next/next/no-img-element */

type Logo = {
  alt: string;
  /** "mask" = monochrome SVG painted with currentColor (great for both themes).
   *  "plate" = raster/full-color logo on a forced-white plate (legible on any bg). */
  kind: "mask" | "plate";
  src: string | string[];
};

const logos: Logo[] = [
  { kind: "mask", alt: "AWS", src: simpleIcon("amazonaws") },
  { kind: "mask", alt: "Oracle", src: simpleIcon("oracle") },
  { kind: "plate", alt: "Heriot-Watt University", src: "/logos/heriot-watt.svg" },
  { kind: "plate", alt: "NPTEL", src: "/logos/nptel.jpeg" },
  { kind: "plate", alt: "SRMIST", src: "/logos/SRM.png" },
  { kind: "mask", alt: "Vercel", src: simpleIcon("vercel") },
  { kind: "mask", alt: "GitHub", src: simpleIcon("github") },
  { kind: "mask", alt: "Google", src: simpleIcon("google") },
];

function PlateLogo({ src, alt }: { src: string | string[]; alt: string }) {
  const sources = Array.isArray(src) ? src : [src];
  const [index, setIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  return (
    <span
      className={cn(
        "logo-plate inline-flex h-11 w-14 items-center justify-center overflow-hidden rounded-lg p-1.5",
        "grayscale opacity-80 transition duration-200 group-hover:grayscale-0 group-hover:opacity-100",
      )}
    >
      {hasError || index >= sources.length ? (
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-foreground">
          {alt}
        </span>
      ) : (
        <img
          src={sources[index]}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-contain"
          onError={() => {
            if (index + 1 < sources.length) setIndex(index + 1);
            else setHasError(true);
          }}
        />
      )}
    </span>
  );
}

export default function SocialProof() {
  return (
    <section className="relative !py-0">
      <div className="site-container">
        <div className="rule-h" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-8 py-12 lg:py-14 items-center">
          <div className="lg:col-span-3 flex flex-col gap-1.5">
            <h2 className="sr-only">Affiliations &amp; trust</h2>
            <span className="section-label">Affiliations &amp; trust</span>
            <p className="font-display italic text-2xl leading-tight">
              Programs &amp; institutions
            </p>
          </div>

          <div className="lg:col-span-9">
            <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-y-6 gap-x-4 items-center justify-items-center">
              {logos.map((logo) => (
                <div
                  key={logo.alt}
                  className="group flex items-center justify-center"
                  title={logo.alt}
                >
                  {logo.kind === "mask" ? (
                    <SimpleIcon
                      src={logo.src as string}
                      label={logo.alt}
                      fallback={Globe}
                      className="h-8 w-8 sm:h-9 sm:w-9 text-foreground/70 transition-colors duration-200 group-hover:text-foreground"
                    />
                  ) : (
                    <PlateLogo src={logo.src} alt={logo.alt} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rule-h" />
      </div>
    </section>
  );
}
