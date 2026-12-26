"use client";

import { useEffect } from "react";

const SETTLE: Record<string, number> = {
  mask: 780,
  wipe: 820,
  rule: 820,
  drop: 700,
  crt: 560,
  stagger: 560,
};

/**
 * Reveals every `[data-reveal]` element once it enters the viewport.
 * CSS handles the motion per variant (`mask`, `wipe`, `rule`, `drop`,
 * `stagger`, `crt`; the default is a gentle rise). Once the transition
 * settles the element is marked `data-revealed` so its own transitions
 * (hover states etc.) take over again. Newly mounted nodes are picked
 * up automatically.
 *
 * Uses a rAF-throttled scroll check rather than IntersectionObserver:
 * clipped variants (`mask`, `wipe`, `crt`) start with an empty clip
 * region, which IntersectionObserver reports as zero intersection.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const known = new WeakSet<Element>();
    const pending = new Set<Element>();
    const settling = new WeakSet<Element>();
    const timers = new Set<number>();
    let raf = 0;

    const settleMs = (el: Element) => {
      const variant = el.getAttribute("data-reveal") || "";
      const idx =
        Number(
          el instanceof HTMLElement ? el.style.getPropertyValue("--index") : 0,
        ) || 0;
      let ms = SETTLE[variant] ?? 650;
      if (variant === "stagger") {
        ms += Math.max(0, el.children.length - 1) * 55;
      }
      return ms + idx * 60 + 80;
    };

    const reveal = (el: Element) => {
      pending.delete(el);
      if (el.getAttribute("data-visible") !== "true") {
        el.setAttribute("data-visible", "true");
      }
      if (el.getAttribute("data-revealed") === "true" || settling.has(el)) {
        return;
      }
      settling.add(el);
      const t = window.setTimeout(() => {
        timers.delete(t);
        el.setAttribute("data-revealed", "true");
      }, settleMs(el));
      timers.add(t);
    };

    const check = () => {
      raf = 0;
      const limit = window.innerHeight * 0.92;
      for (const el of Array.from(pending)) {
        const r = el.getBoundingClientRect();
        if (r.top < limit && r.bottom > 0) reveal(el);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };

    const scan = () => {
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        if (known.has(el)) return;
        known.add(el);
        if (el.getAttribute("data-reveal") === "stagger") {
          Array.from(el.children).forEach((child, i) => {
            if (child instanceof HTMLElement) {
              child.style.setProperty("--index", String(i));
            }
          });
        }
        pending.add(el);
      });
      requestAnimationFrame(() => requestAnimationFrame(check));
    };

    root.dataset.revealReady = "1";
    scan();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mo.disconnect();
      if (raf) cancelAnimationFrame(raf);
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
    };
  }, []);

  return null;
}
